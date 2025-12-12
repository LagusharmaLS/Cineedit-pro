"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Scissors, Copy, Volume2, Eye, Unlock } from "lucide-react"

interface TimelineProps {
  currentTime: number
  duration: number
  onTimeChange: (time: number) => void
}

export function Timeline({ currentTime, duration, onTimeChange }: TimelineProps) {
  const timelineMarks = Array.from({ length: Math.ceil(duration / 10) }, (_, i) => i * 10)

  return (
    <Card className="p-4 bg-card/80 backdrop-blur-sm">
      <div className="space-y-4">
        {/* Timeline Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Timeline</h3>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm">
              <Plus className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Scissors className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Time Ruler */}
        <div className="relative h-6 bg-muted rounded border">
          {timelineMarks.map((mark) => (
            <div
              key={mark}
              className="absolute top-0 h-full flex items-center"
              style={{ left: `${(mark / duration) * 100}%` }}
            >
              <div className="w-px h-3 bg-border" />
              <span className="text-xs text-muted-foreground ml-1">
                {Math.floor(mark / 60)}:{(mark % 60).toString().padStart(2, "0")}
              </span>
            </div>
          ))}

          {/* Playhead */}
          <div
            className="absolute top-0 w-0.5 h-full bg-primary z-10"
            style={{ left: `${(currentTime / duration) * 100}%` }}
          >
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-primary rounded-full" />
          </div>
        </div>

        {/* Video Tracks */}
        <div className="space-y-2">
          {/* Video Track */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 w-20">
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Eye className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Unlock className="w-3 h-3" />
              </Button>
              <span className="text-xs text-muted-foreground">V1</span>
            </div>
            <div className="flex-1 h-12 bg-muted rounded relative timeline-track">
              <div className="absolute inset-1 bg-blue-500/20 border border-blue-500 rounded flex items-center px-2">
                <Badge variant="secondary" className="text-xs">
                  Video Clip
                </Badge>
              </div>
            </div>
          </div>

          {/* Audio Track */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 w-20">
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Volume2 className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Unlock className="w-3 h-3" />
              </Button>
              <span className="text-xs text-muted-foreground">A1</span>
            </div>
            <div className="flex-1 h-8 bg-muted rounded relative">
              <div className="absolute inset-1 bg-green-500/20 border border-green-500 rounded flex items-center px-2">
                <Badge variant="secondary" className="text-xs">
                  Audio
                </Badge>
              </div>
            </div>
          </div>

          {/* Effects Track */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 w-20">
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Eye className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                <Unlock className="w-3 h-3" />
              </Button>
              <span className="text-xs text-muted-foreground">FX</span>
            </div>
            <div className="flex-1 h-6 bg-muted rounded relative">
              <div className="absolute left-4 top-1 bottom-1 w-16 bg-purple-500/20 border border-purple-500 rounded flex items-center justify-center">
                <Badge variant="secondary" className="text-xs">
                  Fade
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
