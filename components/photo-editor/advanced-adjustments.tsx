"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sun,
  Contrast,
  Palette,
  Droplets,
  Eye,
  EyeOff,
  RotateCcw,
  Copy,
  Trash2,
  Wand2,
  Target,
  Circle,
} from "lucide-react"

interface Adjustment {
  id: string
  name: string
  type: "basic" | "color" | "tone" | "detail" | "creative"
  value: number
  enabled: boolean
  auto?: boolean
}

interface ColorWheel {
  shadows: { hue: number; saturation: number; luminance: number }
  midtones: { hue: number; saturation: number; luminance: number }
  highlights: { hue: number; saturation: number; luminance: number }
}

interface AdvancedAdjustmentsProps {
  adjustments: Adjustment[]
  colorWheels: ColorWheel
  onAdjustmentChange: (id: string, value: number) => void
  onAdjustmentToggle: (id: string) => void
  onAdjustmentReset: (id: string) => void
  onColorWheelChange: (wheel: keyof ColorWheel, property: string, value: number) => void
  onAutoAdjust: (type: string) => void
}

export function AdvancedAdjustments({
  adjustments,
  colorWheels,
  onAdjustmentChange,
  onAdjustmentToggle,
  onAdjustmentReset,
  onColorWheelChange,
  onAutoAdjust,
}: AdvancedAdjustmentsProps) {
  const [activeTab, setActiveTab] = useState("basic")
  const [presets] = useState([
    { name: "Portrait", icon: "👤" },
    { name: "Landscape", icon: "🏔️" },
    { name: "Street", icon: "🏙️" },
    { name: "B&W", icon: "⚫" },
    { name: "Vintage", icon: "📸" },
    { name: "Cinematic", icon: "🎬" },
  ])

  const basicAdjustments = adjustments.filter((adj) => adj.type === "basic")
  const colorAdjustments = adjustments.filter((adj) => adj.type === "color")
  const toneAdjustments = adjustments.filter((adj) => adj.type === "tone")
  const detailAdjustments = adjustments.filter((adj) => adj.type === "detail")

  const renderAdjustmentSlider = (adjustment: Adjustment) => {
    return (
      <div key={adjustment.id} className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="w-6 h-6 p-0" onClick={() => onAdjustmentToggle(adjustment.id)}>
              {adjustment.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </Button>
            <label className="text-sm font-medium">{adjustment.name}</label>
            {adjustment.auto && (
              <Badge variant="secondary" className="text-xs">
                <Wand2 className="w-2 h-2 mr-1" />
                Auto
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground w-8 text-right">{adjustment.value}</span>
            <Button variant="ghost" size="sm" className="w-6 h-6 p-0" onClick={() => onAdjustmentReset(adjustment.id)}>
              <RotateCcw className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <Slider
          value={[adjustment.value]}
          onValueChange={([value]) => onAdjustmentChange(adjustment.id, value)}
          min={-100}
          max={100}
          step={1}
          className="w-full"
          disabled={!adjustment.enabled}
        />
      </div>
    )
  }

  const renderColorWheel = (wheelType: keyof ColorWheel, label: string) => {
    const wheel = colorWheels[wheelType]
    return (
      <div className="space-y-3">
        <h4 className="text-sm font-medium">{label}</h4>
        <div className="relative w-32 h-32 mx-auto">
          {/* Color wheel background */}
          <div className="absolute inset-0 rounded-full bg-gradient-conic from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 via-purple-500 to-red-500" />
          <div className="absolute inset-2 rounded-full bg-background" />

          {/* Color point */}
          <div
            className="absolute w-3 h-3 bg-white border-2 border-black rounded-full transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: `${50 + wheel.saturation * Math.cos((wheel.hue * Math.PI) / 180) * 0.4}%`,
              top: `${50 + wheel.saturation * Math.sin((wheel.hue * Math.PI) / 180) * 0.4}%`,
            }}
          />

          {/* Center point */}
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-gray-400 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span>Luminance</span>
            <span>{wheel.luminance}</span>
          </div>
          <Slider
            value={[wheel.luminance]}
            onValueChange={([value]) => onColorWheelChange(wheelType, "luminance", value)}
            min={-100}
            max={100}
            step={1}
            className="w-full"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Presets */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium">Presets</h3>
          <Button variant="outline" size="sm">
            <Copy className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {presets.map((preset) => (
            <Button key={preset.name} variant="outline" size="sm" className="h-12 flex-col gap-1 bg-transparent">
              <span className="text-lg">{preset.icon}</span>
              <span className="text-xs">{preset.name}</span>
            </Button>
          ))}
        </div>
      </Card>

      {/* Auto Adjustments */}
      <Card className="p-4">
        <h3 className="font-medium mb-3">AI Auto Adjustments</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={() => onAutoAdjust("exposure")}>
            <Sun className="w-4 h-4 mr-2" />
            Auto Exposure
          </Button>
          <Button variant="outline" size="sm" onClick={() => onAutoAdjust("color")}>
            <Palette className="w-4 h-4 mr-2" />
            Auto Color
          </Button>
          <Button variant="outline" size="sm" onClick={() => onAutoAdjust("contrast")}>
            <Contrast className="w-4 h-4 mr-2" />
            Auto Contrast
          </Button>
          <Button variant="outline" size="sm" onClick={() => onAutoAdjust("all")}>
            <Wand2 className="w-4 h-4 mr-2" />
            Auto All
          </Button>
        </div>
      </Card>

      {/* Adjustment Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic" className="text-xs">
            Basic
          </TabsTrigger>
          <TabsTrigger value="color" className="text-xs">
            Color
          </TabsTrigger>
          <TabsTrigger value="tone" className="text-xs">
            Tone
          </TabsTrigger>
          <TabsTrigger value="detail" className="text-xs">
            Detail
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4 mt-4">
          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Basic Adjustments</h3>
            {basicAdjustments.map(renderAdjustmentSlider)}
          </Card>
        </TabsContent>

        <TabsContent value="color" className="space-y-4 mt-4">
          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Color Adjustments</h3>
            {colorAdjustments.map(renderAdjustmentSlider)}
          </Card>

          <Card className="p-4">
            <h3 className="font-medium mb-4">Color Wheels</h3>
            <div className="grid grid-cols-1 gap-6">
              {renderColorWheel("shadows", "Shadows")}
              {renderColorWheel("midtones", "Midtones")}
              {renderColorWheel("highlights", "Highlights")}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="tone" className="space-y-4 mt-4">
          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Tone Curve</h3>
            {toneAdjustments.map(renderAdjustmentSlider)}

            {/* Tone Curve Graph */}
            <div className="relative w-full h-32 bg-muted rounded border">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <path
                  d="M 0 128 Q 32 96 64 64 T 128 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                />
                <circle cx="32" cy="96" r="3" fill="currentColor" className="text-primary cursor-pointer" />
                <circle cx="96" cy="32" r="3" fill="currentColor" className="text-primary cursor-pointer" />
              </svg>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="detail" className="space-y-4 mt-4">
          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Detail Enhancement</h3>
            {detailAdjustments.map(renderAdjustmentSlider)}
          </Card>

          <Card className="p-4">
            <h3 className="font-medium mb-3">Masking</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Target className="w-4 h-4 mr-2" />
                Subject Mask
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Circle className="w-4 h-4 mr-2" />
                Sky Mask
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Droplets className="w-4 h-4 mr-2" />
                Color Range
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Reset All */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Reset all adjustments</span>
          <Button variant="outline" size="sm">
            <Trash2 className="w-4 h-4 mr-2" />
            Reset All
          </Button>
        </div>
      </Card>
    </div>
  )
}
