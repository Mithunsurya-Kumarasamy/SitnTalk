import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

const CanvasScrollBackground = ({ 
  frameCount = 240, 
  imagePathPrefix = '/images/bg/ezgif-frame-', 
  imageExtension = '.jpg',
  startIndex = 1,
  padLength = 3
}) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const imagesRef = useRef([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [opacityAmount, setOpacityAmount] = useState(0.4);

  // Preload all images concurrently
  useEffect(() => {
    const preloadImages = async () => {
      let loadedCount = 0;
      const images = new Array(frameCount).fill(null);

      // Helper function to load a single image
      const loadImage = (index) => {
        return new Promise((resolve) => {
          const img = new Image();
          const paddedIndex = index.toString().padStart(padLength, '0');
          const src = `${imagePathPrefix}${paddedIndex}${imageExtension}`;
          
          img.onload = () => {
            loadedCount++;
            setImagesLoaded(loadedCount);
            images[index - startIndex] = img;
            
            if (index === startIndex) {
              requestAnimationFrame(() => drawImageCentered(img));
            }
            resolve();
          };
          
          img.onerror = resolve; // Continue even if error
          img.src = src;
        });
      };

      imagesRef.current = images; // Make array available immediately

      // PHASE 1: Load the first 10 frames IMMEDIATELY (so initial scroll is lag-free)
      const initialPromises = [];
      for (let i = startIndex; i < startIndex + Math.min(10, frameCount); i++) {
        initialPromises.push(loadImage(i));
      }
      await Promise.all(initialPromises);

      // PHASE 2: Lazy load the rest in the background (chunks of 10) to prevent network/CPU choking
      const remainingFrames = frameCount - 10;
      if (remainingFrames > 0) {
        for (let i = startIndex + 10; i < startIndex + frameCount; i += 10) {
          const chunkPromises = [];
          for (let j = i; j < Math.min(i + 10, startIndex + frameCount); j++) {
            chunkPromises.push(loadImage(j));
          }
          await Promise.all(chunkPromises); // Wait for chunk to finish before requesting more
        }
      }
    };

    preloadImages();
  }, [frameCount, imagePathPrefix, imageExtension, startIndex, padLength]);

  // Handle Canvas Resizing
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Redraw current frame after resize
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
    const frameIndex = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
    
    if (imagesRef.current[frameIndex]) {
      drawImageCentered(imagesRef.current[frameIndex]);
    }
  };

  const drawImageCentered = (img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    
    const logicalWidth = window.innerWidth;
    const logicalHeight = window.innerHeight;
    
    const canvasRatio = logicalWidth / logicalHeight;
    const imgRatio = img.width / img.height;

    let renderWidth, renderHeight, xOffset, yOffset;

    if (canvasRatio > imgRatio) {
      renderWidth = logicalWidth;
      renderHeight = logicalWidth / imgRatio;
      xOffset = 0;
      yOffset = (logicalHeight - renderHeight) / 2;
    } else {
      renderHeight = logicalHeight;
      renderWidth = logicalHeight * imgRatio;
      yOffset = 0;
      xOffset = (logicalWidth - renderWidth) / 2;
    }

    ctx.clearRect(0, 0, logicalWidth, logicalHeight);
    ctx.drawImage(img, xOffset, yOffset, renderWidth, renderHeight);
  };

  // Scroll listener using Framer Motion Spring Physics for buttery smooth scrubbing
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const isTickingRef = useRef(false);

  useEffect(() => {
    // Set initial size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (imagesRef.current.length === 0) return;

    // On mobile screens, the page is much longer, so we want the video to scrub faster
    // and finish earlier rather than dragging out over the entire tall page.
    const isMobile = window.innerWidth < 768;
    const progressMultiplier = isMobile ? 1.15 : 1.0; 
    const adjustedProgress = Math.min(1, latest * progressMultiplier);

    // 'adjustedProgress' is a perfectly smoothed float between 0 and 1
    const frameIndex = Math.min(frameCount - 1, Math.floor(adjustedProgress * frameCount));
    
    setOpacityAmount(0.4 + (adjustedProgress * 0.45));

    if (!isTickingRef.current) {
      isTickingRef.current = true;
      requestAnimationFrame(() => {
        const img = imagesRef.current[frameIndex];
        if (img) drawImageCentered(img);
        isTickingRef.current = false;
      });
    }
  });

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-cafe-charcoal">
      
      {/* Loading state indicator */}
      {imagesLoaded < frameCount && (
        <div className="absolute inset-0 flex items-center justify-center text-cafe-cream/50 font-serif text-sm z-20 pointer-events-none">
          Loading Cinematic Experience ({Math.round((imagesLoaded / frameCount) * 100)}%)
        </div>
      )}

      {/* The high-performance canvas scrubber */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Cinematic dark overlay to keep text readable */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-75 ease-out bg-cafe-charcoal"
        style={{ opacity: opacityAmount }}
      />
    </div>
  );
};

export default CanvasScrollBackground;
