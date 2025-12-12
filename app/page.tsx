"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
  Settings,
  Upload,
  Download,
  Sparkles,
  Film,
  Zap,
  Camera,
  Music,
  Brain,
  Cloud,
} from "lucide-react"
import { MainNavigation } from "@/components/main-navigation"
import { VideoPreview } from "@/components/video-preview"
import { Timeline } from "@/components/timeline"
import { ToolPanel } from "@/components/tool-panel"
import { ProjectLibrary } from "@/components/project-library"
import Link from "next/link"

export default function CineEditPro() {
  const [currentMode, setCurrentMode] = useState<"video" | "photo" | "music">("video")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(120) // 2 minutes default

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="h-screen bg-background text-foreground overflow-hidden flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Film className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CineEdit Pro
              </h1>
            </div>

            <Badge variant="secondary" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
          </div>

          <MainNavigation currentMode={currentMode} onModeChange={setCurrentMode} />

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="default" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Project Library */}
        <div className="w-64 border-r border-border bg-card/30">
          <ProjectLibrary />
        </div>

        {/* Center - Preview & Timeline */}
        <div className="flex-1 flex flex-col">
          {/* Video Preview */}
          <div className="flex-1 p-4">
            <VideoPreview
              currentMode={currentMode}
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
            />
          </div>

          {/* Playback Controls */}
          <div className="border-t border-border bg-card/50 p-4">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Button variant="ghost" size="sm">
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button variant="default" size="sm" onClick={togglePlayback} className="w-12 h-12 rounded-full">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </Button>
              <Button variant="ghost" size="sm">
                <Square className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <SkipForward className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2 ml-4">
                <Volume2 className="w-4 h-4" />
                <div className="w-20 h-1 bg-muted rounded-full">
                  <div className="w-3/4 h-full bg-primary rounded-full" />
                </div>
              </div>
            </div>

            {/* Timeline */}
            <Timeline currentTime={currentTime} duration={duration} onTimeChange={setCurrentTime} />
          </div>
        </div>

        {/* Right Sidebar - Tools */}
        <div className="w-80 border-l border-border bg-card/30">
          <ToolPanel currentMode={currentMode} />
        </div>
      </div>

      {/* Quick Access to Dedicated Editors */}
      <div className="border-t border-border bg-card/50 p-4">
        <div className="flex items-center justify-center gap-4">
          <Link href="/video-editor">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Film className="w-4 h-4" />
              Advanced Video Editor
            </Button>
          </Link>
          <Link href="/photo-editor">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Camera className="w-4 h-4" />
              Professional Photo Editor
            </Button>
          </Link>
          <Link href="/music-editor">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Music className="w-4 h-4" />
              Music Studio
            </Button>
          </Link>
          <Link href="/ai-features">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Brain className="w-4 h-4" />
              AI Assistant
            </Button>
          </Link>
          <Link href="/cloud-storage">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Cloud className="w-4 h-4" />
              Cloud Storage
            </Button>
          </Link>
        </div>
      </div>

      {/* Status Bar */}
      <footer className="border-t border-border bg-card/50 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>Ready</span>
            <span>•</span>
            <span>1920x1080 • 30fps</span>
            <span>•</span>
            <span>
              {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, "0")} /{" "}
              {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent" />
            <span>GPU Acceleration: On</span>
            <span>•</span>
            <Brain className="w-4 h-4 text-purple-400" />
            <span>AI Ready</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
