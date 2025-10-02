
import React, { useCallback, useEffect, useState } from 'react'
import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import {ChevronLeft, ChevronRight, Play, Star, Info} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { TMDBMovie, getImageUrl } from '../services/tmdbApi'

interface MovieCarouselProps {
  movies: TMDBMovie[]
  title: string
  autoplay?: boolean
  showControls?: boolean
  variant?: 'hero' | 'standard'
}

const MovieCarousel: React.FC<MovieCarouselProps> = ({
  movies,
  title,
  autoplay = false,
  showControls = true,
  variant = 'standard'
}) => {
  const options: EmblaOptionsType = { loop: true, align: 'start' }
  const autoplayPlugin = autoplay ? [Autoplay({ delay: 4000, stopOnInteraction: false })] : []
  
  const [emblaRef, emblaApi] = useEmblaCarousel(options, autoplayPlugin)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  if (variant === 'hero') {
    return (
      <div className="relative h-screen overflow-hidden">
        {/* Fixed: Added top padding to account for navbar */}
        <div className="embla pt-16" ref={emblaRef}>
          <div className="embla__container flex">
            {movies.slice(0, 5).map((movie, index) => (
              <div key={movie.id} className="embla__slide flex-none w-full relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
                    backgroundPosition: 'center 20%', // Better positioning
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                </div>
                
                <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: selectedIndex === index ? 1 : 0, y: selectedIndex === index ? 0 : 50 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mt-8" // Added margin top for better spacing
                  >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent leading-tight">
                      {movie.title}
                    </h1>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="flex items-center space-x-1">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        <span className="text-white font-semibold">{movie.vote_average.toFixed(1)}</span>
                      </div>
                      <span className="text-gray-300">{new Date(movie.release_date).getFullYear()}</span>
                    </div>
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed line-clamp-3">
                      {movie.overview}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Link
                        to={`/watch/${movie.id}`}
                        className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        <Play className="h-5 w-5" />
                        <span>Watch Now</span>
                      </Link>
                      <button className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                        <Info className="h-5 w-5" />
                        <span>More Info</span>
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === selectedIndex ? 'bg-red-600 scale-125' : 'bg-white/30 hover:bg-white/50'
              }`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        {showControls && (
          <>
            <button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm z-20"
              onClick={scrollPrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm z-20"
              onClick={scrollNext}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold text-white"
          >
            {title}
          </motion.h2>
          
          {showControls && (
            <div className="flex space-x-2">
              <button
                className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full transition-colors"
                onClick={scrollPrev}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full transition-colors"
                onClick={scrollNext}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {movies.map((movie, index) => (
              <div key={movie.id} className="embla__slide flex-none w-48 md:w-56 mr-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="group relative cursor-pointer"
                >
                  <Link to={`/watch/${movie.id}`}>
                    <div className="relative overflow-hidden rounded-lg shadow-xl">
                      <img
                        src={getImageUrl(movie.poster_path)}
                        alt={movie.title}
                        className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="bg-red-600 text-white p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Play className="h-6 w-6 ml-1" />
                        </div>
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute top-3 right-3 bg-black/80 text-white px-2 py-1 rounded-md flex items-center space-x-1 backdrop-blur-sm">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="text-xs font-semibold">{movie.vote_average.toFixed(1)}</span>
                      </div>

                      {/* Movie Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                          {movie.title}
                        </h3>
                        <p className="text-gray-300 text-xs">
                          {new Date(movie.release_date).getFullYear()}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MovieCarousel
