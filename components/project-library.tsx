"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, Film, Camera, Clock, Star, MoreHorizontal } from "lucide-react"

export function ProjectLibrary() {
  const recentProjects = [
    { id: 1, name: "Summer Vacation", type: "video", duration: "2:34", modified: "2 hours ago", starred: true },
    { id: 2, name: "Product Showcase", type: "video", duration: "1:15", modified: "1 day ago", starred: false },
    { id: 3, name: "Portrait Edit", type: "photo", duration: null, modified: "3 days ago", starred: true },
    { id: 4, name: "Wedding Highlights", type: "video", duration: "5:42", modified: "1 week ago", starred: false },
  ]

  return (
    <div className="h-full p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Projects</h2>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search projects..." className="pl-10" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
          <Film className="w-5 h-5" />
          <span className="text-xs">New Video</span>
        </Button>
        <Button variant="outline" size="sm" className="h-16 flex-col gap-1 bg-transparent">
          <Camera className="w-5 h-5" />
          <span className="text-xs">New Photo</span>
        </Button>
      </div>

      {/* Recent Projects */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Recent</h3>
        <div className="space-y-2">
          {recentProjects.map((project) => (
            <Card key={project.id} className="p-3 hover:bg-accent/50 cursor-pointer transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    {project.type === "video" ? <Film className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-medium truncate">{project.name}</h4>
                      {project.starred && <Star className="w-3 h-3 text-yellow-500 fill-current" />}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {project.type}
                      </Badge>
                      {project.duration && <span className="text-xs text-muted-foreground">{project.duration}</span>}
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {project.modified}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Storage Info */}
      <Card className="p-3 bg-muted/50">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Storage</span>
          <span>2.4GB / 10GB</span>
        </div>
        <div className="w-full bg-background rounded-full h-2 mt-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: "24%" }} />
        </div>
      </Card>
    </div>
  )
}
