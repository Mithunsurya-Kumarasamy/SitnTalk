import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Lightbox from '../components/Lightbox';

const categories = ['All', 'Interior', 'Coffee', 'Food', 'People', 'Ambience'];

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop', category: 'Interior' },
  { id: 2, src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop', category: 'Coffee' },
  { id: 3, src: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=2000&auto=format&fit=crop', category: 'Coffee' },
  { id: 4, src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=2070&auto=format&fit=crop', category: 'Food' },
  { id: 5, src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2000&auto=format&fit=crop', category: 'Coffee' },
  { id: 6, src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop', category: 'Ambience' },
  { id: 7, src: 'https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=2070&auto=format&fit=crop', category: 'People' },
  { id: 8, src: 'https://images.unsplash.com/photo-1507133750073-6330058e1781?q=80&w=2070&auto=format&fit=crop', category: 'Interior' },
  { id: 9, src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=2071&auto=format&fit=crop', category: 'People' },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = galleryImages.filter(img => 
    activeCategory === 'All' || img.category === activeCategory
  );

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNavigate = (direction) => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Visual Story" subtitle="A little look inside" className="mt-10" />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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

        {/* Masonry Grid Simulation */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img, index) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl break-inside-avoid"
              onClick={() => openLightbox(index)}
            >
              <img src={img.src} alt={img.category} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-cafe-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif tracking-wider uppercase">{img.category}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <Lightbox 
          images={filteredImages} 
          currentIndex={currentIndex} 
          isOpen={lightboxOpen} 
          onClose={() => setLightboxOpen(false)} 
          onNavigate={handleNavigate}
        />
      </div>
    </div>
  );
};

export default Gallery;
