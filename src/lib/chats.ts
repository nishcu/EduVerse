
import { addDoc, collection, doc, getDocs, query, serverTimestamp, where, writeBatch, type Firestore } from "firebase/firestore";
import type { User } from "firebase/auth";

export async function createChat(firestore: Firestore, currentUser: User, otherUser: any) {
    const chatsRef = collection(firestore, 'chats');

    // Check if a chat already exists
    const q = query(chatsRef, 
        where('participants', 'array-contains-all', [currentUser.uid, otherUser.id]),
    );

    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        // Chat already exists, return existing chat ID
        const chatDoc = querySnapshot.docs.find(doc => doc.data().participants.length === 2);
        if (chatDoc) {
            return chatDoc.id;
        }
    }

    // Chat doesn't exist, create a new one
    const newChatRef = await addDoc(chatsRef, {
        participants: [currentUser.uid, otherUser.id],
        participantInfo: [
            { userId: currentUser.uid, name: currentUser.displayName || "Me", avatarUrl: currentUser.photoURL || '' },
            { userId: otherUser.id, name: otherUser.name, avatarUrl: otherUser.avatarUrl || '' },
        ],
        lastMessage: "Chat created",
        lastSenderId: "",
        lastTimestamp: serverTimestamp(),
        unreadCounts: {
            [currentUser.uid]: 0,
            [otherUser.id]: 0,
        }
    });

    return newChatRef.id;
}

    