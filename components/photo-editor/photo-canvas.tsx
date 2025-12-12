"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Maximize2,
  Minimize2,
  Grid3X3,
  Crosshair,
  Layers,
  Move,
  MousePointer,
} from "lucide-react"

interface PhotoLayer {
  id: string
  name: string
  type: "image" | "adjustment" | "mask" | "text"
  visible: boolean
  opacity: number
  blendMode: string
  locked: boolean
  effects: PhotoEffect[]
}

interface PhotoEffect {
  id: string
  name: string
  type: string
  parameters: Record<string, any>
  enabled: boolean
}

interface PhotoCanvasProps {
  image: HTMLImageElement | null
  layers: PhotoLayer[]
  currentLayer: string | null
  zoom: number
  rotation: number
  onZoomChange: (zoom: number) => void
  onRotationChange: (rotation: number) => void
  onLayerUpdate: (layerId: string, updates: Partial<PhotoLayer>) => void
}

export function PhotoCanvas({
  image,
  layers,
  currentLayer,
  zoom,
  rotation,
  onZoomChange,
  onRotationChange,
  onLayerUpdate,
}: PhotoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [tool, setTool] = useState<"move" | "crop" | "brush" | "select">("move")
  const [showGrid, setShowGrid] = useState(false)
  const [showGuides, setShowGuides] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 })

  // Canvas rendering logic
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !image) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Save context for transformations
    ctx.save()

    // Apply zoom and rotation
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.scale(zoom, zoom)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.translate(-image.width / 2, -image.height / 2)

    // Render base image
    ctx.drawImage(image, 0, 0)

    // Render layers
    layers
      .filter((layer) => layer.visible)
      .forEach((layer) => {
        renderLayer(ctx, layer)
      })

    ctx.restore()

    // Render overlays (grid, guides, etc.)
    if (showGrid) {
      renderGrid(ctx)
    }

    if (showGuides) {
      renderGuides(ctx)
    }
  }, [image, layers, zoom, rotation, showGrid, showGuides])

  const renderLayer = (ctx: CanvasRenderingContext2D, layer: PhotoLayer) => {
    ctx.save()

    // Apply layer opacity
    ctx.globalAlpha = layer.opacity / 100

    // Apply blend mode
    ctx.globalCompositeOperation = layer.blendMode as GlobalCompositeOperation

    // Apply layer effects
    layer.effects.forEach((effect) => {
      if (effect.enabled) {
        applyEffect(ctx, effect)
      }
    })

    // Render layer content based on type
    switch (layer.type) {
      case "adjustment":
        // Adjustment layers modify the composite
        break
      case "mask":
        // Mask layers affect visibility
        break
      case "text":
        // Text layers render text
        ctx.fillStyle = "#ffffff"
        ctx.font = "24px Arial"
        ctx.fillText("Sample Text", 50, 50)
        break
    }

    ctx.restore()
  }

  const applyEffect = (ctx: CanvasRenderingContext2D, effect: PhotoEffect) => {
    switch (effect.type) {
      case "blur":
        ctx.filter = `blur(${effect.parameters.radius || 0}px)`
        break
      case "brightness":
        ctx.filter = `brightness(${effect.parameters.value || 100}%)`
        break
      case "contrast":
        ctx.filter = `contrast(${effect.parameters.value || 100}%)`
        break
      case "saturation":
        ctx.filter = `saturate(${effect.parameters.value || 100}%)`
        break
    }
  }

  const renderGrid = (ctx: CanvasRenderingContext2D) => {
    const gridSize = 50
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)"
    ctx.lineWidth = 1

    for (let x = 0; x < ctx.canvas.width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, ctx.canvas.height)
      ctx.stroke()
    }

    for (let y = 0; y < ctx.canvas.height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(ctx.canvas.width, y)
      ctx.stroke()
    }
  }

  const renderGuides = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = "rgba(0, 255, 255, 0.8)"
    ctx.lineWidth = 1
    ctx.setLineDash([5, 5])

    // Rule of thirds
    const thirdX = ctx.canvas.width / 3
    const thirdY = ctx.canvas.height / 3

    // Vertical lines
    ctx.beginPath()
    ctx.moveTo(thirdX, 0)
    ctx.lineTo(thirdX, ctx.canvas.height)
    ctx.moveTo(thirdX * 2, 0)
    ctx.lineTo(thirdX * 2, ctx.canvas.height)
    ctx.stroke()

    // Horizontal lines
    ctx.beginPath()
    ctx.moveTo(0, thirdY)
    ctx.lineTo(ctx.canvas.width, thirdY)
    ctx.moveTo(0, thirdY * 2)
    ctx.lineTo(ctx.canvas.width, thirdY * 2)
    ctx.stroke()

    ctx.setLineDash([])
  }

  // Update canvas when dependencies change
  useEffect(() => {
    renderCanvas()
  }, [renderCanvas])

  // Handle canvas resize
  useEffect(() => {
    const updateCanvasSize = () => {
      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      setCanvasSize({
        width: rect.width - 32, // Account for padding
        height: rect.height - 32,
      })
    }

    updateCanvasSize()
    window.addEventListener("resize", updateCanvasSize)
    return () => window.removeEventListener("resize", updateCanvasSize)
  }, [])

  const handleZoomIn = () => {
    onZoomChange(Math.min(zoom * 1.2, 5))
  }

  const handleZoomOut = () => {
    onZoomChange(Math.max(zoom / 1.2, 0.1))
  }

  const handleRotateLeft = () => {
    onRotationChange(rotation - 90)
  }

  const handleRotateRight = () => {
    onRotationChange(rotation + 90)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <div className={`relative ${isFullscreen ? "fixed inset-0 z-50 bg-background" : ""}`}>
      <Card className="h-full overflow-hidden">
        {/* Canvas Controls */}
        <div className="absolute top-4 left-4 right-4 z-10 flex justify-between">
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
              {Math.round(zoom * 100)}%
            </Badge>
            <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
              {rotation}°
            </Badge>
            {image && (
              <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
                {image.width}×{image.height}
              </Badge>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant={tool === "move" ? "default" : "secondary"}
              size="sm"
              className="bg-black/50 backdrop-blur-sm"
              onClick={() => setTool("move")}
            >
              <Move className="w-4 h-4" />
            </Button>
            <Button
              variant={tool === "select" ? "default" : "secondary"}
              size="sm"
              className="bg-black/50 backdrop-blur-sm"
              onClick={() => setTool("select")}
            >
              <MousePointer className="w-4 h-4" />
            </Button>
            <Button
              variant={showGrid ? "default" : "secondary"}
              size="sm"
              className="bg-black/50 backdrop-blur-sm"
              onClick={() => setShowGrid(!showGrid)}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={showGuides ? "default" : "secondary"}
              size="sm"
              className="bg-black/50 backdrop-blur-sm"
              onClick={() => setShowGuides(!showGuides)}
            >
              <Crosshair className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="sm" className="bg-black/50 backdrop-blur-sm" onClick={toggleFullscreen}>
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Canvas Container */}
        <div ref={containerRef} className="w-full h-full bg-gray-900 flex items-center justify-center p-4">
          {image ? (
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              className="max-w-full max-h-full border border-gray-700 rounded"
              style={{ cursor: tool === "move" ? "move" : "crosshair" }}
            />
          ) : (
            <div className="text-center text-gray-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
                <Crosshair className="w-8 h-8" />
              </div>
              <p className="text-lg font-medium">No image loaded</p>
              <p className="text-sm">Import an image to start editing</p>
            </div>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-center justify-center gap-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
            <Button variant="ghost" size="sm" onClick={handleZoomOut}>
              <ZoomOut className="w-4 h-4" />
            </Button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-white">Zoom:</span>
              <div className="w-32">
                <Slider
                  value={[zoom * 100]}
                  onValueChange={([value]) => onZoomChange(value / 100)}
                  min={10}
                  max={500}
                  step={10}
                  className="w-full"
                />
              </div>
              <span className="text-sm text-white w-12">{Math.round(zoom * 100)}%</span>
            </div>

            <Button variant="ghost" size="sm" onClick={handleZoomIn}>
              <ZoomIn className="w-4 h-4" />
            </Button>

            <div className="w-px h-6 bg-white/20" />

            <Button variant="ghost" size="sm" onClick={handleRotateLeft}>
              <RotateCcw className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={handleRotateRight}>
              <RotateCw className="w-4 h-4" />
            </Button>

            <div className="w-px h-6 bg-white/20" />

            <Button variant="ghost" size="sm">
              <Layers className="w-4 h-4 mr-2" />
              {layers.length} Layers
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
