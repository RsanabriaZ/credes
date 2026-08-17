import { supabase } from "@/services/supabase"
import type { ClientDetail } from "@/types/clients"
import type { CreditActivity, CreditListStatus } from "@/types/credits"
import type { Agenda, Credit, GroupMember, Payment, Person } from "@/types/database"

type ClientCredit = Pick<
  Credit,
  | "advisor_id"
  | "credit_number"
  | "group_id"
  | "group_name"
  | "id"
  | "original_amount"
  | "outstanding_balance"
  | "person_id"
  | "status"
>
type ClientPerson = Pick<
  Person,
  "address" | "created_at" | "full_name" | "id" | "identification" | "is_active" | "phone"
>
type ClientMembership = Pick<GroupMember, "created_at" | "person_id">
type ClientAgenda = Pick<Agenda, "completed_at" | "id" | "notes" | "scheduled_date" | "status">
type ClientPayment = Pick<Payment, "amount" | "id" | "payment_date">

function getTodayInElSalvador(now = new Date()) {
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

function getStatus(status: string, nextPaymentDate: string | null): CreditListStatus {
  if (status === "defaulted") return "ATRASADO"
  if (nextPaymentDate === getTodayInElSalvador()) return "POR_VENCER"
  return "AL_DIA"
}

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

export async function getClientDetail(creditId: string, personId: string): Promise<ClientDetail> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const creditResult = await supabase
    .from("credits")
    .select(
      "id, advisor_id, credit_number, group_name, group_id, person_id, original_amount, outstanding_balance, status",
    )
    .eq("id", creditId)
    .eq("advisor_id", user.id)
    .maybeSingle()

  if (creditResult.error) {
    throw getDatabaseError("No se pudo cargar el crédito del cliente", creditResult.error)
  }
  if (!creditResult.data) throw new Error("No se encontró el crédito solicitado.")

  const credit = creditResult.data as ClientCredit
  let membership: ClientMembership | null = null

  if (credit.group_id) {
    const membershipResult = await supabase
      .from("group_members")
      .select("person_id, created_at")
      .eq("group_id", credit.group_id)
      .eq("person_id", personId)
      .maybeSingle()

    if (membershipResult.error) {
      throw getDatabaseError("No se pudo validar la pertenencia al grupo", membershipResult.error)
    }
    membership = membershipResult.data as ClientMembership | null
    if (!membership) throw new Error("El cliente no pertenece al crédito solicitado.")
  } else if (credit.person_id !== personId) {
    throw new Error("El cliente no pertenece al crédito solicitado.")
  }

  const today = getTodayInElSalvador()
  const [personResult, nextAgendaResult, historyAgendaResult, paymentsResult] = await Promise.all([
    supabase
      .from("persons")
      .select("id, full_name, phone, identification, address, is_active, created_at")
      .eq("id", personId)
      .maybeSingle(),
    supabase
      .from("agenda")
      .select("scheduled_date")
      .eq("credit_id", creditId)
      .eq("status", "pending")
      .gte("scheduled_date", today)
      .order("scheduled_date", { ascending: true })
      .limit(1),
    supabase
      .from("agenda")
      .select("id, scheduled_date, completed_at, notes, status")
      .eq("credit_id", creditId)
      .order("scheduled_date", { ascending: false })
      .limit(5),
    supabase
      .from("payments")
      .select("id, amount, payment_date")
      .eq("credit_id", creditId)
      .order("payment_date", { ascending: false })
      .limit(5),
  ])

  if (personResult.error) {
    throw getDatabaseError("No se pudo cargar la información del cliente", personResult.error)
  }
  if (!personResult.data) throw new Error("No se encontró el cliente solicitado.")
  if (nextAgendaResult.error) {
    throw getDatabaseError("No se pudo cargar el próximo pago", nextAgendaResult.error)
  }
  if (historyAgendaResult.error) {
    throw getDatabaseError("No se pudo cargar el historial de visitas", historyAgendaResult.error)
  }
  if (paymentsResult.error) {
    throw getDatabaseError("No se pudo cargar el historial de pagos", paymentsResult.error)
  }

  const person = personResult.data as ClientPerson
  const payments: CreditActivity[] = ((paymentsResult.data ?? []) as ClientPayment[]).map(
    (payment) => ({
      id: payment.id,
      type: "PAYMENT",
      occurredAt: payment.payment_date,
      amount: Number(payment.amount),
    }),
  )
  const visits: CreditActivity[] = ((historyAgendaResult.data ?? []) as ClientAgenda[]).map(
    (agenda) => ({
      id: agenda.id,
      type: "VISIT",
      occurredAt: agenda.completed_at ?? `${agenda.scheduled_date}T00:00:00-06:00`,
      notes: agenda.notes,
      status:
        agenda.status === "completed" ||
        agenda.status === "cancelled" ||
        agenda.status === "rescheduled"
          ? agenda.status
          : "pending",
    }),
  )
  const nextPaymentDate = nextAgendaResult.data?.[0]?.scheduled_date ?? null

  return {
    id: person.id,
    fullName: person.full_name,
    phone: person.phone,
    identification: person.identification,
    address: person.address,
    isActive: person.is_active,
    joinedAt: membership?.created_at ?? person.created_at,
    membershipLabel: credit.group_id ? "Integrante" : "Cliente individual",
    credit: {
      id: credit.id,
      creditNumber: credit.credit_number,
      groupName: credit.group_name,
      originalAmount: Number(credit.original_amount),
      outstandingBalance: Number(credit.outstanding_balance),
      status: getStatus(credit.status, nextPaymentDate),
      nextPaymentDate,
    },
    recentActivity: [...payments, ...visits]
      .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
      .slice(0, 5),
  }
}
