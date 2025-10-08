
"use server";

import { generateCreativeTasks, type GenerateCreativeTasksInput } from "@/ai/flows/generate-creative-tasks";
import { collection, getDocs, query, orderBy, where, limit, doc, runTransaction, setDoc, serverTimestamp, updateDoc, getDoc, addDoc, deleteDoc, writeBatch, arrayUnion, arrayRemove } from "firebase/firestore";
import { initializeFirebaseAdmin, getSdks } from "@/firebase/server-sdk";
import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";

// This MUST be called at the top of the file to initialize the admin SDK
initializeFirebaseAdmin();

async function getUserIdFromSession() {
    const sessionCookie = (await cookies()).get('session')?.value;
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
    const userId = await getUserIdFromSession();
    if (!userId) {
        return { success: false, error: 'User not authenticated.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const economySettingsRef = doc(firestore, 'app-settings', 'economy');
        const userRef = doc(firestore, 'users', userId);
        let taskOutput: any;
        
        await runTransaction(firestore, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error('User profile not found.');
            }
            const userData = userDoc.data();

            const economySettingsDoc = await transaction.get(economySettingsRef);
            const economySettings = economySettingsDoc.data() || {};
            const costPerTask = economySettings.costForAITask || 5;

            if ((userData.wallet || 0) < costPerTask) {
                throw new Error(`Insufficient funds. This action costs ${costPerTask} Knowledge Coins.`);
            }
            
            taskOutput = await generateCreativeTasks(input);
            if (!taskOutput) {
                throw new Error("The AI model failed to generate a task. Please try again.");
            }

            const newWalletBalance = (userData.wallet || 0) - costPerTask;
            transaction.update(userRef, { wallet: newWalletBalance });
            
            const newTransactionRef = doc(collection(userRef, 'transactions'));
            transaction.set(newTransactionRef, {
                id: newTransactionRef.id,
                userId,
                amount: costPerTask,
                type: 'spend',
                description: 'Generated an AI Task',
                timestamp: serverTimestamp(),
            });
        });

        return { success: true, data: taskOutput };

    } catch (error: any) {
        console.error('Error generating AI task:', error);
        return { success: false, error: error.message || 'An error occurred while generating the task.' };
    }
}

export async function findUserByHandleAction(handle: string) {
    if (!handle) return { success: false, error: "A handle must be provided."};
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, where('handle', '==', handle), limit(1));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { success: false, error: `User with handle "@${handle}" not found.` };
        }

        const userDoc = querySnapshot.docs[0];
        const userData = { ...userDoc.data(), id: userDoc.id };

        return { success: true, data: userData };

    } catch (error: any) {
        console.error('Error finding user by handle:', error);
        if ((error as any).code === 'failed-precondition') {
             return { success: false, error: 'An error occurred while searching for the user. This might be due to a missing database index.' };
        }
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
        
        const economySettingsRef = doc(firestore, 'app-settings', 'economy');
        const userRef = doc(firestore, 'users', userId);
        const postsRef = collection(firestore, 'posts');
        
        await runTransaction(firestore, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error('User profile not found.');
            }
            const userData = userDoc.data();

            const economySettingsDoc = await transaction.get(economySettingsRef);
            const economySettings = economySettingsDoc.data() || {};
            const pointsForPost = input.type === 'video' ? (economySettings.pointsForVideoPost || 0) : 0;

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

            if (pointsForPost > 0) {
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
                    description: `Created a ${input.type} post`,
                    timestamp: serverTimestamp(),
                });
            }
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

export async function viewChildActivityAction(childId: string) {
    const parentId = await getUserIdFromSession();
    if (!parentId) {
        return { success: false, error: 'You must be logged in to view activity.' };
    }

    // In a real app, you would verify parent-child relationship here

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const transactionsRef = collection(firestore, 'users', childId, 'transactions');
        const q = query(transactionsRef, orderBy('timestamp', 'desc'), limit(5));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { success: true, message: "No recent activity found for this child." };
        }

        const activities = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return `${data.type === 'earn' ? '+' : '-'}${data.amount} coins: ${data.description}`;
        });
        
        return { success: true, message: `Recent Activity:\n- ${activities.join('\n- ')}`};

    } catch (error: any) {
        console.error("Error viewing child activity:", error);
        return { success: false, error: 'Could not fetch child activity.' };
    }
}


export async function getAllUsersAction() {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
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

export async function deactivateUserAction(userId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        await updateDoc(userRef, { active: false });
        return { success: true };
    } catch (error: any) {
        console.error("Error deactivating user:", error);
        return { success: false, error: 'Could not deactivate user.' };
    }
}

