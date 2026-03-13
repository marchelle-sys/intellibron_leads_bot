"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, ExternalLink, CheckCircle, XCircle } from "lucide-react"
import { useLeads } from "@/lib/leads-context"

export function LeadsTable() {
  const { leads } = useLeads()
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => {
        const matchesSearch = 
          lead.title.toLowerCase().includes(search.toLowerCase()) ||
          lead.company.toLowerCase().includes(search.toLowerCase())
        
        const matchesAiFilter = 
          filter === "all" || lead.aiStatus === filter
        
        const matchesStatusFilter = 
          statusFilter === "all" || lead.status === statusFilter
        
        return matchesSearch && matchesAiFilter && matchesStatusFilter
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [leads, search, filter, statusFilter])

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

  const getAiBadge = (aiStatus: string) => {
    if (aiStatus === "relevant") {
      return (
        <div className="flex items-center gap-1 text-chart-2">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm">Relevan</span>
        </div>
      )
    }
    return (
      <div className="flex items-center gap-1 text-muted-foreground">
        <XCircle className="h-4 w-4" />
        <span className="text-sm">Tidak Relevan</span>
      </div>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Semua Leads</CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari judul atau perusahaan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-input border-border"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-input border-border">
              <SelectValue placeholder="Filter AI" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua</SelectItem>
              <SelectItem value="relevant">Relevan</SelectItem>
              <SelectItem value="not_relevant">Tidak Relevan</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-input border-border">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="followed_up">Followed Up</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tanggal</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Judul Berita</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Perusahaan</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status AI</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-muted-foreground">
                    Tidak ada data ditemukan
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-4 px-4 text-sm text-muted-foreground whitespace-nowrap">
                      {new Date(lead.date).toLocaleDateString("id-ID")}
                    </td>
                    <td className="py-4 px-4">
                      <Link 
                        href={`/leads/${lead.id}`}
                        className="text-sm font-medium text-card-foreground hover:text-primary transition-colors line-clamp-2"
                      >
                        {lead.title}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {lead.company}
                    </td>
                    <td className="py-4 px-4">
                      {getAiBadge(lead.aiStatus)}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(lead.status)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/leads/${lead.id}`}>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Detail
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
