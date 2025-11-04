import ProductCard from '../ProductCard';
import productImage from '@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png';

export default function ProductCardExample() {
  const mockProduct = {
    id: '1',
    name: 'Essential Black Tee',
    description: 'Premium cotton t-shirt',
    price: '85.00',
    category: 'Essentials',
    imageUrl: productImage,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  };

  return (
    <div className="p-8 max-w-sm">
      <ProductCard product={mockProduct} onClick={() => console.log('Product clicked')} />
    </div>
  );
}
