"use client"

import { StatsCards } from "@/components/stats-cards"
import { RecentLeads } from "@/components/recent-leads"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Selamat datang di IntelliBroń Sales Intelligence
        </p>
      </div>

      <StatsCards />

      <RecentLeads />
    </div>
  )
}
