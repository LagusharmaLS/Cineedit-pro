"use client"

import { useState } from "react"
import { VideoEngine } from "@/components/video-editor/video-engine"
import { AdvancedTimeline } from "@/components/video-editor/advanced-timeline"
import { EffectsProcessor } from "@/components/video-editor/effects-processor"
import { KeyframeEditor } from "@/components/video-editor/keyframe-editor"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Film, Layers, Wand2, TrendingUp, Settings, Upload, Download, Save, Undo, Redo } from "lucide-react"

// Mock data - in real app this would come from state management
const mockClips = [
  {
    id: "1",
    name: "Main Video",
    startTime: 0,
    duration: 30,
    track: 0,
    type: "video" as const,
    effects: [],
    volume: 100,
    speed: 1,
  },
  {
    id: "2",
    name: "Background Music",
    startTime: 0,
    duration: 45,
    track: 1,
    type: "audio" as const,
    effects: [],
    volume: 60,
    speed: 1,
  },
]

const mockTracks = [
  { id: 0, name: "Video 1", type: "video" as const, visible: true, locked: false, muted: false, height: 60 },
  { id: 1, name: "Audio 1", type: "audio" as const, visible: true, locked: false, muted: false, height: 60 },
]

const mockTimelineClips = [
  {
    id: "1",
    name: "Main Video",
    startTime: 0,
    duration: 30,
    track: 0,
    type: "video" as const,
    color: "bg-blue-500",
    effects: ["Color Correction"],
    keyframes: [],
    locked: false,
    visible: true,
  },
  {
    id: "2",
    name: "Background Music",
    startTime: 0,
    duration: 45,
    track: 1,
    type: "audio" as const,
    color: "bg-green-500",
    effects: [],
    keyframes: [],
    locked: false,
    visible: true,
  },
]

const mockKeyframeTracks = [
  {
    property: "position_x",
    keyframes: [
      { id: "kf1", time: 0, property: "position_x", value: 0, easing: "ease-in-out" as const, selected: false },
      { id: "kf2", time: 15, property: "position_x", value: 100, easing: "ease-in-out" as const, selected: false },
    ],
    color: "#ef4444",
    visible: true,
  },
]

export default function VideoEditorPage() {
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(60)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedClipId, setSelectedClipId] = useState<string | null>("1")
  const [appliedEffects, setAppliedEffects] = useState<any[]>([])
  const [zoom, setZoom] = useState(1)

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying)
  }

  const handleClipUpdate = (clipId: string, updates: any) => {
    console.log("Updating clip:", clipId, updates)
  }

  const handleClipMove = (clipId: string, newStartTime: number, newTrack: number) => {
    console.log("Moving clip:", clipId, "to", newStartTime, "track", newTrack)
  }

  const handleClipResize = (clipId: string, newDuration: number) => {
    console.log("Resizing clip:", clipId, "to", newDuration)
  }

  const handleClipSplit = (clipId: string, splitTime: number) => {
    console.log("Splitting clip:", clipId, "at", splitTime)
  }

  const handleEffectAdd = (effect: any) => {
    setAppliedEffects([...appliedEffects, { ...effect, id: Date.now().toString() }])
  }

  const handleEffectRemove = (effectId: string) => {
    setAppliedEffects(appliedEffects.filter((e) => e.id !== effectId))
  }

  const handleEffectUpdate = (effectId: string, parameter: string, value: any) => {
    setAppliedEffects(
      appliedEffects.map((effect) =>
        effect.id === effectId
          ? {
              ...effect,
              parameters: effect.parameters.map((p: any) => (p.name === parameter ? { ...p, value } : p)),
            }
          : effect,
      ),
    )
  }

  const handleEffectToggle = (effectId: string) => {
    setAppliedEffects(
      appliedEffects.map((effect) => (effect.id === effectId ? { ...effect, enabled: !effect.enabled } : effect)),
    )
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
              <h1 className="text-xl font-bold">Video Editor</h1>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Undo className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Redo className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="default" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Video Preview */}
        <div className="flex-1 flex flex-col p-4">
          <VideoEngine
            clips={mockClips}
            currentTime={currentTime}
            duration={duration}
            isPlaying={isPlaying}
            onTimeChange={setCurrentTime}
            onPlayToggle={handlePlayToggle}
            onClipUpdate={handleClipUpdate}
          />
        </div>

        {/* Right Panel - Tools */}
        <div className="w-96 border-l border-border bg-card/30 overflow-y-auto">
          <Tabs defaultValue="effects" className="w-full">
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="effects" className="text-xs">
                <Wand2 className="w-4 h-4 mr-1" />
                Effects
              </TabsTrigger>
              <TabsTrigger value="keyframes" className="text-xs">
                <TrendingUp className="w-4 h-4 mr-1" />
                Keyframes
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-xs">
                <Settings className="w-4 h-4 mr-1" />
                Settings
              </TabsTrigger>
            </TabsList>

            <div className="px-4 pb-4">
              <TabsContent value="effects">
                <EffectsProcessor
                  selectedClipId={selectedClipId}
                  appliedEffects={appliedEffects}
                  onEffectAdd={handleEffectAdd}
                  onEffectRemove={handleEffectRemove}
                  onEffectUpdate={handleEffectUpdate}
                  onEffectToggle={handleEffectToggle}
                />
              </TabsContent>

              <TabsContent value="keyframes">
                <KeyframeEditor
                  tracks={mockKeyframeTracks}
                  currentTime={currentTime}
                  duration={duration}
                  onKeyframeAdd={(property, time, value) => console.log("Add keyframe:", property, time, value)}
                  onKeyframeUpdate={(id, updates) => console.log("Update keyframe:", id, updates)}
                  onKeyframeDelete={(id) => console.log("Delete keyframe:", id)}
                  onTimeChange={setCurrentTime}
                />
              </TabsContent>

              <TabsContent value="settings">
                <div className="space-y-4">
                  <div className="text-center text-muted-foreground">
                    <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Project settings and preferences</p>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Bottom Panel - Timeline */}
      <div className="border-t border-border bg-card/50 p-4">
        <AdvancedTimeline
          clips={mockTimelineClips}
          tracks={mockTracks}
          currentTime={currentTime}
          duration={duration}
          zoom={zoom}
          onClipMove={handleClipMove}
          onClipResize={handleClipResize}
          onClipSplit={handleClipSplit}
          onTimeChange={setCurrentTime}
        />
      </div>

      {/* Status Bar */}
      <footer className="border-t border-border bg-card/50 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Badge variant="secondary">
              <Layers className="w-3 h-3 mr-1" />
              {mockTimelineClips.length} clips
            </Badge>
            <span>1920x1080 • 30fps</span>
            <span>GPU Acceleration: On</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Zoom: {Math.round(zoom * 100)}%</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
