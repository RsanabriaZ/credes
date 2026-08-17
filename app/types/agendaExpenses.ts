export interface AgendaExpense {
  id: string
  amount: number
  description: string
  expenseType: string
}

export interface AgendaExpenseDraft {
  id?: string
  amount: number
  description: string
  expenseType: string
}
