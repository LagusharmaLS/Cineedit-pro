"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Plus,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Copy,
  Trash2,
  MoreHorizontal,
  Layers,
  Type,
  Square,
  Circle,
  Brush,
  Wand2,
} from "lucide-react"

interface Layer {
  id: string
  name: string
  type: "image" | "adjustment" | "text" | "shape" | "mask"
  visible: boolean
  locked: boolean
  opacity: number
  blendMode: string
  thumbnail?: string
  effects: string[]
  mask?: boolean
}

interface LayerManagerProps {
  layers: Layer[]
  activeLayer: string | null
  onLayerSelect: (layerId: string) => void
  onLayerAdd: (type: Layer["type"]) => void
  onLayerDelete: (layerId: string) => void
  onLayerDuplicate: (layerId: string) => void
  onLayerUpdate: (layerId: string, updates: Partial<Layer>) => void
  onLayerReorder: (fromIndex: number, toIndex: number) => void
}

export function LayerManager({
  layers,
  activeLayer,
  onLayerSelect,
  onLayerAdd,
  onLayerDelete,
  onLayerDuplicate,
  onLayerUpdate,
  onLayerReorder,
}: LayerManagerProps) {
  const [draggedLayer, setDraggedLayer] = useState<string | null>(null)

  const blendModes = [
    "normal",
    "multiply",
    "screen",
    "overlay",
    "soft-light",
    "hard-light",
    "color-dodge",
    "color-burn",
    "darken",
    "lighten",
    "difference",
    "exclusion",
  ]

  const getLayerIcon = (type: Layer["type"]) => {
    switch (type) {
      case "image":
        return <Square className="w-4 h-4" />
      case "text":
        return <Type className="w-4 h-4" />
      case "shape":
        return <Circle className="w-4 h-4" />
      case "adjustment":
        return <Wand2 className="w-4 h-4" />
      case "mask":
        return <Brush className="w-4 h-4" />
      default:
        return <Layers className="w-4 h-4" />
    }
  }

  const handleDragStart = (e: React.DragEvent, layerId: string) => {
    setDraggedLayer(layerId)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent, targetLayerId: string) => {
    e.preventDefault()
    if (!draggedLayer || draggedLayer === targetLayerId) return

    const fromIndex = layers.findIndex((l) => l.id === draggedLayer)
    const toIndex = layers.findIndex((l) => l.id === targetLayerId)

    if (fromIndex !== -1 && toIndex !== -1) {
      onLayerReorder(fromIndex, toIndex)
    }

    setDraggedLayer(null)
  }

  const renderLayer = (layer: Layer, index: number) => {
    const isActive = layer.id === activeLayer
    const isDragging = layer.id === draggedLayer

    return (
      <div
        key={layer.id}
        className={`group relative border rounded-lg p-2 cursor-pointer transition-all ${
          isActive ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
        } ${isDragging ? "opacity-50" : ""}`}
        onClick={() => onLayerSelect(layer.id)}
        draggable
        onDragStart={(e) => handleDragStart(e, layer.id)}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, layer.id)}
      >
        <div className="flex items-center gap-3">
          {/* Layer Thumbnail */}
          <div className="w-12 h-12 bg-muted rounded border flex items-center justify-center">
            {layer.thumbnail ? (
              <img
                src={layer.thumbnail || "/placeholder.svg"}
                alt={layer.name}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              getLayerIcon(layer.type)
            )}
          </div>

          {/* Layer Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium truncate">{layer.name}</span>
              {layer.effects.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {layer.effects.length}
                </Badge>
              )}
              {layer.mask && (
                <Badge variant="outline" className="text-xs">
                  M
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {layer.type}
              </Badge>
              <span className="text-xs text-muted-foreground">{layer.opacity}%</span>
            </div>
          </div>

          {/* Layer Controls */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={(e) => {
                e.stopPropagation()
                onLayerUpdate(layer.id, { visible: !layer.visible })
              }}
            >
              {layer.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={(e) => {
                e.stopPropagation()
                onLayerUpdate(layer.id, { locked: !layer.locked })
              }}
            >
              {layer.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={(e) => {
                e.stopPropagation()
                // Show layer menu
              }}
            >
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Layer Properties */}
        {isActive && (
          <div className="mt-3 pt-3 border-t border-border space-y-3">
            {/* Opacity */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Opacity</span>
                <span>{layer.opacity}%</span>
              </div>
              <Slider
                value={[layer.opacity]}
                onValueChange={([value]) => onLayerUpdate(layer.id, { opacity: value })}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            {/* Blend Mode */}
            <div className="space-y-2">
              <span className="text-sm">Blend Mode</span>
              <select
                value={layer.blendMode}
                onChange={(e) => onLayerUpdate(layer.id, { blendMode: e.target.value })}
                className="w-full bg-background border border-border rounded px-2 py-1 text-sm"
              >
                {blendModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode.charAt(0).toUpperCase() + mode.slice(1).replace("-", " ")}
                  </option>
                ))}
              </select>
            </div>

            {/* Layer Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => onLayerDuplicate(layer.id)}
              >
                <Copy className="w-3 h-3 mr-1" />
                Duplicate
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-destructive bg-transparent"
                onClick={() => onLayerDelete(layer.id)}
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Layers</h3>
          <Badge variant="secondary">{layers.length}</Badge>
        </div>
      </div>

      {/* Add Layer Buttons */}
      <div className="border-b border-border p-3">
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" size="sm" onClick={() => onLayerAdd("adjustment")}>
            <Wand2 className="w-4 h-4 mr-1" />
            Adjust
          </Button>
          <Button variant="outline" size="sm" onClick={() => onLayerAdd("text")}>
            <Type className="w-4 h-4 mr-1" />
            Text
          </Button>
          <Button variant="outline" size="sm" onClick={() => onLayerAdd("shape")}>
            <Circle className="w-4 h-4 mr-1" />
            Shape
          </Button>
        </div>
      </div>

      {/* Layers List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {layers.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <Layers className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No layers yet</p>
            <p className="text-sm">Add a layer to get started</p>
          </div>
        ) : (
          layers.map((layer, index) => renderLayer(layer, index))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-3">
        <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={() => onLayerAdd("image")}>
          <Plus className="w-4 h-4 mr-2" />
          Add Layer
        </Button>
      </div>
    </Card>
  )
}
