import { useCallback, useEffect, useRef, useState } from "react"

import { getPaymentDetail } from "@/repositories/paymentsRepository"
import type { PaymentDetail } from "@/types/collections"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudo cargar el cobro."
}

export function usePaymentDetail(paymentId: string) {
  const [data, setData] = useState<PaymentDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const requestId = useRef(0)

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current
    setIsLoading(true)
    setError(null)
    try {
      const payment = await getPaymentDetail(paymentId)
      if (requestId.current === currentRequest) setData(payment)
    } catch (reason) {
      if (requestId.current === currentRequest) setError(getErrorMessage(reason))
    } finally {
      if (requestId.current === currentRequest) setIsLoading(false)
    }
  }, [paymentId])

  useEffect(() => {
    void load()
    return () => {
      requestId.current += 1
    }
  }, [load])

  return { data, error, isLoading, retry: load }
}
