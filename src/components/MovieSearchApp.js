import React, { useState } from 'react';
import { Search, Film, Calendar, AlertCircle } from 'lucide-react';

export default function MovieSearchApp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const API_KEY = '1f5dc5b9'; 
  const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

  const searchMovies = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(`${API_URL}&s=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
        setError('');
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black bg-opacity-30 backdrop-blur-md border-b border-white border-opacity-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Film className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-white">Movie Finder</h1>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for movies..."
              className="w-full px-6 py-4 pr-14 rounded-full bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-lg"
            />
            <button
              onClick={searchMovies}
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
              <Film className="w-8 h-8 text-purple-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="max-w-md mx-auto bg-red-500 bg-opacity-20 backdrop-blur-md border border-red-400 border-opacity-30 rounded-2xl p-6 flex items-center gap-4">
            <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0" />
            <p className="text-red-100">{error}</p>
          </div>
        )}

        {/* Movies Grid */}
        {!loading && movies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="group bg-white bg-opacity-10 backdrop-blur-md rounded-2xl overflow-hidden border border-white border-opacity-20 hover:border-purple-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-gray-800">
                  {movie.Poster !== 'N/A' ? (
                    <img
                      src={movie.Poster}
                      alt={movie.Title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Film className="w-16 h-16 text-gray-600" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                    {movie.Title}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{movie.Year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && movies.length === 0 && hasSearched && (
          <div className="text-center py-20">
            <Film className="w-20 h-20 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 text-xl">No movies found</p>
          </div>
        )}

        {/* Initial State */}
        {!loading && !error && movies.length === 0 && !hasSearched && (
          <div className="text-center py-20">
            <Film className="w-24 h-24 text-purple-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-white text-2xl font-semibold mb-3">
              Discover Your Next Favorite Movie
            </h2>
            <p className="text-gray-300 text-lg">
              Search for any movie and explore its details
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-black bg-opacity-30 backdrop-blur-md border-t border-white border-opacity-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-400">
          <p>Powered by OMDb API</p>
        </div>
      </footer>
    </div>
  );
}