import { Header } from '@/components/backstage/header'
import { Footer } from '@/components/backstage/footer'
import { SceneCard } from '@/components/backstage/scene-card'
import { scenesData } from '@/components/backstage/data'

export default function BackstagePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-[430px] mx-auto px-4 py-6">
        <div className="space-y-3">
          {scenesData.map((scene, index) => (
            <SceneCard key={index} scene={scene} />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
