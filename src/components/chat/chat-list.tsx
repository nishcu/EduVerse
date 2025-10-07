
'use client';

import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { NewChatDialog } from "./new-chat-dialog";
import { Button } from "../ui/button";
import { PlusCircle } from "lucide-react";

interface ChatListProps {
  currentUser: User;
}

export function ChatList({ currentUser }: ChatListProps) {
    const firestore = useFirestore();
    const pathname = usePathname();

    const chatsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, "chats"), where("participants", "array-contains", currentUser.uid));
    }, [firestore, currentUser.uid]);

    const { data: chats, isLoading } = useCollection(chatsQuery);

    const getChatPartner = (chat: any) => {
        return chat.participantInfo.find((p: any) => p.userId !== currentUser.uid);
    }
    
  return (
    <div className="flex flex-col h-full">
        <div className="p-4 border-b border-border">
            <NewChatDialog currentUser={currentUser} />
        </div>
        <div className="flex-1 overflow-y-auto">
            {isLoading && <p className="p-4">Loading chats...</p>}
            <ul>
                {chats?.map(chat => {
                    const partner = getChatPartner(chat);
                    const lastMessageTimestamp = chat.lastTimestamp?.toDate();
                    return (
                        <li key={chat.id}>
                            <Link href={`/dashboard/chat/${chat.id}`}>
                                <div className={cn("p-4 border-b border-border hover:bg-secondary flex gap-3 items-start",
                                    pathname.includes(chat.id) && "bg-secondary"
                                )}>
                                    <Avatar>
                                        <AvatarImage src={partner.avatarUrl} />
                                        <AvatarFallback>{partner.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <span className="font-semibold">{partner.name}</span>
                                            {lastMessageTimestamp && <span className="text-xs text-muted-foreground">{formatDistanceToNow(lastMessageTimestamp, { addSuffix: true })}</span>}
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate">
                                            {chat.lastSenderId === currentUser.uid && "You: "}{chat.lastMessage}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </div>
    </div>
  );
}

    