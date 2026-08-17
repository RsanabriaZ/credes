export type PaymentMethod = "cash" | "transfer" | "check"

export interface PaymentDraft {
  amount: number
  paymentDate: string
  paymentTime: string
  paymentMethod: PaymentMethod
  reference: string
  notes: string
}

export interface PaymentDetail extends PaymentDraft {
  id: string
}
