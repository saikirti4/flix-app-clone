import React, { useState, useEffect } from 'react';
// FIX: Removed the explicit '.jsx' extension from all component imports 
// to allow the build environment's module resolver to find the files.
import Navbar from './components/Navbar'; 
import HeroSlider from './components/HeroSlider'; 
import MovieRow from './components/MovieRow'; 

// --- Configuration ---
// Your OMDb API Key
const OMDB_API_KEY = "1f5dc5b9";

// List of popular movie titles to search for to simulate 'Trending' lists
const SEARCH_QUERIES = [
    'interstellar', 'inception', 'dark knight', 'matrix', 'star wars', 
    'pulp fiction', 'alien', 'parasite'
];

/**
 * --- Helper Function: Fetcher with Exponential Backoff ---
 * Safely fetches data from a given URL with retries on failure.
 */
const safeFetch = async (url, retries = 3) => {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        } catch (error) {
            if (i === retries - 1) throw error; // Throw if it's the last retry
            const delay = Math.pow(2, i) * 1000; // Exponential backoff (1s, 2s, 4s)
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};


/**
 * --- Main Component: App ---
 * Manages state, handles API fetching, and renders the page structure.
 */
const App = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [heroSlides, setHeroSlides] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Function to fetch data from OMDb API
  const fetchOmdbData = async () => {
    setIsLoading(true);
    const movieData = [];
    
    // 1. Fetch data for multiple "Trending" lists
    for (const query of SEARCH_QUERIES) {
        try {
            // OMDb search (s=) endpoint
            const data = await safeFetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&type=movie&apikey=${OMDB_API_KEY}`);
            
            if (data.Search) {
                // Map the results to a consistent format
                data.Search.forEach(item => {
                    // Filter out movies with missing titles or posters
                    if (item.Title && item.Poster !== 'N/A') {
                        movieData.push({
                            id: item.imdbID,
                            title: item.Title,
                            year: item.Year,
                            poster: item.Poster,
                        });
                    }
                });
            }
        } catch (error) {
            console.error(`Error fetching data for query "${query}":`, error);
        }
    }

    // 2. Process and Set Data for Display
    if (movieData.length > 0) {
        // Remove duplicates based on ID
        const uniqueMovies = Array.from(new Map(movieData.map(m => [m.id, m])).values());

        // Set Trending (e.g., first 10 results)
        setTrendingMovies(uniqueMovies.slice(0, 10));

        // Set Top Rated (e.g., next 10 results, or reversed list for variation)
        setTopRatedMovies(uniqueMovies.slice(10, 20).reverse());

        // Set Hero Slides (e.g., top 3 results)
        setHeroSlides(uniqueMovies.slice(0, 3).map(m => ({ 
            id: m.id,
            title: m.title, 
            tagline: `Experience the critically acclaimed film from ${m.year}!`, 
            background: `https://placehold.co/1920x800/222222/ffffff?text=${encodeURIComponent(m.title.toUpperCase())}+Featured` 
        })));
    }
    
    setIsLoading(false);
  };

  useEffect(() => {
    fetchOmdbData();
  }, []); // Run only once on mount


  // Render Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-fuchsia-500 text-3xl font-bold animate-pulse">
            Loading Cinematic FLIX...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 font-sans antialiased">
      <Navbar />
      <main>
        {/* Pass the dynamically fetched slides */}
        <HeroSlider slides={heroSlides} />

        {/* Content Rows */}
        <div className="-mt-16 relative z-10 space-y-10 pb-16">
          {/* Pass the dynamically fetched movie lists */}
          <MovieRow title="Trending Now" movies={trendingMovies} />
          {/* We reuse the data for different row titles for demonstration */}
          <MovieRow title="Top Rated Movies" movies={topRatedMovies} />
          <MovieRow title="Popular Series (Reusing Trending Data)" movies={trendingMovies.slice(5, 15)} />
        </div>
      </main>
      
      {/* Simple Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-800 bg-black/50">
        &copy; {new Date().getFullYear()} FLIX Clone. Data from OMDb API.
      </footer>
    </div>
  );
};

export default App;
