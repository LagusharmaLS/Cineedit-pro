import AssetManager from "@/components/cloud-storage/asset-manager"
import ProjectSync from "@/components/cloud-storage/project-sync"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CloudStoragePage() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs defaultValue="assets" className="space-y-6">
          <TabsList className="bg-gray-900/50 border-gray-700">
            <TabsTrigger value="assets">Asset Manager</TabsTrigger>
            <TabsTrigger value="sync">Project Sync</TabsTrigger>
          </TabsList>

          <TabsContent value="assets">
            <AssetManager />
          </TabsContent>

          <TabsContent value="sync">
            <ProjectSync />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
