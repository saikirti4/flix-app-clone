import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * HeroSlider Component
 * Auto-playing full-width carousel for featured content with glassmorphism.
 */
const HeroSlider = React.memo(({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play logic
  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const next = (currentSlide + 1) % slides.length;
    // Change slide every 8 seconds
    const timeout = setTimeout(() => setCurrentSlide(next), 8000); 
    return () => clearTimeout(timeout);
  }, [currentSlide, slides]);

  // Handle case where slides data hasn't loaded yet
  if (!slides || slides.length === 0) {
    return (
        <div className="relative w-full h-[60vh] bg-zinc-900 flex items-center justify-center">
            <p className="text-gray-500 text-lg">Loading featured content...</p>
        </div>
    );
  }

  const slide = slides[currentSlide];

  // Framer Motion variants for slide content
  const contentVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: -50, transition: { duration: 0.5 } }
  };

  return (
    <div className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[85vh] overflow-hidden">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.background})` }}
        >
          {/* Cinematic Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

          {/* Slide Content (Glassmorphism Effect) */}
          <motion.div
            className="absolute bottom-10 md:bottom-20 left-4 md:left-12 lg:left-20 max-w-lg p-6 rounded-xl backdrop-blur-sm bg-white/10 border border-white/20 shadow-2xl"
            variants={contentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-2 tracking-tight">
              {slide.title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-6">
              {slide.tagline}
            </p>
            {/* Primary button updated to use Fuchsia */}
            <button className="px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 transition duration-300 text-white font-bold rounded-full shadow-lg transform hover:scale-105">
              Watch Now
            </button>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full cursor-pointer transition-colors duration-300 ${
              // Active dot updated to Fuchsia
              currentSlide === index ? 'bg-fuchsia-600' : 'bg-gray-400/50 hover:bg-gray-300/80'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
});

export default HeroSlider;
