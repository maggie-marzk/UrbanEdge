import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer, { CartItemData } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { allProducts } from "@/lib/products";
import type { Product } from "@shared/schema";

interface ShopProps {
  cartItems: CartItemData[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function Shop({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: ShopProps) {
  const [, navigate] = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(allProducts.map(p => p.category)))];

  const filteredProducts = selectedCategory === "All"
    ? allProducts
    : allProducts.filter(p => p.category === selectedCategory);

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-normal mb-4" data-testid="text-page-title">
              Shop All
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore our complete collection of contemporary fashion pieces
            </p>
          </div>

          <div className="mb-8 flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
                className="rounded-md"
              >
                {category}
              </Button>
            ))}
          </div>

          <ProductGrid products={filteredProducts} onProductClick={handleProductClick} />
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
