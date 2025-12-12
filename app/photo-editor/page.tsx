"use client"

import type React from "react"

import { useState, useRef } from "react"
import { PhotoCanvas } from "@/components/photo-editor/photo-canvas"
import { AdvancedAdjustments } from "@/components/photo-editor/advanced-adjustments"
import { LayerManager } from "@/components/photo-editor/layer-manager"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Upload, Download, Save, Undo, Redo, Layers, Sliders, Palette, Crop, Wand2 } from "lucide-react"

// Mock data
const mockAdjustments = [
  { id: "exposure", name: "Exposure", type: "basic" as const, value: 0, enabled: true },
  { id: "highlights", name: "Highlights", type: "basic" as const, value: 0, enabled: true },
  { id: "shadows", name: "Shadows", type: "basic" as const, value: 0, enabled: true },
  { id: "whites", name: "Whites", type: "basic" as const, value: 0, enabled: true },
  { id: "blacks", name: "Blacks", type: "basic" as const, value: 0, enabled: true },
  { id: "vibrance", name: "Vibrance", type: "color" as const, value: 0, enabled: true },
  { id: "saturation", name: "Saturation", type: "color" as const, value: 0, enabled: true },
  { id: "temperature", name: "Temperature", type: "color" as const, value: 0, enabled: true },
  { id: "tint", name: "Tint", type: "color" as const, value: 0, enabled: true },
  { id: "clarity", name: "Clarity", type: "detail" as const, value: 0, enabled: true },
  { id: "dehaze", name: "Dehaze", type: "detail" as const, value: 0, enabled: true },
]

const mockLayers = [
  {
    id: "background",
    name: "Background",
    type: "image" as const,
    visible: true,
    locked: false,
    opacity: 100,
    blendMode: "normal",
    effects: [],
    mask: false,
  },
  {
    id: "adjustment1",
    name: "Color Correction",
    type: "adjustment" as const,
    visible: true,
    locked: false,
    opacity: 75,
    blendMode: "normal",
    effects: ["brightness", "contrast"],
    mask: false,
  },
]

const mockColorWheels = {
  shadows: { hue: 0, saturation: 0, luminance: 0 },
  midtones: { hue: 0, saturation: 0, luminance: 0 },
  highlights: { hue: 0, saturation: 0, luminance: 0 },
}

