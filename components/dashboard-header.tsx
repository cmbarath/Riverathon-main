import { MapPin, Waves } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-foreground/10 rounded-lg">
              <Waves className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">RiverSentinel</h1>
              <p className="text-primary-foreground/80 text-sm lg:text-base">
                AI-Powered Urban River Monitoring & Protection System
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/90 bg-primary-foreground/10 px-4 py-2 rounded-lg">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">Ganga River – Varanasi (Uttaravahini Stretch)</span>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-secondary via-accent to-primary" />
    </header>
  )
}
