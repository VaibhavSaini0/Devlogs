"use client"

import { useQuery } from "@tanstack/react-query"

import { fetchDashboard } from "@/lib/api"

import { StatsCard } from "@/components/dashboard/StatsCard"
import { ActivityChart } from "@/components/dashboard/ActivityChart"
import { TagCloud } from "@/components/dashboard/TagCloud"

export default function DashboardPage() {

  const { data } = useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboard,
  })

  if (!data) return null

  return (
    <div className="space-y-6">

      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

        <p className="text-sm text-muted-foreground">
          Your developer journey at a glance
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatsCard
          title="Entries"
          value={data.totalEntries}
        />

        <StatsCard
          title="Projects"
          value={data.totalProjects}
        />

        <StatsCard
          title="Resources"
          value={data.totalResources}
        />

        <StatsCard
          title="Day Streak"
          value={data.streak}
        />

      </div>

      {/* Charts section */}
      <div className="grid gap-6 lg:grid-cols-2">

        <ActivityChart data={data.weeklyActivity} />

        <TagCloud tags={data.topTags} />

      </div>

    </div>
  )
}