
'use client';
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { useUser, useDoc } from "@/firebase";
import { useMemo } from "react";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase/provider";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, Video } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { usePresence } from "@/hooks/use-presence";
import { formatDistanceToNowStrict } from 'date-fns';

function ChatHeader({ chat }: { chat: any }) {
  const { user } = useUser();
  const router = useRouter();

  if (!chat) {
    return <div className="p-4 border-b h-[69px]">Loading...</div>;
  }
  
  const partner = chat.participantInfo.find((p: any) => p.userId !== user?.uid);
  const { isOnline, lastSeen } = usePresence(partner?.userId);

  return (
     <div className="p-2 border-b flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => router.push('/dashboard/chat')}>
            <ArrowLeft />
          </Button>
          <Avatar>
            <AvatarImage src={partner.avatarUrl} />
            <AvatarFallback>{partner.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold">{partner.name}</h2>
             <p className="text-xs text-muted-foreground">
                {isOnline ? <span className="text-green-500">Online</span> : (lastSeen ? `Last seen ${formatDistanceToNowStrict(new Date(lastSeen), { addSuffix: true })}` : 'Offline')}
             </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon"><Video /></Button>
            <Button variant="ghost" size="icon"><Phone /></Button>
        </div>
      </div>
  )
}

export default function IndividualChatPage() {
  const params = useParams();
  const chatId = params.id as string;
  const { user } = useUser();
  const firestore = useFirestore();

  const chatRef = useMemo(() => {
    if (!firestore || !chatId) return null;
    return doc(firestore, "chats", chatId);
  }, [firestore, chatId]);

  const { data: chat } = useDoc(chatRef);

  if (!user) {
    return <div>Loading user...</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <ChatHeader chat={chat} />
      <ChatMessages chatRef={chatRef} currentUser={user} />
      <ChatInput chatRef={chatRef} currentUser={user} />
    </div>
  );
}
