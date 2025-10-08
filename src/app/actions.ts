
"use server";

import { generateCreativeTasks, type GenerateCreativeTasksInput } from "@/ai/flows/generate-creative-tasks";
import { collection, getDocs, query, orderBy, where, limit, doc, runTransaction, setDoc, serverTimestamp, updateDoc, getDoc } from "firebase/firestore";
import { initializeFirebaseAdmin, getSdks } from "@/firebase/server-sdk";
import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";

// This MUST be called at the top of the file to initialize the admin SDK
initializeFirebaseAdmin();

async function getUserIdFromSession() {
    const sessionCookie = cookies().get('session')?.value;
    if (!sessionCookie) return null;
    try {
        const decodedIdToken = await getAuth().verifySessionCookie(sessionCookie, true);
        return decodedIdToken.uid;
    } catch (error) {
        console.error("Error verifying session cookie:", error);
        return null;
    }
}


export async function generateTaskAction(input: GenerateCreativeTasksInput) {
  try {
    const output = await generateCreativeTasks(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate task. Please try again." };
  }
}

export async function findUserByHandleAction(handle: string) {
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, where('handle', '==', handle), limit(1));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { success: false, error: 'User not found.' };
        }

        const userDoc = querySnapshot.docs[0];
        const userData = { ...userDoc.data(), id: userDoc.id };

        return { success: true, data: userData };

    } catch (error) {
        console.error('Error finding user by handle:', error);
        return { success: false, error: 'An error occurred while searching for the user.' };
    }
}


type CreatePostInput = {
    content: string;
    type: string;
    subject: string;
};

export async function createPostAction(input: CreatePostInput) {
    const userId = await getUserIdFromSession();
    if (!userId) {
        return { success: false, error: 'User not authenticated.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        
        // Fetch economy settings
        const economySettingsRef = doc(firestore, 'app-settings', 'economy');
        const economySettingsDoc = await getDoc(economySettingsRef);
        const economySettings = economySettingsDoc.data() || {};
        const pointsForPost = economySettings.pointsForPost || 10; // Default to 10 if not set

        const userRef = doc(firestore, 'users', userId);
        const postsRef = collection(firestore, 'posts');
        
        await runTransaction(firestore, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error('User profile not found.');
            }
            const userData = userDoc.data();

            const newPostRef = doc(postsRef);
            const postData = {
                ...input,
                id: newPostRef.id,
                userId: userId,
                authorName: userData?.name || 'Anonymous',
                authorHandle: userData?.handle || 'anonymous',
                authorAvatarUrl: userData?.avatarUrl || '',
                createdAt: serverTimestamp(),
                likes: 0,
                comments: [],
                reportCount: 0,
            };
            
            transaction.set(newPostRef, postData);

            // Award points for creating a post
            const newWalletBalance = (userData.wallet || 0) + pointsForPost;
            const newKnowledgePoints = (userData.knowledgePoints || 0) + pointsForPost;

            transaction.update(userRef, {
                wallet: newWalletBalance,
                knowledgePoints: newKnowledgePoints,
            });
            
            const newTransactionRef = doc(collection(userRef, 'transactions'));
            transaction.set(newTransactionRef, {
                id: newTransactionRef.id,
                userId,
                amount: pointsForPost,
                type: 'earn',
                description: 'Created a new post',
                timestamp: serverTimestamp(),
            });
        });

        return { success: true };

    } catch (error: any) {
        console.error('Error creating post:', error);
        return { success: false, error: error.message || 'An error occurred while creating the post.' };
    }
}


export async function enrollInCourseAction(courseId: string) {
    const userId = await getUserIdFromSession();
    if (!userId) {
        return { success: false, error: 'You must be logged in to enroll.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const enrollmentRef = doc(firestore, 'users', userId, 'enrollments', courseId);
        
        await setDoc(enrollmentRef, {
            userId: userId,
            courseId: courseId,
            completedLessons: [],
            lastAccessed: serverTimestamp(),
            enrolledAt: serverTimestamp(),
        }, { merge: true });
        
        return { success: true };

    } catch (error: any) {
        console.error('Error enrolling in course:', error);
        return { success: false, error: 'An error occurred while enrolling in the course.' };
    }
}

export type ControlsState = {
  spending: boolean;
  chat: boolean;
  timelimit: boolean;
  reports: boolean;
  aiTools: boolean;
  talentHub: boolean;
  shop: boolean;
  publicPosts: boolean;
  studyRooms: boolean;
  tutorContact: boolean;
};


export async function updateChildControlsAction(childId: string, controls: ControlsState) {
    const parentId = await getUserIdFromSession();
    if (!parentId) {
        return { success: false, error: 'You must be logged in to update settings.' };
    }
    
    // In a real app, you would add a robust check to ensure `parentId` is actually the parent of `childId`
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const childRef = doc(firestore, 'users', childId);
        await updateDoc(childRef, {
            parentalControls: controls,
        });
        return { success: true };
    } catch (error: any) {
        console.error('Error updating child controls:', error);
        return { success: false, error: 'An error occurred while saving the settings.' };
    }
}

