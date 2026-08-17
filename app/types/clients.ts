import type { CreditActivity, CreditListStatus } from "@/types/credits"

export interface ClientCreditSummary {
  id: string
  creditNumber: string
  groupName: string
  originalAmount: number
  outstandingBalance: number
  status: CreditListStatus
  nextPaymentDate: string | null
}

export interface ClientDetail {
  id: string
  fullName: string
  phone: string | null
  identification: string | null
  address: string | null
  isActive: boolean
  joinedAt: string
  membershipLabel: "Integrante" | "Cliente individual"
  credit: ClientCreditSummary
  recentActivity: CreditActivity[]
}
