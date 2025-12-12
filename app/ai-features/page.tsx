import AIAssistant from "@/components/ai-features/ai-assistant"
import SmartEffects from "@/components/ai-features/smart-effects"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AIFeaturesPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs defaultValue="assistant" className="space-y-6">
          <TabsList className="bg-gray-900/50 border-gray-700">
            <TabsTrigger value="assistant">AI Assistant</TabsTrigger>
            <TabsTrigger value="effects">Smart Effects</TabsTrigger>
          </TabsList>

          <TabsContent value="assistant">
            <AIAssistant />
          </TabsContent>

          <TabsContent value="effects">
            <SmartEffects />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
