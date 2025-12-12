"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import {
  Palette,
  Scissors,
  Layers,
  Sparkles,
  Sliders,
  Filter,
  Wand2,
  Crop,
  RotateCw,
  Contrast,
  Sun,
  Zap,
} from "lucide-react"

interface ToolPanelProps {
  currentMode: "video" | "photo"
}

export function ToolPanel({ currentMode }: ToolPanelProps) {
  return (
    <div className="h-full p-4 overflow-y-auto">
      <Tabs defaultValue="effects" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="effects" className="text-xs">
            <Sparkles className="w-4 h-4 mr-1" />
            Effects
          </TabsTrigger>
          <TabsTrigger value="adjust" className="text-xs">
            <Sliders className="w-4 h-4 mr-1" />
            Adjust
          </TabsTrigger>
          <TabsTrigger value="tools" className="text-xs">
            <Scissors className="w-4 h-4 mr-1" />
            Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="effects" className="space-y-4 mt-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Wand2 className="w-4 h-4 text-accent" />
              <h3 className="font-medium">AI Effects</h3>
              <Badge variant="secondary" className="text-xs">
                <Zap className="w-3 h-3 mr-1" />
                Pro
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs">Auto Enhance</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Filter className="w-4 h-4" />
                <span className="text-xs">Style Transfer</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Layers className="w-4 h-4" />
                <span className="text-xs">Background</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Palette className="w-4 h-4" />
                <span className="text-xs">Color Grade</span>
              </Button>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="font-medium mb-3">Filters</h3>
            <div className="grid grid-cols-3 gap-2">
              {["Cinematic", "Vintage", "B&W", "Warm", "Cool", "Dramatic"].map((filter) => (
                <Button key={filter} variant="outline" size="sm" className="h-12 text-xs bg-transparent">
                  {filter}
                </Button>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="adjust" className="space-y-4 mt-4">
          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Color Adjustments</h3>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm flex items-center gap-2">
                    <Sun className="w-4 h-4" />
                    Brightness
                  </label>
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
                <Slider defaultValue={[0]} max={100} min={-100} step={1} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm flex items-center gap-2">
                    <Contrast className="w-4 h-4" />
                    Contrast
                  </label>
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
                <Slider defaultValue={[0]} max={100} min={-100} step={1} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm">Saturation</label>
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
                <Slider defaultValue={[0]} max={100} min={-100} step={1} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm">Highlights</label>
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
                <Slider defaultValue={[0]} max={100} min={-100} step={1} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm">Shadows</label>
                  <span className="text-xs text-muted-foreground">0</span>
                </div>
                <Slider defaultValue={[0]} max={100} min={-100} step={1} />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="tools" className="space-y-4 mt-4">
          <Card className="p-4">
            <h3 className="font-medium mb-3">Basic Tools</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Crop className="w-4 h-4" />
                <span className="text-xs">Crop</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <RotateCw className="w-4 h-4" />
                <span className="text-xs">Rotate</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Scissors className="w-4 h-4" />
                <span className="text-xs">Split</span>
              </Button>
              <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
                <Layers className="w-4 h-4" />
                <span className="text-xs">Layers</span>
              </Button>
            </div>
          </Card>

          {currentMode === "video" && (
            <Card className="p-4">
              <h3 className="font-medium mb-3">Video Tools</h3>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  Speed Control
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  Stabilization
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  Keyframes
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  Transitions
                </Button>
              </div>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
