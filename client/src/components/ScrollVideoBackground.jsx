import React, { useEffect, useRef, useState } from 'react';

const ScrollVideoBackground = ({ videoSrc, overlayColor = 'rgba(28, 25, 23, 0.6)' }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [duration, setDuration] = useState(0);

  const [videoUrl, setVideoUrl] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload video into memory (RAM) as a Blob so scrubbing is lightning fast without network/disk lag
  useEffect(() => {
    fetch(videoSrc)
      .then(response => response.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setIsLoaded(true);
      })
      .catch(err => console.error("Error preloading video:", err));
      
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoSrc]);

  useEffect(() => {
    if (!isLoaded) return;
    
    let frameId;
    const video = videoRef.current;
    
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    if (video.readyState >= 1) {
      setDuration(video.duration);
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
    }

      let currentVideoTime = video.currentTime || 0;

      const updateVideoProgress = () => {
        if (!video || isNaN(duration) || duration === 0) {
          frameId = requestAnimationFrame(updateVideoProgress);
          return;
        }

        const scrollPosition = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        
        let scrollFraction = 0;
        if (maxScroll > 0) {
          scrollFraction = scrollPosition / maxScroll;
        }
        
        // Clamp between 0 and 1
        scrollFraction = Math.max(0, Math.min(1, scrollFraction));
        
        const targetTime = duration * scrollFraction;
        
        // Linear interpolation for smooth playback (slower lerp = smoother glide)
        currentVideoTime += (targetTime - currentVideoTime) * 0.05;
        
        // Avoid excessive updates and errors (0.03 is roughly 1 frame at 30fps)
        if (video.readyState >= 2) { 
          if (Math.abs(video.currentTime - currentVideoTime) > 0.03) {
            video.currentTime = currentVideoTime;
          }
        }

      frameId = requestAnimationFrame(updateVideoProgress);
    };

    // Start loop
    frameId = requestAnimationFrame(updateVideoProgress);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      cancelAnimationFrame(frameId);
    };
  }, [duration, isLoaded]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-cafe-charcoal flex items-center justify-center" ref={containerRef}>
      
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-cafe-charcoal">
          <div className="w-12 h-12 border-4 border-cafe-cream/20 border-t-cafe-caramel rounded-full animate-spin mb-4"></div>
          <p className="text-cafe-cream/70 font-sans tracking-widest uppercase text-sm animate-pulse">Loading Cinematic Experience...</p>
        </div>
      )}

      <video
        ref={videoRef}
        src={videoUrl || videoSrc}
        className="absolute w-full h-full object-cover contrast-110 saturate-125 brightness-[1.05] scale-[1.04] translate-x-4 translate-y-4 origin-bottom-right"
        style={{ transform: 'translateZ(0)', willChange: 'transform' }}
        muted
        playsInline
        preload="auto"
      />
      {/* Cinematic overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: overlayColor }}
      />
    </div>
  );
};

export default ScrollVideoBackground;
