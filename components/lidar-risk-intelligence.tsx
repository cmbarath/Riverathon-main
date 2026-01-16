import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mountain, AlertTriangle, CheckCircle, AlertCircle } from "lucide-react"

const riskZones = [
  {
    level: "High",
    color: "bg-destructive/10 text-destructive border-destructive/30",
    icon: AlertTriangle,
    description: "Steep embankments with erosion risk, immediate monitoring required",
    areas: ["Assi Ghat upstream section", "Industrial discharge zone"],
  },
  {
    level: "Medium",
    color: "bg-warning/10 text-warning border-warning/30",
    icon: AlertCircle,
    description: "Moderate terrain instability, periodic assessment recommended",
    areas: ["Dashashwamedh Ghat periphery", "Tributary confluence points"],
  },
  {
    level: "Low",
    color: "bg-success/10 text-success border-success/30",
    icon: CheckCircle,
    description: "Stable terrain with minimal flood risk",
    areas: ["Central Uttaravahini stretch", "Protected conservation zones"],
  },
]

export function LidarRiskIntelligence() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-foreground">LiDAR-Based Terrain Risk Intelligence</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Mountain className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-lg">About LiDAR Analysis</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Our system utilizes high-resolution LiDAR (Light Detection and Ranging) data combined with Digital
              Elevation Models (DEM) to assess terrain characteristics along the river corridor.
            </p>
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-foreground">Key Analysis Features:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Slope gradient mapping
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Flood plain delineation
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Erosion susceptibility zones
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Infrastructure vulnerability assessment
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Risk Zone Classification</CardTitle>
            <CardDescription>Terrain analysis results for the Uttaravahini stretch</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {riskZones.map((zone) => {
              const Icon = zone.icon
              return (
                <div key={zone.level} className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <Badge variant="outline" className={`${zone.color} flex items-center gap-1`}>
                      <Icon className="h-3 w-3" />
                      {zone.level} Risk
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">{zone.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {zone.areas.map((area) => (
                          <span key={area} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
