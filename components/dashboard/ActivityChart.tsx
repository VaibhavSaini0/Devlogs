"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface ActivityChartProps {
  data: {
    week: string
    count: number
  }[]
}

export function ActivityChart({ data }: ActivityChartProps) {
   if (!data || data.length === 0) {
    return (
      <div className="bg-card border rounded-lg">
        <div className="px-6 py-4 border-b">
          <h3 className="text-base font-semibold">
            Activity — Last 8 Weeks
          </h3>
        </div>

        <div className="p-6 text-sm text-muted-foreground text-center">
          No activity yet.
        </div>
      </div>
    )
  }
  return (
    <div className="bg-card border rounded-lg">

      {/* Header */}
      <div className="px-6 py-4 border-b">
        <h3 className="text-base font-semibold">
          Activity — Last 8 Weeks
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">

        {data.every((w) => w.count === 0) ? (
          <p className="text-sm text-muted-foreground text-center py-10">
            No entries yet. Start logging!
          </p>
        ) : (

          <ResponsiveContainer width="100%" height={200}>

            <BarChart data={data}>

              <XAxis
                dataKey="week"
                tick={{ fontSize: 12, fontFamily: "var(--font-mono)" }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                }}
              />

              <Bar
                dataKey="count"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        )}

      </div>

    </div>
  )
}