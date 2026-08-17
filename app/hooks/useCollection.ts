import { useCallback, useEffect, useRef, useState } from "react"

import { getPaymentByAgendaId, savePayment } from "@/repositories/paymentsRepository"
import type { PaymentDetail, PaymentDraft } from "@/types/collections"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudo guardar el cobro."
}

export function useCollection(agendaId: string, creditId: string | undefined) {
  const [data, setData] = useState<PaymentDetail | null>(null)
  const [paymentId, setPaymentId] = useState<string>()
  const [error, setError] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const requestId = useRef(0)

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current
    setIsLoading(true)
    setLoadError(null)
    try {
      const payment = await getPaymentByAgendaId(agendaId)
      if (requestId.current === currentRequest) {
        setData(payment)
        setPaymentId(payment?.id)
      }
    } catch (reason) {
      if (requestId.current === currentRequest) setLoadError(getErrorMessage(reason))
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
    async (draft: PaymentDraft) => {
      if (isLoading || loadError) {
        setError("Primero debemos confirmar si esta visita ya tiene un cobro.")
        return null
      }
      if (!creditId) {
        setError("No se encontró el crédito relacionado con esta visita.")
        return null
      }

      setError(null)
      setIsSaving(true)
      try {
        const id = await savePayment(agendaId, creditId, draft, paymentId)
        setPaymentId(id)
        setData({ id, ...draft })
        return id
      } catch (reason) {
        setError(getErrorMessage(reason))
        return null
      } finally {
        setIsSaving(false)
      }
    },
    [agendaId, creditId, isLoading, loadError, paymentId],
  )

  return { data, error, isLoading, isSaving, loadError, paymentId, retry: load, save }
}
