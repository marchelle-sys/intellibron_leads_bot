"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { Lead, mockLeads } from "./data"

interface LeadsContextType {
  leads: Lead[]
  updateLeadStatus: (id: string, status: Lead["status"]) => void
  getLeadById: (id: string) => Lead | undefined
}

const LeadsContext = createContext<LeadsContextType | undefined>(undefined)

const STORAGE_KEY = "intellibron-leads"

export function LeadsProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setLeads(JSON.parse(stored))
    } else {
      setLeads(mockLeads)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockLeads))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
    }
  }, [leads, isLoaded])

  const updateLeadStatus = (id: string, status: Lead["status"]) => {
    setLeads(prev => 
      prev.map(lead => 
        lead.id === id ? { ...lead, status } : lead
      )
    )
  }

  const getLeadById = (id: string) => {
    return leads.find(lead => lead.id === id)
  }

  return (
    <LeadsContext.Provider value={{ leads, updateLeadStatus, getLeadById }}>
      {children}
    </LeadsContext.Provider>
  )
}

export function useLeads() {
  const context = useContext(LeadsContext)
  if (!context) {
    throw new Error("useLeads must be used within a LeadsProvider")
  }
  return context
}
