import React from 'react';

const products = [
  {
    name: 'Aquaguard Aura',
    description: 'RO + UV + Active Copper + Minerals. 1 Year Warranty.',
    imageUrl: '/images/aquaguard_aura.jpg',
    images: [
      '/images/aquaguard_aura.jpg',
      '/images/aquaguard_aura_2.jpg',
      '/images/aquaguard_aura_3.webp'
    ],
    price: '₹12,999',
    details: [
      'RO + UV Purification',
      'Active Copper + Zinc + Mineral Guard',
      'Removes TDS & heavy metals',
      'Balanced taste retention',
      '1 Year Warranty'
    ]
  },
  {
    name: 'Smart RO Purifier',
    description: 'Smart RO + UV + UF with TDS Controller.',
    imageUrl: '/images/smart_ro.jpg',
    images: [
      '/images/smart_ro.jpg',
      '/images/smart_ro_2.webp',
      '/images/smart_ro_3.webp'
    ],
    price: '₹10,499',
    details: [
      'RO + UV + UF + TDS Control',
      'Smart Filter Life Alerts',
      'Supports Borewell + Municipal Supply',
      'Mineral Taste Enhancer',
      '1 Year Warranty'
    ]
  },
  {
    name: 'Alkaline Water Purifier',
    description: 'Alkaline RO with Copper+Zinc+Minerals.',
    imageUrl: '/images/alkaline_purifier.jpg',
    images: [
      '/images/alkaline_purifier.jpg',
      '/images/alkaline_purifier_2.webp',
      '/images/alkaline_purifier_3.webp'
    ],
    price: '₹14,999',
    details: [
      'RO + UV + Alkaline Cartridge',
      'Copper + Zinc + Minerals booster',
      'pH 8.5–9.5 Alkaline Water',
      'Improved Hydration & Taste',
      '1 Year Warranty'
    ]
  },
  {
    name: 'Compact Wall-Mount Purifier',
    description: 'Slim RO + UV for modular kitchens.',
    imageUrl: '/images/wall_mount.webp',
    images: [
      '/images/wall_mount.webp',
      '/images/wall_mount_2.webp',
      '/images/wall_mount_3.webp'
    ],
    price: '₹9,799',
    details: [
      'RO + UV Purification',
      'Space-Saving Wall-Mount Design',
      'Activated Carbon Taste Enhancer',
      'Ideal for Municipal Water',
      '1 Year Warranty'
    ]
  },
  {
    name: 'Under-the-Sink RO System',
    description: 'High-capacity RO with SS Tank.',
    imageUrl: '/images/under_sink.jpg',
    images: [
      '/images/under_sink.jpg',
      '/images/under_sink_2.png',
      '/images/under_sink_3.webp'
    ],
    price: '₹16,499',
    details: [
      'RO Purification System',
      'Pressurized Storage Tank',
      'Dedicated Pure Water Faucet',
      'Continuous Water Supply',
      '1 Year Warranty'
    ]
  },
  {
    name: 'Portable Water Purifier Bottle',
    description: 'UF Travel Bottle — No Electricity Needed.',
    imageUrl: '/images/portable.jpg',
    images: [
      '/images/portable.jpg',
      '/images/portable_2.jpg',
      '/images/portable_3.webp'
    ],
    price: '₹1,299',
    details: [
      'UF Hollow Fiber Membrane',
      'Removes Bacteria & Impurities',
      'No Power Required',
      'Lightweight & Travel Friendly',
      'Ideal for Schools & Camping'
    ]
  },
  {
    name: 'UV Guardian Purifier',
    description: 'UV-C for municipal water. No TDS reduction.',
    imageUrl: '/images/uv_guard.webp',
    images: [
      '/images/uv_guard.webp',
      '/images/uv_guard_2.webp',
      '/images/uv_guard_3.webp'
    ],
    price: '₹8,899',
    details: [
      'UV-C Disinfection Chamber',
      'No Chemical Treatment',
      'Retains Natural Minerals',
      'Best for Low TDS Supply Water',
      '1 Year Warranty'
    ]
  },
  {
    name: 'EcoPure Gravity Filter',
    description: 'Non-electric Gravity Purifier.',
    imageUrl: '/images/filter.jpg',
    images: [
      '/images/filter.jpg',
      '/images/filter_2.webp',
      '/images/filter_3.png'
    ],
    price: '₹2,499',
    details: [
      'Gravity Filtration System',
      'Sediment + Carbon + UF Layers',
      'No Electricity Needed',
      'Low Maintenance',
      'Ideal for Moderate TDS Water'
    ]
  }
];


interface ProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
  price: string;
  onQuoteClick: () => void;
  openProduct: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, description, imageUrl, price, onQuoteClick, openProduct }) => {
  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <img 
        src={imageUrl} 
        alt={name} 
        className="w-full h-56 object-cover cursor-pointer"
        onClick={openProduct}
      />

      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-semibold mb-2 text-gray-900">{name}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>

      <div className="p-6 pt-0">
        <p className="text-lg font-bold text-gray-900 mb-3">{price}</p>

        <button 
          onClick={onQuoteClick}
          className="w-full bg-transparent hover:bg-blue-600 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded-full transition-colors duration-300"
        >
          Get a Quote
        </button>
      </div>
    </div>
  );
};

interface ProductsProps {
  onQuoteClick: () => void;
}

const Products: React.FC<ProductsProps> = ({ onQuoteClick }) => {

  const [selectedProduct, setSelectedProduct] = React.useState<any | null>(null);
  const [imageIndex, setImageIndex] = React.useState(0);

  const openProduct = (product: any) => {
    setSelectedProduct(product);
    setImageIndex(0);
  };

  const closeProduct = () => setSelectedProduct(null);

  const nextImage = () => setImageIndex((i) => (i + 1) % selectedProduct.images.length);

  const prevImage = () => setImageIndex((i) => (i - 1 + selectedProduct.images.length) % selectedProduct.images.length);

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Premier Products</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">We offer a wide range of water purifiers to suit every need and budget.</p>
        </div>
      </div>

      <div className="pl-6 container mx-auto">
        <div className="flex space-x-8 overflow-x-auto pb-8 custom-scrollbar">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} onQuoteClick={onQuoteClick} openProduct={() => openProduct(product)} />
          ))}
          <div className="flex-shrink-0 w-1"></div>
        </div>
      </div>

      {selectedProduct && (
  <div 
    className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50"
    onClick={closeProduct} // CLICKING OUTSIDE CLOSES MODAL
  >
    <div
      className="bg-white rounded-lg shadow-lg p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto relative"
      onClick={(e) => e.stopPropagation()} // PREVENT MODAL CLOSING WHEN CLICKING INSIDE
    >



            <button className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl" onClick={closeProduct}>✕</button>

            <h3 className="text-3xl font-bold mb-6">{selectedProduct.name}</h3>

            <div className="relative flex justify-center items-center mb-6">
  <button onClick={prevImage} className="absolute left-2 text-3xl font-bold z-10">‹</button>

  <img 
    src={selectedProduct.images[imageIndex]} 
    className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg" 
  />

  <button onClick={nextImage} className="absolute right-2 text-3xl font-bold z-10">›</button>
</div>


            <ul className="text-gray-700 text-lg leading-relaxed list-disc pl-6 space-y-2">
  {selectedProduct.details.map((point: string, i: number) => (
    <li key={i}>{point}</li>
  ))}
</ul>

            <p className="text-2xl font-bold text-blue-700 mt-6">{selectedProduct.price}</p>

          </div>
        </div>
      )}

    </section>
  );
};

export default Products;
