
import React from 'react'
import { Link } from 'react-router-dom'
import {Play, Star, Clock} from 'lucide-react'
import { motion } from 'framer-motion'

interface Movie {
  id: string
  title: string
  poster: string
  backdrop: string
  rating: number
  duration: string
  genre: string
  year: number
  description: string
}

interface MovieCardProps {
  movie: Movie
  viewMode?: 'grid' | 'list'
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, viewMode = 'grid' }) => {
  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gray-900 rounded-lg overflow-hidden flex"
      >
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-24 h-36 object-cover"
        />
        <div className="p-4 flex-1">
          <h3 className="text-white font-semibold text-lg mb-2">{movie.title}</h3>
          <div className="flex items-center space-x-4 mb-2">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-gray-300 text-sm">{movie.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className="text-gray-300 text-sm">{movie.duration}</span>
            </div>
            <span className="text-gray-300 text-sm">{movie.year}</span>
          </div>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">{movie.description}</p>
          <Link
            to={`/watch/${movie.id}`}
            className="inline-flex items-center space-x-1 text-red-500 hover:text-red-400 text-sm"
          >
            <Play className="h-4 w-4" />
            <span>Watch Now</span>
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="group relative cursor-pointer"
    >
      <Link to={`/watch/${movie.id}`}>
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-red-600 text-white p-3 rounded-full">
              <Play className="h-6 w-6 ml-1" />
            </div>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black/80 text-white px-2 py-1 rounded-md flex items-center space-x-1">
            <Star className="h-3 w-3 text-yellow-400 fill-current" />
            <span className="text-xs font-semibold">{movie.rating}</span>
          </div>
        </div>

        <div className="mt-3">
          <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2 group-hover:text-red-400 transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{movie.year}</span>
            <span>{movie.genre}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default MovieCard
