import React from 'react';
import { motion } from 'framer-motion';

/**
 * MovieCard Component
 * Displays an individual movie poster with title and year.
 * Features a subtle zoom and pink glow on hover.
 */
const MovieCard = React.memo(({ movie }) => {
  // Framer Motion variants for hover effect
  const cardVariants = {
    rest: { scale: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.5)' },
    hover: {
      scale: 1.05,
      // Cinematic Pink Glow effect (Fuchsia-500 RGB: 236, 72, 153)
      boxShadow: '0 8px 24px rgba(236, 72, 153, 0.8)',
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div
      className="relative w-40 sm:w-44 md:w-52 lg:w-64 flex-shrink-0 cursor-pointer rounded-lg overflow-hidden transition-all duration-300 group"
      variants={cardVariants}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
    >
      {/* Poster Image */}
      <img
        src={movie.poster} // Use 'movie.poster' from OMDb data
        alt={movie.title}
        className="w-full h-auto object-cover transition duration-500 group-hover:brightness-110 aspect-[2/3]"
        loading="lazy"
        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/300x450/0f172a/ffffff?text=No+Poster"; }}
      />

      {/* Text Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-white text-sm sm:text-lg font-bold truncate">
          {movie.title}
        </h3>
        {/* Highlighted text in pink */}
        <p className="text-fuchsia-400 text-xs sm:text-sm font-medium">
          {movie.year}
        </p>
      </div>
    </motion.div>
  );
});

export default MovieCard;
