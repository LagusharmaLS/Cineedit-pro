"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Scissors,
  Copy,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  MoreHorizontal,
  Wand2,
  Layers,
} from "lucide-react"

interface TimelineClip {
  id: string
  name: string
  startTime: number
  duration: number
  track: number
  type: "video" | "audio" | "image" | "text"
  color: string
  volume?: number
  effects: string[]
  keyframes: Keyframe[]
  locked: boolean
  visible: boolean
}

interface Keyframe {
  time: number
  property: string
  value: any
  easing: "linear" | "ease-in" | "ease-out" | "ease-in-out"
}

interface Track {
  id: number
  name: string
  type: "video" | "audio"
  visible: boolean
  locked: boolean
  muted: boolean
  height: number
}

interface AdvancedTimelineProps {
  clips: TimelineClip[]
  tracks: Track[]
  currentTime: number
  duration: number
  zoom: number
  onClipMove: (clipId: string, newStartTime: number, newTrack: number) => void
  onClipResize: (clipId: string, newDuration: number) => void
  onClipSplit: (clipId: string, splitTime: number) => void
  onTimeChange: (time: number) => void
}

export function AdvancedTimeline({
  clips,
  tracks,
  currentTime,
  duration,
  zoom,
  onClipMove,
  onClipResize,
  onClipSplit,
  onTimeChange,
}: AdvancedTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [selectedClips, setSelectedClips] = useState<string[]>([])
  const [dragState, setDragState] = useState<{
    isDragging: boolean
    clipId: string | null
    startX: number
    startTime: number
  }>({
    isDragging: false,
    clipId: null,
    startX: 0,
    startTime: 0,
  })

  const pixelsPerSecond = zoom * 10 // Adjustable zoom level
  const trackHeight = 60

  const timeToPixels = (time: number) => time * pixelsPerSecond
  const pixelsToTime = (pixels: number) => pixels / pixelsPerSecond

  const handleClipMouseDown = useCallback(
    (e: React.MouseEvent, clipId: string) => {
      const clip = clips.find((c) => c.id === clipId)
      if (!clip) return

      setDragState({
        isDragging: true,
        clipId,
        startX: e.clientX,
        startTime: clip.startTime,
      })

      if (!selectedClips.includes(clipId)) {
        setSelectedClips([clipId])
      }
    },
    [clips, selectedClips],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragState.isDragging || !dragState.clipId) return

      const deltaX = e.clientX - dragState.startX
      const deltaTime = pixelsToTime(deltaX)
      const newStartTime = Math.max(0, dragState.startTime + deltaTime)

      // Snap to grid (optional)
      const snappedTime = Math.round(newStartTime * 4) / 4 // Snap to quarter seconds

      onClipMove(dragState.clipId, snappedTime, 0) // Track change logic would go here
    },
    [dragState, onClipMove],
  )

  const handleMouseUp = useCallback(() => {
    setDragState({
      isDragging: false,
      clipId: null,
      startX: 0,
      startTime: 0,
    })
  }, [])

  const handleTimelineClick = (e: React.MouseEvent) => {
    const rect = timelineRef.current?.getBoundingClientRect()
    if (!rect) return

    const clickX = e.clientX - rect.left - 200 // Account for track labels
    const clickTime = pixelsToTime(clickX)
    onTimeChange(Math.max(0, Math.min(duration, clickTime)))
  }

  const renderTimeRuler = () => {
    const marks = []
    const majorInterval = 10 // Major marks every 10 seconds
    const minorInterval = 1 // Minor marks every 1 second

    for (let time = 0; time <= duration; time += minorInterval) {
      const x = timeToPixels(time)
      const isMajor = time % majorInterval === 0

      marks.push(
        <div
          key={time}
          className={`absolute top-0 ${isMajor ? "h-6 border-l-2" : "h-3 border-l"} border-border`}
          style={{ left: x }}
        >
          {isMajor && (
            <span className="absolute -top-6 -left-4 text-xs text-muted-foreground">
              {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, "0")}
            </span>
          )}
        </div>,
      )
    }

    return marks
  }

  const renderClip = (clip: TimelineClip) => {
    const x = timeToPixels(clip.startTime)
    const width = timeToPixels(clip.duration)
    const y = clip.track * trackHeight
    const isSelected = selectedClips.includes(clip.id)

    return (
      <div
        key={clip.id}
        className={`absolute rounded cursor-move border-2 ${
          isSelected ? "border-primary" : "border-transparent"
        } ${clip.color} transition-all hover:brightness-110`}
        style={{
          left: x,
          top: y + 5,
          width: Math.max(width, 20),
          height: trackHeight - 10,
        }}
        onMouseDown={(e) => handleClipMouseDown(e, clip.id)}
      >
        <div className="p-2 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white truncate">{clip.name}</span>
            {clip.effects.length > 0 && (
              <Badge variant="secondary" className="text-xs h-4">
                <Wand2 className="w-2 h-2 mr-1" />
                {clip.effects.length}
              </Badge>
            )}
          </div>

          {clip.type === "audio" && (
            <div className="h-4 bg-black/20 rounded flex items-center px-1">
              <div className="flex-1 h-1 bg-green-400 rounded" style={{ width: "60%" }} />
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-xs text-white/70">{clip.duration.toFixed(1)}s</span>
            {clip.keyframes.length > 0 && <div className="w-2 h-2 bg-yellow-400 rounded-full" />}
          </div>
        </div>

        {/* Resize handles */}
        <div className="absolute left-0 top-0 w-2 h-full cursor-ew-resize bg-primary/50 opacity-0 hover:opacity-100" />
        <div className="absolute right-0 top-0 w-2 h-full cursor-ew-resize bg-primary/50 opacity-0 hover:opacity-100" />
      </div>
    )
  }

  const renderTrack = (track: Track, index: number) => {
    return (
      <div key={track.id} className="flex">
        {/* Track Header */}
        <div className="w-48 border-r border-border bg-card/50 p-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={() => {
                /* Toggle visibility */
              }}
            >
              {track.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={() => {
                /* Toggle lock */
              }}
            >
              {track.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            </Button>
            {track.type === "audio" && (
              <Button
                variant="ghost"
                size="sm"
                className="w-6 h-6 p-0"
                onClick={() => {
                  /* Toggle mute */
                }}
              >
                {track.muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{track.name}</span>
            <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Track Content */}
        <div className="flex-1 relative border-b border-border bg-muted/20" style={{ height: trackHeight }}>
          {clips.filter((clip) => clip.track === index).map(renderClip)}
        </div>
      </div>
    )
  }

  return (
    <Card className="overflow-hidden">
      {/* Timeline Header */}
      <div className="border-b border-border p-3">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Advanced Timeline</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Track
            </Button>
            <Button variant="outline" size="sm">
              <Scissors className="w-4 h-4 mr-2" />
              Split
            </Button>
            <Button variant="outline" size="sm">
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
            <Button variant="outline" size="sm">
              <Layers className="w-4 h-4 mr-2" />
              Layers
            </Button>
          </div>
        </div>
      </div>

      {/* Time Ruler */}
      <div className="flex">
        <div className="w-48 border-r border-border bg-card/50 p-2">
          <span className="text-sm font-medium">Tracks</span>
        </div>
        <div className="flex-1 relative h-8 bg-muted/30 border-b border-border overflow-x-auto">
          {renderTimeRuler()}

          {/* Playhead */}
          <div
            className="absolute top-0 w-0.5 h-full bg-primary z-20 pointer-events-none"
            style={{ left: timeToPixels(currentTime) }}
          >
            <div className="absolute -top-1 -left-2 w-4 h-4 bg-primary rounded-full" />
          </div>
        </div>
      </div>

      {/* Timeline Content */}
      <div
        ref={timelineRef}
        className="relative overflow-x-auto overflow-y-auto max-h-96"
        onClick={handleTimelineClick}
      >
        {tracks.map((track, index) => renderTrack(track, index))}
      </div>

      {/* Timeline Footer */}
      <div className="border-t border-border p-2 bg-card/50">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>Zoom: {Math.round(zoom * 100)}%</span>
            <span>•</span>
            <span>{clips.length} clips</span>
            <span>•</span>
            <span>{tracks.length} tracks</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Snap to Grid</span>
            <div className="w-8 h-4 bg-muted rounded-full relative">
              <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
