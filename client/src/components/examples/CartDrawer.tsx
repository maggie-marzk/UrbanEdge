import { useState } from 'react';
import CartDrawer, { CartItemData } from '../CartDrawer';
import { Button } from '@/components/ui/button';
import blackTee from '@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png';
import beigeSweater from '@assets/generated_images/Beige_sweater_product_50aadc40.png';

export default function CartDrawerExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState<CartItemData[]>([
    {
      id: '1',
      productId: 'p1',
      name: 'Essential Black Tee',
      price: '85.00',
      size: 'M',
      quantity: 2,
      imageUrl: blackTee,
    },
    {
      id: '2',
      productId: 'p2',
      name: 'Cashmere Sweater',
      price: '245.00',
      size: 'L',
      quantity: 1,
      imageUrl: beigeSweater,
    },
  ]);

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setItems(items.map(item => item.id === itemId ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Cart</Button>
      <CartDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
