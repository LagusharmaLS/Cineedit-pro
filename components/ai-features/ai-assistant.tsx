"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Brain, Wand2, Video, ImageIcon, Music, Mic, Eye, Zap, Download } from "lucide-react"

interface AITask {
  id: string
  type: "video" | "photo" | "audio" | "text"
  title: string
  description: string
  status: "idle" | "processing" | "completed" | "error"
  progress: number
  result?: string
}

export default function AIAssistant() {
  const [tasks, setTasks] = useState<AITask[]>([])
  const [prompt, setPrompt] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<"all" | "video" | "photo" | "audio">("all")

  const aiCapabilities = [
    {
      category: "video",
      icon: Video,
      title: "Auto Scene Detection",
      description: "Automatically detect and segment scenes in your video",
      action: "Analyze Scenes",
    },
    {
      category: "video",
      icon: Eye,
      title: "Object Tracking",
      description: "Track objects, faces, or motion throughout your video",
      action: "Track Objects",
    },
    {
      category: "video",
      icon: Sparkles,
      title: "Style Transfer",
      description: "Apply artistic styles to your video using AI",
      action: "Apply Style",
    },
    {
      category: "video",
      icon: Zap,
      title: "Auto Color Grading",
      description: "Intelligent color correction and grading",
      action: "Auto Grade",
    },
    {
      category: "photo",
      icon: ImageIcon,
      title: "Background Removal",
      description: "Precisely remove backgrounds using AI segmentation",
      action: "Remove BG",
    },
    {
      category: "photo",
      icon: Sparkles,
      title: "Super Resolution",
      description: "Upscale images up to 4x with AI enhancement",
      action: "Upscale",
    },
    {
      category: "photo",
      icon: Wand2,
      title: "Smart Retouch",
      description: "Automatically remove blemishes and enhance portraits",
      action: "Retouch",
    },
    {
      category: "photo",
      icon: Brain,
      title: "Content-Aware Fill",
      description: "Intelligently fill selected areas with matching content",
      action: "Fill Content",
    },
    {
      category: "audio",
      icon: Music,
      title: "Music Generation",
      description: "Generate background music based on your video mood",
      action: "Generate Music",
    },
    {
      category: "audio",
      icon: Mic,
      title: "Voice Enhancement",
      description: "Remove noise and enhance voice recordings",
      action: "Enhance Voice",
    },
    {
      category: "audio",
      icon: Wand2,
      title: "Auto Mixing",
      description: "Automatically balance and mix multiple audio tracks",
      action: "Auto Mix",
    },
    {
      category: "audio",
      icon: Brain,
      title: "Beat Detection",
      description: "Automatically detect beats and sync video to music",
      action: "Sync Beats",
    },
  ]

  const startAITask = (capability: (typeof aiCapabilities)[0]) => {
    const newTask: AITask = {
      id: Date.now().toString(),
      type: capability.category as AITask["type"],
      title: capability.title,
      description: capability.description,
      status: "processing",
      progress: 0,
    }

    setTasks((prev) => [newTask, ...prev])

    // Simulate AI processing
    const interval = setInterval(() => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id === newTask.id && task.status === "processing") {
            const newProgress = Math.min(task.progress + Math.random() * 15, 100)
            if (newProgress >= 100) {
              clearInterval(interval)
              return {
                ...task,
                status: "completed" as const,
                progress: 100,
                result: "AI processing completed successfully",
              }
            }
            return { ...task, progress: newProgress }
          }
          return task
        }),
      )
    }, 500)
  }

  const processTextPrompt = () => {
    if (!prompt.trim()) return

    const newTask: AITask = {
      id: Date.now().toString(),
      type: "text",
      title: "AI Text Processing",
      description: prompt,
      status: "processing",
      progress: 0,
    }

    setTasks((prev) => [newTask, ...prev])
    setPrompt("")

    // Simulate AI text processing
    setTimeout(() => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === newTask.id
            ? {
                ...task,
                status: "completed" as const,
                progress: 100,
                result: "AI has analyzed your request and generated suggestions for your creative project.",
              }
            : task,
        ),
      )
    }, 2000)
  }

  const filteredCapabilities = aiCapabilities.filter(
    (cap) => selectedCategory === "all" || cap.category === selectedCategory,
  )

  const getStatusColor = (status: AITask["status"]) => {
    switch (status) {
      case "processing":
        return "text-blue-400 border-blue-400"
      case "completed":
        return "text-green-400 border-green-400"
      case "error":
        return "text-red-400 border-red-400"
      default:
        return "text-gray-400 border-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold">AI Assistant</h2>
        </div>
        <Badge variant="outline" className="text-purple-400 border-purple-400">
          <Brain className="w-3 h-3 mr-1" />
          AI Powered
        </Badge>
      </div>

      {/* Text Prompt */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-5 h-5" />
            AI Creative Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Describe what you want to create or enhance... (e.g., 'Make this video look cinematic with warm tones' or 'Generate upbeat background music for my travel video')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="bg-gray-800 border-gray-600 min-h-[100px]"
          />
          <Button onClick={processTextPrompt} disabled={!prompt.trim()} className="bg-purple-600 hover:bg-purple-700">
            <Sparkles className="w-4 h-4 mr-2" />
            Process with AI
          </Button>
        </CardContent>
      </Card>

      {/* AI Capabilities */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>AI Capabilities</CardTitle>
            <div className="flex gap-2">
              {["all", "video", "photo", "audio"].map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category as typeof selectedCategory)}
                  className="capitalize"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCapabilities.map((capability, index) => {
              const Icon = capability.icon
              return (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-600 hover:border-purple-500/50 transition-colors"
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-purple-400" />
                        <h3 className="font-medium">{capability.title}</h3>
                      </div>
                      <p className="text-sm text-gray-400">{capability.description}</p>
                      <Button
                        size="sm"
                        onClick={() => startAITask(capability)}
                        className="w-full bg-purple-600 hover:bg-purple-700"
                      >
                        {capability.action}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Active Tasks */}
      {tasks.length > 0 && (
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle>AI Processing Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <div key={task.id} className="p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{task.title}</h4>
                      <Badge variant="outline" className={getStatusColor(task.status)}>
                        {task.status}
                      </Badge>
                    </div>
                    {task.status === "completed" && (
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-1" />
                        Apply
                      </Button>
                    )}
                  </div>

                  {task.status === "processing" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Processing...</span>
                        <span>{Math.round(task.progress)}%</span>
                      </div>
                      <Progress value={task.progress} className="h-2" />
                    </div>
                  )}

                  {task.result && <p className="text-sm text-green-400 mt-2">{task.result}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
