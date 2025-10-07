
'use client';
import { ChatList } from "@/components/chat/chat-list";
import { useUser } from "@/firebase";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useUser();
  const params = useParams();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] h-[calc(100vh-theme(spacing.16))]">
      <div className={cn("border-r border-border", params.id && "hidden md:block")}>
        <ChatList currentUser={user} />
      </div>
      <div className={cn(!params.id && "hidden md:block")}>
        {children}
      </div>
    </div>
  );
}
