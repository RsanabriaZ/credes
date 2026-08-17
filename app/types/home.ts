export type VisitStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO"

export interface DashboardSummary {
  assignedCredits: number
  expectedAmount: number
  collectedAmount: number
  overdueCredits: number
}

export interface DashboardVisit {
  id: string
  creditId: string | null
  startsAt: string | null
  title: string
  address: string
  amount: number
  status: VisitStatus
}

export interface DashboardAlert {
  id: string
  type: string
  priority: number
  tone: "danger" | "warning"
  title: string
  description: string
  creditId: string | null
}

export interface DashboardClosing {
  exists: boolean
  status: "ABIERTO" | "EN_REVISION" | "CERRADO" | "REABIERTO" | null
  id: string | null
}

export interface HomeDashboardData {
  firstName: string
  fullName: string
  roleName: string
  summary: DashboardSummary
  visits: DashboardVisit[]
  alerts: DashboardAlert[]
  unreadNotifications: number | null
  closing: DashboardClosing
}
