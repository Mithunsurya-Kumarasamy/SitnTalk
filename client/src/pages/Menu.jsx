import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Loading from '../components/Loading';
import api from '../services/api';

const categories = ['All', 'Coffee', 'Coolers', 'Food', 'Desserts'];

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
          setItems(data.data);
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
    <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Our Menu" subtitle="Something delicious is waiting" className="mt-10" />

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-cafe-charcoal text-cafe-cream shadow-md'
                    : 'bg-white text-cafe-charcoal border border-gray-200 hover:border-cafe-charcoal'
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
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel bg-white"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col ${!item.available ? 'opacity-60' : ''}`}
              >
                {item.image && (
                  <div className="aspect-video overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {!item.available && (
                      <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Currently Unavailable</span>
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
                    <h3 className="font-serif text-xl font-bold text-cafe-charcoal">{item.name}</h3>
                    <span className="font-medium text-lg text-cafe-charcoal whitespace-nowrap">₹ {item.price || '—'}</span>
                  </div>
                  <p className="text-gray-600 text-sm flex-1">{item.description}</p>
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
