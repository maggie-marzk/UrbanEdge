import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Check } from "lucide-react";
import { getProductById } from "@/lib/products";
import { useToast } from "@/hooks/use-toast";
import type { CartItemData } from "@/components/CartDrawer";
import CartDrawer from "@/components/CartDrawer";

interface ProductDetailProps {
  cartItems: CartItemData[];
  onAddToCart: (item: CartItemData) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function ProductDetail({
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: ProductDetailProps) {
  const [, params] = useRoute("/product/:id");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);

  const product = params?.id ? getProductById(params.id) : null;

  useEffect(() => {
    if (product && product.sizes.length > 0 && !selectedSize) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product, selectedSize]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif mb-4">Product not found</h1>
            <Button onClick={() => navigate("/shop")}>Return to Shop</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        variant: "destructive",
      });
      return;
    }

    const cartItem: CartItemData = {
      id: `${product.id}-${selectedSize}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: quantity,
      imageUrl: product.imageUrl,
    };

    onAddToCart(cartItem);

    toast({
      title: "Added to cart",
      description: `${product.name} (Size: ${selectedSize}, Qty: ${quantity})`,
    });

    setQuantity(1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartItemCount={cartItems.length} onCartClick={() => setCartOpen(true)} />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-muted rounded-md overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-main"
                />
              </div>
            </div>

            <div className="space-y-6 md:sticky md:top-24 md:self-start">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2" data-testid="text-category">
                  {product.category}
                </p>
                <h1 className="text-3xl md:text-4xl font-serif font-normal mb-4" data-testid="text-product-name">
                  {product.name}
                </h1>
                <p className="text-2xl font-medium mb-6" data-testid="text-product-price">
                  ${parseFloat(product.price).toFixed(2)}
                </p>
              </div>

              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
                  {product.description}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div>
                  <label className="text-sm font-medium mb-3 block">Select Size</label>
                  <div className="grid grid-cols-5 gap-2">
                    {product.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        className="h-12 rounded-md font-medium relative"
                        onClick={() => setSelectedSize(size)}
                        data-testid={`button-size-${size}`}
                      >
                        {size}
                        {selectedSize === size && (
                          <Check className="absolute top-1 right-1 h-3 w-3" />
                        )}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">Quantity</label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        data-testid="button-decrease-quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center font-medium" data-testid="text-quantity">
                        {quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12"
                        onClick={() => setQuantity(quantity + 1)}
                        data-testid="button-increase-quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full h-12 rounded-none font-medium tracking-wide mt-6"
                  onClick={handleAddToCart}
                  data-testid="button-add-to-cart"
                >
                  Add to Cart
                </Button>

                <div className="pt-6 space-y-3 text-sm text-muted-foreground border-t">
                  <p>• Free shipping on orders over $200</p>
                  <p>• Easy returns within 30 days</p>
                  <p>• Premium quality guarantee</p>
                </div>
              </div>
            </div>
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
