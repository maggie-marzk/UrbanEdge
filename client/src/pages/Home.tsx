import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer, { CartItemData } from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import type { Product } from "@shared/schema";

import blackTee from "@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png";
import beigeSweater from "@assets/generated_images/Beige_sweater_product_50aadc40.png";
import navyCoat from "@assets/generated_images/Navy_coat_product_8982b4ff.png";
import whiteShirt from "@assets/generated_images/White_shirt_product_208aef11.png";
import greyTrousers from "@assets/generated_images/Grey_trousers_product_81a374f6.png";
import oliveBomber from "@assets/generated_images/Olive_bomber_jacket_39a2c951.png";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);

  // TODO: Remove mock data - replace with real product data from API
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Essential Black Tee',
      description: 'Premium organic cotton t-shirt with a relaxed fit',
      price: '85.00',
      category: 'Essentials',
      imageUrl: blackTee,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      id: '2',
      name: 'Cashmere Sweater',
      description: 'Luxurious cashmere blend crewneck sweater',
      price: '245.00',
      category: 'Knitwear',
      imageUrl: beigeSweater,
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: '3',
      name: 'Tailored Wool Coat',
      description: 'Premium wool blend overcoat with structured silhouette',
      price: '485.00',
      category: 'Outerwear',
      imageUrl: navyCoat,
      sizes: ['S', 'M', 'L'],
    },
    {
      id: '4',
      name: 'Linen Shirt',
      description: 'Breathable linen shirt perfect for layering',
      price: '125.00',
      category: 'Shirts',
      imageUrl: whiteShirt,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    {
      id: '5',
      name: 'Tailored Trousers',
      description: 'Classic tailored trousers in premium wool',
      price: '195.00',
      category: 'Tailoring',
      imageUrl: greyTrousers,
      sizes: ['28', '30', '32', '34', '36'],
    },
    {
      id: '6',
      name: 'Bomber Jacket',
      description: 'Contemporary bomber jacket with modern fit',
      price: '325.00',
      category: 'Outerwear',
      imageUrl: oliveBomber,
      sizes: ['S', 'M', 'L', 'XL'],
    },
  ];

  // TODO: Remove mock categories - replace with real category data
  const mockCategories = [
    { id: '1', name: 'Outerwear', image: navyCoat },
    { id: '2', name: 'Knitwear', image: beigeSweater },
    { id: '3', name: 'Tailoring', image: greyTrousers },
  ];

  const handleProductClick = (product: Product) => {
    console.log('Product clicked:', product.name);
    // TODO: Navigate to product detail page
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    // TODO: Update cart item quantity via API
    setCartItems(items => 
      items.map(item => item.id === itemId ? { ...item, quantity } : item)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    // TODO: Remove item from cart via API
    setCartItems(items => items.filter(item => item.id !== itemId));
  };

  const handleCheckout = () => {
    console.log('Proceeding to checkout');
    // TODO: Navigate to checkout page
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
      
      <main className="flex-1">
        <Hero />
        
        <CategorySection
          categories={mockCategories}
          onCategoryClick={(cat) => console.log('Category clicked:', cat.name)}
        />

        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-normal mb-4" data-testid="text-new-arrivals">
                New Arrivals
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our latest collection of contemporary pieces designed for the modern wardrobe
              </p>
            </div>
            <ProductGrid products={mockProducts} onProductClick={handleProductClick} />
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-3xl md:text-4xl font-serif font-normal mb-6" data-testid="text-about-title">
                  Crafted for the Contemporary
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Urban Edge represents a new era of considered design. Each piece in our collection 
                  is thoughtfully crafted to balance timeless aesthetics with modern functionality.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe in quality over quantity, creating garments that transcend seasonal trends 
                  and become essential components of your personal style.
                </p>
              </div>
              <div className="order-1 md:order-2 aspect-square bg-muted rounded-md overflow-hidden">
                <img
                  src={navyCoat}
                  alt="Urban Edge Craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
