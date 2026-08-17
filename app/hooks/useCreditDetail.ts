import { useCallback, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"

import { getCreditDetail } from "@/repositories/creditsRepository"
import type { CreditDetail } from "@/types/credits"

function getErrorMessage(reason: unknown) {
  return reason instanceof Error ? reason.message : "No se pudo cargar el detalle del crédito."
}

export function useCreditDetail(creditId: string) {
  const [data, setData] = useState<CreditDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const load = useCallback(
    async (refreshing = false) => {
      if (refreshing) setIsRefreshing(true)
      else setIsLoading(true)
      setError(null)
      try {
        setData(await getCreditDetail(creditId))
      } catch (reason) {
        setError(getErrorMessage(reason))
      } finally {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    },
    [creditId],
  )

  useFocusEffect(
    useCallback(() => {
      void load()
    }, [load]),
  )

  return { data, error, isLoading, isRefreshing, refresh: () => load(true), retry: () => load() }
}
