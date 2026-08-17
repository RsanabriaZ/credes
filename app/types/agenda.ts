export type AgendaFilter = "HOY" | "PROXIMAS" | "COMPLETADAS"

export type AgendaVisitStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO" | "COMPLETADA"

export type VisitResult = "REALIZADA" | "REPROGRAMADA" | "NO_REALIZADA" | "NO_APLICA"

export interface AgendaVisit {
  id: string
  creditId: string
  scheduledDate: string
  scheduledTime: string | null
  title: string
  address: string
  amount: number
  latitude: number | null
  longitude: number | null
  status: AgendaVisitStatus
}

export interface AgendaData {
  today: string
  visits: AgendaVisit[]
  summary: {
    visits: number
    expectedAmount: number
    overdue: number
  }
}

export interface AgendaVisitDetail {
  id: string
  creditId: string
  creditNumber: string
  clientName: string
  address: string
  isActive: boolean
  outstandingBalance: number
  pendingInstallments: number
  nextInstallmentDate: string | null
  nextInstallmentAmount: number | null
  scheduledDate: string
  scheduledTime: string | null
  notes: string
}

export interface AgendaVisitDraft {
  notes: string
  scheduledDate: string
  scheduledTime: string | null
}
