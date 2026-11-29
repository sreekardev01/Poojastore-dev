import Link from 'next/link';

const kits = [
  {
    id: '1',
    slug: 'daily-puja',
    name: 'Daily Puja Kit',
    description:
      'Complete kit for daily worship at home. Contains all essential items for morning and evening puja.',
    occasion: 'Daily Puja',
    price: 599,
    image: '/kits/daily-puja.jpg',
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
  },
];

const formatPrice = (price: number) => {
  return `₹${price}`;
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-red-700">
            PoojaStore
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-red-600">
              Home
            </Link>
            <Link href="/kits" className="text-gray-600 hover:text-red-600">
              Kits
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Complete Pooja Kits Delivered to Your Doorstep
          </h1>
          <p className="text-red-100 mb-8 max-w-2xl mx-auto">
            Curated pooja kits for every occasion. All essential items included with
            exact quantities.
          </p>
          <Link
            href="/kits"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-50 transition-colors"
          >
            Browse Kits
          </Link>
        </div>
      </section>

      {/* Kit Catalogue */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Curated Pooja Kits
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {kits.map(kit => (
              <Link
                key={kit.id}
                href={`/kits/${kit.slug}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-48 bg-red-50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-red-600 font-semibold text-xl">
                      {kit.name}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium mb-2">
                    {kit.occasion}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">{kit.name}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{kit.description}</p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">
                      {formatPrice(kit.price)}
                    </span>
                    <span className="text-gray-400">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose PoojaStore?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-red-600 text-4xl mb-4">🔥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Curated Kits</h3>
              <p className="text-gray-600 text-sm">
                Every kit contains all essential items with exact quantities for
                authentic puja.
              </p>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-red-600 text-4xl mb-4">📍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Hyderabad Delivery
              </h3>
              <p className="text-gray-600 text-sm">
                Same-day delivery for orders placed before 2 PM. Serving all Hyderabad
                areas.
              </p>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-red-600 text-4xl mb-4">💝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Authentic Items
              </h3>
              <p className="text-gray-600 text-sm">
                Quality ingredients and sacred items sourced from trusted suppliers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="font-semibold text-lg">PoojaStore</p>
          <p className="text-sm text-red-200 mt-2">
            Serving Hyderabad with devotion - 2 PM same-day cutoff
          </p>
          <p className="text-xs text-red-300 mt-4">
            &copy; 2026 PoojaStore. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
