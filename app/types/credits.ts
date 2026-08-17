export type CreditListStatus = "AL_DIA" | "POR_VENCER" | "ATRASADO"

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
