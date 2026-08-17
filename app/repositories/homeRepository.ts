import { supabase } from "@/services/supabase"
import type { Agenda, Credit, DailyClosure, Payment, Profile } from "@/types/database"
import type { DashboardAlert, DashboardVisit, HomeDashboardData } from "@/types/home"

type HomeAgenda = Pick<Agenda, "credit_id" | "id" | "scheduled_date" | "scheduled_time">
type HomeCredit = Pick<
  Credit,
  "address" | "credit_number" | "group_name" | "id" | "outstanding_balance" | "status"
>
type HomeClosure = Pick<DailyClosure, "id">
type HomePayment = Pick<Payment, "amount">
type HomeProfile = Pick<Profile, "full_name" | "role">

interface OperationalDay {
  date: string
  startsAt: string
  endsAt: string
}

const ACTIVE_CREDIT_STATUSES = ["active", "defaulted"]

const ROLE_NAMES: Record<string, string> = {
  admin: "Administrador",
  advisor: "Asesor",
  supervisor: "Supervisor",
}

function getOperationalDay(now = new Date()): OperationalDay {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    timeZone: "America/El_Salvador",
    year: "numeric",
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? ""
  const date = `${part("year")}-${part("month")}-${part("day")}`
  const nextDate = new Date(`${date}T00:00:00.000Z`)
  nextDate.setUTCDate(nextDate.getUTCDate() + 1)
  const tomorrow = nextDate.toISOString().slice(0, 10)

  return {
    date,
    startsAt: `${date}T00:00:00-06:00`,
    endsAt: `${tomorrow}T00:00:00-06:00`,
  }
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}

function getVisitDateTime(agenda: HomeAgenda) {
  if (!agenda.scheduled_time) return null
  return `${agenda.scheduled_date}T${agenda.scheduled_time}-06:00`
}

function getRoleName(role: string) {
  return ROLE_NAMES[role] ?? role
}

function getDatabaseError(
  context: string,
  error: { code?: string; details?: string; message: string },
) {
  const code = error.code ? ` (${error.code})` : ""
  const details = error.details ? ` ${error.details}` : ""
  return new Error(`${context}${code}: ${error.message}.${details}`)
}

export async function getHomeDashboard(): Promise<HomeDashboardData> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error("No hay una sesión autenticada.")

  const operationalDay = getOperationalDay()

  const profileResult = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle()
  if (profileResult.error) {
    throw getDatabaseError("No se pudo cargar el perfil", profileResult.error)
  }
  if (!profileResult.data) throw new Error("No se encontró el perfil del usuario autenticado.")

  const creditsResult = await supabase
    .from("credits")
    .select("id, credit_number, group_name, status, outstanding_balance, address")
    .eq("advisor_id", user.id)
    .in("status", ACTIVE_CREDIT_STATUSES)
  if (creditsResult.error) {
    throw getDatabaseError("No se pudieron cargar los créditos", creditsResult.error)
  }

  const agendaResult = await supabase
    .from("agenda")
    .select("id, credit_id, scheduled_date, scheduled_time")
    .eq("advisor_id", user.id)
    .eq("scheduled_date", operationalDay.date)
    .eq("status", "pending")
    .order("scheduled_time", { ascending: true, nullsFirst: false })
  if (agendaResult.error) {
    throw getDatabaseError("No se pudo cargar la agenda de hoy", agendaResult.error)
  }

  const closingResult = await supabase
    .from("daily_closures")
    .select("id")
    .eq("advisor_id", user.id)
    .eq("closure_date", operationalDay.date)
    .maybeSingle()
  if (closingResult.error) {
    throw getDatabaseError("No se pudo cargar el cierre diario", closingResult.error)
  }

  const overdueAgendaResult = await supabase
    .from("agenda")
    .select("id", { count: "exact", head: true })
    .eq("advisor_id", user.id)
    .eq("status", "pending")
    .lt("scheduled_date", operationalDay.date)
  if (overdueAgendaResult.error) {
    throw getDatabaseError("No se pudieron cargar las visitas vencidas", overdueAgendaResult.error)
  }

  const paymentsResult = await supabase
    .from("payments")
    .select("amount")
    .eq("advisor_id", user.id)
    .gte("payment_date", operationalDay.startsAt)
    .lt("payment_date", operationalDay.endsAt)
  if (paymentsResult.error) {
    throw getDatabaseError("No se pudieron cargar los pagos de hoy", paymentsResult.error)
  }

  const profile = profileResult.data as HomeProfile
  const credits = (creditsResult.data ?? []) as HomeCredit[]
  const agenda = (agendaResult.data ?? []) as HomeAgenda[]
  const payments = (paymentsResult.data ?? []) as HomePayment[]
  const closing = closingResult.data as HomeClosure | null
  const creditById = new Map(credits.map((credit) => [credit.id, credit]))
  const scheduledCreditIds = new Set(agenda.map((item) => item.credit_id))
  const defaultedCredits = credits.filter((credit) => credit.status === "defaulted")

  const visits: DashboardVisit[] = agenda.slice(0, 3).flatMap((item) => {
    const credit = creditById.get(item.credit_id)
    if (!credit) return []

    return [
      {
        id: item.id,
        creditId: credit.id,
        startsAt: getVisitDateTime(item),
        title: credit.group_name,
        address: credit.address?.trim() || "Dirección no registrada",
        amount: Number(credit.outstanding_balance),
        status: credit.status === "defaulted" ? "ATRASADO" : "AL_DIA",
      },
    ]
  })

  const alerts: DashboardAlert[] = defaultedCredits.map((credit) => ({
    id: `MORA-${credit.id}`,
    type: "MORA",
    priority: 1,
    tone: "danger",
    title: `${credit.group_name} tiene un crédito atrasado`,
    description: `Crédito ${credit.credit_number}: saldo pendiente por cobrar.`,
    creditId: credit.id,
  }))

  if (agenda.length > 0) {
    alerts.push({
      id: "VISITAS_HOY",
      type: "VISITAS_HOY",
      priority: 2,
      tone: "warning",
      title: `Tienes ${agenda.length} ${agenda.length === 1 ? "visita programada para hoy" : "visitas programadas para hoy"}`,
      description: "Revisa tu agenda para más detalles.",
      creditId: null,
    })
  }

  const overdueAgenda = overdueAgendaResult.count ?? 0
  if (overdueAgenda > 0) {
    alerts.push({
      id: "VISITAS_VENCIDAS",
      type: "VISITAS_VENCIDAS",
      priority: 3,
      tone: "warning",
      title: `Tienes ${overdueAgenda} ${overdueAgenda === 1 ? "visita vencida" : "visitas vencidas"}`,
      description: "Actualiza o reprograma las visitas pendientes.",
      creditId: null,
    })
  }

  const fullName = profile.full_name.trim()

  return {
    firstName: fullName.split(/\s+/)[0] ?? fullName,
    fullName,
    roleName: getRoleName(profile.role),
    summary: {
      assignedCredits: credits.length,
      expectedAmount: sum(
        credits
          .filter((credit) => scheduledCreditIds.has(credit.id))
          .map((credit) => Number(credit.outstanding_balance)),
      ),
      collectedAmount: sum(payments.map((payment) => Number(payment.amount))),
      overdueCredits: defaultedCredits.length,
    },
    visits,
    alerts: alerts.sort((a, b) => a.priority - b.priority).slice(0, 3),
    unreadNotifications: null,
    closing: {
      exists: !!closing,
      status: closing ? "CERRADO" : null,
      id: closing?.id ?? null,
    },
  }
}
