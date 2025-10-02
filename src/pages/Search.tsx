
import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {Search as SearchIcon, Filter, Loader2, Film} from 'lucide-react'
import { motion } from 'framer-motion'
import MovieCard from '../components/MovieCard'
import { useMovies } from '../hooks/useMovies'
import { TMDBMovie, tmdbService, TMDBGenre } from '../services/tmdbApi'

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [genres, setGenres] = useState<TMDBGenre[]>([])
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'release_date'>('popularity')
  
  const { movies, loading, error } = useMovies({
    query: searchQuery,
    autoFetch: !!searchQuery
  })

  // Fetch genres on component mount
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreList = await tmdbService.getGenres()
        setGenres(genreList)
      } catch (err) {
        console.error('Error fetching genres:', err)
      }
    }
    fetchGenres()
  }, [])

  // Update search query from URL params
  useEffect(() => {
    const query = searchParams.get('q') || ''
    setSearchQuery(query)
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() })
    }
  }

  const filteredAndSortedMovies = React.useMemo(() => {
    let filtered = [...movies]

    // Filter by genre
    if (selectedGenre) {
      filtered = filtered.filter(movie => 
        movie.genre_ids.includes(selectedGenre)
      )
    }

    // Sort movies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.vote_average - a.vote_average
        case 'release_date':
          return new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
        case 'popularity':
        default:
          return b.popularity - a.popularity
      }
    })

    return filtered
  }, [movies, selectedGenre, sortBy])

  return (
    <div className="pt-16 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Search Movies
          </motion.h1>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative max-w-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for movies, actors, directors..."
                className="w-full bg-gray-900 text-white placeholder-gray-400 px-6 py-4 pl-12 rounded-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-lg"
              />
              <SearchIcon className="absolute left-4 top-4 h-6 w-6 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors font-semibold"
              >
                Search
              </button>
            </div>
          </form>

          {/* Filters */}
          {searchQuery && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-4"
            >
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <span className="text-gray-400 font-medium">Filters:</span>
              </div>

              {/* Genre Filter */}
              <select
                value={selectedGenre || ''}
                onChange={(e) => setSelectedGenre(e.target.value ? Number(e.target.value) : null)}
                className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">All Genres</option>
                {genres.map(genre => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>

              {/* Sort Filter */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'popularity' | 'rating' | 'release_date')}
                className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="release_date">Newest First</option>
              </select>

              {/* Clear Filters */}
              {(selectedGenre || sortBy !== 'popularity') && (
                <button
                  onClick={() => {
                    setSelectedGenre(null)
                    setSortBy('popularity')
                  }}
                  className="text-red-500 hover:text-red-400 text-sm font-medium"
                >
                  Clear Filters
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* Search Results */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="h-12 w-12 text-red-600 animate-spin mx-auto mb-4" />
              <p className="text-white text-lg">Searching movies...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && searchQuery && (
          <>
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-400">
                {filteredAndSortedMovies.length > 0 
                  ? `Found ${filteredAndSortedMovies.length} movie${filteredAndSortedMovies.length !== 1 ? 's' : ''} for "${searchQuery}"`
                  : `No movies found for "${searchQuery}"`
                }
              </p>
            </div>

            {/* Movie Grid */}
            {filteredAndSortedMovies.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
              >
                {filteredAndSortedMovies.map((movie, index) => (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <MovieCard 
                      movie={{
                        id: movie.id.toString(),
                        title: movie.title,
                        poster: movie.poster_path || '',
                        backdrop: movie.backdrop_path || '',
                        rating: movie.vote_average,
                        duration: '120m', // Default duration since TMDB doesn't provide this in search
                        genre: 'Movie',
                        year: new Date(movie.release_date).getFullYear(),
                        description: movie.overview
                      }} 
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <Film className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No movies found</h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search terms or filters
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedGenre(null)
                    setSortBy('popularity')
                    setSearchParams({})
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors"
                >
                  Clear Search
                </button>
              </motion.div>
            )}
          </>
        )}

        {/* No Search Query */}
        {!searchQuery && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <SearchIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Start your movie search</h3>
            <p className="text-gray-400">
              Enter a movie title, actor name, or director to find your next watch
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Search
