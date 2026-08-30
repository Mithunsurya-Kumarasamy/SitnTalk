import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CinematicScrollBackground = ({ images = [] }) => {
  const { scrollYProgress } = useScroll();

  // We have 4 images.
  // The goal is to simulate flying continuously FORWARD through them.
  // Flying forward means the image SCALES UP heavily and then FADES OUT to reveal the next one.
  
  // Image 1 (Hero/Wide): 0% to 35%
  // Scale goes from 1 to 3. Opacity goes from 1 to 0 between 25% and 35%.
  const scale1 = useTransform(scrollYProgress, [0, 0.35], [1, 2.5]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);

  // Image 2 (Mid): 15% to 65%
  // Scale goes from 0.8 to 2.5. Opacity fades in 15-25, fades out 55-65.
  const scale2 = useTransform(scrollYProgress, [0.15, 0.65], [0.8, 2.5]);
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.25, 0.55, 0.65], [0, 1, 1, 0]);

  // Image 3 (Close): 45% to 95%
  // Scale from 0.8 to 2.5. Opacity fades in 45-55, fades out 85-95.
  const scale3 = useTransform(scrollYProgress, [0.45, 0.95], [0.8, 2.5]);
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.55, 0.85, 0.95], [0, 1, 1, 0]);

  // Image 4 (Ambient): 75% to 100%
  // Scale from 0.8 to 1.3 (slower zoom at end). Opacity fades in 75-85.
  const scale4 = useTransform(scrollYProgress, [0.75, 1], [0.8, 1.3]);
  const opacity4 = useTransform(scrollYProgress, [0.75, 0.85, 1], [0, 1, 1]);

  // Dynamic Camera Blur & Darkening Overlay
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8], [0.3, 0.7, 0.75, 0.85]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-[#0a0806] pointer-events-none">
      
      {/* Background elements - rendered back to front */}
      {images[3] && (
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center origin-center"
          style={{ backgroundImage: `url(${images[3]})`, opacity: opacity4, scale: scale4, willChange: 'transform, opacity' }}
        />
      )}

      {images[2] && (
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center origin-center"
          style={{ backgroundImage: `url(${images[2]})`, opacity: opacity3, scale: scale3, willChange: 'transform, opacity' }}
        />
      )}

      {images[1] && (
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center origin-center"
          style={{ backgroundImage: `url(${images[1]})`, opacity: opacity2, scale: scale2, willChange: 'transform, opacity' }}
        />
      )}

      {images[0] && (
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center origin-center"
          style={{ backgroundImage: `url(${images[0]})`, opacity: opacity1, scale: scale1, willChange: 'transform, opacity' }}
        />
      )}

      {/* Cinematic dark overlay to keep text readable */}
      <motion.div
        className="absolute inset-0 bg-[#0a0806]"
        style={{ opacity: overlayOpacity, willChange: 'opacity' }}
      />
      
      {/* Film grain / noise overlay for cinematic realism */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj4KICA8ZmlsdGVyIGlkPSJub2lzZSIgeD0iMCIgeT0iMCI+CiAgICA8ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiByZXN1bHQ9Im5vaXNlIiAvPgogICAgPGZlQ29sb3JNYXRyaXggdHlwZT0ibWF0cml4IiB2YWx1ZXM9IjEgMCAwIDAgMCAgMCAxIDAgMCAwICAwIDAgMSAwIDAgIDAgMCAwIDEgMCIgaW49Im5vaXNlIiAvPgogIDwvZmlsdGVyPgogIDxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ0cmFuc3BhcmVudCIgLz4KICA8cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgLz4KPC9zdmc+')] z-10"></div>
    </div>
  );
};

export default CinematicScrollBackground;
