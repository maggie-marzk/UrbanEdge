import { Card } from "@/components/ui/card";

interface Category {
  id: string;
  name: string;
  image: string;
}

interface CategorySectionProps {
  categories: Category[];
  onCategoryClick?: (category: Category) => void;
}

export default function CategorySection({ categories, onCategoryClick }: CategorySectionProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif font-normal text-center mb-12" data-testid="text-section-title">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="group cursor-pointer overflow-hidden hover-elevate transition-all duration-300"
              onClick={() => onCategoryClick?.(category)}
              data-testid={`card-category-${category.id}`}
            >
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-medium" data-testid={`text-category-name-${category.id}`}>
                  {category.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
