import { useEffect, useState } from "react"

import { getCurrentProfile } from "@/repositories/homeRepository"
import type { DashboardAlert, DashboardSummary, DashboardVisit } from "@/types/home"

const today = new Date()

const atTimeToday = (hour: number, minute: number) => {
  const date = new Date(today)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

const summary: DashboardSummary = {
  assignedCredits: 12,
  expectedAmount: 5240,
  collectedAmount: 3150,
  overdueCredits: 3,
}

const visits: DashboardVisit[] = [
  {
    id: "demo-visit-1",
    startsAt: atTimeToday(9, 0),
    title: "Grupo Esperanza",
    address: "Col. San José, Calle 10 #123",
    amount: 450,
    status: "AL_DIA",
  },
  {
    id: "demo-visit-2",
    startsAt: atTimeToday(11, 30),
    title: "Grupo Las Flores",
    address: "Col. El Centro, Av. Principal #45",
    amount: 580,
    status: "POR_VENCER",
  },
  {
    id: "demo-visit-3",
    startsAt: atTimeToday(14, 0),
    title: "Grupo Unidos",
    address: "Col. Bella Vista, Calle 5 #67",
    amount: 720,
    status: "ATRASADO",
  },
]

const alerts: DashboardAlert[] = [
  {
    id: "overdue-installments",
    tone: "danger",
    title: "Grupo Las Flores tiene 2 cuotas atrasadas",
    description: "Comunícate con el grupo para regularizar.",
  },
  {
    id: "today-visits",
    tone: "warning",
    title: "Tienes 3 visitas programadas para hoy",
    description: "Revisa tu agenda para más detalles.",
  },
]

export function useHomeDashboard() {
  const [firstName, setFirstName] = useState("Carlos")

  useEffect(() => {
    let isMounted = true

    void getCurrentProfile()
      .then((profile) => {
        const name = profile?.nombre_completo.trim().split(/\s+/)[0]
        if (isMounted && name) setFirstName(name)
      })
      .catch(() => {
        // The dashboard remains usable with its friendly fallback when a profile is unavailable.
      })

    return () => {
      isMounted = false
    }
  }, [])

  return { firstName, summary, visits, alerts }
}
