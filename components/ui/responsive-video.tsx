"use client"

import { useVideo } from "@/hooks/use-video"
import { Loader2, Play } from "lucide-react"
import { useState } from "react"

interface ResponsiveVideoProps {
  src: string
  poster?: string
  className?: string
}

export function ResponsiveVideo({ src, poster, className = "" }: ResponsiveVideoProps) {
  const { videoRef, isLoading, error } = useVideo()
  const [showFallback, setShowFallback] = useState(false)

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className="aspect-video relative">
        {isLoading && !showFallback && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy/30 z-10 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 text-gold animate-spin" />
              <p className="text-white/80 text-sm font-sans font-light tracking-wide">Loading video...</p>
              <button
                onClick={() => setShowFallback(true)}
                className="text-gold/80 text-xs font-sans tracking-wide hover:text-gold transition-colors"
              >
                Having trouble? Click here
              </button>
            </div>
          </div>
        )}
        {(error || showFallback) && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy/95 z-10 p-4">
            <div className="bg-background/95 backdrop-blur-md p-8 text-center max-w-md border border-gold/20">
              <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center mx-auto mb-5">
                <Play className="h-6 w-6 text-gold ml-1" />
              </div>
              <h3 className="text-xl font-serif mb-3">Video Preview</h3>
              <p className="text-sm text-muted-foreground font-sans font-light mb-6">
                Experience our luxury day charters in action
              </p>
              <a
                href={src}
                className="inline-block bg-gold text-navy px-8 py-3 text-sm font-medium tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch Video
              </a>
            </div>
          </div>
        )}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          controls
          preload="metadata"
          poster={poster}
          playsInline
          muted
        >
          <source src={src} type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>
      </div>
    </div>
  )
}
