"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Map, MapPin, Layers } from "lucide-react"

const legendItems = [
  { color: "bg-destructive", label: "High Risk Zone" },
  { color: "bg-warning", label: "Medium Risk Zone" },
  { color: "bg-success", label: "Low Risk Zone" },
  { color: "bg-chart-1", label: "Sensor Location" },
]

const sensorLocations = [
  { id: 1, name: "Primary Sensor Station", lat: "25.3176°N", lng: "82.9739°E", status: "Active" },
  { id: 2, name: "Assi Ghat Monitor", lat: "25.2833°N", lng: "83.0167°E", status: "Active" },
  { id: 3, name: "Dashashwamedh Station", lat: "25.3109°N", lng: "83.0107°E", status: "Active" },
]

export function InteractiveMap() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-foreground">Interactive Map Section</h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 shadow-md overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Map className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Varanasi - Ganga River Corridor</CardTitle>
                  <CardDescription>LiDAR hillshade terrain visualization</CardDescription>
                </div>
              </div>
              <Badge variant="outline" className="bg-primary/10 text-primary">
                <Layers className="h-3 w-3 mr-1" />
                Live View
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative w-full h-[400px] bg-muted">
              {/* Map visualization with terrain styling */}
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=82.95%2C25.28%2C83.05%2C25.35&layer=mapnik&marker=25.3176%2C82.9739"
                className="w-full h-full border-0"
                style={{ filter: "saturate(0.8) contrast(1.1)" }}
                title="Varanasi Ganga River Map"
              />

              {/* Overlay risk zones (visual representation) */}
              <div className="absolute inset-0 pointer-events-none">
                {/* High risk zone indicator */}
                <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-destructive/30 rounded-full blur-xl" />
                {/* Medium risk zone indicator */}
                <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-warning/20 rounded-full blur-xl" />
                {/* Low risk zone indicator */}
                <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-success/20 rounded-full blur-xl" />
              </div>

              {/* Sensor marker overlay */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute inset-0 bg-chart-1 rounded-full animate-ping opacity-25" />
                  <MapPin className="h-8 w-8 text-chart-1 drop-shadow-lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Legend Card */}
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Map Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {legendItems.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded ${item.color}`} />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Sensor Locations Card */}
          <Card className="shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Sensor Deployment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sensorLocations.map((sensor) => (
                <div key={sensor.id} className="text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{sensor.name}</span>
                    <Badge variant="outline" className="bg-success/10 text-success text-[10px] px-1.5">
                      {sensor.status}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    {sensor.lat}, {sensor.lng}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
