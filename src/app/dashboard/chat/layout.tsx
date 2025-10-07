
'use client';
import { ChatList } from "@/components/chat/chat-list";
import { useUser } from "@/firebase";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useUser();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-[300px_1fr] h-[calc(100vh-theme(spacing.16))]">
      <div className="border-r border-border">
        <ChatList currentUser={user} />
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}

    