type AddChildInput = {
    name: string;
    handle: string;
    email: string;
    password?: string;
};

export async function addChildAction(input: AddChildInput) {
    const parentId = await getUserIdFromSession();
    if (!parentId) {
        return { success: false, error: 'You must be logged in to add a child.' };
    }

    try {
        const { auth, firestore } = getSdks(initializeFirebaseAdmin().app);
        
        // 1. Get Parent's Email
        const parentUserRecord = await auth.getUser(parentId);
        const parentEmail = parentUserRecord.email;
        if (!parentEmail) {
            return { success: false, error: 'Parent email is not available.' };
        }

        // 2. Create Child User in Firebase Auth
        const childUserRecord = await auth.createUser({
            email: input.email,
            password: input.password,
            displayName: input.name,
        });

        // 3. Create Child User Document in Firestore
        const childDocRef = doc(firestore, 'users', childUserRecord.uid);
        const childData = {
            id: childUserRecord.uid,
            email: input.email,
            name: input.name,
            handle: input.handle,
            role: 'student',
            parentEmail: parentEmail,
            isParentalVerified: true, // Verified by the parent who is creating the account
            bio: "Welcome to EduVerse Architect! This account was created by your parent.",
            willingToTutor: false,
            medium: ['English'],
            avatarUrl: '',
            knowledgePoints: 100,
            wallet: 100,
            subscription: 'free',
            achievements: [],
            subjects: [],
            interests: [],
            parentalControls: {
                spending: false, chat: false, timelimit: false, reports: true,
                aiTools: true, talentHub: true, shop: false, publicPosts: true,
                studyRooms: true, tutorContact: false,
            },
        };
        await setDoc(childDocRef, childData);

        return { success: true, data: { ...childData, id: childUserRecord.uid } };

    } catch (error: any) {
        console.error("Error adding child:", error);
        // Provide more specific error messages
        if (error.code === 'auth/email-already-exists') {
            return { success: false, error: 'This email is already in use by another account.' };
        }
        if (error.code === 'auth/invalid-password') {
            return { success: false, error: 'The password must be at least 6 characters long.' };
        }
        return { success: false, error: error.message || "An unexpected error occurred." };
    }
}

export async function viewChildActivityAction() {
    return { success: false, error: 'This feature is not yet implemented.' };
}


export async function getAllUsersAction() {
    const adminId = await getUserIdFromSession();
    const superAdminUid = process.env.ADMIN_UID;
    if (!adminId || adminId !== superAdminUid) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, orderBy('name'));
        const querySnapshot = await getDocs(q);
        const users = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: users };
    } catch (error: any) {
        console.error("Error getting all users:", error);
        return { success: false, error: 'Could not fetch users.' };
    }
}

export async function getAllPartnersAction() {
    const adminId = await getUserIdFromSession();
    const superAdminUid = process.env.ADMIN_UID;
    if (!adminId || adminId !== superAdminUid) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const partnersRef = collection(firestore, 'partners');
        const q = query(partnersRef, orderBy('name'));
        const querySnapshot = await getDocs(q);
        const partners = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: partners };
    } catch (error: any) {
        console.error("Error getting all partners:", error);
        return { success: false, error: 'Could not fetch partners.' };
    }
}


export type EconomySettings = {
    pointsForPost: number;
    pointsForQuiz: number;
    pointsForGame: number;
    pointsForDailySession: number;
    pointsForHelping: number;
}

export async function getEconomySettingsAction() {
    const adminId = await getUserIdFromSession();
    const superAdminUid = process.env.ADMIN_UID;
    if (!adminId || adminId !== superAdminUid) {
        return { success: false, error: 'Unauthorized access.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const settingsRef = doc(firestore, 'app-settings', 'economy');
        const docSnap = await getDoc(settingsRef);

        if (docSnap.exists()) {
            return { success: true, data: docSnap.data() as EconomySettings };
        } else {
            // Return default settings if document doesn't exist
            return { success: true, data: { pointsForPost: 0, pointsForQuiz: 0, pointsForGame: 0, pointsForDailySession: 0, pointsForHelping: 0 } };
        }
    } catch (error: any) {
        console.error('Error getting economy settings:', error);
        return { success: false, error: 'Failed to fetch economy settings.' };
    }
}

export async function updateEconomySettingsAction(settings: EconomySettings) {
    const adminId = await getUserIdFromSession();
    const superAdminUid = process.env.ADMIN_UID;
    if (!adminId || adminId !== superAdminUid) {
        return { success: false, error: 'Unauthorized access.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const settingsRef = doc(firestore, 'app-settings', 'economy');
        await setDoc(settingsRef, settings, { merge: true });
        return { success: true };
    } catch (error: any) {
        console.error('Error updating economy settings:', error);
        return { success: false, error: 'Failed to save economy settings.' };
    }
}
