import { supabase } from "@/services/supabase"
import type { PaymentDraft } from "@/types/collections"

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

function getPaymentTimestamp(date: string, time: string) {
  const timestamp = new Date(`${date}T${time}:00-06:00`)
  if (Number.isNaN(timestamp.getTime())) throw new Error("La fecha u hora del pago no es válida.")
  return timestamp.toISOString()
}

export async function savePayment(
  agendaId: string,
  creditId: string,
  draft: PaymentDraft,
  paymentId?: string,
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const values = {
    amount: draft.amount,
    payment_date: getPaymentTimestamp(draft.paymentDate, draft.paymentTime),
    payment_method: draft.paymentMethod,
    reference: draft.reference.trim() || null,
    notes: draft.notes.trim() || null,
  }

  if (paymentId) {
    const result = await supabase
      .from("payments")
      .update(values)
      .eq("id", paymentId)
      .eq("advisor_id", user.id)
      .select("id")
      .maybeSingle()

    if (result.error) throw getDatabaseError("No se pudo actualizar el cobro", result.error)
    if (!result.data) throw new Error("No se encontró el cobro que intentas actualizar.")
    return result.data.id
  }

  const result = await supabase
    .from("payments")
    .insert({
      ...values,
      agenda_id: agendaId,
      advisor_id: user.id,
      credit_id: creditId,
    })
    .select("id")
    .single()

  if (result.error) throw getDatabaseError("No se pudo guardar el cobro", result.error)
  return result.data.id
}
