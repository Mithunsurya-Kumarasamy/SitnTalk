import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Lightbox from '../components/Lightbox';

const categories = ['All', 'Interior', 'Coffee', 'Food', 'People', 'Ambience'];

const galleryImages = [
  { id: 1, src: '/images/photo-1559925393-8be0ec4767c8.jpg', category: 'Interior' },
  { id: 2, src: '/images/photo-1497935586351-b67a49e012bf.jpg', category: 'Coffee' },
  { id: 3, src: '/images/photo-1485808191679-5f86510681a2.jpg', category: 'Coffee' },
  { id: 4, src: '/images/photo-1473093295043-cdd812d0e601.jpg', category: 'Food' },
  { id: 5, src: '/images/photo-1514432324607-a09d9b4aefdd.jpg', category: 'Coffee' },
  { id: 6, src: '/images/photo-1554118811-1e0d58224f24.jpg', category: 'Ambience' },
  { id: 7, src: '/images/photo-1525648199074-cee30ba79a4a.jpg', category: 'People' },
  { id: 8, src: '/images/photo-1485808191679-5f86510681a2.jpg', category: 'Interior' },
  { id: 9, src: '/images/photo-1445116572660-236099ec97a0.jpg', category: 'People' },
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
    <div id="gallery" className="w-full pt-32 pb-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Visual Story" subtitle="A little look inside" className="mt-10 text-cafe-cream" />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-cafe-caramel text-white shadow-md'
                  : 'bg-black/40 text-cafe-cream border border-white/20 hover:bg-black/60'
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
              className="relative group cursor-pointer overflow-hidden rounded-md break-inside-avoid"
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
