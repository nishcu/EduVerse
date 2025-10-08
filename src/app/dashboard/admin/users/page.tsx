'use client';

import { useState, useEffect } from 'react';
import { getAllUsersAction, activateUserAction, deactivateUserAction } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MoreHorizontal, Users, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// This would come from your data model
type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'parent';
  knowledgePoints: number;
  wallet: number;
  active: boolean;
};

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchUsers() {
      const result = await getAllUsersAction();
      if (result.success) {
        setUsers(result.data);
      } else {
        toast({ variant: 'destructive', title: "Error", description: result.error });
      }
      setLoading(false);
    }
    fetchUsers();
  }, [toast]);
  
  const handleDeactivate = async (userId: string) => {
    const result = await deactivateUserAction(userId);
    if(result.success) {
        toast({ variant: 'destructive', title: 'User Deactivated', description: `User has been deactivated.` });
        setUsers(users.map(u => u.id === userId ? {...u, active: false} : u));
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  }
  
  const handleActivate = async (userId: string) => {
    const result = await activateUserAction(userId);
     if(result.success) {
        toast({ title: 'User Activated', description: `User has been activated.` });
        setUsers(users.map(u => u.id === userId ? {...u, active: true} : u));
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
  }

  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <Users className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold">User Management</h1>
          <p className="text-muted-foreground">View, manage, and take action on user accounts.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>A list of all users in the system including students and parents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Knowledge Points</TableHead>
                <TableHead>Wallet</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && <TableRow><TableCell colSpan={7} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></TableCell></TableRow>}
              {!loading && users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell className='capitalize'>{user.role}</TableCell>
                  <TableCell>{user.knowledgePoints?.toLocaleString() || 0}</TableCell>
                  <TableCell>{user.wallet?.toLocaleString() || 0}</TableCell>
                  <TableCell>
                    <Badge variant={user.active ? 'default' : 'destructive'}>
                      {user.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Activity</DropdownMenuItem>
                        <DropdownMenuItem>Edit User</DropdownMenuItem>
                        <DropdownMenuSeparator />
                         {user.active ? (
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeactivate(user.id)}>
                                Deactivate User
                            </DropdownMenuItem>
                         ) : (
                            <DropdownMenuItem className="text-green-600" onClick={() => handleActivate(user.id)}>
                                Activate User
                            </DropdownMenuItem>
                         )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
               {!loading && users.length === 0 && (
                <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">No users found.</TableCell>
                </TableRow>
               )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
