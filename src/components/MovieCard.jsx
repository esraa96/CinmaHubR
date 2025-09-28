import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, Play, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { tmdbAPI } from '@/lib/tmdb';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export function MovieCard({ movie, showFavorite = true, onFavoriteChange, type = 'movie' }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const posterUrl = movie.poster_path
    ? tmdbAPI.getImageURL(movie.poster_path, 'w500')
    : '/placeholder-movie.jpg';

  const releaseDate = type === 'tv' ? movie.first_air_date : movie.release_date;
  const releaseYear = releaseDate
    ? new Date(releaseDate).getFullYear()
    : 'N/A';
  
  const title = type === 'tv' ? movie.name : movie.title;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.some(fav => fav.id === movie.id));
  }, [movie.id]);

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    
    setIsLoading(true);
    
    try {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      
      if (isFavorite) {
        const updated = favorites.filter(fav => fav.id !== movie.id);
        localStorage.setItem('favorites', JSON.stringify(updated));
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        const movieData = {
          id: movie.id,
          title: title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: releaseDate,
          vote_count: movie.vote_count || 0,
          type: type
        };
        favorites.push(movieData);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
      
      onFavoriteChange?.();
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCardClick = () => {
    const route = type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`;
    navigate(route);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      className="group cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-cinema-gold/20 transition-all duration-300">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={posterUrl}
            alt={title}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
            loading="lazy"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <motion.div 
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="bg-cinema-gold/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
              <Play className="text-black" size={20} fill="currentColor" />
            </div>
          </motion.div>

          {rating !== 'N/A' && (
            <motion.div 
              className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/95 dark:bg-black/90 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1 flex items-center space-x-1 border border-cinema-gold/30 shadow-lg"
              whileHover={{ scale: 1.1 }}
            >
              <Star className="text-yellow-600 dark:text-cinema-gold" size={10} fill="currentColor" />
              <span className="text-black dark:text-white text-xs font-bold">{rating}</span>
            </motion.div>
          )}

          {showFavorite && user && (
            <motion.button
              onClick={handleFavoriteToggle}
              disabled={isLoading}
              className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 dark:bg-black/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2 hover:bg-red-50 dark:hover:bg-red-600/90 transition-all duration-200 border border-gray-200 dark:border-white/20 shadow-lg"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart
                size={16}
                className={`transition-all duration-200 ${
                  isFavorite ? 'text-red-500 fill-current' : 'text-gray-800 dark:text-white hover:text-red-500'
                }`}
              />
            </motion.button>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="bg-white/95 dark:bg-black/90 backdrop-blur-sm rounded-lg p-2 sm:p-3 space-y-1 sm:space-y-2 shadow-lg border border-gray-200 dark:border-white/20">
              <h4 className="text-black dark:text-white font-semibold text-xs sm:text-sm line-clamp-1">{title}</h4>
              <div className="flex items-center justify-between text-xs">
                <span className="text-yellow-600 dark:text-cinema-gold font-medium">{releaseYear}</span>
                <div className="flex items-center space-x-1 text-gray-700 dark:text-gray-300">
                  <Star size={8} className="text-yellow-600 dark:text-cinema-gold" fill="currentColor" />
                  <span>{rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-2 sm:p-4 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
          <h3 className="font-semibold text-black dark:text-white text-xs sm:text-sm mb-1 sm:mb-2 line-clamp-2 group-hover:text-yellow-600 dark:group-hover:text-cinema-gold transition-colors duration-200">
            {title}
          </h3>
          
          <div className="flex items-center justify-between text-gray-700 dark:text-gray-400 text-xs">
            <div className="flex items-center space-x-1">
              <Calendar size={10} />
              <span className="text-xs">{releaseYear}</span>
            </div>
            
            {movie.vote_count > 0 && (
              <span className="text-gray-700 dark:text-gray-400 bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs">
                {movie.vote_count > 1000 ? `${(movie.vote_count/1000).toFixed(1)}k` : movie.vote_count}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}