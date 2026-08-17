import { supabase } from "@/services/supabase"
import type { PaymentDetail, PaymentDraft, PaymentMethod } from "@/types/collections"

interface PaymentRow {
  amount: number
  id: string
  notes: string | null
  payment_date: string
  payment_method: string | null
  reference: string | null
}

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

function mapPayment(row: PaymentRow): PaymentDetail {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
    minute: "2-digit",
    month: "2-digit",
    timeZone: "America/El_Salvador",
    year: "numeric",
  }).formatToParts(new Date(row.payment_date))
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? ""

  return {
    id: row.id,
    amount: Number(row.amount),
    paymentDate: `${part("year")}-${part("month")}-${part("day")}`,
    paymentTime: `${part("hour")}:${part("minute")}`,
    paymentMethod: (row.payment_method ?? "cash") as PaymentMethod,
    reference: row.reference ?? "",
    notes: row.notes ?? "",
  }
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
      .eq("agenda_id", agendaId)
      .eq("credit_id", creditId)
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

export async function getPaymentDetail(paymentId: string): Promise<PaymentDetail> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const result = await supabase
    .from("payments")
    .select("id, amount, payment_date, payment_method, reference, notes")
    .eq("id", paymentId)
    .eq("advisor_id", user.id)
    .maybeSingle()

  if (result.error) throw getDatabaseError("No se pudo cargar el cobro", result.error)
  if (!result.data) throw new Error("No se encontró el cobro solicitado.")

  return mapPayment(result.data as PaymentRow)
}

export async function getPaymentByAgendaId(agendaId: string): Promise<PaymentDetail | null> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const result = await supabase
    .from("payments")
    .select("id, amount, payment_date, payment_method, reference, notes")
    .eq("agenda_id", agendaId)
    .eq("advisor_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle()

  if (result.error) throw getDatabaseError("No se pudo buscar el cobro de la visita", result.error)
  return result.data ? mapPayment(result.data as PaymentRow) : null
}
