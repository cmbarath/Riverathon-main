"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, CheckCircle, AlertTriangle, XCircle } from "lucide-react"

type HealthStatus = "NORMAL" | "WARNING" | "CRITICAL"

const statusConfig = {
  NORMAL: {
    color: "bg-success text-success-foreground",
    icon: CheckCircle,
    explanation: "All sensor readings within acceptable parameters. Water quality meets safety standards.",
  },
  WARNING: {
    color: "bg-warning text-warning-foreground",
    icon: AlertTriangle,
    explanation: "Some parameters approaching threshold levels. Increased monitoring recommended.",
  },
  CRITICAL: {
    color: "bg-destructive text-destructive-foreground",
    icon: XCircle,
    explanation: "Critical parameters detected. Immediate attention required for water quality remediation.",
  },
}

export function RiverHealthStatus() {
  const [status, setStatus] = useState<HealthStatus>("NORMAL")
  // Use a stable placeholder for SSR so server and client markup match,
  // then update the displayed time on the client after mount.
  const [lastUpdated, setLastUpdated] = useState<string>("—")

  useEffect(() => {
    const format = () =>
      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })

    setLastUpdated(format())
    const interval = setInterval(() => {
      setLastUpdated(format())
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-muted-foreground">Overall River Health Status</h2>
              <p className="text-xs text-muted-foreground">Last updated: {lastUpdated}</p>
            </div>
          </div>
          <div className="flex-1 flex flex-col lg:flex-row lg:items-center gap-4">
            <Badge className={`${config.color} text-lg px-6 py-2 font-bold flex items-center gap-2 w-fit`}>
              <Icon className="h-5 w-5" />
              {status}
            </Badge>
            <p className="text-sm text-muted-foreground lg:max-w-md">{config.explanation}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
