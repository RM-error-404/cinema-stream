
import axios from 'axios'

// API Configuration with environment variables for security
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p'

// Create axios instance with default config
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

// Type definitions for TMDB API responses
export interface TMDBMovie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  genre_ids: number[]
  adult: boolean
  original_language: string
  original_title: string
  popularity: number
  video: boolean
}

export interface TMDBResponse {
  page: number
  results: TMDBMovie[]
  total_pages: number
  total_results: number
}

export interface TMDBGenre {
  id: number
  name: string
}

export interface MovieDetails extends TMDBMovie {
  genres: TMDBGenre[]
  runtime: number
  budget: number
  revenue: number
  status: string
  tagline: string
  production_companies: Array<{
    id: number
    name: string
    logo_path: string | null
  }>
}

// Helper function to get full image URL
export const getImageUrl = (path: string | null, size: string = 'w500'): string => {
  if (!path) return 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400'
  return `${IMAGE_BASE_URL}/${size}${path}`
}

// Helper function to format runtime
export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

// API service functions
export const tmdbService = {
  // Get trending movies
  getTrending: async (timeWindow: 'day' | 'week' = 'week'): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>(`/trending/movie/${timeWindow}`)
      return response.data.results
    } catch (error) {
      console.error('Error fetching trending movies:', error)
      throw new Error('Failed to fetch trending movies')
    }
  },

  // Get popular movies
  getPopular: async (page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/movie/popular', {
        params: { page }
      })
      return response.data.results
    } catch (error) {
      console.error('Error fetching popular movies:', error)
      throw new Error('Failed to fetch popular movies')
    }
  },

  // Get top rated movies
  getTopRated: async (page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/movie/top_rated', {
        params: { page }
      })
      return response.data.results
    } catch (error) {
      console.error('Error fetching top rated movies:', error)
      throw new Error('Failed to fetch top rated movies')
    }
  },

  // Get now playing movies
  getNowPlaying: async (page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/movie/now_playing', {
        params: { page }
      })
      return response.data.results
    } catch (error) {
      console.error('Error fetching now playing movies:', error)
      throw new Error('Failed to fetch now playing movies')
    }
  },

  // Get upcoming movies
  getUpcoming: async (page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/movie/upcoming', {
        params: { page }
      })
      return response.data.results
    } catch (error) {
      console.error('Error fetching upcoming movies:', error)
      throw new Error('Failed to fetch upcoming movies')
    }
  },

  // Get movie details
  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    try {
      const response = await tmdbApi.get<MovieDetails>(`/movie/${movieId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching movie details:', error)
      throw new Error('Failed to fetch movie details')
    }
  },

  // Search movies
  searchMovies: async (query: string, page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/search/movie', {
        params: { query, page }
      })
      return response.data.results
    } catch (error) {
      console.error('Error searching movies:', error)
      throw new Error('Failed to search movies')
    }
  },

  // Get movies by genre
  getMoviesByGenre: async (genreId: number, page: number = 1): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>('/discover/movie', {
        params: { 
          with_genres: genreId,
          page,
          sort_by: 'popularity.desc'
        }
      })
      return response.data.results
    } catch (error) {
      console.error('Error fetching movies by genre:', error)
      throw new Error('Failed to fetch movies by genre')
    }
  },

  // Get movie genres
  getGenres: async (): Promise<TMDBGenre[]> => {
    try {
      const response = await tmdbApi.get<{ genres: TMDBGenre[] }>('/genre/movie/list')
      return response.data.genres
    } catch (error) {
      console.error('Error fetching genres:', error)
      throw new Error('Failed to fetch genres')
    }
  },

  // Get similar movies
  getSimilarMovies: async (movieId: number): Promise<TMDBMovie[]> => {
    try {
      const response = await tmdbApi.get<TMDBResponse>(`/movie/${movieId}/similar`)
      return response.data.results
    } catch (error) {
      console.error('Error fetching similar movies:', error)
      throw new Error('Failed to fetch similar movies')
    }
  },

  // Get movie videos (trailers, etc.)
  getMovieVideos: async (movieId: number) => {
    try {
      const response = await tmdbApi.get(`/movie/${movieId}/videos`)
      return response.data.results
    } catch (error) {
      console.error('Error fetching movie videos:', error)
      throw new Error('Failed to fetch movie videos')
    }
  }
}
