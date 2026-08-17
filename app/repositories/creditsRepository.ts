import { supabase } from "@/services/supabase"
import type {
  CreditActivity,
  CreditDetail,
  CreditListItem,
  CreditListStatus,
  CreditMember,
} from "@/types/credits"
import type { Agenda, Credit, GroupMember, Payment, Person } from "@/types/database"

type ListCredit = Pick<
  Credit,
  | "credit_number"
  | "group_id"
  | "group_name"
  | "id"
  | "outstanding_balance"
  | "person_id"
  | "status"
>
type PendingAgenda = Pick<Agenda, "credit_id" | "scheduled_date">
type Member = Pick<GroupMember, "group_id">
type DetailCredit = Pick<
  Credit,
  | "address"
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
type DetailMember = Pick<GroupMember, "person_id">
type DetailPerson = Pick<Person, "full_name" | "id" | "phone">
type DetailPayment = Pick<Payment, "amount" | "id" | "payment_date">
type DetailAgenda = Pick<Agenda, "completed_at" | "id" | "notes" | "scheduled_date" | "status">

const VISIBLE_STATUSES = ["active", "defaulted"]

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

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

function getStatus(credit: ListCredit, nextPaymentDate: string | null): CreditListStatus {
  if (credit.status === "defaulted") return "ATRASADO"
  if (nextPaymentDate === getTodayInElSalvador()) return "POR_VENCER"
  return "AL_DIA"
}

export async function getAssignedCredits(): Promise<CreditListItem[]> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const creditsResult = await supabase
    .from("credits")
    .select("id, credit_number, group_name, group_id, person_id, outstanding_balance, status")
    .eq("advisor_id", user.id)
    .in("status", VISIBLE_STATUSES)
    .order("group_name", { ascending: true })

  if (creditsResult.error) {
    throw getDatabaseError("No se pudieron cargar los créditos", creditsResult.error)
  }

  const credits = (creditsResult.data ?? []) as ListCredit[]
  if (!credits.length) return []

  const creditIds = credits.map((credit) => credit.id)
  const groupIds = credits.flatMap((credit) => (credit.group_id ? [credit.group_id] : []))
  const today = getTodayInElSalvador()

  const [agendaResult, membersResult] = await Promise.all([
    supabase
      .from("agenda")
      .select("credit_id, scheduled_date")
      .in("credit_id", creditIds)
      .eq("status", "pending")
      .gte("scheduled_date", today)
      .order("scheduled_date", { ascending: true }),
    groupIds.length
      ? supabase.from("group_members").select("group_id").in("group_id", groupIds)
      : Promise.resolve({ data: [] as Member[], error: null }),
  ])

  // Los datos complementarios no deben impedir mostrar los créditos. En instalaciones
  // donde todavía no se han habilitado sus permisos, la interfaz usa valores neutros.
  const agenda = agendaResult.error ? [] : ((agendaResult.data ?? []) as PendingAgenda[])
  const members = membersResult.error ? [] : ((membersResult.data ?? []) as Member[])
  const nextDateByCredit = new Map<string, string>()
  const memberCountByGroup = new Map<string, number>()

  agenda.forEach((item) => {
    if (!nextDateByCredit.has(item.credit_id)) {
      nextDateByCredit.set(item.credit_id, item.scheduled_date)
    }
  })
  members.forEach((member) => {
    memberCountByGroup.set(member.group_id, (memberCountByGroup.get(member.group_id) ?? 0) + 1)
  })

  return credits.map((credit) => {
    const nextPaymentDate = nextDateByCredit.get(credit.id) ?? null
    return {
      id: credit.id,
      creditNumber: credit.credit_number,
      borrowerName: credit.group_name,
      borrowerType: credit.group_id ? "group" : "person",
      memberCount: credit.group_id ? (memberCountByGroup.get(credit.group_id) ?? null) : null,
      nextPaymentDate,
      outstandingBalance: Number(credit.outstanding_balance),
      status: getStatus(credit, nextPaymentDate),
    }
  })
}

export async function getCreditDetail(creditId: string): Promise<CreditDetail> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const creditResult = await supabase
    .from("credits")
    .select(
      "id, advisor_id, credit_number, group_name, group_id, person_id, address, original_amount, outstanding_balance, status",
    )
    .eq("id", creditId)
    .eq("advisor_id", user.id)
    .maybeSingle()

  if (creditResult.error) {
    throw getDatabaseError("No se pudo cargar el detalle del crédito", creditResult.error)
  }
  if (!creditResult.data) throw new Error("No se encontró el crédito solicitado.")

  const credit = creditResult.data as DetailCredit
  const today = getTodayInElSalvador()
  const [agendaResult, historyAgendaResult, paymentsResult, groupMembersResult] = await Promise.all(
    [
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
        .order("scheduled_date", { ascending: false }),
      supabase
        .from("payments")
        .select("id, amount, payment_date")
        .eq("credit_id", creditId)
        .order("payment_date", { ascending: false })
        .limit(5),
      credit.group_id
        ? supabase.from("group_members").select("person_id").eq("group_id", credit.group_id)
        : Promise.resolve({ data: [] as DetailMember[], error: null }),
    ],
  )

  if (agendaResult.error) {
    throw getDatabaseError("No se pudo cargar el próximo pago", agendaResult.error)
  }
  if (historyAgendaResult.error) {
    throw getDatabaseError("No se pudo cargar el historial de visitas", historyAgendaResult.error)
  }
  if (paymentsResult.error) {
    throw getDatabaseError("No se pudo cargar el historial de pagos", paymentsResult.error)
  }
  if (groupMembersResult.error) {
    throw getDatabaseError("No se pudieron cargar los integrantes", groupMembersResult.error)
  }

  const memberLinks = (groupMembersResult.data ?? []) as DetailMember[]
  const personIds = credit.person_id
    ? [credit.person_id]
    : memberLinks.map((member) => member.person_id)
  const personsResult = personIds.length
    ? await supabase
        .from("persons")
        .select("id, full_name, phone")
        .in("id", personIds)
        .order("full_name", { ascending: true })
    : { data: [] as DetailPerson[], error: null }

  if (personsResult.error) {
    throw getDatabaseError("No se pudieron cargar las personas del crédito", personsResult.error)
  }

  const members: CreditMember[] = ((personsResult.data ?? []) as DetailPerson[]).map((person) => ({
    id: person.id,
    fullName: person.full_name,
    phone: person.phone,
  }))
  const payments: CreditActivity[] = ((paymentsResult.data ?? []) as DetailPayment[]).map(
    (payment) => ({
      id: payment.id,
      type: "PAYMENT",
      occurredAt: payment.payment_date,
      amount: Number(payment.amount),
    }),
  )
  const visits: CreditActivity[] = ((historyAgendaResult.data ?? []) as DetailAgenda[]).map(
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
  const nextPaymentDate = agendaResult.data?.[0]?.scheduled_date ?? null

  return {
    id: credit.id,
    creditNumber: credit.credit_number,
    borrowerName: credit.group_name,
    borrowerType: credit.group_id ? "group" : "person",
    address: credit.address?.trim() || "Dirección no registrada",
    originalAmount: Number(credit.original_amount),
    outstandingBalance: Number(credit.outstanding_balance),
    status: getStatus(credit, nextPaymentDate),
    nextPaymentDate,
    weeklyPayment: null,
    members,
    recentActivity: [...payments, ...visits].sort((a, b) =>
      b.occurredAt.localeCompare(a.occurredAt),
    ),
  }
}