export default function PhotoEditorPage() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [layers, setLayers] = useState(mockLayers)
  const [activeLayer, setActiveLayer] = useState<string | null>("background")
  const [adjustments, setAdjustments] = useState(mockAdjustments)
  const [colorWheels, setColorWheels] = useState(mockColorWheels)
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [activeTab, setActiveTab] = useState("adjustments")

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const img = new Image()
    img.onload = () => {
      setImage(img)
    }
    img.src = URL.createObjectURL(file)
  }

  const handleAdjustmentChange = (id: string, value: number) => {
    setAdjustments(adjustments.map((adj) => (adj.id === id ? { ...adj, value } : adj)))
  }

  const handleAdjustmentToggle = (id: string) => {
    setAdjustments(adjustments.map((adj) => (adj.id === id ? { ...adj, enabled: !adj.enabled } : adj)))
  }

  const handleAdjustmentReset = (id: string) => {
    setAdjustments(adjustments.map((adj) => (adj.id === id ? { ...adj, value: 0 } : adj)))
  }

  const handleColorWheelChange = (wheel: keyof typeof colorWheels, property: string, value: number) => {
    setColorWheels({
      ...colorWheels,
      [wheel]: {
        ...colorWheels[wheel],
        [property]: value,
      },
    })
  }

  const handleAutoAdjust = (type: string) => {
    console.log("Auto adjust:", type)
    // In real implementation, this would use AI to automatically adjust the image
  }

  const handleLayerAdd = (type: any) => {
    const newLayer = {
      id: `layer_${Date.now()}`,
      name: `New ${type}`,
      type,
      visible: true,
      locked: false,
      opacity: 100,
      blendMode: "normal",
      effects: [],
      mask: false,
    }
    setLayers([...layers, newLayer])
    setActiveLayer(newLayer.id)
  }

  const handleLayerDelete = (layerId: string) => {
    setLayers(layers.filter((l) => l.id !== layerId))
    if (activeLayer === layerId) {
      setActiveLayer(layers[0]?.id || null)
    }
  }

  const handleLayerDuplicate = (layerId: string) => {
    const layer = layers.find((l) => l.id === layerId)
    if (!layer) return

    const duplicatedLayer = {
      ...layer,
      id: `${layer.id}_copy_${Date.now()}`,
      name: `${layer.name} Copy`,
    }
    setLayers([...layers, duplicatedLayer])
  }

  const handleLayerUpdate = (layerId: string, updates: any) => {
    setLayers(layers.map((layer) => (layer.id === layerId ? { ...layer, ...updates } : layer)))
  }

  const handleLayerReorder = (fromIndex: number, toIndex: number) => {
    const newLayers = [...layers]
    const [movedLayer] = newLayers.splice(fromIndex, 1)
    newLayers.splice(toIndex, 0, movedLayer)
    setLayers(newLayers)
  }

  return (
    <div className="h-screen bg-background text-foreground overflow-hidden flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">Photo Editor</h1>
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
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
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
        {/* Left Panel - Layers */}
        <div className="w-80 border-r border-border bg-card/30">
          <LayerManager
            layers={layers}
            activeLayer={activeLayer}
            onLayerSelect={setActiveLayer}
            onLayerAdd={handleLayerAdd}
            onLayerDelete={handleLayerDelete}
            onLayerDuplicate={handleLayerDuplicate}
            onLayerUpdate={handleLayerUpdate}
            onLayerReorder={handleLayerReorder}
          />
        </div>

        {/* Center - Photo Canvas */}
        <div className="flex-1 p-4">
          <PhotoCanvas
            image={image}
            layers={layers}
            currentLayer={activeLayer}
            zoom={zoom}
            rotation={rotation}
            onZoomChange={setZoom}
            onRotationChange={setRotation}
            onLayerUpdate={handleLayerUpdate}
          />
        </div>

        {/* Right Panel - Tools */}
        <div className="w-96 border-l border-border bg-card/30 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 m-4">
              <TabsTrigger value="adjustments" className="text-xs">
                <Sliders className="w-4 h-4 mr-1" />
                Adjust
              </TabsTrigger>
              <TabsTrigger value="tools" className="text-xs">
                <Crop className="w-4 h-4 mr-1" />
                Tools
              </TabsTrigger>
              <TabsTrigger value="effects" className="text-xs">
                <Wand2 className="w-4 h-4 mr-1" />
                Effects
              </TabsTrigger>
            </TabsList>

            <div className="px-4 pb-4">
              <TabsContent value="adjustments">
                <AdvancedAdjustments
                  adjustments={adjustments}
                  colorWheels={colorWheels}
                  onAdjustmentChange={handleAdjustmentChange}
                  onAdjustmentToggle={handleAdjustmentToggle}
                  onAdjustmentReset={handleAdjustmentReset}
                  onColorWheelChange={handleColorWheelChange}
                  onAutoAdjust={handleAutoAdjust}
                />
              </TabsContent>

              <TabsContent value="tools">
                <div className="space-y-4">
                  <div className="text-center text-muted-foreground">
                    <Crop className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Photo editing tools</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="effects">
                <div className="space-y-4">
                  <div className="text-center text-muted-foreground">
                    <Wand2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Creative effects and filters</p>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Status Bar */}
      <footer className="border-t border-border bg-card/50 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Badge variant="secondary">
              <Layers className="w-3 h-3 mr-1" />
              {layers.length} layers
            </Badge>
            {image && (
              <span>
                {image.width}×{image.height}
              </span>
            )}
            <span>Zoom: {Math.round(zoom * 100)}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              <Palette className="w-3 h-3 mr-1" />
              sRGB
            </Badge>
          </div>
        </div>
      </footer>
    </div>
  )
}
