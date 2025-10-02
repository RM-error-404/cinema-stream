
import { useState, useEffect, useCallback } from 'react'
import { TMDBMovie, tmdbService } from '../services/tmdbApi'

interface UseMoviesResult {
  movies: TMDBMovie[]
  loading: boolean
  error: string | null
  refetch: () => void
}

interface UseMoviesOptions {
  category?: 'trending' | 'popular' | 'top_rated' | 'now_playing' | 'upcoming'
  genreId?: number
  query?: string
  autoFetch?: boolean
}

export const useMovies = (options: UseMoviesOptions = {}): UseMoviesResult => {
  const { category = 'popular', genreId, query, autoFetch = true } = options
  
  const [movies, setMovies] = useState<TMDBMovie[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMovies = useCallback(async () => {
    if (!autoFetch) return
    
    setLoading(true)
    setError(null)
    
    try {
      let result: TMDBMovie[] = []
      
      if (query) {
        result = await tmdbService.searchMovies(query)
      } else if (genreId) {
        result = await tmdbService.getMoviesByGenre(genreId)
      } else {
        switch (category) {
          case 'trending':
            result = await tmdbService.getTrending()
            break
          case 'popular':
            result = await tmdbService.getPopular()
            break
          case 'top_rated':
            result = await tmdbService.getTopRated()
            break
          case 'now_playing':
            result = await tmdbService.getNowPlaying()
            break
          case 'upcoming':
            result = await tmdbService.getUpcoming()
            break
          default:
            result = await tmdbService.getPopular()
        }
      }
      
      setMovies(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('Error fetching movies:', err)
    } finally {
      setLoading(false)
    }
  }, [category, genreId, query, autoFetch])

  const refetch = useCallback(() => {
    fetchMovies()
  }, [fetchMovies])

  useEffect(() => {
    fetchMovies()
  }, [fetchMovies])

  return { movies, loading, error, refetch }
}

// Hook for fetching multiple movie categories
export const useMovieCategories = () => {
  const trending = useMovies({ category: 'trending' })
  const popular = useMovies({ category: 'popular' })
  const topRated = useMovies({ category: 'top_rated' })
  const nowPlaying = useMovies({ category: 'now_playing' })
  const upcoming = useMovies({ category: 'upcoming' })

  const loading = trending.loading || popular.loading || topRated.loading || nowPlaying.loading || upcoming.loading
  const error = trending.error || popular.error || topRated.error || nowPlaying.error || upcoming.error

  return {
    trending: trending.movies,
    popular: popular.movies,
    topRated: topRated.movies,
    nowPlaying: nowPlaying.movies,
    upcoming: upcoming.movies,
    loading,
    error,
    refetch: () => {
      trending.refetch()
      popular.refetch()
      topRated.refetch()
      nowPlaying.refetch()
      upcoming.refetch()
    }
  }
}
