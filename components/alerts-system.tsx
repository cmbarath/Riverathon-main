"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, AlertTriangle, CheckCircle, Clock, ArrowRight } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "warning",
    title: "Abnormal Acoustic Activity Detected",
    description: "Unusual underwater sound patterns detected near Industrial Zone A. Possible unauthorized discharge.",
    timestamp: "2 minutes ago",
    action: "Dispatch inspection team to verify source",
    priority: "High",
  },
  {
    id: 2,
    type: "success",
    title: "Water Quality Parameters Normal",
    description: "All sensor readings within acceptable range. pH, temperature, and dissolved oxygen levels optimal.",
    timestamp: "15 minutes ago",
    action: "Continue routine monitoring",
    priority: "Low",
  },
  {
    id: 3,
    type: "info",
    title: "Scheduled Maintenance Alert",
    description: "Sensor calibration due for Assi Ghat station within 48 hours.",
    timestamp: "1 hour ago",
    action: "Schedule maintenance visit",
    priority: "Medium",
  },
]

export function AlertsSystem() {
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<number[]>([])

  const acknowledgeAlert = (id: number) => {
    setAcknowledgedAlerts((prev) => [...prev, id])
  }

  const getAlertStyles = (type: string) => {
    switch (type) {
      case "warning":
        return {
          border: "border-l-4 border-l-warning",
          badge: "bg-warning/10 text-warning border-warning/30",
          icon: AlertTriangle,
          iconColor: "text-warning",
        }
      case "success":
        return {
          border: "border-l-4 border-l-success",
          badge: "bg-success/10 text-success border-success/30",
          icon: CheckCircle,
          iconColor: "text-success",
        }
      default:
        return {
          border: "border-l-4 border-l-primary",
          badge: "bg-primary/10 text-primary border-primary/30",
          icon: Clock,
          iconColor: "text-primary",
        }
    }
  }

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2">
        <Bell className="h-5 w-5" />
        Alerts & Early Warning System
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {alerts.map((alert) => {
          const styles = getAlertStyles(alert.type)
          const Icon = styles.icon
          const isAcknowledged = acknowledgedAlerts.includes(alert.id)

          return (
            <Card key={alert.id} className={`shadow-md ${styles.border} ${isAcknowledged ? "opacity-60" : ""}`}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${styles.iconColor}`} />
                    <CardTitle className="text-base">{alert.title}</CardTitle>
                  </div>
                  <Badge variant="outline" className={styles.badge}>
                    {alert.priority}
                  </Badge>
                </div>
                <CardDescription className="text-xs">{alert.timestamp}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{alert.description}</p>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ArrowRight className="h-3 w-3" />
                    <span className="font-medium">Suggested Action:</span>
                    <span>{alert.action}</span>
                  </div>
                  {!isAcknowledged && alert.type === "warning" && (
                    <Button size="sm" variant="outline" onClick={() => acknowledgeAlert(alert.id)}>
                      Acknowledge
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
