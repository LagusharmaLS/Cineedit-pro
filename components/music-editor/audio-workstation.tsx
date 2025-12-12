"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Square, SkipBack, SkipForward, Volume2, Music, Settings, Plus } from "lucide-react"

interface AudioTrack {
  id: string
  name: string
  type: "audio" | "midi" | "instrument"
  volume: number
  pan: number
  muted: boolean
  solo: boolean
  color: string
  effects: string[]
  clips: AudioClip[]
}

interface AudioClip {
  id: string
  name: string
  startTime: number
  duration: number
  offset: number
  gain: number
}

export default function AudioWorkstation() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [totalTime, setTotalTime] = useState(240) // 4 minutes
  const [masterVolume, setMasterVolume] = useState([75])
  const [bpm, setBpm] = useState([120])
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)

  const [tracks, setTracks] = useState<AudioTrack[]>([
    {
      id: "1",
      name: "Lead Vocals",
      type: "audio",
      volume: 80,
      pan: 0,
      muted: false,
      solo: false,
      color: "#3b82f6",
      effects: ["EQ", "Compressor", "Reverb"],
      clips: [
        {
          id: "c1",
          name: "Verse 1",
          startTime: 8,
          duration: 32,
          offset: 0,
          gain: 1,
        },
        {
          id: "c2",
          name: "Chorus 1",
          startTime: 48,
          duration: 24,
          offset: 0,
          gain: 1,
        },
      ],
    },
    {
      id: "2",
      name: "Piano",
      type: "midi",
      volume: 65,
      pan: -20,
      muted: false,
      solo: false,
      color: "#10b981",
      effects: ["EQ", "Chorus"],
      clips: [
        {
          id: "c3",
          name: "Piano Intro",
          startTime: 0,
          duration: 16,
          offset: 0,
          gain: 1,
        },
        {
          id: "c4",
          name: "Piano Main",
          startTime: 16,
          duration: 64,
          offset: 0,
          gain: 1,
        },
      ],
    },
    {
      id: "3",
      name: "Drums",
      type: "instrument",
      volume: 85,
      pan: 0,
      muted: false,
      solo: false,
      color: "#f59e0b",
      effects: ["EQ", "Compressor", "Gate"],
      clips: [
        {
          id: "c5",
          name: "Drum Pattern",
          startTime: 16,
          duration: 96,
          offset: 0,
          gain: 1,
        },
      ],
    },
    {
      id: "4",
      name: "Bass",
      type: "instrument",
      volume: 70,
      pan: 0,
      muted: false,
      solo: false,
      color: "#8b5cf6",
      effects: ["EQ", "Compressor"],
      clips: [
        {
          id: "c6",
          name: "Bass Line",
          startTime: 16,
          duration: 80,
          offset: 0,
          gain: 1,
        },
      ],
    },
  ])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleTrackMute = (trackId: string) => {
    setTracks((prev) => prev.map((track) => (track.id === trackId ? { ...track, muted: !track.muted } : track)))
  }

  const toggleTrackSolo = (trackId: string) => {
    setTracks((prev) => prev.map((track) => (track.id === trackId ? { ...track, solo: !track.solo } : track)))
  }

  const updateTrackVolume = (trackId: string, volume: number) => {
    setTracks((prev) => prev.map((track) => (track.id === trackId ? { ...track, volume } : track)))
  }

  const addNewTrack = () => {
    const newTrack: AudioTrack = {
      id: Date.now().toString(),
      name: `Track ${tracks.length + 1}`,
      type: "audio",
      volume: 75,
      pan: 0,
      muted: false,
      solo: false,
      color: "#6b7280",
      effects: [],
      clips: [],
    }
    setTracks((prev) => [...prev, newTrack])
  }

  // Simulate playback progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalTime) {
            setIsPlaying(false)
            return 0
          }
          return prev + 0.1
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, totalTime])

  const timelineWidth = 800 * zoom
  const pixelsPerSecond = timelineWidth / totalTime

  return (
    <div className="space-y-4">
      {/* Transport Controls */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setCurrentTime(0)}>
                  <SkipBack className="w-4 h-4" />
                </Button>
                <Button size="sm" onClick={togglePlayback} className="bg-blue-600 hover:bg-blue-700">
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button size="sm" variant="outline" onClick={() => setIsPlaying(false)}>
                  <Square className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <SkipForward className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="font-mono">{formatTime(currentTime)}</span>
                <span className="text-gray-400">/</span>
                <span className="font-mono text-gray-400">{formatTime(totalTime)}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm">BPM:</span>
                <div className="w-20">
                  <Slider value={bpm} onValueChange={setBpm} min={60} max={200} step={1} />
                </div>
                <span className="text-sm font-mono w-8">{bpm[0]}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4" />
                <div className="w-24">
                  <Slider value={masterVolume} onValueChange={setMasterVolume} min={0} max={100} step={1} />
                </div>
                <span className="text-sm font-mono w-8">{masterVolume[0]}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm">Zoom:</span>
                <div className="w-20">
                  <Slider value={[zoom]} onValueChange={(v) => setZoom(v[0])} min={0.5} max={4} step={0.1} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline and Tracks */}
      <div className="flex gap-4">
        {/* Track Controls */}
        <div className="w-64 space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Tracks</h3>
            <Button size="sm" onClick={addNewTrack} className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {tracks.map((track) => (
            <Card
              key={track.id}
              className={`bg-gray-900/50 border-gray-700 cursor-pointer transition-colors ${
                selectedTrack === track.id ? "border-blue-500" : ""
              }`}
              onClick={() => setSelectedTrack(track.id)}
            >
              <CardContent className="p-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: track.color }} />
                      <span className="font-medium text-sm">{track.name}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {track.type}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant={track.muted ? "default" : "ghost"}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleTrackMute(track.id)
                      }}
                      className="h-6 px-2 text-xs"
                    >
                      M
                    </Button>
                    <Button
                      size="sm"
                      variant={track.solo ? "default" : "ghost"}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleTrackSolo(track.id)
                      }}
                      className="h-6 px-2 text-xs"
                    >
                      S
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Volume2 className="w-3 h-3" />
                    <Slider
                      value={[track.volume]}
                      onValueChange={(v) => updateTrackVolume(track.id, v[0])}
                      min={0}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-xs font-mono w-6">{track.volume}</span>
                  </div>

                  {track.effects.length > 0 && (
                    <div className="flex gap-1 flex-wrap">
                      {track.effects.map((effect) => (
                        <Badge key={effect} variant="secondary" className="text-xs">
                          {effect}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-x-auto">
          <div className="relative" style={{ width: timelineWidth }}>
            {/* Time Ruler */}
            <div className="h-8 bg-gray-800 border-b border-gray-700 relative">
              {Array.from({ length: Math.ceil(totalTime / 4) }, (_, i) => (
                <div
                  key={i}
                  className="absolute top-0 h-full border-l border-gray-600 flex items-center pl-1"
                  style={{ left: i * 4 * pixelsPerSecond }}
                >
                  <span className="text-xs text-gray-400">{formatTime(i * 4)}</span>
                </div>
              ))}

              {/* Playhead */}
              <div
                className="absolute top-0 w-0.5 h-full bg-red-500 z-10"
                style={{ left: currentTime * pixelsPerSecond }}
              />
            </div>

            {/* Track Lanes */}
            <div className="space-y-2 pt-2">
              {tracks.map((track, trackIndex) => (
                <div key={track.id} className="h-16 bg-gray-800/50 rounded relative">
                  {track.clips.map((clip) => (
                    <div
                      key={clip.id}
                      className="absolute top-1 bottom-1 rounded cursor-pointer hover:opacity-80 transition-opacity flex items-center px-2"
                      style={{
                        left: clip.startTime * pixelsPerSecond,
                        width: clip.duration * pixelsPerSecond,
                        backgroundColor: track.color,
                      }}
                    >
                      <span className="text-xs font-medium text-white truncate">{clip.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Effects and Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Audio Effects
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {["EQ", "Compressor", "Reverb", "Delay", "Chorus", "Distortion", "Gate", "Limiter"].map((effect) => (
                <Button key={effect} variant="outline" size="sm" className="bg-transparent border-gray-600">
                  {effect}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="w-5 h-5" />
              Virtual Instruments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {["Piano", "Synth", "Drums", "Bass", "Guitar", "Strings", "Brass", "Pad"].map((instrument) => (
                <Button key={instrument} variant="outline" size="sm" className="bg-transparent border-gray-600">
                  {instrument}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
