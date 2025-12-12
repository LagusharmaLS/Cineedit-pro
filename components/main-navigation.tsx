"use client"

import { Button } from "@/components/ui/button"
import { Film, Camera, Music } from "lucide-react"

interface MainNavigationProps {
  currentMode: "video" | "photo" | "music"
  onModeChange: (mode: "video" | "photo" | "music") => void
}

export function MainNavigation({ currentMode, onModeChange }: MainNavigationProps) {
  return (
    <nav className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
      <Button
        variant={currentMode === "video" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("video")}
        className="gap-2"
      >
        <Film className="w-4 h-4" />
        Video Editor
      </Button>
      <Button
        variant={currentMode === "photo" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("photo")}
        className="gap-2"
      >
        <Camera className="w-4 h-4" />
        Photo Editor
      </Button>
      <Button
        variant={currentMode === "music" ? "default" : "ghost"}
        size="sm"
        onClick={() => onModeChange("music")}
        className="gap-2"
      >
        <Music className="w-4 h-4" />
        Music Editor
      </Button>
    </nav>
  )
}
