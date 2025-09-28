import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import Home from '@/pages/Home';
import Favorites from '@/pages/Favorites';
import Search from '@/pages/Search';
import MovieDetails from '@/pages/MovieDetails';
import Auth from '@/pages/Auth';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <div className="flex flex-col min-h-screen bg-gray-950 dark:bg-gray-950 light:bg-gray-50 text-white dark:text-white light:text-gray-900 transition-colors duration-300">
          <NavBar />
          <main className="flex-1 relative">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/search" element={<Search />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/auth/signin" element={<Auth />} />
              <Route path="/auth/signup" element={<Auth />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            className: 'dark:bg-gray-800 dark:text-white',
            style: {
              background: '#1F2937',
              color: '#F9FAFB',
              border: '1px solid #374151',
              borderRadius: '12px',
            },
            success: {
              iconTheme: {
                primary: '#FFD700',
                secondary: '#000',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#FFF',
              },
            },
          }}
        />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;