
'use client';

import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Send } from "lucide-react";
import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { DocumentReference, Firestore } from "firebase/firestore";
import { User } from "firebase/auth";
import { useFirestore } from "@/firebase";

interface ChatInputProps {
  chatRef: DocumentReference | null;
  currentUser: User;
}

export function ChatInput({ chatRef, currentUser }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const firestore = useFirestore();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !chatRef || !firestore) return;

    const messagesCol = collection(firestore, 'chats', chatRef.id, 'messages');
    
    await addDoc(messagesCol, {
        chatId: chatRef.id,
        senderId: currentUser.uid,
        text: message,
        timestamp: serverTimestamp(),
    });

    await updateDoc(chatRef, {
        lastMessage: message,
        lastSenderId: currentUser.uid,
        lastTimestamp: serverTimestamp(),
    });

    setMessage('');
  };

  return (
    <div className="p-4 border-t border-border">
      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <Input 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..." 
        />
        <Button type="submit" size="icon" disabled={!message.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}

    