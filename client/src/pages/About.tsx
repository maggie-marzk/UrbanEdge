import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer, { CartItemData } from "@/components/CartDrawer";
import navyCoat from "@assets/generated_images/Navy_coat_product_8982b4ff.png";

interface AboutProps {
  cartItems: CartItemData[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function About({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: AboutProps) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-normal mb-4" data-testid="text-page-title">
              About Urban Edge
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Contemporary fashion rooted in timeless design principles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
            <div className="aspect-square bg-muted rounded-md overflow-hidden">
              <img
                src={navyCoat}
                alt="Urban Edge Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-normal" data-testid="text-section-title">
                Our Philosophy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Urban Edge was founded on the belief that fashion should be both timeless and contemporary. 
                We create pieces that transcend seasonal trends, focusing instead on enduring style and 
                exceptional quality.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each garment in our collection is carefully considered, from the initial design concept 
                to the final stitch. We work with premium materials and skilled artisans to ensure every 
                piece meets our exacting standards.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <div className="text-center p-8">
              <h3 className="text-xl font-medium mb-4" data-testid="text-value-quality">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the finest materials and construction methods
              </p>
            </div>
            <div className="text-center p-8">
              <h3 className="text-xl font-medium mb-4" data-testid="text-value-timeless">Timeless Design</h3>
              <p className="text-muted-foreground">
                Pieces that remain relevant season after season
              </p>
            </div>
            <div className="text-center p-8">
              <h3 className="text-xl font-medium mb-4" data-testid="text-value-craftsmanship">Expert Craftsmanship</h3>
              <p className="text-muted-foreground">
                Meticulous attention to every detail
              </p>
            </div>
          </div>

          <div className="bg-card p-12 md:p-16 rounded-md text-center">
            <h2 className="text-3xl font-serif font-normal mb-6" data-testid="text-cta-title">
              Experience the Difference
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Visit our showroom or explore our collections online to discover the Urban Edge aesthetic
            </p>
          </div>
        </div>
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
