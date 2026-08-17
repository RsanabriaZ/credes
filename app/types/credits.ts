export type CreditListStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO"
export type CreditAgendaStatus = "pending" | "completed" | "cancelled" | "rescheduled"

export interface CreditListItem {
  id: string
  creditNumber: string
  borrowerName: string
  borrowerType: "group" | "person"
  memberCount: number | null
  nextPaymentDate: string | null
  outstandingBalance: number
  status: CreditListStatus
}

export interface CreditMember {
  id: string
  fullName: string
  phone: string | null
}

export type CreditActivity =
  | {
      id: string
      type: "PAYMENT"
      occurredAt: string
      amount: number
    }
  | {
      id: string
      type: "VISIT"
      occurredAt: string
      notes: string | null
      status: CreditAgendaStatus
    }

export interface CreditDetail {
  id: string
  creditNumber: string
  borrowerName: string
  borrowerType: "group" | "person"
  address: string
  originalAmount: number
  outstandingBalance: number
  status: CreditListStatus
  nextPaymentDate: string | null
  weeklyPayment: number | null
  members: CreditMember[]
  recentActivity: CreditActivity[]
}
