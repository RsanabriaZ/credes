import { useCallback, useEffect, useRef, useState } from "react"

import { getAgendaExpenses, syncAgendaExpenses } from "@/repositories/agendaExpensesRepository"
import type { AgendaExpense, AgendaExpenseDraft } from "@/types/agendaExpenses"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudieron procesar los gastos de la visita."
}

export function useAgendaExpenses(agendaId: string) {
  const [data, setData] = useState<AgendaExpense[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const requestId = useRef(0)

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current
    setIsLoading(true)
    setError(null)
    try {
      const expenses = await getAgendaExpenses(agendaId)
      if (requestId.current === currentRequest) setData(expenses)
    } catch (reason) {
      if (requestId.current === currentRequest) setError(getErrorMessage(reason))
    } finally {
      if (requestId.current === currentRequest) setIsLoading(false)
    }
  }, [agendaId])

  useEffect(() => {
    void load()
    return () => {
      requestId.current += 1
    }
  }, [load])

  const save = useCallback(
    async (drafts: AgendaExpenseDraft[]) => {
      setIsSaving(true)
      setError(null)
      try {
        const expenses = await syncAgendaExpenses(agendaId, drafts)
        setData(expenses)
        return true
      } catch (reason) {
        setError(getErrorMessage(reason))
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [agendaId],
  )

  return { data, error, isLoading, isSaving, retry: load, save }
}
