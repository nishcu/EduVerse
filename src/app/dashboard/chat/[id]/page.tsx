
'use client';
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { useUser } from "@/firebase";
import { useMemo } from "react";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";

export default function IndividualChatPage({ params }: { params: { id: string } }) {
  const { user } = useUser();
  const firestore = useFirestore();

  const chatRef = useMemo(() => {
    if (!firestore || !params.id) return null;
    return doc(firestore, "chats", params.id);
  }, [firestore, params.id]);

  if (!user) {
    return <div>Loading user...</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <ChatMessages chatRef={chatRef} currentUser={user} />
      <ChatInput chatRef={chatRef} currentUser={user} />
    </div>
  );
}

    