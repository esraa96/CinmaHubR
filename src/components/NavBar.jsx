import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Home, LogOut, Menu, X, Sun, Moon, User } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

export function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-xl sm:text-2xl">🎬</div>
            <span className="text-lg sm:text-xl font-bold text-gradient">CinemaHub</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-1 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors">
              <Home size={18} />
              <span>Home</span>
            </Link>
            
            <Link to="/favorites" className="flex items-center space-x-1 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors">
              <Heart size={18} />
              <span>Favorites</span>
            </Link>
          </div>

          <SearchBar className="hidden sm:block max-w-md mx-4 flex-1" />

          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800/50 dark:hover:bg-gray-700 transition-colors duration-200"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-gray-600" />}
            </button>
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                    <User size={16} className="text-black" />
                  </div>
                  <span className="text-sm text-gray-800 dark:text-gray-300">Hi, {user.name}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-1 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors"
                >
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/auth/signin" className="text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link to="/auth/signup" className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-4 py-2 rounded-lg font-medium transition-all duration-200">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="sm:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <div className="space-y-4">
              <SearchBar className="w-full" />

              <div className="space-y-2">
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-2 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white py-2"
                >
                  <Home size={18} />
                  <span>Home</span>
                </Link>
                
                <Link
                  to="/favorites"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-2 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white py-2"
                >
                  <Heart size={18} />
                  <span>Favorites</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 py-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                        <User size={16} className="text-black" />
                      </div>
                      <span className="text-sm text-gray-800 dark:text-gray-300">Hi, {user.name}</span>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center space-x-2 text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white py-2"
                    >
                      <LogOut size={18} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/auth/signin"
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-gray-800 hover:text-black dark:text-gray-300 dark:hover:text-white py-2"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth/signup"
                      onClick={() => setIsMenuOpen(false)}
                      className="block bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-4 py-2 rounded-lg font-medium text-center transition-all duration-200"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}