import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to ensure the preloader stays on screen long enough 
    // to mask the heavy initial frame loading (e.g. 2.5 seconds minimum)
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onLoadingComplete) onLoadingComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-cafe-charcoal overflow-hidden"
        >
          <div className="relative flex flex-col items-center">
            {/* Logo Text Animation */}
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                className="text-[clamp(2.5rem,8vw,5rem)] font-serif font-bold text-cafe-cream tracking-widest uppercase flex items-center"
              >
                SIT<span className="lowercase mx-[2px]">n</span>TALK
              </motion.div>
            </div>
            
            {/* Progress Bar Animation */}
            <div className="w-48 h-[2px] bg-white/20 mt-8 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="w-full h-full bg-cafe-caramel rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
