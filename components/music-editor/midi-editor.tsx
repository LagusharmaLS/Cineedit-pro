"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Piano, Music, Volume2, Edit, Trash2 } from "lucide-react"

interface MidiNote {
  id: string
  pitch: number // 0-127 (C-1 to G9)
  velocity: number // 0-127
  startTime: number // in beats
  duration: number // in beats
}

interface MidiTrack {
  id: string
  name: string
  instrument: string
  channel: number
  notes: MidiNote[]
}

export default function MidiEditor() {
  const [selectedTrack, setSelectedTrack] = useState<string>("1")
  const [selectedTool, setSelectedTool] = useState<"select" | "pencil" | "eraser">("pencil")
  const [zoom, setZoom] = useState(1)
  const [octave, setOctave] = useState(4)
  const [velocity, setVelocity] = useState([100])

  const [tracks, setTracks] = useState<MidiTrack[]>([
    {
      id: "1",
      name: "Piano Lead",
      instrument: "Grand Piano",
      channel: 1,
      notes: [
        { id: "n1", pitch: 60, velocity: 100, startTime: 0, duration: 1 }, // C4
        { id: "n2", pitch: 64, velocity: 90, startTime: 1, duration: 1 }, // E4
        { id: "n3", pitch: 67, velocity: 95, startTime: 2, duration: 1 }, // G4
        { id: "n4", pitch: 72, velocity: 100, startTime: 3, duration: 1 }, // C5
      ],
    },
    {
      id: "2",
      name: "Bass Line",
      instrument: "Electric Bass",
      channel: 2,
      notes: [
        { id: "n5", pitch: 36, velocity: 110, startTime: 0, duration: 2 }, // C2
        { id: "n6", pitch: 43, velocity: 105, startTime: 2, duration: 2 }, // G2
      ],
    },
  ])

  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
  const whiteKeys = [0, 2, 4, 5, 7, 9, 11] // C, D, E, F, G, A, B
  const blackKeys = [1, 3, 6, 8, 10] // C#, D#, F#, G#, A#

  const getPitchName = (pitch: number) => {
    const octave = Math.floor(pitch / 12) - 1
    const note = noteNames[pitch % 12]
    return `${note}${octave}`
  }

  const isWhiteKey = (pitch: number) => whiteKeys.includes(pitch % 12)

  const currentTrack = tracks.find((t) => t.id === selectedTrack)

  const gridWidth = 800 * zoom
  const beatsPerMeasure = 4
  const measuresShown = 8
  const totalBeats = beatsPerMeasure * measuresShown
  const beatWidth = gridWidth / totalBeats

  // Piano roll range (3 octaves around current octave)
  const minPitch = (octave - 1) * 12
  const maxPitch = (octave + 2) * 12
  const pitchRange = maxPitch - minPitch
  const noteHeight = 16

  const addNote = (pitch: number, startTime: number) => {
    if (!currentTrack) return

    const newNote: MidiNote = {
      id: Date.now().toString(),
      pitch,
      velocity: velocity[0],
      startTime,
      duration: 1,
    }

    setTracks((prev) =>
      prev.map((track) => (track.id === selectedTrack ? { ...track, notes: [...track.notes, newNote] } : track)),
    )
  }

  const deleteNote = (noteId: string) => {
    setTracks((prev) =>
      prev.map((track) =>
        track.id === selectedTrack ? { ...track, notes: track.notes.filter((n) => n.id !== noteId) } : track,
      ),
    )
  }

  return (
    <div className="space-y-4">
      {/* MIDI Controls */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Piano className="w-5 h-5 text-blue-400" />
                <span className="font-semibold">MIDI Editor</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm">Track:</span>
                <select
                  value={selectedTrack}
                  onChange={(e) => setSelectedTrack(e.target.value)}
                  className="px-3 py-1 bg-gray-800 border border-gray-600 rounded text-sm"
                >
                  {tracks.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1 border border-gray-600 rounded overflow-hidden">
                <Button
                  size="sm"
                  variant={selectedTool === "select" ? "default" : "ghost"}
                  onClick={() => setSelectedTool("select")}
                  className="rounded-none"
                >
                  Select
                </Button>
                <Button
                  size="sm"
                  variant={selectedTool === "pencil" ? "default" : "ghost"}
                  onClick={() => setSelectedTool("pencil")}
                  className="rounded-none"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant={selectedTool === "eraser" ? "default" : "ghost"}
                  onClick={() => setSelectedTool("eraser")}
                  className="rounded-none"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm">Octave:</span>
                <div className="w-20">
                  <Slider value={[octave]} onValueChange={(v) => setOctave(v[0])} min={1} max={7} step={1} />
                </div>
                <span className="text-sm font-mono w-4">{octave}</span>
              </div>

              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4" />
                <div className="w-20">
                  <Slider value={velocity} onValueChange={setVelocity} min={1} max={127} step={1} />
                </div>
                <span className="text-sm font-mono w-8">{velocity[0]}</span>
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

      {/* Piano Roll */}
      <div className="flex gap-2">
        {/* Piano Keys */}
        <div className="w-20 bg-gray-800 border border-gray-700 rounded">
          <div className="space-y-0">
            {Array.from({ length: pitchRange }, (_, i) => {
              const pitch = maxPitch - i - 1
              const isWhite = isWhiteKey(pitch)
              return (
                <div
                  key={pitch}
                  className={`h-4 border-b border-gray-600 flex items-center justify-end pr-2 text-xs cursor-pointer hover:bg-gray-600 ${
                    isWhite ? "bg-white text-black" : "bg-gray-900 text-white"
                  }`}
                  style={{ height: noteHeight }}
                  onClick={() => addNote(pitch, 0)}
                >
                  {pitch % 12 === 0 && <span className="font-mono">{getPitchName(pitch)}</span>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-x-auto">
          <div className="relative bg-gray-800 border border-gray-700 rounded" style={{ width: gridWidth }}>
            {/* Beat Grid */}
            <div className="absolute inset-0">
              {Array.from({ length: totalBeats + 1 }, (_, i) => (
                <div
                  key={i}
                  className={`absolute top-0 bottom-0 ${i % beatsPerMeasure === 0 ? "border-gray-500" : "border-gray-700"}`}
                  style={{
                    left: i * beatWidth,
                    borderLeftWidth: i % beatsPerMeasure === 0 ? 2 : 1,
                  }}
                />
              ))}
            </div>

            {/* Pitch Grid */}
            <div className="absolute inset-0">
              {Array.from({ length: pitchRange }, (_, i) => {
                const pitch = maxPitch - i - 1
                const isWhite = isWhiteKey(pitch)
                return (
                  <div
                    key={pitch}
                    className={`absolute left-0 right-0 border-b border-gray-700 ${
                      isWhite ? "bg-gray-800/50" : "bg-gray-900/50"
                    }`}
                    style={{
                      top: i * noteHeight,
                      height: noteHeight,
                    }}
                    onClick={(e) => {
                      if (selectedTool === "pencil") {
                        const rect = e.currentTarget.getBoundingClientRect()
                        const x = e.clientX - rect.left
                        const beat = Math.floor(x / beatWidth)
                        addNote(pitch, beat)
                      }
                    }}
                  />
                )
              })}
            </div>

            {/* Notes */}
            {currentTrack?.notes.map((note) => {
              const y = (maxPitch - note.pitch - 1) * noteHeight
              const x = note.startTime * beatWidth
              const width = note.duration * beatWidth
              const opacity = note.velocity / 127

              return (
                <div
                  key={note.id}
                  className="absolute bg-blue-500 border border-blue-400 rounded cursor-pointer hover:bg-blue-400 transition-colors flex items-center px-1"
                  style={{
                    left: x,
                    top: y + 1,
                    width: width - 2,
                    height: noteHeight - 2,
                    opacity: 0.7 + opacity * 0.3,
                  }}
                  onClick={() => {
                    if (selectedTool === "eraser") {
                      deleteNote(note.id)
                    }
                  }}
                >
                  <span className="text-xs text-white font-mono">{getPitchName(note.pitch)}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Track Info */}
      {currentTrack && (
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5" />
                {currentTrack.name}
              </div>
              <Badge variant="outline">{currentTrack.instrument}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Channel: {currentTrack.channel}</span>
              <span>Notes: {currentTrack.notes.length}</span>
              <span>
                Range:{" "}
                {currentTrack.notes.length > 0 && getPitchName(Math.min(...currentTrack.notes.map((n) => n.pitch)))} -{" "}
                {currentTrack.notes.length > 0 && getPitchName(Math.max(...currentTrack.notes.map((n) => n.pitch)))}
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
