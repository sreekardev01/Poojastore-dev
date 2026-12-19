export interface KitItem {
  name: string;
  quantity: number;
  unit: string;
}

export interface Kit {
  id: string;
  slug: string;
  name: string;
  description: string;
  occasion: string;
  price: number;
  image: string;
  items: KitItem[];
}

export const KITS: Kit[] = [
  {
    id: '1',
    slug: 'daily-puja',
    name: 'Daily Puja Kit',
    description:
      'Complete kit for daily worship at home. Contains all essential items for morning and evening puja.',
    occasion: 'Daily Puja',
    price: 599,
    image: '/kits/daily-puja.jpg',
    items: [
      { name: 'Mukhi Arati', quantity: 1, unit: 'set' },
      { name: 'Abhisheka Kalash', quantity: 1, unit: 'piece' },
      { name: 'Puja Thali', quantity: 1, unit: 'piece' },
      { name: 'Rice (Kaimkui)', quantity: 1, unit: 'kg' },
      { name: 'Jaggery', quantity: 500, unit: 'g' },
      { name: 'Sugar', quantity: 500, unit: 'g' },
      { name: 'Turmeric Powder', quantity: 100, unit: 'g' },
      { name: 'Red Chili Powder', quantity: 50, unit: 'g' },
      { name: 'Coriander Powder', quantity: 100, unit: 'g' },
      { name: 'Cumin Seeds', quantity: 50, unit: 'g' },
      { name: 'Water (Abhisheka)', quantity: 1, unit: 'liter' },
      { name: 'Ghee', quantity: 250, unit: 'g' },
      { name: 'Coconut Oil', quantity: 500, unit: 'ml' },
      { name: 'Flowers (Jasmine)', quantity: 1, unit: 'bundle' },
      { name: 'Mango Leaves', quantity: 1, unit: 'bundle' },
      { name: 'Incense Sticks', quantity: 10, unit: 'pieces' },
      { name: 'Camphor', quantity: 10, unit: 'g' },
      { name: 'Kumkum', quantity: 50, unit: 'g' },
      { name: 'Sandalwood Powder', quantity: 50, unit: 'g' },
      { name: 'Bell (Ghungroo)', quantity: 1, unit: 'piece' },
    ],
  },
  {
    id: '2',
    slug: 'satyanarayana-puja',
    name: 'Satyanarayana Puja Kit',
    description:
      'Complete kit for Satyanarayana Vratam puja. Includes all items needed for this sacred worship ritual.',
    occasion: 'Satyanarayana Vratam',
    price: 899,
    image: '/kits/satyanarayana.jpg',
    items: [
      { name: 'Satyanarayana idol', quantity: 1, unit: 'piece' },
      { name: 'Mukhi Arati', quantity: 1, unit: 'set' },
      { name: 'Abhisheka Kalash', quantity: 1, unit: 'piece' },
      { name: 'Puja Thali', quantity: 1, unit: 'piece' },
      { name: 'Rice (Kaimkui)', quantity: 1, unit: 'kg' },
      { name: 'Jaggery', quantity: 500, unit: 'g' },
      { name: 'Sugar', quantity: 500, unit: 'g' },
      { name: 'Turmeric Powder', quantity: 100, unit: 'g' },
      { name: 'Red Chili Powder', quantity: 50, unit: 'g' },
      { name: 'Coriander Powder', quantity: 100, unit: 'g' },
      { name: 'Cumin Seeds', quantity: 50, unit: 'g' },
      { name: 'Water (Abhisheka)', quantity: 1, unit: 'liter' },
      { name: 'Ghee', quantity: 500, unit: 'g' },
      { name: 'Coconut Oil', quantity: 1, unit: 'liter' },
      { name: 'Flowers (Jasmine)', quantity: 1, unit: 'bundle' },
      { name: 'Mango Leaves', quantity: 1, unit: 'bundle' },
      { name: 'Incense Sticks', quantity: 15, unit: 'pieces' },
      { name: 'Camphor', quantity: 20, unit: 'g' },
      { name: 'Kumkum', quantity: 50, unit: 'g' },
      { name: 'Sandalswood Powder', quantity: 50, unit: 'g' },
      { name: 'Bell (Ghungroo)', quantity: 1, unit: 'piece' },
      { name: 'Kalash Thread', quantity: 1, unit: 'roll' },
      { name: 'Red V threads', quantity: 1, unit: 'packet' },
    ],
  },
  {
    id: '3',
    slug: 'ganesh-chaturthi',
    name: 'Ganesh Chaturthi Kit',
    description:
      'Special kit for celebrating Ganesh Chaturthi. Includes idol, sweets, and all puja items.',
    occasion: 'Ganesh Chaturthi',
    price: 799,
    image: '/kits/ganesh-chaturthi.jpg',
    items: [
      { name: 'Ganesh idol', quantity: 1, unit: 'piece' },
      { name: 'Mukhi Arati', quantity: 1, unit: 'set' },
      { name: 'Puja Thali', quantity: 1, unit: 'piece' },
      { name: 'Modak (Sweet)', quantity: 500, unit: 'g' },
      { name: 'Ladoo (Sweet)', quantity: 500, unit: 'g' },
      { name: 'Rice', quantity: 500, unit: 'g' },
      { name: 'Jaggery', quantity: 300, unit: 'g' },
      { name: 'Sugar', quantity: 300, unit: 'g' },
      { name: 'Turmeric Powder', quantity: 50, unit: 'g' },
      { name: 'Red Chili Powder', quantity: 30, unit: 'g' },
      { name: 'Coriander Powder', quantity: 50, unit: 'g' },
      { name: 'Coconut', quantity: 1, unit: 'piece' },
      { name: 'Coconut Oil', quantity: 250, unit: 'ml' },
      { name: 'Ghee', quantity: 250, unit: 'g' },
      { name: 'Flowers', quantity: 1, unit: 'bundle' },
      { name: 'Incense Sticks', quantity: 20, unit: 'pieces' },
      { name: 'Camphor', quantity: 15, unit: 'g' },
      { name: 'Kumkum', quantity: 40, unit: 'g' },
      { name: 'Sandalswood Powder', quantity: 40, unit: 'g' },
      { name: 'Bell (Ghungroo)', quantity: 1, unit: 'piece' },
      { name: 'Rice Flakes (Poha)', quantity: 250, unit: 'g' },
    ],
  },
  {
    id: '4',
    slug: 'diwali-puja',
    name: 'Diwali Puja Kit',
    description:
      'Complete Diwali puja kit with all traditional items for the festival of lights.',
    occasion: 'Diwali',
    price: 999,
    image: '/kits/diwali.jpg',
    items: [
      { name: 'Lakshmi idol', quantity: 1, unit: 'piece' },
      { name: 'Mukhi Arati', quantity: 1, unit: 'set' },
      { name: 'Puja Thali', quantity: 1, unit: 'piece' },
      { name: 'Rice', quantity: 1, unit: 'kg' },
      { name: 'Jaggery', quantity: 500, unit: 'g' },
      { name: 'Sugar', quantity: 500, unit: 'g' },
      { name: 'Turmeric Powder', quantity: 100, unit: 'g' },
      { name: 'Red Chili Powder', quantity: 50, unit: 'g' },
      { name: 'Coriander Powder', quantity: 100, unit: 'g' },
      { name: 'Cumin Seeds', quantity: 50, unit: 'g' },
      { name: 'Black Gram (Urad)', quantity: 100, unit: 'g' },
      { name: 'Water', quantity: 1, unit: 'liter' },
      { name: 'Ghee', quantity: 500, unit: 'g' },
      { name: 'Coconut Oil', quantity: 500, unit: 'ml' },
      { name: 'Flowers (Jasmine)', quantity: 1, unit: 'bundle' },
      { name: 'Mango Leaves', quantity: 1, unit: 'bundle' },
      { name: 'Incense Sticks', quantity: 25, unit: 'pieces' },
      { name: 'Camphor', quantity: 20, unit: 'g' },
      { name: 'Kumkum', quantity: 50, unit: 'g' },
      { name: 'Sandalswood Powder', quantity: 50, unit: 'g' },
      { name: 'Bell (Ghungroo)', quantity: 1, unit: 'piece' },
      { name: 'Rangoli Powder', quantity: 200, unit: 'g' },
      { name: 'Diya (Oil Lamp)', quantity: 7, unit: 'pieces' },
      { name: 'Cotton Wick', quantity: 10, unit: 'pieces' },
      { name: 'Ghee for Diya', quantity: 100, unit: 'g' },
    ],
  },
];

export function getKitBySlug(slug: string): Kit | undefined {
  return KITS.find(kit => kit.slug === slug);
}
