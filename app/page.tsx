import { DashboardHeader } from "@/components/dashboard-header"
import { RiverHealthStatus } from "@/components/river-health-status"
import { SensorCards } from "@/components/sensor-cards"
import { HistoricalTrends } from "@/components/historical-trends"
import { LidarRiskIntelligence } from "@/components/lidar-risk-intelligence"
import { InteractiveMap } from "@/components/interactive-map"
import { AlertsSystem } from "@/components/alerts-system"
import { DashboardFooter } from "@/components/dashboard-footer"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <RiverHealthStatus />
        <SensorCards />
        <HistoricalTrends />
        <LidarRiskIntelligence />
        <InteractiveMap />
        <AlertsSystem />
      </main>
      <DashboardFooter />
    </div>
  )
}
