import type { Product } from "@shared/schema";

import blackTee from "@assets/generated_images/Black_t-shirt_product_6fc3e7ec.png";
import beigeSweater from "@assets/generated_images/Beige_sweater_product_50aadc40.png";
import navyCoat from "@assets/generated_images/Navy_coat_product_8982b4ff.png";
import whiteShirt from "@assets/generated_images/White_shirt_product_208aef11.png";
import greyTrousers from "@assets/generated_images/Grey_trousers_product_81a374f6.png";
import oliveBomber from "@assets/generated_images/Olive_bomber_jacket_39a2c951.png";
import burgundyCardigan from "@assets/generated_images/Burgundy_cardigan_product_d03bfd5d.png";
import creamTurtleneck from "@assets/generated_images/Cream_turtleneck_product_9cf53f83.png";
import darkDenim from "@assets/generated_images/Dark_denim_jeans_f4554103.png";
import camelBlazer from "@assets/generated_images/Camel_blazer_product_4c6f00ea.png";
import greyHoodie from "@assets/generated_images/Grey_hoodie_product_e0a7bc3a.png";
import khakiChinos from "@assets/generated_images/Khaki_chinos_product_e9283c3b.png";

// TODO: Remove mock data - replace with real product data from API
export const allProducts: Product[] = [
  {
    id: '1',
    name: 'Essential Black Tee',
    description: 'Premium organic cotton t-shirt with a relaxed fit. Crafted from the finest materials for ultimate comfort and durability.',
    price: '85.00',
    category: 'Essentials',
    imageUrl: blackTee,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'Cashmere Sweater',
    description: 'Luxurious cashmere blend crewneck sweater. Incredibly soft with a timeless silhouette perfect for layering.',
    price: '245.00',
    category: 'Knitwear',
    imageUrl: beigeSweater,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '3',
    name: 'Tailored Wool Coat',
    description: 'Premium wool blend overcoat with structured silhouette. A sophisticated outerwear piece for the discerning individual.',
    price: '485.00',
    category: 'Outerwear',
    imageUrl: navyCoat,
    sizes: ['S', 'M', 'L'],
  },
  {
    id: '4',
    name: 'Linen Shirt',
    description: 'Breathable linen shirt perfect for layering. Natural fabric with exceptional comfort in warm weather.',
    price: '125.00',
    category: 'Shirts',
    imageUrl: whiteShirt,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: '5',
    name: 'Tailored Trousers',
    description: 'Classic tailored trousers in premium wool. Sharp lines and impeccable fit for a polished look.',
    price: '195.00',
    category: 'Tailoring',
    imageUrl: greyTrousers,
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: '6',
    name: 'Bomber Jacket',
    description: 'Contemporary bomber jacket with modern fit. Versatile outerwear piece in a sophisticated olive tone.',
    price: '325.00',
    category: 'Outerwear',
    imageUrl: oliveBomber,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '7',
    name: 'Merino Cardigan',
    description: 'Rich burgundy cardigan in premium merino wool. Perfect for elegant layering with a refined aesthetic.',
    price: '215.00',
    category: 'Knitwear',
    imageUrl: burgundyCardigan,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '8',
    name: 'Turtleneck Sweater',
    description: 'Classic cream turtleneck in soft cashmere blend. Essential piece for sophisticated winter styling.',
    price: '185.00',
    category: 'Knitwear',
    imageUrl: creamTurtleneck,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: '9',
    name: 'Selvedge Denim',
    description: 'Premium dark selvedge denim jeans. Crafted with authentic Japanese denim for exceptional quality.',
    price: '225.00',
    category: 'Denim',
    imageUrl: darkDenim,
    sizes: ['28', '30', '32', '34', '36', '38'],
  },
  {
    id: '10',
    name: 'Wool Blazer',
    description: 'Elegant camel wool blazer with modern tailoring. Sophisticated staple for any refined wardrobe.',
    price: '425.00',
    category: 'Tailoring',
    imageUrl: camelBlazer,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '11',
    name: 'Premium Hoodie',
    description: 'Contemporary grey hoodie in heavyweight cotton. Elevated casualwear with exceptional construction.',
    price: '165.00',
    category: 'Casualwear',
    imageUrl: greyHoodie,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: '12',
    name: 'Stretch Chinos',
    description: 'Refined khaki chinos with subtle stretch. Perfect balance of comfort and sophistication.',
    price: '145.00',
    category: 'Tailoring',
    imageUrl: khakiChinos,
    sizes: ['28', '30', '32', '34', '36', '38'],
  },
];

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
};
