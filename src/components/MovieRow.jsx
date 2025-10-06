import React from 'react';
// FIX: Removing the explicit '.jsx' extension. This often forces the bundler 
// to use its default resolution logic, which should find MovieCard.jsx.
import MovieCard from './MovieCard'; 

/**
 * MovieRow Component
 * Horizontal scrollable list of MovieCards.
 */
const MovieRow = React.memo(({ title, movies }) => {
    // Check if movies array is valid and non-empty
    if (!movies || movies.length === 0) {
        return null; 
    }

    return (
        <section className="px-4 md:px-8 py-6">
            <h2 className="text-xl md:text-3xl font-extrabold text-white mb-4 tracking-wider">
                {title}
            </h2>
            <div className="flex overflow-x-scroll space-x-4 pb-4 custom-scrollbar">
                {movies.map(movie => (
                    // We use the unique IMDb ID as the key
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
            {/* Custom Scrollbar Hiding Style (for clean aesthetics) */}
            <style jsx="true">{`
              .custom-scrollbar::-webkit-scrollbar {
                display: none;
              }
              .custom-scrollbar {
                -ms-overflow-style: none; /* IE and Edge */
                scrollbar-width: none; /* Firefox */
              }
            `}</style>
        </section>
    );
});

export default MovieRow;
