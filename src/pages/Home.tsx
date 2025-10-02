
import React from 'react'
import { motion } from 'framer-motion'
import MovieCarousel from '../components/MovieCarousel'
import { useMovieCategories } from '../hooks/useMovies'
import {Loader2, AlertCircle} from 'lucide-react'

const Home = () => {
  const { trending, popular, topRated, nowPlaying, upcoming, loading, error } = useMovieCategories()

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-red-600 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Loading amazing movies...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-white text-xl font-semibold mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      {/* Hero Carousel */}
      {trending.length > 0 && (
        <MovieCarousel
          movies={trending}
          title="Featured"
          variant="hero"
          autoplay={true}
          showControls={true}
        />
      )}

      {/* Content Sections */}
      <div className="bg-black">
        {/* Trending Movies */}
        {trending.length > 0 && (
          <MovieCarousel
            movies={trending}
            title="🔥 Trending Now"
            autoplay={true}
            showControls={true}
          />
        )}

        {/* Now Playing */}
        {nowPlaying.length > 0 && (
          <MovieCarousel
            movies={nowPlaying}
            title="🎬 Now Playing"
            showControls={true}
          />
        )}

        {/* Popular Movies */}
        {popular.length > 0 && (
          <MovieCarousel
            movies={popular}
            title="⭐ Popular Movies"
            showControls={true}
          />
        )}

        {/* Top Rated */}
        {topRated.length > 0 && (
          <MovieCarousel
            movies={topRated}
            title="🏆 Top Rated"
            showControls={true}
          />
        )}

        {/* Upcoming */}
        {upcoming.length > 0 && (
          <MovieCarousel
            movies={upcoming}
            title="🚀 Coming Soon"
            showControls={true}
          />
        )}

        {/* Footer Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Your Ultimate Movie Experience
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Discover thousands of movies, from the latest blockbusters to timeless classics. 
                Stream in HD quality with our premium movie collection.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
