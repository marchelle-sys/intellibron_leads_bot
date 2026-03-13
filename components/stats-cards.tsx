"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Newspaper, Target, PhoneCall, TrendingUp } from "lucide-react"
import { useLeads } from "@/lib/leads-context"
import { getStats } from "@/lib/data"

export function StatsCards() {
  const { leads } = useLeads()
  const stats = getStats(leads)

  const cards = [
    {
      title: "Total Berita Hari Ini",
      value: stats.totalToday,
      icon: Newspaper,
      description: "Berita masuk hari ini",
      color: "text-chart-1"
    },
    {
      title: "Leads Relevan",
      value: stats.totalRelevant,
      icon: Target,
      description: "Terdeteksi AI sebagai prospek",
      color: "text-chart-2"
    },
    {
      title: "Total Follow Up",
      value: stats.totalFollowUp,
      icon: PhoneCall,
      description: "Lead yang sudah dikontak",
      color: "text-chart-3"
    },
    {
      title: "Total Leads",
      value: stats.totalLeads,
      icon: TrendingUp,
      description: "Semua data di sistem",
      color: "text-chart-4"
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={`h-5 w-5 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">{card.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
