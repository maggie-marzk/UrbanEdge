import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import CartDrawer, { CartItemData } from "@/components/CartDrawer";
import navyCoat from "@assets/generated_images/Navy_coat_product_8982b4ff.png";
import beigeSweater from "@assets/generated_images/Beige_sweater_product_50aadc40.png";
import greyTrousers from "@assets/generated_images/Grey_trousers_product_81a374f6.png";
import blackTee from "@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png";

interface CollectionsProps {
  cartItems: CartItemData[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function Collections({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: CollectionsProps) {
  const [, navigate] = useLocation();
  const [cartOpen, setCartOpen] = useState(false);

  const collections = [
    {
      id: 'fall-winter',
      name: 'Fall/Winter 2025',
      description: 'Refined pieces for the colder months',
      image: navyCoat,
    },
    {
      id: 'essentials',
      name: 'Essential Classics',
      description: 'Timeless staples for every wardrobe',
      image: blackTee,
    },
    {
      id: 'knitwear',
      name: 'Luxe Knitwear',
      description: 'Premium knits in sophisticated tones',
      image: beigeSweater,
    },
    {
      id: 'tailoring',
      name: 'Modern Tailoring',
      description: 'Contemporary cuts with classic elegance',
      image: greyTrousers,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-normal mb-4" data-testid="text-page-title">
              Collections
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Curated selections showcasing our design philosophy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections.map((collection) => (
              <Card
                key={collection.id}
                className="group cursor-pointer overflow-hidden hover-elevate transition-all duration-300"
                onClick={() => navigate('/shop')}
                data-testid={`card-collection-${collection.id}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-normal mb-2" data-testid={`text-collection-name-${collection.id}`}>
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-collection-description-${collection.id}`}>
                    {collection.description}
                  </p>
                </div>
              </Card>
            ))}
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
