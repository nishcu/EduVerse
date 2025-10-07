
'use client';

import { useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, DocumentReference } from "firebase/firestore";
import { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useEffect, useRef } from "react";

interface ChatMessagesProps {
  chatRef: DocumentReference | null;
  currentUser: User;
}

export function ChatMessages({ chatRef, currentUser }: ChatMessagesProps) {
  const messagesQuery = useMemoFirebase(() => {
    if (!chatRef) return null;
    return query(collection(chatRef, "messages"), orderBy("timestamp", "asc"));
  }, [chatRef]);

  const { data: messages, isLoading } = useCollection(messagesQuery);
  const { data: chat } = useDoc(chatRef);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getSenderInfo = (senderId: string) => {
    return chat?.participantInfo.find((p: any) => p.userId === senderId);
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
            {isLoading && <p>Loading messages...</p>}
            {messages?.map(message => {
                const isCurrentUser = message.senderId === currentUser.uid;
                const sender = getSenderInfo(message.senderId);
                return (
                    <div key={message.id} className={cn("flex items-end gap-2", isCurrentUser && "justify-end")}>
                        {!isCurrentUser && (
                             <Avatar className="h-8 w-8">
                                <AvatarImage src={sender?.avatarUrl} />
                                <AvatarFallback>{sender?.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn("rounded-lg p-3 max-w-xs lg:max-w-md", 
                            isCurrentUser ? "bg-primary text-primary-foreground" : "bg-secondary"
                        )}>
                            <p className="text-sm">{message.text}</p>
                        </div>
                    </div>
                )
            })}
             <div ref={messagesEndRef} />
        </div>
    </div>
  );
}

    