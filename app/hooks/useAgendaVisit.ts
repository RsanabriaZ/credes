import { useCallback, useEffect, useRef, useState } from "react"

import { getAgendaVisitDetail, saveAgendaVisitDraft } from "@/repositories/agendaRepository"
import type { AgendaVisitDetail, AgendaVisitDraft } from "@/types/agenda"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudo procesar la visita."
}

export function useAgendaVisit(agendaId: string) {
  const [data, setData] = useState<AgendaVisitDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const requestId = useRef(0)

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current
    setIsLoading(true)
    setError(null)
    try {
      const visit = await getAgendaVisitDetail(agendaId)
      if (requestId.current === currentRequest) setData(visit)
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
    async (draft: AgendaVisitDraft) => {
      setIsSaving(true)
      setError(null)
      try {
        await saveAgendaVisitDraft(agendaId, draft)
        setData((current) => (current ? { ...current, ...draft } : current))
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
