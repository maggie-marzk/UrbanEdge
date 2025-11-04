import ProductGrid from '../ProductGrid';
import blackTee from '@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png';
import beigeSweater from '@assets/generated_images/Beige_sweater_product_50aadc40.png';
import navyCoat from '@assets/generated_images/Navy_coat_product_8982b4ff.png';
import whiteShirt from '@assets/generated_images/White_shirt_product_208aef11.png';

export default function ProductGridExample() {
  const mockProducts = [
    {
      id: '1',
      name: 'Essential Black Tee',
      description: 'Premium cotton t-shirt',
      price: '85.00',
      category: 'Essentials',
      imageUrl: blackTee,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      id: '2',
      name: 'Cashmere Sweater',
      description: 'Luxurious cashmere blend',
      price: '245.00',
      category: 'Knitwear',
      imageUrl: beigeSweater,
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: '3',
      name: 'Tailored Wool Coat',
      description: 'Premium wool blend',
      price: '485.00',
      category: 'Outerwear',
      imageUrl: navyCoat,
      sizes: ['S', 'M', 'L'],
    },
    {
      id: '4',
      name: 'Linen Shirt',
      description: 'Breathable linen fabric',
      price: '125.00',
      category: 'Shirts',
      imageUrl: whiteShirt,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    },
  ];

  return (
    <div className="p-8">
      <ProductGrid products={mockProducts} onProductClick={(p) => console.log('Product clicked:', p.name)} />
    </div>
  );
}
