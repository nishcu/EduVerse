
'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Coins, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { SellItemDialog } from './sell-item-dialog';
import { DeleteItemDialog } from './delete-item-dialog';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  sellerId: string;
  sellerHandle: string;
};

interface ProductCardProps {
  product: Product;
  isOwner: boolean;
  onItemUpdated: (item: Product) => void;
  onItemDeleted: (itemId: string) => void;
}

export function ProductCard({ product, isOwner, onItemUpdated, onItemDeleted }: ProductCardProps) {
  const { toast } = useToast();

  const handleBuy = () => {
    // In a real app, this would call a server action to process the purchase
    toast({
      title: 'Purchase Successful!',
      description: `You bought "${product.name}" for ${product.price} coins.`,
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg transition-transform hover:scale-105">
      <CardContent className="p-0">
        <div className="aspect-video relative">
            <Image src={product.imageUrl} alt={product.name} layout="fill" objectFit="cover" />
        </div>
      </CardContent>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription className='text-xs'>Sold by @{product.sellerHandle}</CardDescription>
        <p className="text-sm text-muted-foreground pt-2 h-16">{product.description}</p>
      </CardHeader>
      <CardFooter className="mt-auto flex items-center justify-between bg-secondary/50 p-4">
        <div className="flex items-center gap-2 font-bold text-lg text-amber-600">
          <Coins className="h-5 w-5" />
          {product.price}
        </div>
        {isOwner ? (
          <div className="flex items-center gap-2">
            <SellItemDialog
              product={product}
              onSave={onItemUpdated}
              trigger={
                <Button variant="outline" size="sm">
                  <Edit className="mr-2 h-4 w-4" /> Edit
                </Button>
              }
            />
            <DeleteItemDialog 
                onDelete={() => onItemDeleted(product.id)}
                trigger={
                    <Button variant="destructive" size="sm">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                }
            />
          </div>
        ) : (
          <Button onClick={handleBuy}>Buy Now</Button>
        )}
      </CardFooter>
    </Card>
  );
}
