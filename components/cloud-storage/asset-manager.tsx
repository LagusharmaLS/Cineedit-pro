"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Cloud, Upload, Download, Folder, File, Video, ImageIcon, Music, Search, Grid, List } from "lucide-react"

interface Asset {
  id: string
  name: string
  type: "video" | "image" | "audio" | "project"
  size: number
  uploadDate: Date
  thumbnail?: string
  duration?: number
  resolution?: string
  tags: string[]
}

export default function AssetManager() {
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: "1",
      name: "Summer_Vacation_4K.mp4",
      type: "video",
      size: 2.4 * 1024 * 1024 * 1024, // 2.4GB
      uploadDate: new Date("2024-01-15"),
      duration: 180,
      resolution: "4K",
      tags: ["vacation", "summer", "4k"],
    },
    {
      id: "2",
      name: "Portrait_Session.jpg",
      type: "image",
      size: 15 * 1024 * 1024, // 15MB
      uploadDate: new Date("2024-01-14"),
      resolution: "6000x4000",
      tags: ["portrait", "photography"],
    },
    {
      id: "3",
      name: "Background_Music.wav",
      type: "audio",
      size: 45 * 1024 * 1024, // 45MB
      uploadDate: new Date("2024-01-13"),
      duration: 240,
      tags: ["music", "background", "cinematic"],
    },
  ])

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />
      case "image":
        return <ImageIcon className="w-4 h-4" />
      case "audio":
        return <Music className="w-4 h-4" />
      default:
        return <File className="w-4 h-4" />
    }
  }

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = filterType === "all" || asset.type === filterType
    return matchesSearch && matchesFilter
  })

  const simulateUpload = () => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          // Add mock uploaded file
          const newAsset: Asset = {
            id: Date.now().toString(),
            name: "New_Upload.mp4",
            type: "video",
            size: 1.2 * 1024 * 1024 * 1024,
            uploadDate: new Date(),
            duration: 120,
            resolution: "1080p",
            tags: ["new", "upload"],
          }
          setAssets((prev) => [newAsset, ...prev])
          return 0
        }
        return prev + Math.random() * 15
      })
    }, 200)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cloud className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold">Cloud Asset Manager</h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-green-400 border-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2" />
            Connected
          </Badge>
          <span className="text-sm text-gray-400">2.1GB / 100GB used</span>
        </div>
      </div>

      {/* Upload Section */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload Assets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isUploading ? (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading New_Upload.mp4...</span>
                <span>{Math.round(uploadProgress)}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          ) : (
            <div className="flex gap-2">
              <Button onClick={simulateUpload} className="bg-blue-600 hover:bg-blue-700">
                <Upload className="w-4 h-4 mr-2" />
                Upload Files
              </Button>
              <Button variant="outline" className="border-gray-600 bg-transparent">
                <Folder className="w-4 h-4 mr-2" />
                Create Folder
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-900/50 border-gray-700"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-md text-white"
        >
          <option value="all">All Types</option>
          <option value="video">Videos</option>
          <option value="image">Images</option>
          <option value="audio">Audio</option>
        </select>
        <div className="flex border border-gray-700 rounded-md overflow-hidden">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("grid")}
            className="rounded-none"
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="rounded-none"
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Assets Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => (
            <Card
              key={asset.id}
              className="bg-gray-900/50 border-gray-700 hover:border-blue-500/50 transition-colors cursor-pointer"
            >
              <CardContent className="p-4">
                <div className="aspect-video bg-gray-800 rounded-lg mb-3 flex items-center justify-center">
                  {getTypeIcon(asset.type)}
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium text-sm truncate">{asset.name}</h3>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>{formatFileSize(asset.size)}</span>
                    {asset.duration && <span>{formatDuration(asset.duration)}</span>}
                  </div>
                  {asset.resolution && (
                    <Badge variant="outline" className="text-xs">
                      {asset.resolution}
                    </Badge>
                  )}
                  <div className="flex gap-1 flex-wrap">
                    {asset.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredAssets.map((asset) => (
            <Card
              key={asset.id}
              className="bg-gray-900/50 border-gray-700 hover:border-blue-500/50 transition-colors cursor-pointer"
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    {getTypeIcon(asset.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{asset.name}</h3>
                    <div className="flex gap-4 text-sm text-gray-400">
                      <span>{formatFileSize(asset.size)}</span>
                      {asset.duration && <span>{formatDuration(asset.duration)}</span>}
                      {asset.resolution && <span>{asset.resolution}</span>}
                      <span>{asset.uploadDate.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
