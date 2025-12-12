"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RefreshCw, Cloud, CloudOff, Users, Clock, CheckCircle, AlertCircle } from "lucide-react"

interface Project {
  id: string
  name: string
  lastModified: Date
  syncStatus: "synced" | "syncing" | "conflict" | "offline"
  collaborators: number
  size: number
}

export default function ProjectSync() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Wedding Highlights Reel",
      lastModified: new Date("2024-01-15T14:30:00"),
      syncStatus: "synced",
      collaborators: 3,
      size: 1.2 * 1024 * 1024 * 1024,
    },
    {
      id: "2",
      name: "Corporate Brand Video",
      lastModified: new Date("2024-01-15T16:45:00"),
      syncStatus: "syncing",
      collaborators: 2,
      size: 800 * 1024 * 1024,
    },
    {
      id: "3",
      name: "Music Video Edit",
      lastModified: new Date("2024-01-14T10:20:00"),
      syncStatus: "conflict",
      collaborators: 1,
      size: 2.1 * 1024 * 1024 * 1024,
    },
  ])

  const [syncProgress, setSyncProgress] = useState(0)
  const [isAutoSync, setIsAutoSync] = useState(true)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "synced":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case "syncing":
        return <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
      case "conflict":
        return <AlertCircle className="w-4 h-4 text-yellow-400" />
      case "offline":
        return <CloudOff className="w-4 h-4 text-gray-400" />
      default:
        return <Cloud className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "synced":
        return "text-green-400 border-green-400"
      case "syncing":
        return "text-blue-400 border-blue-400"
      case "conflict":
        return "text-yellow-400 border-yellow-400"
      case "offline":
        return "text-gray-400 border-gray-400"
      default:
        return "text-gray-400 border-gray-400"
    }
  }

  const simulateSync = (projectId: string) => {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, syncStatus: "syncing" as const } : p)))

    // Simulate sync progress
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 20
      setSyncProgress(progress)

      if (progress >= 100) {
        clearInterval(interval)
        setSyncProgress(0)
        setProjects((prev) =>
          prev.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  syncStatus: "synced" as const,
                  lastModified: new Date(),
                }
              : p,
          ),
        )
      }
    }, 300)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cloud className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold">Project Sync</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAutoSync(!isAutoSync)}
            className={isAutoSync ? "border-green-400 text-green-400" : "border-gray-600"}
          >
            Auto-Sync {isAutoSync ? "ON" : "OFF"}
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync All
          </Button>
        </div>
      </div>

      {/* Sync Status */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-lg">Sync Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {projects.filter((p) => p.syncStatus === "synced").length}
              </div>
              <div className="text-sm text-gray-400">Synced</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {projects.filter((p) => p.syncStatus === "syncing").length}
              </div>
              <div className="text-sm text-gray-400">Syncing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">
                {projects.filter((p) => p.syncStatus === "conflict").length}
              </div>
              <div className="text-sm text-gray-400">Conflicts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-400">
                {projects.filter((p) => p.syncStatus === "offline").length}
              </div>
              <div className="text-sm text-gray-400">Offline</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects List */}
      <div className="space-y-3">
        {projects.map((project) => (
          <Card key={project.id} className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(project.syncStatus)}
                    <h3 className="font-medium">{project.name}</h3>
                  </div>
                  <Badge variant="outline" className={getStatusColor(project.syncStatus)}>
                    {project.syncStatus}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {project.collaborators}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {project.lastModified.toLocaleTimeString()}
                  </div>
                  <span>{formatFileSize(project.size)}</span>

                  {project.syncStatus !== "synced" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => simulateSync(project.id)}
                      disabled={project.syncStatus === "syncing"}
                    >
                      {project.syncStatus === "syncing" ? "Syncing..." : "Sync Now"}
                    </Button>
                  )}
                </div>
              </div>

              {project.syncStatus === "syncing" && syncProgress > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Syncing project...</span>
                    <span>{Math.round(syncProgress)}%</span>
                  </div>
                  <Progress value={syncProgress} className="h-2" />
                </div>
              )}

              {project.syncStatus === "conflict" && (
                <div className="mt-3 p-3 bg-yellow-400/10 border border-yellow-400/20 rounded-lg">
                  <div className="flex items-center gap-2 text-yellow-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    Sync conflict detected. Multiple users have made changes.
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="text-yellow-400 border-yellow-400 bg-transparent">
                      Resolve Conflict
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400">
                      View Changes
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
