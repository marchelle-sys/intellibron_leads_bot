"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  ExternalLink, 
  Calendar, 
  Building2, 
  Newspaper,
  Brain,
  Lightbulb,
  CheckCircle,
  XCircle
} from "lucide-react"
import { useLeads } from "@/lib/leads-context"
import type { Lead } from "@/lib/data"

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { leads, updateLeadStatus, getLeadById } = useLeads()
  const lead = getLeadById(id)

  if (!lead) {
    // Check if leads haven't loaded yet
    if (leads.length === 0) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      )
    }
    notFound()
  }

  const handleStatusChange = (status: string) => {
    updateLeadStatus(lead.id, status as Lead["status"])
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge variant="default" className="bg-primary/20 text-primary border-primary/30">New</Badge>
      case "followed_up":
        return <Badge variant="secondary" className="bg-chart-2/20 text-chart-2 border-chart-2/30">Followed Up</Badge>
      case "closed":
        return <Badge variant="secondary" className="bg-chart-4/20 text-chart-4 border-chart-4/30">Closed</Badge>
      case "not_relevant":
        return <Badge variant="outline" className="text-muted-foreground">Not Relevant</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
        <Link href="/leads">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Leads
        </Link>
      </Button>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            {lead.aiStatus === "relevant" ? (
              <CheckCircle className="h-6 w-6 text-chart-2" />
            ) : (
              <XCircle className="h-6 w-6 text-muted-foreground" />
            )}
            <Badge variant={lead.aiStatus === "relevant" ? "default" : "outline"} className={
              lead.aiStatus === "relevant" 
                ? "bg-chart-2/20 text-chart-2 border-chart-2/30" 
                : ""
            }>
              {lead.aiStatus === "relevant" ? "AI: Relevan" : "AI: Tidak Relevan"}
            </Badge>
            {getStatusBadge(lead.status)}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            {lead.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Select value={lead.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[180px] bg-input border-border">
              <SelectValue placeholder="Update Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="followed_up">Followed Up</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
              <SelectItem value="not_relevant">Not Relevant</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild>
            <a href={lead.sourceUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Buka Berita
            </a>
          </Button>
        </div>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          <span>{lead.company}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>{new Date(lead.date).toLocaleDateString("id-ID", { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
        <div className="flex items-center gap-2">
          <Newspaper className="h-4 w-4" />
          <span>{lead.source}</span>
        </div>
        <Badge variant="outline" className="text-muted-foreground">
          {lead.category}
        </Badge>
      </div>

      {/* Content cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* AI Summary */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Brain className="h-5 w-5 text-primary" />
              Ringkasan AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-card-foreground leading-relaxed">
              {lead.aiSummary}
            </p>
          </CardContent>
        </Card>

        {/* Safe Solution */}
        <Card className="bg-card border-border border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Lightbulb className="h-5 w-5 text-chart-4" />
              Solusi Aman (Copywriting)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lead.safeSolution === "-" ? (
              <p className="text-muted-foreground italic">
                Lead ini tidak relevan, tidak ada solusi yang disarankan.
              </p>
            ) : (
              <p className="text-card-foreground leading-relaxed">
                {lead.safeSolution}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Original Link */}
      <Card className="bg-secondary/30 border-border">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ExternalLink className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Link Berita Asli</p>
                <a 
                  href={lead.sourceUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  {lead.sourceUrl}
                </a>
              </div>
            </div>
            <Button variant="outline" asChild>
              <a href={lead.sourceUrl} target="_blank" rel="noopener noreferrer">
                Buka
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
