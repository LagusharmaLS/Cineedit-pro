"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Sparkles, Palette, Zap, Eye, Wand2, Settings, Play } from "lucide-react"

interface SmartEffect {
  id: string
  name: string
  category: "color" | "style" | "enhancement" | "creative"
  description: string
  intensity: number
  enabled: boolean
  preview?: string
}

export default function SmartEffects() {
  const [effects, setEffects] = useState<SmartEffect[]>([
    {
      id: "1",
      name: "Cinematic Color Grade",
      category: "color",
      description: "AI-powered cinematic color grading with warm highlights and cool shadows",
      intensity: 75,
      enabled: false,
    },
    {
      id: "2",
      name: "Film Emulation",
      category: "style",
      description: "Emulate classic film stocks with authentic grain and color response",
      intensity: 60,
      enabled: false,
    },
    {
      id: "3",
      name: "Smart Sharpening",
      category: "enhancement",
      description: "AI-enhanced detail recovery without artifacts",
      intensity: 50,
      enabled: false,
    },
    {
      id: "4",
      name: "Mood Enhancement",
      category: "creative",
      description: "Automatically enhance mood based on scene analysis",
      intensity: 80,
      enabled: false,
    },
    {
      id: "5",
      name: "HDR Tone Mapping",
      category: "enhancement",
      description: "Intelligent HDR processing for natural-looking results",
      intensity: 65,
      enabled: false,
    },
    {
      id: "6",
      name: "Vintage Film Look",
      category: "style",
      description: "Classic vintage film aesthetic with authentic color curves",
      intensity: 70,
      enabled: false,
    },
    {
      id: "7",
      name: "AI Skin Smoothing",
      category: "enhancement",
      description: "Natural skin enhancement while preserving texture",
      intensity: 40,
      enabled: false,
    },
    {
      id: "8",
      name: "Dynamic Range Boost",
      category: "color",
      description: "Expand dynamic range using AI analysis",
      intensity: 55,
      enabled: false,
    },
  ])

  const [selectedCategory, setSelectedCategory] = useState<"all" | SmartEffect["category"]>("all")
  const [previewMode, setPreviewMode] = useState(false)

  const toggleEffect = (effectId: string) => {
    setEffects((prev) =>
      prev.map((effect) => (effect.id === effectId ? { ...effect, enabled: !effect.enabled } : effect)),
    )
  }

  const updateEffectIntensity = (effectId: string, intensity: number) => {
    setEffects((prev) => prev.map((effect) => (effect.id === effectId ? { ...effect, intensity } : effect)))
  }

  const getCategoryIcon = (category: SmartEffect["category"]) => {
    switch (category) {
      case "color":
        return <Palette className="w-4 h-4" />
      case "style":
        return <Wand2 className="w-4 h-4" />
      case "enhancement":
        return <Zap className="w-4 h-4" />
      case "creative":
        return <Sparkles className="w-4 h-4" />
      default:
        return <Settings className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: SmartEffect["category"]) => {
    switch (category) {
      case "color":
        return "text-blue-400 border-blue-400"
      case "style":
        return "text-purple-400 border-purple-400"
      case "enhancement":
        return "text-green-400 border-green-400"
      case "creative":
        return "text-orange-400 border-orange-400"
      default:
        return "text-gray-400 border-gray-400"
    }
  }

  const filteredEffects = effects.filter((effect) => selectedCategory === "all" || effect.category === selectedCategory)
  const enabledEffects = effects.filter((effect) => effect.enabled)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold">Smart Effects</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={previewMode ? "default" : "outline"}
            size="sm"
            onClick={() => setPreviewMode(!previewMode)}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? "Live Preview ON" : "Live Preview OFF"}
          </Button>
        </div>
      </div>

      {/* Active Effects Summary */}
      {enabledEffects.length > 0 && (
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-green-400" />
              Active Effects ({enabledEffects.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {enabledEffects.map((effect) => (
                <Badge key={effect.id} variant="outline" className="text-green-400 border-green-400">
                  {effect.name} ({effect.intensity}%)
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <Play className="w-4 h-4 mr-2" />
                Apply All
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setEffects((prev) => prev.map((e) => ({ ...e, enabled: false })))}
              >
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {["all", "color", "style", "enhancement", "creative"].map((category) => (
          <Button
            key={category}
            size="sm"
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category as typeof selectedCategory)}
            className="capitalize"
          >
            {category !== "all" && getCategoryIcon(category as SmartEffect["category"])}
            <span className={category !== "all" ? "ml-2" : ""}>{category}</span>
          </Button>
        ))}
      </div>

      {/* Effects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredEffects.map((effect) => (
          <Card
            key={effect.id}
            className={`bg-gray-900/50 border-gray-700 transition-colors ${
              effect.enabled ? "border-purple-500/50 bg-purple-900/10" : "hover:border-gray-600"
            }`}
          >
            <CardContent className="p-4">
              <div className="space-y-4">
                {/* Effect Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(effect.category)}
                    <h3 className="font-medium">{effect.name}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getCategoryColor(effect.category)}>
                      {effect.category}
                    </Badge>
                    <Button
                      size="sm"
                      variant={effect.enabled ? "default" : "outline"}
                      onClick={() => toggleEffect(effect.id)}
                      className={effect.enabled ? "bg-purple-600 hover:bg-purple-700" : ""}
                    >
                      {effect.enabled ? "ON" : "OFF"}
                    </Button>
                  </div>
                </div>

                {/* Effect Description */}
                <p className="text-sm text-gray-400">{effect.description}</p>

                {/* Intensity Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Intensity</span>
                    <span className="font-mono">{effect.intensity}%</span>
                  </div>
                  <Slider
                    value={[effect.intensity]}
                    onValueChange={(v) => updateEffectIntensity(effect.id, v[0])}
                    min={0}
                    max={100}
                    step={5}
                    disabled={!effect.enabled}
                    className={effect.enabled ? "" : "opacity-50"}
                  />
                </div>

                {/* Preview */}
                {effect.enabled && previewMode && (
                  <div className="p-2 bg-gray-800/50 rounded border border-purple-500/30">
                    <div className="flex items-center gap-2 text-sm text-purple-400">
                      <Eye className="w-3 h-3" />
                      Live preview active - Effect applied at {effect.intensity}%
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Suggestions */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            AI Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-purple-900/20 border border-purple-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="font-medium text-purple-400">Scene Analysis Complete</span>
              </div>
              <p className="text-sm text-gray-300">
                Based on your content, I recommend combining "Cinematic Color Grade" with "Film Emulation" for a
                professional look. The warm lighting in your footage would benefit from a 70% intensity setting.
              </p>
              <Button size="sm" className="mt-2 bg-purple-600 hover:bg-purple-700">
                Apply Suggestion
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
