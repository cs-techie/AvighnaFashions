import { faker } from '@faker-js/faker';
import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'women',
    name: 'Women',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
    href: '/women'
  },
  {
    id: 'men',
    name: 'Men',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop',
    href: '/men'
  }
];

const generateClothingProducts = (): Product[] => {
  const clothingItems = [
    'Elegant Dress', 'Classic Shirt', 'Designer Jeans', 'Casual T-Shirt', 'Formal Blazer',
    'Summer Dress', 'Denim Jacket', 'Polo Shirt', 'Cargo Pants', 'Sweater',
    'Maxi Dress', 'Button-Up Shirt', 'Skinny Jeans', 'Hoodie', 'Leather Jacket',
    'Blouse', 'Cardigan', 'Palazzo Pants', 'Tank Top', 'Trench Coat',
    'Midi Dress', 'Chinos', 'Crew Neck Sweater', 'Bomber Jacket', 'Pencil Skirt'
  ];

  const clothingCategories = ['Women', 'Men'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Black', 'White', 'Blue', 'Red', 'Gray', 'Navy', 'Beige', 'Green', 'Pink', 'Brown'];

  const clothingImages = [
    'https://images.unsplash.com/photo-1551698618-1dfe5d97435c?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1515886657613-9f3515893fbf?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1544957992-20514f595d6f?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1583743814966-8936f37f82e2?w=600&h=800&fit=crop'
  ];

  return Array.from({ length: 24 }, (_, index) => {
    const basePrice = faker.number.int({ min: 29, max: 199 });
    const isOnSale = faker.datatype.boolean({ probability: 0.3 });
    const originalPrice = isOnSale ? basePrice + faker.number.int({ min: 15, max: 60 }) : undefined;

    return {
      id: faker.string.uuid(),
      name: faker.helpers.arrayElement(clothingItems),
      price: basePrice,
      originalPrice,
      image: faker.helpers.arrayElement(clothingImages),
      category: faker.helpers.arrayElement(clothingCategories),
      description: `High-quality ${faker.helpers.arrayElement(clothingItems).toLowerCase()} made from premium materials. Perfect for any occasion with a comfortable fit and stylish design.`,
      sizes: faker.helpers.arrayElements(sizes, { min: 3, max: 6 }),
      colors: faker.helpers.arrayElements(colors, { min: 2, max: 5 }),
      rating: parseFloat(faker.number.float({ min: 3.8, max: 5.0 }).toFixed(1)),
      reviews: faker.number.int({ min: 15, max: 387 }),
      inStock: faker.datatype.boolean({ probability: 0.95 }),
      isNew: faker.datatype.boolean({ probability: 0.25 }),
      isSale: isOnSale
    };
  });
};

export const products: Product[] = generateClothingProducts();
