import { Heart, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🎬</div>
              <span className="text-xl font-bold text-gradient">CinemaHub</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Your ultimate destination for movie discovery. Find trending movies, create watchlists, and explore the world of cinema.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-gray-400 hover:text-blue-500 cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram size={20} className="text-gray-400 hover:text-pink-500 cursor-pointer transition-colors" />
              <Youtube size={20} className="text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Home</a></li>
              <li><a href="/trending" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Trending Movies</a></li>
              <li><a href="/popular" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Popular Movies</a></li>
              <li><a href="/favorites" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">My Favorites</a></li>
              <li><a href="/search" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Search Movies</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Action Movies</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Comedy Movies</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Drama Movies</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Horror Movies</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors">Sci-Fi Movies</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">esrawad99@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">+20 1144172992</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">123 Cinema Street, Movie City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div></div>
            <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-500">
              <a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Help Center</a>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-xs text-gray-400 dark:text-gray-600">
              © 2024 CinemaHub. All rights reserved. Movie data provided by TMDB.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}