import AudioWorkstation from "@/components/music-editor/audio-workstation"
import MidiEditor from "@/components/music-editor/midi-editor"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MusicEditorPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs defaultValue="workstation" className="space-y-6">
          <TabsList className="bg-gray-900/50 border-gray-700">
            <TabsTrigger value="workstation">Audio Workstation</TabsTrigger>
            <TabsTrigger value="midi">MIDI Editor</TabsTrigger>
          </TabsList>

          <TabsContent value="workstation">
            <AudioWorkstation />
          </TabsContent>

          <TabsContent value="midi">
            <MidiEditor />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
