
"use server";

import { generateCreativeTasks, type GenerateCreativeTasksInput } from "@/ai/flows/generate-creative-tasks";
import { collection, getDocs, query, where, limit, addDoc, serverTimestamp, runTransaction, doc, setDoc } from "firebase/firestore";
import { getSdks } from "@/firebase/server-sdk";
import { initializeFirebaseAdmin } from "@/firebase/server-sdk";
import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";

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
        
        const userRef = doc(firestore, 'users', userId);
        const postsRef = collection(firestore, 'posts');
        const transactionsRef = collection(userRef, 'transactions');
        
        const newPostRef = doc(postsRef); // Create a reference for the new post
        const newTransactionRef = doc(transactionsRef); // Create a reference for the new transaction

        await runTransaction(firestore, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error('User profile not found.');
            }
            const userData = userDoc.data();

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
            const pointsForPost = 20;
            const newWalletBalance = (userData.wallet || 0) + pointsForPost;
            const newKnowledgePoints = (userData.knowledgePoints || 0) + pointsForPost;

            transaction.update(userRef, {
                wallet: newWalletBalance,
                knowledgePoints: newKnowledgePoints,
            });
            
            // Create a record of the transaction
            transaction.set(newTransactionRef, {
                userId,
                amount: pointsForPost,
                type: 'earn',
                description: 'Created a new post',
                timestamp: serverTimestamp(),
            });
        });

        return { success: true, data: { id: newPostRef.id } };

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
