import { supabase } from "@/services/supabase"
import type {
  AgendaData,
  AgendaVisit,
  AgendaVisitDetail,
  AgendaVisitDraft,
  AgendaVisitStatus,
  VisitResult,
} from "@/types/agenda"
import type { Agenda, Credit } from "@/types/database"

type AgendaRow = Pick<
  Agenda,
  "completed_at" | "credit_id" | "id" | "scheduled_date" | "scheduled_time" | "status"
>
type AgendaCredit = Pick<
  Credit,
  "address" | "group_name" | "id" | "latitude" | "longitude" | "outstanding_balance" | "status"
>

export function getTodayInElSalvador(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "America/El_Salvador",
    year: "numeric",
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? ""

  return `${part("year")}-${part("month")}-${part("day")}`
}

function shiftDate(date: string, days: number) {
  const value = new Date(`${date}T12:00:00.000Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

function getVisitStatus(agenda: AgendaRow, credit: AgendaCredit, today: string): AgendaVisitStatus {
  if (agenda.status === "completed" || agenda.completed_at) return "COMPLETADA"
  if (agenda.scheduled_date < today || credit.status === "defaulted") return "ATRASADO"
  if (agenda.scheduled_date > today) return "POR_VENCER"
  return "AL_DIA"
}

export async function getAgenda(): Promise<AgendaData> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const today = getTodayInElSalvador()
  const [agendaResult, creditsResult] = await Promise.all([
    supabase
      .from("agenda")
      .select("id, credit_id, scheduled_date, scheduled_time, status, completed_at")
      .eq("advisor_id", user.id)
      .gte("scheduled_date", shiftDate(today, -90))
      .lte("scheduled_date", shiftDate(today, 365))
      .order("scheduled_date", { ascending: true })
      .order("scheduled_time", { ascending: true, nullsFirst: false })
      .limit(300),
    supabase
      .from("credits")
      .select("id, group_name, address, outstanding_balance, status, latitude, longitude")
      .eq("advisor_id", user.id),
  ])

  if (agendaResult.error) {
    throw getDatabaseError("No se pudo cargar la agenda", agendaResult.error)
  }
  if (creditsResult.error) {
    throw getDatabaseError("No se pudieron cargar los créditos de la agenda", creditsResult.error)
  }

  const agenda = (agendaResult.data ?? []) as AgendaRow[]
  const credits = (creditsResult.data ?? []) as AgendaCredit[]
  const creditById = new Map(credits.map((credit) => [credit.id, credit]))

  const visits: AgendaVisit[] = agenda.flatMap((item) => {
    const credit = creditById.get(item.credit_id)
    if (!credit) return []

    return [
      {
        id: item.id,
        creditId: credit.id,
        scheduledDate: item.scheduled_date,
        scheduledTime: item.scheduled_time,
        title: credit.group_name,
        address: credit.address?.trim() || "Dirección no registrada",
        amount: Number(credit.outstanding_balance),
        latitude: credit.latitude,
        longitude: credit.longitude,
        status: getVisitStatus(item, credit, today),
      },
    ]
  })
  const todaysVisits = visits.filter((visit) => visit.scheduledDate === today)

  return {
    today,
    visits,
    summary: {
      visits: todaysVisits.length,
      expectedAmount: todaysVisits
        .filter((visit) => visit.status !== "COMPLETADA")
        .reduce((total, visit) => total + visit.amount, 0),
      overdue: todaysVisits.filter((visit) => visit.status === "ATRASADO").length,
    },
  }
}

export async function getAgendaVisitDetail(agendaId: string): Promise<AgendaVisitDetail> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const agendaResult = await supabase
    .from("agenda")
    .select("id, credit_id, scheduled_date, scheduled_time, notes")
    .eq("id", agendaId)
    .eq("advisor_id", user.id)
    .maybeSingle()

  if (agendaResult.error) {
    throw getDatabaseError("No se pudo cargar la visita", agendaResult.error)
  }
  if (!agendaResult.data) throw new Error("No se encontró la visita solicitada.")

  const agenda = agendaResult.data
  const [creditResult, pendingAgendaResult] = await Promise.all([
    supabase
      .from("credits")
      .select("id, credit_number, group_name, address, outstanding_balance, status")
      .eq("id", agenda.credit_id)
      .eq("advisor_id", user.id)
      .maybeSingle(),
    supabase
      .from("agenda")
      .select("scheduled_date")
      .eq("credit_id", agenda.credit_id)
      .eq("advisor_id", user.id)
      .eq("status", "pending")
      .gte("scheduled_date", getTodayInElSalvador())
      .order("scheduled_date", { ascending: true }),
  ])

  if (creditResult.error) {
    throw getDatabaseError("No se pudo cargar el crédito de la visita", creditResult.error)
  }
  if (!creditResult.data) throw new Error("No se encontró el crédito de la visita.")
  if (pendingAgendaResult.error) {
    throw getDatabaseError("No se pudieron cargar las cuotas pendientes", pendingAgendaResult.error)
  }

  const credit = creditResult.data
  const pendingAgenda = pendingAgendaResult.data ?? []

  return {
    id: agenda.id,
    creditId: agenda.credit_id,
    creditNumber: credit.credit_number,
    clientName: credit.group_name,
    address: credit.address?.trim() || "Ubicación no registrada",
    isActive: credit.status === "active",
    outstandingBalance: Number(credit.outstanding_balance),
    pendingInstallments: pendingAgenda.length,
    nextInstallmentDate: pendingAgenda[0]?.scheduled_date ?? null,
    nextInstallmentAmount: null,
    scheduledDate: agenda.scheduled_date,
    scheduledTime: agenda.scheduled_time,
    notes: agenda.notes ?? "",
  }
}

export async function saveAgendaVisitDraft(agendaId: string, draft: AgendaVisitDraft) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const result = await supabase
    .from("agenda")
    .update({
      notes: draft.notes.trim() || null,
      scheduled_date: draft.scheduledDate,
      scheduled_time: draft.scheduledTime,
    })
    .eq("id", agendaId)
    .eq("advisor_id", user.id)
    .select("id")
    .maybeSingle()

  if (result.error) throw getDatabaseError("No se pudo guardar la visita", result.error)
  if (!result.data) throw new Error("No se encontró la visita que intentas guardar.")
}

export async function scheduleCreditVisit({
  creditId,
  notes,
  scheduledDate,
  scheduledTime,
}: {
  creditId: string
  notes: string
  scheduledDate: string
  scheduledTime: string
}) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const creditResult = await supabase
    .from("credits")
    .select("id")
    .eq("id", creditId)
    .eq("advisor_id", user.id)
    .maybeSingle()

  if (creditResult.error) {
    throw getDatabaseError("No se pudo validar el crédito", creditResult.error)
  }
  if (!creditResult.data) throw new Error("No se encontró el crédito que intentas agendar.")

  const result = await supabase
    .from("agenda")
    .insert({
      advisor_id: user.id,
      credit_id: creditId,
      notes: notes.trim() || null,
      scheduled_date: scheduledDate,
      scheduled_time: scheduledTime,
      status: "pending",
    })
    .select("id")
    .single()

  if (result.error) throw getDatabaseError("No se pudo agendar la visita", result.error)
  return result.data.id
}

export async function finalizeAgendaVisit(agendaId: string, visitResult: VisitResult) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const status =
    visitResult === "REALIZADA"
      ? "completed"
      : visitResult === "REPROGRAMADA"
        ? "rescheduled"
        : "cancelled"
  const result = await supabase
    .from("agenda")
    .update({ status, completed_at: new Date().toISOString() })
    .eq("id", agendaId)
    .eq("advisor_id", user.id)
    .select("id")
    .maybeSingle()

  if (result.error) throw getDatabaseError("No se pudo finalizar la visita", result.error)
  if (!result.data) throw new Error("No se encontró la visita que intentas finalizar.")
}
