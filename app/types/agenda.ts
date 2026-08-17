export type AgendaFilter = "HOY" | "PROXIMAS" | "COMPLETADAS"

export type AgendaVisitStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO" | "COMPLETADA"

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
