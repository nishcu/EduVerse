
import { MessageSquare } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center">
        <div className="text-center">
            <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">Select a chat</h2>
            <p className="text-muted-foreground">Choose one of your existing conversations to start messaging.</p>
        </div>
    </div>
  )
}

    