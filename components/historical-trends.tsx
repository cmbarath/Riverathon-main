"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const historicalData = [
  { time: "00:00", ph: 7.1, temperature: 23.2 },
  { time: "04:00", ph: 7.0, temperature: 22.8 },
  { time: "08:00", ph: 7.2, temperature: 23.5 },
  { time: "12:00", ph: 7.3, temperature: 25.1 },
  { time: "16:00", ph: 7.2, temperature: 26.2 },
  { time: "20:00", ph: 7.1, temperature: 24.8 },
  { time: "Now", ph: 7.2, temperature: 24.5 },
]

export function HistoricalTrends() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4 text-foreground">Historical Sensor Trends</h2>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">24-Hour Sensor Data</CardTitle>
          <CardDescription>pH levels and water temperature trends over the past 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  domain={[6.5, 8]}
                  label={{ value: "pH", angle: -90, position: "insideLeft", fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  domain={[20, 30]}
                  label={{ value: "°C", angle: 90, position: "insideRight", fill: "hsl(var(--muted-foreground))" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--card-foreground))",
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="ph"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))" }}
                  name="pH Level"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="temperature"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))" }}
                  name="Temperature (°C)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            Trends indicate stable water quality with normal diurnal temperature variation. pH levels remain within the
            optimal range for aquatic ecosystem health.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
