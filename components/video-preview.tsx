"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Maximize2, Grid3X3, Ruler, Crosshair } from "lucide-react"

interface VideoPreviewProps {
  currentMode: "video" | "photo"
  isPlaying: boolean
  currentTime: number
  duration: number
}

export function VideoPreview({ currentMode, isPlaying, currentTime, duration }: VideoPreviewProps) {
  return (
    <Card className="h-full bg-black border-2 border-border relative overflow-hidden">
      {/* Preview Controls Overlay */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <Button variant="secondary" size="sm" className="bg-black/50 backdrop-blur-sm">
          <Grid3X3 className="w-4 h-4" />
        </Button>
        <Button variant="secondary" size="sm" className="bg-black/50 backdrop-blur-sm">
          <Ruler className="w-4 h-4" />
        </Button>
        <Button variant="secondary" size="sm" className="bg-black/50 backdrop-blur-sm">
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Mode Indicator */}
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
          {currentMode === "video" ? "Video Preview" : "Photo Preview"}
        </Badge>
      </div>

      {/* Main Preview Area */}
      <div className="w-full h-full flex items-center justify-center">
        {currentMode === "video" ? (
          <div className="relative w-full max-w-4xl aspect-video bg-gray-900 rounded-lg border border-gray-700 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
                <Crosshair className="w-8 h-8" />
              </div>
              <p className="text-lg font-medium">No video loaded</p>
              <p className="text-sm">Import a video file to start editing</p>
            </div>

            {/* Playback indicator */}
            {isPlaying && (
              <div className="absolute top-2 left-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              </div>
            )}
          </div>
        ) : (
          <div className="relative w-full max-w-4xl aspect-[4/3] bg-gray-900 rounded-lg border border-gray-700 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
                <Crosshair className="w-8 h-8" />
              </div>
              <p className="text-lg font-medium">No image loaded</p>
              <p className="text-sm">Import an image to start editing</p>
            </div>
          </div>
        )}
      </div>

      {/* Resolution & Info Overlay */}
      <div className="absolute bottom-4 left-4 z-10">
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm text-xs">
            1920×1080
          </Badge>
          <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm text-xs">
            {currentMode === "video" ? "30fps" : "RAW"}
          </Badge>
        </div>
      </div>
    </Card>
  )
}