export async function activateUserAction(userId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        await updateDoc(userRef, { active: true });
        return { success: true };
    } catch (error: any) {
        console.error("Error activating user:", error);
        return { success: false, error: 'Could not activate user.' };
    }
}


export async function getAllPartnersAction() {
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

export async function approvePartnerAction(partnerId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const partnerRef = doc(firestore, 'partners', partnerId);
        await updateDoc(partnerRef, { status: 'active' });
        return { success: true };
    } catch (error: any) {
        console.error("Error approving partner:", error);
        return { success: false, error: 'Could not approve partner.' };
    }
}

export async function deactivatePartnerAction(partnerId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const partnerRef = doc(firestore, 'partners', partnerId);
        await updateDoc(partnerRef, { status: 'inactive' });
        return { success: true };
    } catch (error: any) {
        console.error("Error deactivating partner:", error);
        return { success: false, error: 'Could not deactivate partner.' };
    }
}


export type EconomySettings = {
    pointsForCreatingEvent: number;
    pointsForJoiningEvent: number;
    pointsForAskingQuestion: number;
    pointsForAnsweringQuestion: number;
    pointsForVideoPost: number;
    pointsForCreatingQuiz: number;
    rewardForGameWin: number;
    costForGamePlay: number;
    costForAITask: number;
    costForAIFeed: number;
    costForAIRecommendations: number;
    costForAITranslation: number;
}

export async function getEconomySettingsAction() {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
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
            return { success: true, data: {
                pointsForCreatingEvent: 0,
                pointsForJoiningEvent: 0,
                pointsForAskingQuestion: 0,
                pointsForAnsweringQuestion: 0,
                pointsForVideoPost: 0,
                pointsForCreatingQuiz: 0,
                rewardForGameWin: 0,
                costForGamePlay: 0,
                costForAITask: 0,
                costForAIFeed: 0,
                costForAIRecommendations: 0,
                costForAITranslation: 0,
            } };
        }
    } catch (error: any) {
        console.error('Error getting economy settings:', error);
        return { success: false, error: 'Failed to fetch economy settings.' };
    }
}

export async function updateEconomySettingsAction(settings: EconomySettings) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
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

export async function awardDailySessionPointsAction() {
    const userId = await getUserIdFromSession();
    if (!userId) {
        return { success: false, error: 'User not authenticated.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        const economySettingsRef = doc(firestore, 'app-settings', 'economy');
        let pointsAwarded = 0;

        await runTransaction(firestore, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error('User not found.');
            }
            // Add check for whether user has already received points today

            const economySettingsDoc = await transaction.get(economySettingsRef);
            const economySettings = economySettingsDoc.data() || {};
            const pointsForDailySession = economySettings.rewardForGameWin || 0;
            pointsAwarded = pointsForDailySession;

            if (pointsAwarded > 0) {
                const userData = userDoc.data();
                const newWalletBalance = (userData.wallet || 0) + pointsForDailySession;
                const newKnowledgePoints = (userData.knowledgePoints || 0) + pointsForDailySession;

                transaction.update(userRef, {
                    wallet: newWalletBalance,
                    knowledgePoints: newKnowledgePoints,
                });

                const newTransactionRef = doc(collection(userRef, 'transactions'));
                transaction.set(newTransactionRef, {
                    id: newTransactionRef.id,
                    userId,
                    amount: pointsForDailySession,
                    type: 'earn',
                    description: 'Daily Session Bonus',
                    timestamp: serverTimestamp(),
                });
            }
        });

        return { success: true, pointsAwarded };

    } catch (error: any) {
        console.error('Error awarding daily session points:', error);
        return { success: false, error: 'An error occurred while awarding points.' };
    }
}

export async function getContestsAction() {
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const contestsRef = collection(firestore, 'contests');
        const q = query(contestsRef, orderBy('startDate', 'desc'));
        const querySnapshot = await getDocs(q);
        const contests = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                ...data,
                id: doc.id,
                // Ensure Timestamps are converted to strings safely
                startDate: data.startDate?.toDate ? data.startDate.toDate().toISOString() : new Date().toISOString(),
                endDate: data.endDate?.toDate ? data.endDate.toDate().toISOString() : new Date().toISOString(),
            }
        });
        return { success: true, data: contests };
    } catch (error: any) {
        console.error("Error getting contests:", error);
        return { success: false, error: 'Could not fetch contests.' };
    }
}

type ContestInput = {
    id?: string;
    title: string;
    description: string;
    status: 'upcoming' | 'live' | 'finished';
    startDate: string;
    endDate: string;
    entryFee?: number;
    prize?: string;
}

