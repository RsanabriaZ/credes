import { supabase } from "@/services/supabase"
import type { AgendaExpense, AgendaExpenseDraft } from "@/types/agendaExpenses"

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

export async function getAgendaExpenses(agendaId: string): Promise<AgendaExpense[]> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const result = await supabase
    .from("agenda_expenses")
    .select("id, amount, description, expense_type")
    .eq("agenda_id", agendaId)
    .eq("advisor_id", user.id)
    .order("created_at", { ascending: true })

  if (result.error) throw getDatabaseError("No se pudieron cargar los gastos", result.error)

  return (result.data ?? []).map((expense) => ({
    id: expense.id,
    amount: Number(expense.amount),
    description: expense.description ?? "",
    expenseType: expense.expense_type,
  }))
}

export async function syncAgendaExpenses(
  agendaId: string,
  drafts: AgendaExpenseDraft[],
): Promise<AgendaExpense[]> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const current = await getAgendaExpenses(agendaId)
  const currentIds = new Set(current.map((expense) => expense.id))
  const requestedIds = new Set(drafts.flatMap((expense) => (expense.id ? [expense.id] : [])))
  const expenses: AgendaExpense[] = []

  for (const draft of drafts) {
    const values = {
      amount: draft.amount,
      description: draft.description.trim() || null,
      expense_type: draft.expenseType.trim(),
    }

    if (draft.id && currentIds.has(draft.id)) {
      const result = await supabase
        .from("agenda_expenses")
        .update(values)
        .eq("id", draft.id)
        .eq("agenda_id", agendaId)
        .eq("advisor_id", user.id)
        .select("id, amount, description, expense_type")
        .single()

      if (result.error) throw getDatabaseError("No se pudo actualizar un gasto", result.error)
      expenses.push({
        id: result.data.id,
        amount: Number(result.data.amount),
        description: result.data.description ?? "",
        expenseType: result.data.expense_type,
      })
    } else {
      const result = await supabase
        .from("agenda_expenses")
        .insert({
          ...values,
          advisor_id: user.id,
          agenda_id: agendaId,
        })
        .select("id, amount, description, expense_type")
        .single()

      if (result.error) throw getDatabaseError("No se pudo guardar un gasto", result.error)
      expenses.push({
        id: result.data.id,
        amount: Number(result.data.amount),
        description: result.data.description ?? "",
        expenseType: result.data.expense_type,
      })
    }
  }

  const idsToDelete = current
    .filter((expense) => !requestedIds.has(expense.id))
    .map((expense) => expense.id)

  if (idsToDelete.length) {
    const result = await supabase
      .from("agenda_expenses")
      .delete()
      .in("id", idsToDelete)
      .eq("agenda_id", agendaId)
      .eq("advisor_id", user.id)

    if (result.error) throw getDatabaseError("No se pudieron eliminar los gastos", result.error)
  }

  return expenses
}
