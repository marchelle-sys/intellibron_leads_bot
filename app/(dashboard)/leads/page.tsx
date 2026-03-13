"use client"

import { LeadsTable } from "@/components/leads-table"

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Leads</h1>
        <p className="text-muted-foreground mt-1">
          Kelola semua berita dan prospek yang masuk
        </p>
      </div>

      <LeadsTable />
    </div>
  )
}
