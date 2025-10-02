
import React, { useState, useEffect } from 'react'
import {X, Play, AlertCircle, RotateCcw, ExternalLink} from 'lucide-react'
import { motion } from 'framer-motion'
import { SimpleVideoMetadata, VideoStreamingService } from '../services/videoStreaming'
import toast from 'react-hot-toast'

interface VideoPlayerProps {
  metadata: SimpleVideoMetadata
  onClose: () => void
  autoplay?: boolean
  movieId: number
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  metadata, 
  onClose, 
  autoplay = false,
  movieId 
}) => {
  const [currentSourceIndex, setCurrentSourceIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [showSourceSelector, setShowSourceSelector] = useState(false)

  const currentSource = metadata.sources[currentSourceIndex]
  const alternativeUrls = VideoStreamingService.getAlternativeUrls(movieId)

  useEffect(() => {
    // Reset states when source changes
    setIsLoading(true)
    setHasError(false)
  }, [currentSourceIndex])

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
    toast.error('Failed to load video source')
  }

  const switchSource = (index: number) => {
    setCurrentSourceIndex(index)
    setShowSourceSelector(false)
    toast.info(`Switched to ${metadata.sources[index].quality} quality`)
  }

  const openInNewTab = () => {
    window.open(currentSource.url, '_blank')
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'Escape':
          onClose()
          break
        case 'KeyF':
          e.preventDefault()
          // Request fullscreen on iframe container
          const iframe = document.querySelector('.video-iframe') as HTMLElement
          if (iframe?.requestFullscreen) {
            iframe.requestFullscreen()
          }
          break
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col"
    >
      {/* Header Controls */}
      <div className="flex items-center justify-between p-4 bg-black/80 backdrop-blur-sm">
        <div className="flex items-center space-x-4">
          <h3 className="text-white text-lg font-semibold">{metadata.title}</h3>
          <div className="flex items-center space-x-2">
            <span className="text-green-400 text-sm">● Live</span>
            <span className="text-gray-400 text-sm">{currentSource.quality}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Source Selector */}
          <div className="relative">
            <button
              onClick={() => setShowSourceSelector(!showSourceSelector)}
              className="text-white hover:text-gray-300 px-3 py-1 bg-gray-800/50 rounded transition-colors text-sm"
            >
              Source {currentSourceIndex + 1}
            </button>
            
            {showSourceSelector && (
              <div className="absolute top-full right-0 mt-2 bg-black/90 backdrop-blur-sm rounded-lg p-2 min-w-32">
                {metadata.sources.map((source, index) => (
                  <button
                    key={index}
                    onClick={() => switchSource(index)}
                    className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                      currentSourceIndex === index
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {source.quality} - Source {index + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Open in new tab */}
          <button
            onClick={openInNewTab}
            className="text-white hover:text-gray-300 p-2 bg-gray-800/50 rounded transition-colors"
            title="Open in new tab"
          >
            <ExternalLink className="h-4 w-4" />
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 p-2 bg-gray-800/50 rounded transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Video Container */}
      <div className="flex-1 relative bg-black">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <div className="text-center text-white">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
              <p className="text-lg">Loading video...</p>
              <p className="text-sm text-gray-400 mt-2">This may take a few moments</p>
            </div>
          </div>
        )}

        {hasError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <div className="text-center text-white max-w-md mx-auto px-4">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Unable to load video</h3>
              <p className="text-gray-400 mb-6">
                The video source is currently unavailable. Try switching to a different source or check back later.
              </p>
              <div className="space-x-4">
                <button
                  onClick={() => switchSource((currentSourceIndex + 1) % metadata.sources.length)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors inline-flex items-center space-x-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Try Next Source</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            src={currentSource.url}
            className="video-iframe w-full h-full border-0"
            allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            title={`${metadata.title} - Video Player`}
          />
        )}
      </div>

      {/* Footer Info */}
      <div className="p-2 bg-black/80 backdrop-blur-sm">
        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-4">
            <span>Press F for fullscreen</span>
            <span>Press ESC to close</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Powered by VidSrc</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default VideoPlayer
