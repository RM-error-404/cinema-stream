
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {Play, Star, Clock, Calendar, ArrowLeft, Share2, Heart, Loader2, Download, Info} from 'lucide-react'
import { motion } from 'framer-motion'
import MovieCarousel from '../components/MovieCarousel'
import VideoPlayer from '../components/VideoPlayer'
import { tmdbService, MovieDetails, TMDBMovie, getImageUrl, formatRuntime } from '../services/tmdbApi'
import { VideoStreamingService, SimpleVideoMetadata } from '../services/videoStreaming'
import toast from 'react-hot-toast'

const Watch = () => {
  const { id } = useParams<{ id: string }>()
  const [movie, setMovie] = useState<MovieDetails | null>(null)
  const [similarMovies, setSimilarMovies] = useState<TMDBMovie[]>([])
  const [videos, setVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isTrailerMode, setIsTrailerMode] = useState(false)
  const [streamingAvailable, setStreamingAvailable] = useState(false)
  const [videoMetadata, setVideoMetadata] = useState<SimpleVideoMetadata | null>(null)

  useEffect(() => {
    const fetchMovieData = async () => {
      if (!id) return

      setLoading(true)
      setError(null)

      try {
        const movieId = parseInt(id)
        
        // Fetch movie details, similar movies, and videos in parallel
        const [movieDetails, similar, movieVideos] = await Promise.all([
          tmdbService.getMovieDetails(movieId),
          tmdbService.getSimilarMovies(movieId),
          tmdbService.getMovieVideos(movieId)
        ])

        setMovie(movieDetails)
        setSimilarMovies(similar)
        setVideos(movieVideos)

        // Check streaming availability and get metadata
        const isAvailable = await VideoStreamingService.isStreamingAvailable(movieId)
        setStreamingAvailable(isAvailable)

        if (isAvailable) {
          const metadata = VideoStreamingService.getVideoMetadata(movieDetails)
          setVideoMetadata(metadata)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load movie')
        console.error('Error fetching movie data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchMovieData()
  }, [id])

  const handleShare = () => {
    if (navigator.share && movie) {
      navigator.share({
        title: movie.title,
        text: movie.overview,
        url: window.location.href,
      }).catch(console.error)
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  const handleWatchlist = () => {
    toast.success('Added to watchlist!')
  }

  const handleWatchMovie = () => {
    if (streamingAvailable && videoMetadata) {
      setIsPlaying(true)
      setIsTrailerMode(false)
    } else {
      toast.error('Movie streaming not available. Try the trailer instead.')
    }
  }

  const handleWatchTrailer = () => {
    const trailer = videos.find(video => 
      video.type === 'Trailer' && video.site === 'YouTube'
    ) || videos.find(video => video.site === 'YouTube')

    if (trailer) {
      setIsPlaying(true)
      setIsTrailerMode(true)
    } else {
      toast.error('No trailer available for this movie.')
    }
  }

  const handleDownload = () => {
    toast.info('Download feature would be available with premium subscription')
  }

  const trailer = videos.find(video => 
    video.type === 'Trailer' && video.site === 'YouTube'
  ) || videos.find(video => video.site === 'YouTube')

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-red-600 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Loading movie details...</p>
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <h2 className="text-white text-xl font-semibold mb-2">Movie not found</h2>
          <p className="text-gray-400 mb-6">{error || 'The movie you\'re looking for doesn\'t exist.'}</p>
          <Link
            to="/"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors inline-flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative h-screen pt-16">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
            backgroundPosition: 'center 20%',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        </div>

        {/* Navigation */}
        <div className="relative z-10 pt-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
        
        <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-8 lg:space-y-0 lg:space-x-12">
            {/* Movie Poster */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-shrink-0"
            >
              <img
                src={getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className="w-72 lg:w-80 rounded-lg shadow-2xl"
              />
            </motion.div>

            {/* Movie Details */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl"
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent leading-tight">
                {movie.title}
              </h1>
              
              {movie.tagline && (
                <p className="text-xl text-gray-300 italic mb-6">"{movie.tagline}"</p>
              )}

              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center space-x-1">
                  <Star className="h-6 w-6 text-yellow-400 fill-current" />
                  <span className="text-white font-semibold text-lg">{movie.vote_average.toFixed(1)}</span>
                  <span className="text-gray-400">({movie.vote_count.toLocaleString()} votes)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-300">{formatRuntime(movie.runtime)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-300">{new Date(movie.release_date).getFullYear()}</span>
                </div>
              </div>

              {/* Streaming Status */}
              <div className="flex items-center space-x-2 mb-6">
                <div className={`w-3 h-3 rounded-full ${streamingAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-gray-300">
                  {streamingAvailable ? 'Available for streaming' : 'Trailer only'}
                </span>
                {streamingAvailable && (
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
                    HD • Multiple Sources
                  </span>
                )}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-red-600/20 border border-red-600 text-red-400 text-sm rounded-full"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                {movie.overview}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleWatchMovie}
                  disabled={!streamingAvailable}
                  className={`flex items-center space-x-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                    streamingAvailable
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-gray-600 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  <Play className="h-5 w-5" />
                  <span>Watch Movie</span>
                </button>
                
                {trailer && (
                  <button
                    onClick={handleWatchTrailer}
                    className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  >
                    <Play className="h-5 w-5" />
                    <span>Watch Trailer</span>
                  </button>
                )}

                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                >
                  <Download className="h-5 w-5" />
                </button>

                <button
                  onClick={handleWatchlist}
                  className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                >
                  <Heart className="h-5 w-5" />
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>

              {/* Streaming Info */}
              {streamingAvailable && (
                <div className="mt-6 p-4 bg-black/40 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2 mb-2">
                    <Info className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-400 font-semibold">Streaming Information</span>
                  </div>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>• Multiple streaming sources available</p>
                    <p>• HD quality with auto-switching</p>
                    <p>• Powered by VidSrc network</p>
                    <p>• Instant streaming, no downloads required</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Player */}
      {isPlaying && (
        <>
          {isTrailerMode && trailer ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-6xl max-h-[80vh] bg-black rounded-lg overflow-hidden relative">
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 bg-black/50 rounded-full backdrop-blur-sm z-10"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                  className="w-full h-full min-h-[400px]"
                  allowFullScreen
                  title={`${movie.title} - Trailer`}
                />
              </div>
            </motion.div>
          ) : (
            videoMetadata && (
              <VideoPlayer
                metadata={videoMetadata}
                movieId={parseInt(id!)}
                onClose={() => setIsPlaying(false)}
                autoplay={true}
              />
            )
          )}
        </>
      )}

      {/* Movie Information */}
      <div className="bg-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Production Info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Production Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Status</h3>
                  <p className="text-gray-400">{movie.status}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Budget</h3>
                  <p className="text-gray-400">
                    {movie.budget > 0 ? `$${movie.budget.toLocaleString()}` : 'Not disclosed'}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Revenue</h3>
                  <p className="text-gray-400">
                    {movie.revenue > 0 ? `$${movie.revenue.toLocaleString()}` : 'Not disclosed'}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Original Language</h3>
                  <p className="text-gray-400">{movie.original_language.toUpperCase()}</p>
                </div>
              </div>
            </motion.div>

            {/* Production Companies */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Production Companies</h2>
              <div className="space-y-4">
                {movie.production_companies.map((company) => (
                  <div key={company.id} className="flex items-center space-x-3">
                    {company.logo_path && (
                      <img
                        src={getImageUrl(company.logo_path, 'w92')}
                        alt={company.name}
                        className="w-12 h-12 object-contain bg-white rounded p-1"
                      />
                    )}
                    <span className="text-gray-300">{company.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Similar Movies */}
      {similarMovies.length > 0 && (
        <div className="bg-black pb-16">
          <MovieCarousel
            movies={similarMovies}
            title="You Might Also Like"
            showControls={true}
          />
        </div>
      )}
    </div>
  )
}

export default Watch
