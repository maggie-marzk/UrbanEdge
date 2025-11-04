import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer, { CartItemData } from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import { allProducts } from "@/lib/products";
import type { Product } from "@shared/schema";

import navyCoat from "@assets/generated_images/Navy_coat_product_8982b4ff.png";
import beigeSweater from "@assets/generated_images/Beige_sweater_product_50aadc40.png";
import greyTrousers from "@assets/generated_images/Grey_trousers_product_81a374f6.png";

interface HomeProps {
  cartItems: CartItemData[];
  onAddToCart: (item: CartItemData) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function Home({ cartItems, onAddToCart, onUpdateQuantity, onRemoveItem, onCheckout }: HomeProps) {
  const [, navigate] = useLocation();
  const [cartOpen, setCartOpen] = useState(false);

  const featuredProducts = allProducts.slice(0, 8);

  const mockCategories = [
    { id: '1', name: 'Outerwear', image: navyCoat },
    { id: '2', name: 'Knitwear', image: beigeSweater },
    { id: '3', name: 'Tailoring', image: greyTrousers },
  ];

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
      
      <main className="flex-1">
        <Hero />
        
        <CategorySection
          categories={mockCategories}
          onCategoryClick={() => navigate('/shop')}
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
            <ProductGrid products={featuredProducts} onProductClick={handleProductClick} />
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
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
        onCheckout={onCheckout}
      />
    </div>
  );
}
