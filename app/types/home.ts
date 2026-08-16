import type { Database } from "../../types/database"

export type ActivityRow = Database["public"]["Tables"]["agenda_actividades"]["Row"]

export type VisitStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO"

export interface DashboardSummary {
  assignedCredits: number
  expectedAmount: number
  collectedAmount: number
  overdueCredits: number
}

export interface DashboardVisit {
  id: ActivityRow["actividad_id"]
  startsAt: ActivityRow["inicio_programado"]
  title: ActivityRow["titulo"]
  address: string
  amount: number
  status: VisitStatus
}

export interface DashboardAlert {
  id: string
  tone: "danger" | "warning"
  title: string
  description: string
}

export interface HomeDashboardData {
  firstName: string
  roleName: string
  summary: DashboardSummary
  visits: DashboardVisit[]
  alerts: DashboardAlert[]
}
