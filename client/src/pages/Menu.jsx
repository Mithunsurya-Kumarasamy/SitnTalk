import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Loading from '../components/Loading';
import api from '../services/api';

const categories = ['All', 'Coffee', 'Coolers', 'Food', 'Desserts'];

const fallbackMenu = [
  {
    _id: '1',
    name: 'Classic Cappuccino',
    category: 'Coffee',
    price: 180,
    description: 'Rich espresso, steamed milk, and a deep layer of foam.',
    image: 'https://images.unsplash.com/photo-1534687941688-1b20fcbe4f04?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  },
  {
    _id: '2',
    name: 'Caramel Macchiato',
    category: 'Coffee',
    price: 210,
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and caramel drizzle.',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  },
  {
    _id: '3',
    name: 'Cold Brew',
    category: 'Coffee',
    price: 190,
    description: 'Steeped for 20 hours for a smooth, rich flavor.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf0b6af758?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: false
  },
  {
    _id: '4',
    name: 'Iced Matcha Latte',
    category: 'Coolers',
    price: 220,
    description: 'Premium matcha green tea served with milk over ice.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  },
  {
    _id: '5',
    name: 'Peach Iced Tea',
    category: 'Coolers',
    price: 160,
    description: 'Refreshing black tea infused with sweet peach flavor.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: false
  },
  {
    _id: '6',
    name: 'Avocado Toast',
    category: 'Food',
    price: 260,
    description: 'Smashed avocado on sourdough with cherry tomatoes and seeds.',
    image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  },
  {
    _id: '7',
    name: 'Classic Club Sandwich',
    category: 'Food',
    price: 310,
    description: 'Triple-decker sandwich with chicken, bacon, lettuce, and tomato.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: false
  },
  {
    _id: '8',
    name: 'Chocolate Croissant',
    category: 'Desserts',
    price: 160,
    description: 'Flaky pastry filled with rich dark chocolate.',
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  },
  {
    _id: '9',
    name: 'Tiramisu',
    category: 'Desserts',
    price: 290,
    description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true
  }
];

const Menu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/menu');
        if (data.success) {
          if (data.data && data.data.length > 0) {
            // Fix broken DB images
            const fixedData = data.data.map(item => {
              if (item.name === 'Classic Cappuccino') {
                return { ...item, image: 'https://images.unsplash.com/photo-1534687941688-1b20fcbe4f04?q=80&w=800&auto=format&fit=crop' };
              }
              if (item.name === 'Cold Brew') {
                return { ...item, image: 'https://images.unsplash.com/photo-1517701550927-30cf0b6af758?q=80&w=800&auto=format&fit=crop' };
              }
              if (item.name === 'Chocolate Croissant') {
                return { ...item, image: 'https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop' };
              }
              return item;
            });
            setItems(fixedData);
          } else {
            setItems(fallbackMenu);
          }
        }
      } catch (err) {
        setError('Unable to load the menu. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="menu" className="w-full py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <SectionHeading
          title="Coffee Worth Watching."
          subtitle="Freshly brewed. Carefully poured."
          className="mt-10 text-cafe-cream drop-shadow-md"
        />

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 mt-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 min-h-[44px] ${activeCategory === cat
                    ? 'bg-cafe-caramel text-white shadow-md'
                    : 'bg-black/30 text-cafe-cream border border-white/20 hover:bg-black/50'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-md border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel bg-white/10 backdrop-blur-md text-cafe-cream placeholder-cafe-cream/50"
            />
          </div>
        </div>

        {loading ? (
          <Loading />
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="text-cafe-caramel underline">Retry</button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No menu items found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-black/40 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col ${!item.available ? 'opacity-60' : ''}`}
              >
                {item.image && (
                  <div className="aspect-video overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-90" />
                    {!item.available && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-gray-800 text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">Currently Unavailable</span>
                      </div>
                    )}
                    {item.featured && item.available && (
                      <div className="absolute top-3 right-3 bg-cafe-caramel text-white text-xs font-bold px-2 py-1 rounded shadow">
                        FAVOURITE
                      </div>
                    )}
                  </div>
                )}
                
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-cafe-caramel text-xs font-semibold mb-2 uppercase tracking-wide">{item.category}</p>
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <h3 className="font-serif text-xl font-bold text-cafe-cream">{item.name}</h3>
                    <span className="font-medium text-lg text-cafe-cream whitespace-nowrap">₹ {item.price || '—'}</span>
                  </div>
                  <p className="text-cafe-beige/70 text-sm flex-1">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
