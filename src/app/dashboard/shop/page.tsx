
'use client';

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { ProductCard } from '@/components/shop/product-card';
import { SellItemDialog } from '@/components/shop/sell-item-dialog';
import type { Product } from '@/components/shop/product-card';

const mockProducts: Product[] = [
  {
    id: 'item_1',
    name: 'Cosmic Avatar Background',
    description: 'A swirling galaxy background for your profile avatar.',
    price: 250,
    imageUrl: 'https://picsum.photos/seed/item1/400/300',
    sellerId: 'user_2',
    sellerHandle: 'evelyn_astro',
  },
  {
    id: 'item_2',
    name: 'Golden Crown Profile Badge',
    description: 'Show off your achievements with this shiny golden crown.',
    price: 500,
    imageUrl: 'https://picsum.photos/seed/item2/400/300',
    sellerId: 'user_3',
    sellerHandle: 'code_queen',
  },
  {
    id: 'item_3',
    name: 'Gladiator Helmet Avatar Prop',
    description: 'A cool helmet for your avatar, inspired by Roman history.',
    price: 150,
    imageUrl: 'https://picsum.photos/seed/item3/400/300',
    sellerId: 'user_1', // This item is owned by the current mock user
    sellerHandle: 'alex_learner',
  },
  {
    id: 'item_4',
    name: 'Vintage Quill Pen Icon',
    description: 'A classic quill pen for your profile, perfect for writers.',
    price: 100,
    imageUrl: 'https://picsum.photos/seed/item4/400/300',
    sellerId: 'user_4',
    sellerHandle: 'jg_writes',
  },
];


// This would come from your auth context in a real app
const MOCK_CURRENT_USER_ID = 'user_1';

export default function ShopPage() {
  const [products, setProducts] = useState(mockProducts);

  const handleItemSold = (item: Product) => {
    // In a real app, you'd get the new item from the server response
    setProducts(prev => [item, ...prev]);
  }
  
  const handleItemUpdated = (item: Product) => {
    setProducts(prev => prev.map(p => p.id === item.id ? item : p));
  }

  const handleItemDeleted = (itemId: string) => {
    setProducts(prev => prev.filter(p => p.id !== itemId));
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShoppingCart className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Shop</h1>
            <p className="text-muted-foreground">
              Browse and buy items from other users.
            </p>
          </div>
        </div>
        <SellItemDialog onSave={handleItemSold} />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            isOwner={product.sellerId === MOCK_CURRENT_USER_ID}
            onItemUpdated={handleItemUpdated}
            onItemDeleted={handleItemDeleted}
          />
        ))}
      </div>
    </div>
  );
}
