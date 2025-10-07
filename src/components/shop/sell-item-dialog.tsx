
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { PlusCircle, Save } from 'lucide-react';
import type { Product } from './product-card';
import { useToast } from '@/hooks/use-toast';

const itemSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().int().positive('Price must be a positive number.'),
  imageUrl: z.string().url('Please enter a valid image URL.'),
});

type ItemFormValues = z.infer<typeof itemSchema>;

interface SellItemDialogProps {
  product?: Product;
  onSave: (item: Product) => void;
  trigger?: React.ReactNode;
}

export function SellItemDialog({ product, onSave, trigger }: SellItemDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
    },
  });

  useEffect(() => {
    if (product) {
      form.reset(product);
    } else {
      form.reset({ name: '', description: '', price: 0, imageUrl: '' });
    }
  }, [product, form]);

  const onSubmit: SubmitHandler<ItemFormValues> = (data) => {
    // In a real app, this would call a server action.
    // For now, we'll simulate it.
    const newItem: Product = {
      id: product?.id || `item_${Date.now()}`,
      sellerId: product?.sellerId || 'user_1', // Mock current user
      sellerHandle: product?.sellerHandle || 'alex_learner',
      ...data,
    };
    onSave(newItem);
    setOpen(false);
    toast({
      title: product ? 'Item Updated!' : 'Item Listed!',
      description: `"${newItem.name}" has been successfully ${product ? 'updated' : 'listed for sale'}.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Sell Item
            </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>{product ? 'Edit Item' : 'Sell a New Item'}</DialogTitle>
          <DialogDescription>
            {product ? 'Update the details of your item.' : 'Fill out the form below to list your item in the shop.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Cool Avatar Hat" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your item to potential buyers." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (in Knowledge Coins)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                {product ? 'Save Changes' : 'List Item'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

