import { useCallback, useState } from "react"

import { scheduleCreditVisit } from "@/repositories/agendaRepository"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudo agendar la visita."
}

export function useScheduleVisit(creditId: string) {
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const schedule = useCallback(
    async (draft: { notes: string; scheduledDate: string; scheduledTime: string }) => {
      setIsSaving(true)
      setError(null)
      try {
        await scheduleCreditVisit({ creditId, ...draft })
        return true
      } catch (reason) {
        setError(getErrorMessage(reason))
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [creditId],
  )

  return { error, isSaving, schedule }
}
