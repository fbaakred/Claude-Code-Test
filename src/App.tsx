import { Button } from '@/components/ui/button'

function App() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Vite + React + shadcn</h1>
        <p className="text-muted-foreground text-lg">Klar til bruk</p>
        <div className="flex gap-3 justify-center">
          <Button>Primær</Button>
          <Button variant="secondary">Sekundær</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Slett</Button>
        </div>
      </div>
    </div>
  )
}

export default App
