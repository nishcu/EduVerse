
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
import { Loader2, PlusCircle, Search } from 'lucide-react';
import { useFirestore } from '@/firebase';
import { User } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { createChat } from '@/lib/chats';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '../ui/input';
import { findUserByHandleAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface NewChatDialogProps {
    currentUser: User;
}

export function NewChatDialog({ currentUser }: NewChatDialogProps) {
    const firestore = useFirestore();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim().length < 3) {
            toast({
                variant: 'destructive',
                title: 'Search term too short',
                description: 'Please enter at least 3 characters.',
            });
            return;
        }
        setIsLoading(true);
        setSearchResults([]);
        const result = await findUserByHandleAction(searchTerm.trim());
        if (result.success && result.data.id !== currentUser.uid) {
            setSearchResults([result.data]);
        } else if(result.error) {
           toast({
                variant: 'destructive',
                title: 'Search Failed',
                description: result.error,
            });
        }
        setIsLoading(false);
    };

    const handleStartChat = async (user: any) => {
        if (!firestore) return;
        const chatId = await createChat(firestore, currentUser, user);
        setIsOpen(false);
        setSearchTerm('');
        setSearchResults([]);
        router.push(`/dashboard/chat/${chatId}`);
    };

    return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
            setSearchTerm('');
            setSearchResults([]);
        }
    }}>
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
            Search for a user by their handle to start a conversation.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSearch} className="flex items-center gap-2">
            <Input 
                placeholder="Search by handle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
        </form>

        <div className="max-h-[400px] overflow-y-auto">
            <ul>
                {searchResults.map(user => (
                    <li key={user.id} onClick={() => handleStartChat(user)} className="p-2 hover:bg-secondary rounded-md cursor-pointer flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatarUrl} />
                            <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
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
