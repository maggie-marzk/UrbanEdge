import CategorySection from '../CategorySection';
import navyCoat from '@assets/generated_images/Navy_coat_product_8982b4ff.png';
import beigeSweater from '@assets/generated_images/Beige_sweater_product_50aadc40.png';
import greyTrousers from '@assets/generated_images/Grey_trousers_product_81a374f6.png';

export default function CategorySectionExample() {
  const mockCategories = [
    { id: '1', name: 'Outerwear', image: navyCoat },
    { id: '2', name: 'Knitwear', image: beigeSweater },
    { id: '3', name: 'Tailoring', image: greyTrousers },
  ];

  return (
    <CategorySection
      categories={mockCategories}
      onCategoryClick={(cat) => console.log('Category clicked:', cat.name)}
    />
  );
}
