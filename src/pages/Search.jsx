import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MovieCard } from '@/components/MovieCard';
import { MovieGridSkeleton } from '@/components/LoadingSkeleton';
import { tmdbAPI } from '@/lib/tmdb';
import { useAuth } from '@/context/AuthContext';
import { Search, Film } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const { user } = useAuth();

  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (query) {
      searchMovies(query, 1);
    }
  }, [query]);

  const searchMovies = async (searchQuery, pageNum = 1) => {
    setLoading(true);
    setError(null);

    try {
      const data = await tmdbAPI.searchMovies(searchQuery, pageNum);
      
      if (pageNum === 1) {
        setMovies(data.results);
      } else {
        setMovies(prev => [...prev, ...data.results]);
      }
      
      setPage(pageNum);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (page < totalPages && !loading) {
      searchMovies(query, page + 1);
    }
  };

  if (!query) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Search size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Search for movies
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Use the search bar to find your favorite movies
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <Search className="text-cinema-gold" size={32} />
            <h1 className="text-3xl sm:text-4xl font-bold text-black dark:text-white">
              Search Results
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Results for: <span className="font-semibold text-cinema-gold">"{query}"</span>
          </p>
          {movies.length > 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              Found {movies.length} movies
            </p>
          )}
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8"
          >
            <p className="text-red-800 dark:text-red-400">{error}</p>
          </motion.div>
        )}

        {loading && movies.length === 0 ? (
          <MovieGridSkeleton count={20} />
        ) : movies.length === 0 && !loading ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Film size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No movies found
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Try searching with different keywords
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6"
            >
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  showFavorite={!!user}
                  type="movie"
                />
              ))}
            </motion.div>

            {/* Load More Button */}
            {page < totalPages && (
              <div className="text-center mt-12">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed text-black px-8 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}