import { supabase } from "@/services/supabase"
import type { CreditListItem, CreditListStatus } from "@/types/credits"
import type { Agenda, Credit, GroupMember } from "@/types/database"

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
