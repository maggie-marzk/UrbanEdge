import { Card } from "@/components/ui/card";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden hover-elevate transition-all duration-300"
      onClick={onClick}
      data-testid={`card-product-${product.id}`}
    >
      <div className="aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 space-y-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground" data-testid={`text-category-${product.id}`}>
          {product.category}
        </p>
        <h3 className="text-lg font-medium" data-testid={`text-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-base font-medium" data-testid={`text-price-${product.id}`}>
          ${parseFloat(product.price).toFixed(2)}
        </p>
      </div>
    </Card>
  );
}
