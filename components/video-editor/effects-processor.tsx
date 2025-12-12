"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wand2, Palette, Layers, Move, Eye, EyeOff, Trash2, Copy, Settings } from "lucide-react"

interface Effect {
  id: string
  name: string
  type: "color" | "blur" | "distort" | "stylize" | "transition" | "motion"
  category: string
  parameters: EffectParameter[]
  enabled: boolean
  intensity: number
}

interface EffectParameter {
  name: string
  type: "slider" | "color" | "dropdown" | "toggle"
  value: any
  min?: number
  max?: number
  step?: number
  options?: string[]
}

interface EffectsProcessorProps {
  selectedClipId: string | null
  appliedEffects: Effect[]
  onEffectAdd: (effect: Effect) => void
  onEffectRemove: (effectId: string) => void
  onEffectUpdate: (effectId: string, parameter: string, value: any) => void
  onEffectToggle: (effectId: string) => void
}

export function EffectsProcessor({
  selectedClipId,
  appliedEffects,
  onEffectAdd,
  onEffectRemove,
  onEffectUpdate,
  onEffectToggle,
}: EffectsProcessorProps) {
  const [activeCategory, setActiveCategory] = useState("color")

  const availableEffects: Effect[] = [
    // Color Effects
    {
      id: "brightness",
      name: "Brightness/Contrast",
      type: "color",
      category: "color",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "brightness", type: "slider", value: 0, min: -100, max: 100, step: 1 },
        { name: "contrast", type: "slider", value: 0, min: -100, max: 100, step: 1 },
      ],
    },
    {
      id: "saturation",
      name: "Vibrance/Saturation",
      type: "color",
      category: "color",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "saturation", type: "slider", value: 0, min: -100, max: 100, step: 1 },
        { name: "vibrance", type: "slider", value: 0, min: -100, max: 100, step: 1 },
      ],
    },
    {
      id: "color_wheels",
      name: "Color Wheels",
      type: "color",
      category: "color",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "shadows", type: "color", value: "#000000" },
        { name: "midtones", type: "color", value: "#808080" },
        { name: "highlights", type: "color", value: "#ffffff" },
      ],
    },
    // Blur Effects
    {
      id: "gaussian_blur",
      name: "Gaussian Blur",
      type: "blur",
      category: "blur",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "radius", type: "slider", value: 0, min: 0, max: 50, step: 0.1 },
        { name: "quality", type: "dropdown", value: "high", options: ["low", "medium", "high"] },
      ],
    },
    {
      id: "motion_blur",
      name: "Motion Blur",
      type: "blur",
      category: "blur",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "angle", type: "slider", value: 0, min: 0, max: 360, step: 1 },
        { name: "distance", type: "slider", value: 0, min: 0, max: 100, step: 1 },
      ],
    },
    // Motion Effects
    {
      id: "transform",
      name: "Transform",
      type: "motion",
      category: "motion",
      enabled: true,
      intensity: 100,
      parameters: [
        { name: "scale_x", type: "slider", value: 100, min: 0, max: 500, step: 1 },
        { name: "scale_y", type: "slider", value: 100, min: 0, max: 500, step: 1 },
        { name: "rotation", type: "slider", value: 0, min: -360, max: 360, step: 1 },
        { name: "position_x", type: "slider", value: 0, min: -1000, max: 1000, step: 1 },
        { name: "position_y", type: "slider", value: 0, min: -1000, max: 1000, step: 1 },
      ],
    },
  ]

  const categories = [
    { id: "color", name: "Color", icon: Palette },
    { id: "blur", name: "Blur", icon: Eye },
    { id: "motion", name: "Motion", icon: Move },
    { id: "stylize", name: "Stylize", icon: Wand2 },
  ]

  const renderEffectParameter = (effect: Effect, parameter: EffectParameter) => {
    switch (parameter.type) {
      case "slider":
        return (
          <div key={parameter.name} className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium capitalize">{parameter.name.replace("_", " ")}</label>
              <span className="text-sm text-muted-foreground">{parameter.value}</span>
            </div>
            <Slider
              value={[parameter.value]}
              onValueChange={([value]) => onEffectUpdate(effect.id, parameter.name, value)}
              min={parameter.min}
              max={parameter.max}
              step={parameter.step}
              className="w-full"
            />
          </div>
        )

      case "color":
        return (
          <div key={parameter.name} className="space-y-2">
            <label className="text-sm font-medium capitalize">{parameter.name.replace("_", " ")}</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={parameter.value}
                onChange={(e) => onEffectUpdate(effect.id, parameter.name, e.target.value)}
                className="w-8 h-8 rounded border border-border"
              />
              <span className="text-sm text-muted-foreground">{parameter.value}</span>
            </div>
          </div>
        )

      case "dropdown":
        return (
          <div key={parameter.name} className="space-y-2">
            <label className="text-sm font-medium capitalize">{parameter.name.replace("_", " ")}</label>
            <select
              value={parameter.value}
              onChange={(e) => onEffectUpdate(effect.id, parameter.name, e.target.value)}
              className="w-full bg-background border border-border rounded px-2 py-1 text-sm"
            >
              {parameter.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )

      default:
        return null
    }
  }

  if (!selectedClipId) {
    return (
      <Card className="p-8 text-center">
        <div className="text-muted-foreground">
          <Layers className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Select a clip to apply effects</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Applied Effects */}
      {appliedEffects.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Applied Effects</h3>
            <Badge variant="secondary">{appliedEffects.length}</Badge>
          </div>

          <div className="space-y-2">
            {appliedEffects.map((effect) => (
              <div key={effect.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="w-6 h-6 p-0" onClick={() => onEffectToggle(effect.id)}>
                    {effect.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  </Button>
                  <span className="text-sm font-medium">{effect.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {effect.intensity}%
                  </Badge>
                </div>

                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                    <Settings className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-6 h-6 p-0 text-destructive"
                    onClick={() => onEffectRemove(effect.id)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Effect Browser */}
      <Card className="p-4">
        <h3 className="font-medium mb-3">Effect Library</h3>

        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  <Icon className="w-4 h-4 mr-1" />
                  {category.name}
                </TabsTrigger>
              )
            })}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-4">
              <div className="grid grid-cols-2 gap-2">
                {availableEffects
                  .filter((effect) => effect.category === category.id)
                  .map((effect) => (
                    <Button
                      key={effect.id}
                      variant="outline"
                      className="h-16 flex-col gap-1 bg-transparent"
                      onClick={() => onEffectAdd(effect)}
                    >
                      <Wand2 className="w-4 h-4" />
                      <span className="text-xs">{effect.name}</span>
                    </Button>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Card>

      {/* Effect Parameters */}
      {appliedEffects.length > 0 && (
        <Card className="p-4">
          <h3 className="font-medium mb-3">Effect Parameters</h3>

          <Tabs defaultValue={appliedEffects[0]?.id}>
            <TabsList className="w-full">
              {appliedEffects.map((effect) => (
                <TabsTrigger key={effect.id} value={effect.id} className="text-xs">
                  {effect.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {appliedEffects.map((effect) => (
              <TabsContent key={effect.id} value={effect.id} className="mt-4 space-y-4">
                {effect.parameters.map((parameter) => renderEffectParameter(effect, parameter))}
              </TabsContent>
            ))}
          </Tabs>
        </Card>
      )}
    </div>
  )
}
