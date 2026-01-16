"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Beaker, Thermometer, Radio } from "lucide-react"

export function SensorCards() {
  const [sensorData, setSensorData] = useState({
    ph: { value: 7.2, status: "Normal" as const },
    temperature: { value: 24.5, status: "Normal" as const },
    acoustic: { activity: "Normal" as "Detected" | "Normal" | "Critical" },
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData({
        ph: {
          value: 7.0 + Math.random() * 0.5,
          status: "Normal" as const,
        },
        temperature: {
          value: 23 + Math.random() * 3,
          status: "Normal" as const,
        },
        acoustic: {
          activity: Math.random() > 0.8 ? "Detected" : "Normal",
        },
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "bg-success/10 text-success border-success/30"
      case "Detected":
        return "bg-warning/10 text-warning border-warning/30"
      case "Critical":
        return "bg-destructive/10 text-destructive border-destructive/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-foreground">Live River Health Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* pH Level Card */}
        <Card className="shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-chart-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">pH Level</CardTitle>
            <div className="p-2 bg-chart-1/10 rounded-lg">
              <Beaker className="h-5 w-5 text-chart-1" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">{sensorData.ph.value.toFixed(2)}</span>
              <span className="text-sm text-muted-foreground">pH</span>
            </div>
            <Badge variant="outline" className={`mt-3 ${getStatusColor(sensorData.ph.status)}`}>
              {sensorData.ph.status}
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">Optimal range: 6.5 - 8.5 pH</p>
          </CardContent>
        </Card>

        {/* Water Temperature Card */}
        <Card className="shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-chart-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Water Temperature</CardTitle>
            <div className="p-2 bg-chart-2/10 rounded-lg">
              <Thermometer className="h-5 w-5 text-chart-2" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">{sensorData.temperature.value.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">°C</span>
            </div>
            <Badge variant="outline" className={`mt-3 ${getStatusColor(sensorData.temperature.status)}`}>
              {sensorData.temperature.status}
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">Optimal range: 20 - 28 °C</p>
          </CardContent>
        </Card>

        {/* Acoustic Activity Card */}
        <Card className="shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-chart-3">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Acoustic Activity</CardTitle>
            <div className="p-2 bg-chart-3/10 rounded-lg">
              <Radio className="h-5 w-5 text-chart-3" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">{sensorData.acoustic.activity}</span>
            </div>
            <Badge variant="outline" className={`mt-3 ${getStatusColor(sensorData.acoustic.activity)}`}>
              {sensorData.acoustic.activity === "Normal" ? "No Anomalies" : "Activity Detected"}
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">Monitoring underwater sounds</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
