
"use server";

import { generateCreativeTasks, type GenerateCreativeTasksInput } from "@/ai/flows/generate-creative-tasks";
import { collection, getDocs, query, where, limit, addDoc, serverTimestamp } from "firebase/firestore";
import { getSdks } from "@/firebase/server-sdk";
import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";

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
        const { firestore } = getSdks();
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
    try {
        const { firestore } = getSdks();
        const cookieStore = cookies();
        const idToken = cookieStore.get('firebaseIdToken')?.value;

        if (!idToken) {
            return { success: false, error: 'User not authenticated.' };
        }
        
        const decodedToken = await getAuth().verifyIdToken(idToken);
        const userId = decodedToken.uid;
        
        // Fetch user profile to get author details
        const userDoc = await firestore.collection('users').doc(userId).get();
        if (!userDoc.exists) {
            return { success: false, error: 'User profile not found.' };
        }
        const userData = userDoc.data();

        const postData = {
            ...input,
            userId: userId,
            authorName: userData?.name || 'Anonymous',
            authorHandle: userData?.handle || 'anonymous',
            authorAvatarUrl: userData?.avatarUrl || '',
            createdAt: serverTimestamp(),
            likes: 0,
            comments: [],
            reportCount: 0,
        };

        const docRef = await addDoc(collection(firestore, 'posts'), postData);

        return { success: true, data: { id: docRef.id, ...postData } };

    } catch (error) {
        console.error('Error creating post:', error);
        return { success: false, error: 'An error occurred while creating the post.' };
    }
}
