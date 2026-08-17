import { useCallback, useState } from "react"

import { savePayment } from "@/repositories/paymentsRepository"
import type { PaymentDraft } from "@/types/collections"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudo guardar el cobro."
}

export function useCollection(agendaId: string, creditId: string | undefined) {
  const [paymentId, setPaymentId] = useState<string>()
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const save = useCallback(
    async (draft: PaymentDraft) => {
      if (!creditId) {
        setError("No se encontró el crédito relacionado con esta visita.")
        return false
      }

      setError(null)
      setIsSaving(true)
      try {
        const id = await savePayment(agendaId, creditId, draft, paymentId)
        setPaymentId(id)
        return true
      } catch (reason) {
        setError(getErrorMessage(reason))
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [agendaId, creditId, paymentId],
  )

  return { error, isSaving, paymentId, save }
}
