
'use client';
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { useUser } from "@/firebase";
import { useMemo } from "react";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";
import { useParams } from "next/navigation";

export default function IndividualChatPage() {
  const params = useParams();
  const chatId = params.id as string;
  const { user } = useUser();
  const firestore = useFirestore();

  const chatRef = useMemo(() => {
    if (!firestore || !chatId) return null;
    return doc(firestore, "chats", chatId);
  }, [firestore, chatId]);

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
