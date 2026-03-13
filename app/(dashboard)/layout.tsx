"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { useAuth } from "@/lib/auth-context"
import { LeadsProvider } from "@/lib/leads-context"
import { Loader2 } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <LeadsProvider>
      <div className="min-h-screen bg-background">
        <DashboardSidebar />
        <main className="md:pl-64">
          <div className="p-4 md:p-8 pt-16 md:pt-8">
            {children}
          </div>
        </main>
      </div>
    </LeadsProvider>
  )
}