export async function saveContestAction(contest: ContestInput) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const { id, ...contestData } = contest;
        
        const dataToSave = {
            ...contestData,
            startDate: new Date(contest.startDate),
            endDate: new Date(contest.endDate),
        };

        if (id) {
            const contestRef = doc(firestore, 'contests', id);
            await setDoc(contestRef, dataToSave, { merge: true });
            return { success: true, data: { ...dataToSave, id } };
        } else {
            const newContestRef = await addDoc(collection(firestore, 'contests'), dataToSave);
            return { success: true, data: { ...dataToSave, id: newContestRef.id } };
        }
    } catch (error: any) {
        console.error("Error saving contest:", error);
        return { success: false, error: "Failed to save the contest." };
    }
}

export async function deleteContestAction(contestId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const contestRef = doc(firestore, 'contests', contestId);
        await deleteDoc(contestRef);
        return { success: true };
    } catch (error: any) {
        console.error("Error deleting contest:", error);
        return { success: false, error: "Failed to delete the contest." };
    }
}

// Student Subscription Plans
export async function getSubscriptionPlansAction() {
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const plansCollectionRef = collection(firestore, 'app-settings', 'subscriptionPlans');
        const snapshot = await getDocs(plansCollectionRef);
        const plans = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: plans };
    } catch (error: any) {
        console.error("Error getting subscription plans:", error);
        return { success: false, error: 'Failed to fetch subscription plans.' };
    }
}


export async function saveSubscriptionPlanAction(plan: { id?: string, name: string, price: number, features: string[] }) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const { id, ...planData } = plan;
        const collectionRef = collection(firestore, 'app-settings', 'subscriptionPlans');
        if (id) {
            await setDoc(doc(collectionRef, id), planData, { merge: true });
            return { success: true, data: { ...planData, id } };
        } else {
            const newDocRef = await addDoc(collectionRef, planData);
            return { success: true, data: { ...planData, id: newDocRef.id } };
        }
    } catch (error: any) { return { success: false, error: 'Failed to save subscription plan.' }; }
}

export async function deleteSubscriptionPlanAction(planId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        await deleteDoc(doc(firestore, 'app-settings', 'subscriptionPlans', planId));
        return { success: true };
    } catch (error: any) { return { success: false, error: 'Failed to delete subscription plan.' }; }
}

// Partner Subscription Plans
export async function getPartnerSubscriptionPlansAction() {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const plansCollectionRef = collection(firestore, 'app-settings', 'partnerSubscriptionPlans');
        const snapshot = await getDocs(plansCollectionRef);
        const plans = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: plans };
    } catch (error: any) { return { success: false, error: 'Failed to fetch partner subscription plans.' }; }
}

export async function savePartnerSubscriptionPlanAction(plan: { id?: string, name: string, price: number, features: string[] }) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const { id, ...planData } = plan;
        const collectionRef = collection(firestore, 'app-settings', 'partnerSubscriptionPlans');
        if (id) {
            await setDoc(doc(collectionRef, id), planData, { merge: true });
            return { success: true, data: { ...planData, id } };
        } else {
            const newDocRef = await addDoc(collectionRef, planData);
            return { success: true, data: { ...planData, id: newDocRef.id } };
        }
    } catch (error: any) { return { success: false, error: 'Failed to save partner subscription plan.' }; }
}

export async function deletePartnerSubscriptionPlanAction(planId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        await deleteDoc(doc(firestore, 'app-settings', 'partnerSubscriptionPlans', planId));
        return { success: true };
    } catch (error: any) { return { success: false, error: 'Failed to delete partner subscription plan.' }; }
}


// Coin Bundles
export async function getCoinBundlesAction() {
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const bundlesCollectionRef = collection(firestore, 'app-settings', 'coinBundles');
        const snapshot = await getDocs(bundlesCollectionRef);
        const bundles = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: bundles };
    } catch (error: any) {
        console.error("Error getting coin bundles:", error);
        return { success: false, error: 'Failed to fetch coin bundles.' };
    }
}


export async function saveCoinBundleAction(bundle: { id?: string, coins: number, price: number }) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const { id, ...bundleData } = bundle;
        const collectionRef = collection(firestore, 'app-settings', 'coinBundles');
        if (id) {
            await setDoc(doc(collectionRef, id), bundleData, { merge: true });
            return { success: true, data: { ...bundleData, id } };
        } else {
            const newDocRef = await addDoc(collectionRef, bundleData);
            return { success: true, data: { ...bundleData, id: newDocRef.id } };
        }
    } catch (error: any) { return { success: false, error: 'Failed to save coin bundle.' }; }
}

