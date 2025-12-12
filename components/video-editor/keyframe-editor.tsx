"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Copy, Eye, Zap, TrendingUp } from "lucide-react"

interface Keyframe {
  id: string
  time: number
  property: string
  value: any
  easing: "linear" | "ease-in" | "ease-out" | "ease-in-out" | "bezier"
  selected: boolean
}

interface KeyframeTrack {
  property: string
  keyframes: Keyframe[]
  color: string
  visible: boolean
}

interface KeyframeEditorProps {
  tracks: KeyframeTrack[]
  currentTime: number
  duration: number
  onKeyframeAdd: (property: string, time: number, value: any) => void
  onKeyframeUpdate: (keyframeId: string, updates: Partial<Keyframe>) => void
  onKeyframeDelete: (keyframeId: string) => void
  onTimeChange: (time: number) => void
}

export function KeyframeEditor({
  tracks,
  currentTime,
  duration,
  onKeyframeAdd,
  onKeyframeUpdate,
  onKeyframeDelete,
  onTimeChange,
}: KeyframeEditorProps) {
  const [selectedKeyframes, setSelectedKeyframes] = useState<string[]>([])
  const [zoom, setZoom] = useState(1)

  const pixelsPerSecond = zoom * 50
  const trackHeight = 40

  const timeToPixels = (time: number) => time * pixelsPerSecond
  const pixelsToTime = (pixels: number) => pixels / pixelsPerSecond

  const easingCurves = {
    linear: "linear",
    "ease-in": "cubic-bezier(0.4, 0, 1, 1)",
    "ease-out": "cubic-bezier(0, 0, 0.2, 1)",
    "ease-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
    bezier: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  }

  const animatableProperties = [
    { name: "position_x", label: "Position X", color: "#ef4444" },
    { name: "position_y", label: "Position Y", color: "#22c55e" },
    { name: "scale_x", label: "Scale X", color: "#3b82f6" },
    { name: "scale_y", label: "Scale Y", color: "#8b5cf6" },
    { name: "rotation", label: "Rotation", color: "#f59e0b" },
    { name: "opacity", label: "Opacity", color: "#06b6d4" },
  ]

  const renderKeyframe = (keyframe: Keyframe, trackIndex: number) => {
    const x = timeToPixels(keyframe.time)
    const y = trackIndex * trackHeight + trackHeight / 2

    return (
      <div
        key={keyframe.id}
        className={`absolute w-3 h-3 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 border-2 border-white ${
          selectedKeyframes.includes(keyframe.id) ? "bg-primary" : "bg-gray-600"
        } hover:scale-125 transition-transform`}
        style={{ left: x, top: y }}
        onClick={() => {
          if (selectedKeyframes.includes(keyframe.id)) {
            setSelectedKeyframes(selectedKeyframes.filter((id) => id !== keyframe.id))
          } else {
            setSelectedKeyframes([...selectedKeyframes, keyframe.id])
          }
        }}
      >
        {/* Easing indicator */}
        <div className="absolute -top-1 -right-1 w-2 h-2">
          {keyframe.easing === "linear" && <div className="w-1 h-1 bg-white rounded-full" />}
          {keyframe.easing === "ease-in" && <TrendingUp className="w-2 h-2 text-white" />}
          {keyframe.easing === "ease-out" && <TrendingUp className="w-2 h-2 text-white rotate-180" />}
        </div>
      </div>
    )
  }

  const renderTrack = (track: KeyframeTrack, index: number) => {
    const y = index * trackHeight

    return (
      <div key={track.property} className="relative">
        {/* Track Header */}
        <div className="absolute left-0 top-0 w-32 h-10 bg-card border-r border-border flex items-center px-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: track.color }} />
            <span className="text-xs font-medium">{track.property.replace("_", " ")}</span>
            <Button
              variant="ghost"
              size="sm"
              className="w-4 h-4 p-0"
              onClick={() => {
                /* Toggle track visibility */
              }}
            >
              <Eye className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Track Content */}
        <div className="ml-32 relative border-b border-border bg-muted/10" style={{ height: trackHeight }}>
          {/* Keyframes */}
          {track.keyframes.map((keyframe) => renderKeyframe(keyframe, index))}

          {/* Animation curves between keyframes */}
          {track.keyframes.map((keyframe, kfIndex) => {
            const nextKeyframe = track.keyframes[kfIndex + 1]
            if (!nextKeyframe) return null

            const startX = timeToPixels(keyframe.time)
            const endX = timeToPixels(nextKeyframe.time)
            const width = endX - startX

            return (
              <div
                key={`curve-${keyframe.id}`}
                className="absolute top-1/2 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                style={{
                  left: startX,
                  width: width,
                  transform: "translateY(-50%)",
                }}
              />
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="border-b border-border p-3">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Keyframe Editor</h3>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <Zap className="w-3 h-3 mr-1" />
              {tracks.reduce((sum, track) => sum + track.keyframes.length, 0)} keyframes
            </Badge>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </div>
        </div>
      </div>

      {/* Property Selector */}
      <div className="border-b border-border p-2">
        <div className="flex gap-1 overflow-x-auto">
          {animatableProperties.map((prop) => (
            <Button
              key={prop.name}
              variant="outline"
              size="sm"
              className="text-xs whitespace-nowrap bg-transparent"
              onClick={() => onKeyframeAdd(prop.name, currentTime, 0)}
            >
              <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: prop.color }} />
              {prop.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Time Ruler */}
        <div className="flex">
          <div className="w-32 border-r border-border bg-card/50 p-2 text-xs font-medium">Properties</div>
          <div className="flex-1 relative h-6 bg-muted/30 border-b border-border overflow-x-auto">
            {/* Time marks */}
            {Array.from({ length: Math.ceil(duration) + 1 }, (_, i) => (
              <div
                key={i}
                className="absolute top-0 h-full border-l border-border/50"
                style={{ left: timeToPixels(i) }}
              >
                <span className="absolute -top-5 -left-4 text-xs text-muted-foreground">{i}s</span>
              </div>
            ))}

            {/* Playhead */}
            <div className="absolute top-0 w-0.5 h-full bg-primary z-10" style={{ left: timeToPixels(currentTime) }}>
              <div className="absolute -top-1 -left-2 w-4 h-4 bg-primary rounded-full" />
            </div>
          </div>
        </div>

        {/* Tracks */}
        <div className="relative overflow-x-auto overflow-y-auto max-h-64">
          {tracks.map((track, index) => renderTrack(track, index))}
        </div>
      </div>

      {/* Controls */}
      <div className="border-t border-border p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={selectedKeyframes.length === 0}>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={selectedKeyframes.length === 0}
              onClick={() => {
                selectedKeyframes.forEach((id) => onKeyframeDelete(id))
                setSelectedKeyframes([])
              }}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Zoom:</span>
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}>
              -
            </Button>
            <span className="w-12 text-center">{Math.round(zoom * 100)}%</span>
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(5, zoom + 0.1))}>
              +
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
