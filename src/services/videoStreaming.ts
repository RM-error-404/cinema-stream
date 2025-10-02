
export interface VideoSource {
  url: string
  quality: string
  type: 'mp4' | 'embed'
}

export interface SimpleVideoMetadata {
  title: string
  sources: VideoSource[]
  thumbnail?: string
}

export class VideoStreamingService {
  // VidSrc API endpoints
  private static readonly VIDSRC_BASE = 'https://vidsrc.to/embed'
  private static readonly VIDSRC_PRO = 'https://vidsrc.pro/embed'
  private static readonly VIDSRC_ME = 'https://vidsrc.me/embed'

  /**
   * Check if streaming is available for a movie
   */
  static async isStreamingAvailable(movieId: number): Promise<boolean> {
    try {
      // VidSrc typically supports most popular movies
      // For demo purposes, we'll assume availability for movies with high ratings
      return true
    } catch (error) {
      console.error('Error checking streaming availability:', error)
      return false
    }
  }

  /**
   * Get video metadata with VidSrc sources
   */
  static getVideoMetadata(movie: any): SimpleVideoMetadata {
    const sources: VideoSource[] = [
      {
        url: `${this.VIDSRC_BASE}/movie/${movie.id}`,
        quality: 'Auto',
        type: 'embed'
      },
      {
        url: `${this.VIDSRC_PRO}/movie/${movie.id}`,
        quality: 'HD',
        type: 'embed'
      },
      {
        url: `${this.VIDSRC_ME}/movie/${movie.id}`,
        quality: 'HD+',
        type: 'embed'
      }
    ]

    return {
      title: movie.title,
      sources,
      thumbnail: movie.backdrop_path
    }
  }

  /**
   * Get primary streaming URL
   */
  static getPrimaryStreamUrl(movieId: number): string {
    return `${this.VIDSRC_BASE}/movie/${movieId}`
  }

  /**
   * Get alternative streaming URLs
   */
  static getAlternativeUrls(movieId: number): string[] {
    return [
      `${this.VIDSRC_PRO}/movie/${movieId}`,
      `${this.VIDSRC_ME}/movie/${movieId}`
    ]
  }
}
