"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"
import { useLeads } from "@/lib/leads-context"

export function RecentLeads() {
  const { leads } = useLeads()
  
  const relevantLeads = leads
    .filter(l => l.aiStatus === "relevant")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge variant="default" className="bg-primary/20 text-primary border-primary/30">New</Badge>
      case "followed_up":
        return <Badge variant="secondary" className="bg-chart-2/20 text-chart-2 border-chart-2/30">Followed Up</Badge>
      case "closed":
        return <Badge variant="secondary" className="bg-chart-4/20 text-chart-4 border-chart-4/30">Closed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-card-foreground">Leads Relevan Terbaru</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/leads" className="text-muted-foreground hover:text-foreground">
            Lihat Semua
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {relevantLeads.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Belum ada leads relevan
            </p>
          ) : (
            relevantLeads.map((lead) => (
              <div
                key={lead.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border hover:bg-secondary/80 transition-colors"
              >
                <div className="flex-1 min-w-0 mr-4">
                  <Link 
                    href={`/leads/${lead.id}`}
                    className="font-medium text-card-foreground hover:text-primary transition-colors line-clamp-1"
                  >
                    {lead.title}
                  </Link>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span>{lead.company}</span>
                    <span>•</span>
                    <span>{new Date(lead.date).toLocaleDateString("id-ID")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(lead.status)}
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/leads/${lead.id}`}>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
