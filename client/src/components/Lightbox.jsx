import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Lightbox = ({ images, currentIndex, isOpen, onClose, onNavigate }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      >
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-white hover:text-cafe-caramel transition-colors z-50 focus:outline-none"
        >
          <X size={32} />
        </button>

        <button 
          onClick={() => onNavigate('prev')} 
          className="absolute left-4 md:left-10 text-white hover:text-cafe-caramel transition-colors z-50 focus:outline-none p-2"
        >
          <ChevronLeft size={48} />
        </button>

        <motion.div 
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl max-h-[85vh] px-12 flex justify-center"
        >
          <img 
            src={images[currentIndex].src} 
            alt={images[currentIndex].category} 
            className="max-w-full max-h-[85vh] object-contain rounded shadow-2xl" 
          />
        </motion.div>

        <button 
          onClick={() => onNavigate('next')} 
          className="absolute right-4 md:right-10 text-white hover:text-cafe-caramel transition-colors z-50 focus:outline-none p-2"
        >
          <ChevronRight size={48} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-widest uppercase">
          {currentIndex + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
