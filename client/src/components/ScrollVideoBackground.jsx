import React, { useEffect, useRef, useState } from 'react';

const ScrollVideoBackground = ({ videoSrc, overlayColor = 'rgba(28, 25, 23, 0.6)', timeline = [] }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const scrollYRef = useRef(0);
  const [duration, setDuration] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Preload video into memory (RAM) as a Blob so scrubbing is lightning fast without network/disk lag
  // Skip on mobile to save RAM and battery
  useEffect(() => {
    if (isMobile) {
      setVideoUrl(videoSrc);
      setIsLoaded(true);
      return;
    }

    fetch(videoSrc)
      .then(response => response.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setIsLoaded(true);
      })
      .catch(err => {
        console.error("Error preloading video:", err);
        setVideoUrl(videoSrc);
        setIsLoaded(true);
      });
      
    return () => {
      if (videoUrl && videoUrl !== videoSrc) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoSrc, isMobile]);

  useEffect(() => {
    if (reducedMotion) return;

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

    let frameId;
    let currentVideoTime = video.currentTime || 0;

    // Desktop: Scroll Scrubbing
    const updateVideoProgress = () => {
      if (!video || isNaN(duration) || duration === 0) {
        frameId = requestAnimationFrame(updateVideoProgress);
        return;
      }

      const scrollPosition = scrollYRef.current;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      let targetTime = 0;

      if (timeline && timeline.length > 0) {
        const offsets = timeline.map(point => {
          if (point.id === 'bottom') return { ...point, offset: maxScroll };
          const el = document.getElementById(point.id);
          return {
            ...point,
            offset: el ? Math.min(el.offsetTop, maxScroll) : (point.time / duration) * maxScroll
          };
        }).sort((a, b) => a.offset - b.offset);

        let currentSegment = offsets[0];
        let nextSegment = offsets[offsets.length - 1];

        for (let i = 0; i < offsets.length - 1; i++) {
          if (scrollPosition >= offsets[i].offset && scrollPosition <= offsets[i + 1].offset) {
            currentSegment = offsets[i];
            nextSegment = offsets[i + 1];
            break;
          }
        }

        if (scrollPosition >= nextSegment.offset) {
          targetTime = nextSegment.time;
        } else if (scrollPosition <= currentSegment.offset) {
          targetTime = currentSegment.time;
        } else {
          const segmentRange = nextSegment.offset - currentSegment.offset;
          const timeRange = nextSegment.time - currentSegment.time;
          if (segmentRange > 0) {
            const progress = (scrollPosition - currentSegment.offset) / segmentRange;
            targetTime = currentSegment.time + (progress * timeRange);
          } else {
            targetTime = currentSegment.time;
          }
        }
      } else {
        let scrollFraction = scrollPosition / maxScroll;
        scrollFraction = Math.max(0, Math.min(1, scrollFraction));
        targetTime = duration * scrollFraction;
      }

      // Smooth interpolation for desktop
      const lerpFactor = 0.05;
      currentVideoTime += (targetTime - currentVideoTime) * lerpFactor;

      if (video.readyState >= 2) {
        if (Math.abs(video.currentTime - currentVideoTime) > 0.03) {
          video.currentTime = currentVideoTime;
        }
      }

      frameId = requestAnimationFrame(updateVideoProgress);
    };

    // Mobile: Standard Play/Pause based on scroll limits
    const handleMobileScroll = () => {
      if (!video || video.readyState < 2) return;
      
      const scrollPosition = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      
      const isAtTop = scrollPosition <= 50;
      const isAtBottom = scrollPosition >= maxScroll - 50;
      
      if (isAtTop || isAtBottom) {
        if (!video.paused) video.pause();
      } else {
        if (video.paused) video.play().catch(e => console.error("Play blocked:", e));
      }
    };

    // Branch logic based on device
    if (isMobile) {
      handleMobileScroll(); // Initial check
      window.addEventListener('scroll', handleMobileScroll, { passive: true });
    } else {
      frameId = requestAnimationFrame(updateVideoProgress);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      if (isMobile) {
        window.removeEventListener('scroll', handleMobileScroll);
      } else {
        cancelAnimationFrame(frameId);
      }
    };
  }, [duration, reducedMotion, isMobile, timeline]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-cafe-charcoal flex items-center justify-center" ref={containerRef}>

      {reducedMotion ? (
        <div className="absolute w-full h-full bg-cafe-charcoal flex items-center justify-center text-cafe-cream/50">
          Cinematic video disabled (Reduced Motion)
        </div>
      ) : (
        <video
          ref={videoRef}
          src={videoUrl || videoSrc}
          onCanPlayThrough={() => setIsLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-center contrast-110 saturate-125 brightness-[1.05]"
          style={{ transform: 'translateZ(0)', willChange: 'transform' }}
          muted
          loop={isMobile}
          playsInline
          preload="auto"
        />
      )}

      {/* Cinematic overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: overlayColor }}
      />
    </div>
  );
};

export default ScrollVideoBackground;

