
'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '../ui/button';
import { PlusCircle } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { User } from 'firebase/auth';
import { collection, query, where } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { createChat } from '@/lib/chats';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface NewChatDialogProps {
    currentUser: User;
}

export function NewChatDialog({ currentUser }: NewChatDialogProps) {
    const firestore = useFirestore();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const usersQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, "users"), where("id", "!=", currentUser.uid));
    }, [firestore, currentUser.uid]);

    const { data: users } = useCollection(usersQuery);

    const handleStartChat = async (user: any) => {
        if (!firestore) return;
        const chatId = await createChat(firestore, currentUser, user);
        setIsOpen(false);
        router.push(`/dashboard/chat/${chatId}`);
    };

    return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className='w-full justify-start'>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Chat
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start a new chat</DialogTitle>
          <DialogDescription>
            Select a user to start a conversation with.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[400px] overflow-y-auto">
            <ul>
                {users?.map(user => (
                    <li key={user.id} onClick={() => handleStartChat(user)} className="p-2 hover:bg-secondary rounded-md cursor-pointer flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatarUrl} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className='font-semibold'>{user.name}</p>
                            <p className='text-sm text-muted-foreground'>@{user.handle}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}

    