export async function deleteCoinBundleAction(bundleId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) return { success: false, error: 'Unauthorized access.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        await deleteDoc(doc(firestore, 'app-settings', 'coinBundles', bundleId));
        return { success: true };
    } catch (error: any) { return { success: false, error: 'Failed to delete coin bundle.' }; }
}

export async function toggleFollowAction(targetUserId: string, isFollowing: boolean) {
    const currentUserId = await getUserIdFromSession();
    if (!currentUserId) {
        return { success: false, error: 'User not authenticated.' };
    }
    if (currentUserId === targetUserId) {
        return { success: false, error: 'You cannot follow yourself.' };
    }

    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const currentUserRef = doc(firestore, 'users', currentUserId);
        const targetUserRef = doc(firestore, 'users', targetUserId);
        const batch = writeBatch(firestore);

        if (isFollowing) {
            // Unfollow
            batch.update(currentUserRef, { following: arrayRemove(targetUserId) });
            batch.update(targetUserRef, { followers: arrayRemove(currentUserId) });
        } else {
            // Follow
            batch.update(currentUserRef, { following: arrayUnion(targetUserId) });
            batch.update(targetUserRef, { followers: arrayUnion(currentUserId) });
        }
        await batch.commit();
        return { success: true };
    } catch (error: any) {
        console.error('Error toggling follow:', error);
        return { success: false, error: 'An error occurred.' };
    }
}

export async function getCoursesAction() {
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const coursesRef = collection(firestore, 'courses');
        const q = query(coursesRef, orderBy('title'));
        const querySnapshot = await getDocs(q);
        const courses = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                ...data,
                id: doc.id,
            }
        });
        return { success: true, data: courses };
    } catch (error: any) {
        console.error("Error getting courses:", error);
        return { success: false, error: 'Could not fetch courses.' };
    }
}
    
export async function getUserPostsAction(userId: string) {
    if (!userId) return { success: false, error: 'User not specified.' };
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const postsRef = collection(firestore, 'posts');
        const q = query(postsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const posts = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                ...data,
                id: doc.id,
                createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
            }
        });
        return { success: true, data: posts };
    } catch(e: any) {
        console.error("Error getting user posts:", e);
        return { success: false, error: 'Could not fetch posts.' };
    }
}

export async function getReportedPostsAction() {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const postsRef = collection(firestore, 'posts');
        const q = query(postsRef, where('reportCount', '>', 0), orderBy('reportCount', 'desc'));
        const querySnapshot = await getDocs(q);
        const posts = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: posts };
    } catch (error: any) {
        console.error("Error getting reported posts:", error);
        return { success: false, error: 'Could not fetch reported posts.' };
    }
}

export async function dismissReportAction(postId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const postRef = doc(firestore, 'posts', postId);
        await updateDoc(postRef, { reportCount: 0 });
        return { success: true };
    } catch (error: any) {
        console.error("Error dismissing report:", error);
        return { success: false, error: 'Could not dismiss report.' };
    }
}

export async function deletePostAsAdminAction(postId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const postRef = doc(firestore, 'posts', postId);
        await deleteDoc(postRef);
        return { success: true };
    } catch (error: any) {
        console.error("Error deleting post:", error);
        return { success: false, error: 'Could not delete post.' };
    }
}

export async function getPendingKycUsersAction() {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, where('kycStatus', '==', 'pending'));
        const querySnapshot = await getDocs(q);
        const users = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return { success: true, data: users };
    } catch (error: any) {
        console.error("Error getting pending KYC users:", error);
        return { success: false, error: 'Could not fetch users.' };
    }
}

export async function approveKycAction(userId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        await updateDoc(userRef, { kycStatus: 'verified' });
        return { success: true };
    } catch (error: any) {
        console.error("Error approving KYC:", error);
        return { success: false, error: 'Could not approve KYC.' };
    }
}

export async function rejectKycAction(userId: string) {
    const adminId = await getUserIdFromSession();
    if (!adminId) {
        return { success: false, error: 'Unauthorized access.' };
    }
    
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        await updateDoc(userRef, { kycStatus: 'rejected' });
        return { success: true };
    } catch (error: any) {
        console.error("Error rejecting KYC:", error);
        return { success: false, error: 'Could not reject KYC.' };
    }
}

export async function findUserByIdAction(userId: string) {
    if (!userId) return null;
    try {
        const { firestore } = getSdks(initializeFirebaseAdmin().app);
        const userRef = doc(firestore, 'users', userId);
        const userSnap = await getDoc(userRef);
        return userSnap.exists() ? { ...userSnap.data(), id: userSnap.id } : null;
    } catch (error) {
        console.error("Error finding user by ID:", error);
        return null;
    }
}
    
