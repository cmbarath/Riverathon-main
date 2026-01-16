import { Waves, Shield, Cpu } from "lucide-react"

export function DashboardFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-2">
            <Waves className="h-5 w-5" />
            <Shield className="h-5 w-5" />
            <Cpu className="h-5 w-5" />
          </div>
          <p className="text-sm lg:text-base text-primary-foreground/90 max-w-2xl text-pretty">
            Integrating IoT sensing with LiDAR-based spatial intelligence for sustainable river protection
          </p>
          <div className="flex items-center gap-4 text-xs text-primary-foreground/70">
            <span>Smart India Hackathon 2025</span>
            <span>•</span>
            <span>Riverathon Initiative</span>
            <span>•</span>
            <span>RiverSentinel v1.0</span>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-secondary via-accent to-primary" />
    </footer>
  )
}
