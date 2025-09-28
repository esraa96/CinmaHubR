# CinemaHub - Professional Movie Discovery Platform (Vite Version)

A modern, responsive movie discovery platform built with **Vite + React**, featuring user authentication, favorites management, and a Netflix-inspired design.

## 🎬 Features

### Core Features
- **Movie Discovery**: Browse trending, popular, and now playing movies
- **Advanced Search**: Real-time search functionality
- **Movie Details**: Comprehensive movie information with cast, crew, and trailers
- **Responsive Design**: Mobile-first, optimized for all screen sizes

### User Features
- **Authentication**: Client-side authentication with form validation
- **Favorites Management**: Add/remove movies from personal favorites with localStorage
- **Dark/Light Mode**: Theme toggle with persistent user preference
- **Personal Dashboard**: Manage favorites with sorting and search functionality

### UI/UX Features
- **Modern Design**: Dark theme with cinematic gold accents
- **Smooth Animations**: Framer Motion animations and transitions
- **Loading States**: Skeleton loaders for better user experience
- **Toast Notifications**: Real-time feedback for user actions
- **Netflix-inspired Cards**: Professional movie cards with hover effects

## 🛠️ Technologies Used

- **Framework**: Vite + React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Data Fetching**: SWR for efficient data management
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Movie Data**: The Movie Database (TMDB) API
- **Language**: JavaScript/JSX

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- TMDB API key (free from [themoviedb.org](https://www.themoviedb.org/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Movie-App-Vite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your TMDB API key:
   ```
   VITE_TMDB_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── NavBar.jsx
│   ├── MovieCard.jsx
│   ├── SearchBar.jsx
│   ├── LoadingSkeleton.jsx
│   └── Footer.jsx
├── context/            # React Context providers
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Favorites.jsx
│   ├── Search.jsx
│   ├── MovieDetails.jsx
│   └── Auth.jsx
├── lib/                # Utility libraries
│   └── tmdb.js
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## 🎨 Features Overview

### Home Page
- Hero section with featured movie
- Multiple movie categories (Trending, Popular, Now Playing, etc.)
- Responsive grid layout
- Smooth animations

### Movie Details
- Full movie information
- Cast and crew details
- Similar movie recommendations
- Trailer integration
- Favorite toggle functionality

### Favorites
- Personal movie collection
- Search and sort functionality
- Persistent storage using localStorage
- Empty state handling

### Authentication
- Sign in/Sign up forms
- Form validation
- Local storage for user data
- Protected routes

### Search
- Real-time movie search
- Pagination support
- Loading states
- Empty state handling

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Key Differences from Next.js Version

1. **Build Tool**: Uses Vite instead of Next.js for faster development
2. **Routing**: React Router DOM instead of Next.js routing
3. **Image Handling**: Standard img tags instead of Next.js Image component
4. **API Routes**: Client-side only (no server-side API routes)
5. **Configuration**: Vite config instead of Next.js config

## 🎯 Performance Optimizations

- **Lazy Loading**: Images load on demand
- **Code Splitting**: Automatic with Vite
- **Caching**: SWR for efficient data fetching
- **Optimized Builds**: Vite's optimized production builds
- **Tree Shaking**: Automatic unused code elimination

## 📱 Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: Tailored for all screen sizes
- **Touch Friendly**: Optimized for touch interactions
- **Performance**: Fast loading on all devices

## 🔒 Authentication

- **Client-side Only**: No server required
- **Local Storage**: User data persisted locally
- **Form Validation**: Real-time validation
- **Protected Routes**: Conditional rendering based on auth state

## 🎬 Movie Data

All movie data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/):
- Movie details and metadata
- High-quality images and posters
- Cast and crew information
- Trailers and videos
- Similar movie recommendations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for the movie data API
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide React](https://lucide.dev/) for the icon library

---

**Built with ❤️ using Vite + React**