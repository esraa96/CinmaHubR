import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tmdbAPI } from '@/lib/tmdb';
import { useAuth } from '@/context/AuthContext';
import { Star, Calendar, Clock, Heart, Play, ArrowLeft, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { MovieCard } from '@/components/MovieCard';
import toast from 'react-hot-toast';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchMovieDetails();
  }, [id]);

  useEffect(() => {
    if (movie) {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      setIsFavorite(favorites.some(fav => fav.id === movie.id));
    }
  }, [movie]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      const data = await tmdbAPI.getMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError('Failed to load movie details');
      console.error('Movie details error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (!user) {
      toast.error('Please sign in to add favorites');
      return;
    }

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
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          vote_count: movie.vote_count || 0,
          type: 'movie'
        };
        favorites.push(movieData);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 animate-pulse">
        <div className="relative h-[70vh] bg-gray-300 dark:bg-gray-700"></div>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="space-y-4">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Movie not found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error || 'The movie you are looking for does not exist.'}
          </p>
          <Link
            to="/"
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-6 py-3 rounded-lg font-medium transition-all duration-200"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path
    ? tmdbAPI.getBackdropURL(movie.backdrop_path, 'w1280')
    : null;

  const posterUrl = movie.poster_path
    ? tmdbAPI.getImageURL(movie.poster_path, 'w500')
    : '/placeholder-movie.jpg';

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A';

  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : 'N/A';

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  const trailer = movie.videos?.results?.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        {backdropUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/30 to-gray-950/10" />
        
        <div className="relative z-10 flex items-center py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-10">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-white hover:text-cinema-gold transition-colors mb-6"
            >
              <ArrowLeft size={20} />
              <span>Back to Home</span>
            </Link>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Poster */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-shrink-0"
              >
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-64 h-96 object-cover rounded-xl shadow-2xl"
                />
              </motion.div>

              {/* Movie Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 text-white"
              >
                <h1 className="text-4xl sm:text-6xl font-bold mb-4 break-words hyphens-auto pr-4">
                  {movie.title}
                </h1>

                {movie.tagline && (
                  <p className="text-xl text-cinema-gold mb-6 italic">
                    "{movie.tagline}"
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center space-x-2">
                    <Star className="text-cinema-gold" size={20} fill="currentColor" />
                    <span className="text-lg font-semibold">{rating}</span>
                    <span className="text-gray-300">({movie.vote_count} votes)</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Calendar className="text-cinema-gold" size={20} />
                    <span>{releaseYear}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Clock className="text-cinema-gold" size={20} />
                    <span>{runtime}</span>
                  </div>
                </div>

                {/* Genres */}
                {movie.genres && movie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <button className="flex items-center space-x-2 bg-cinema-gold hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold transition-colors">
                    <Play size={20} fill="currentColor" />
                    <span>Watch Movie</span>
                  </button>

                  <button className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <span>Download</span>
                  </button>

                  {trailer && (
                    <a
                      href={`https://www.youtube.com/watch?v=${trailer.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-cinema-gold hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      <Play size={20} fill="currentColor" />
                      <span>Watch Trailer</span>
                    </a>
                  )}

                  {user && (
                    <button
                      onClick={handleFavoriteToggle}
                      className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                        isFavorite
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-white/20 dark:hover:bg-white/30 dark:text-white backdrop-blur-sm'
                      }`}
                    >
                      <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
                      <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                    </button>
                  )}
                </div>

                {/* Overview */}
                <p className="text-lg leading-relaxed max-w-3xl">
                  {movie.overview}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Cast */}
        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <Users className="text-yellow-600 dark:text-cinema-gold" size={24} />
              <h2 className="text-2xl font-bold text-black dark:text-white">Cast</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {movie.credits.cast.slice(0, 12).map((person) => (
                <div key={person.id} className="text-center">
                  <img
                    src={
                      person.profile_path
                        ? tmdbAPI.getImageURL(person.profile_path, 'w185')
                        : '/placeholder-person.jpg'
                    }
                    alt={person.name}
                    className="w-full aspect-[2/3] object-cover rounded-lg mb-2"
                  />
                  <h3 className="font-semibold text-black dark:text-white text-sm">
                    {person.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">
                    {person.character}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar Movies */}
        {movie.similar?.results && movie.similar.results.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
              Similar Movies
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6">
              {movie.similar.results.slice(0, 12).map((similarMovie) => (
                <MovieCard
                  key={similarMovie.id}
                  movie={similarMovie}
                  showFavorite={!!user}
                  type="movie"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}