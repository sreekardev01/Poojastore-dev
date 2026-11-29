import Link from 'next/link';
import { notFound } from 'next/navigation';

interface KitItem {
  name: string;
  quantity: number;
  unit: string;
}

interface Kit {
  id: string;
  slug: string;
  name: string;
  description: string;
  occasion: string;
  items: KitItem[];
  price: number;
  image: string;
}

const kits: Record<string, Kit> = {
  'daily-puja': {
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
  'satyanarayana-puja': {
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
  'ganesh-chaturthi': {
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
  'diwali-puja': {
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
};

interface Params {
  slug: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return Object.keys(kits).map(slug => ({ slug }));
}

export default async function KitPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const kit = kits[slug];

  if (!kit) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return `₹${price}`;
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-red-700">
            PoojaStore
          </Link>
          <Link
            href="/checkout"
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Checkout
          </Link>
        </div>
      </header>

      {/* Kit Detail */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Kit Image */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-full h-64 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-red-600 font-semibold text-xl">{kit.name}</span>
            </div>
          </div>

          {/* Kit Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
              {kit.occasion}
            </span>

            <h1 className="text-3xl font-bold text-gray-900 mt-4">{kit.name}</h1>

            <p className="text-gray-600 mt-2">{kit.description}</p>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Items Included ({kit.items.length})
              </h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {kit.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-gray-100"
                  >
                    <div>
                      <span className="text-gray-800 font-medium">{item.name}</span>
                      <span className="text-gray-500 text-sm">
                        {' '}
                        - {item.quantity} {item.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-700">Price</span>
                <span className="text-2xl font-bold text-red-600">
                  {formatPrice(kit.price)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full mt-6 inline-block text-center py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-red-800 text-white py-8 px-4 mt-16">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} PoojaStore. All rights reserved.</p>
          <p className="text-sm text-red-200 mt-2">
            Serving Hyderabad with devotion - 2 PM same-day cutoff
          </p>
        </div>
      </footer>
    </div>
  );
}
