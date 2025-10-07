
"use server";

import { generateCreativeTasks, type GenerateCreativeTasksInput } from "@/ai/flows/generate-creative-tasks";
import { collection, getDocs, query, where, limit } from "firebase/firestore";
import { getSdks } from "@/firebase/server-sdk";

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
