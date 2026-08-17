import { useCallback, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"

import { getClientDetail } from "@/repositories/clientsRepository"
import type { ClientDetail } from "@/types/clients"

function getErrorMessage(reason: unknown) {
  return reason instanceof Error ? reason.message : "No se pudo cargar el detalle del cliente."
}

export function useClientDetail(creditId: string, personId: string) {
  const [data, setData] = useState<ClientDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const load = useCallback(
    async (refreshing = false) => {
      if (refreshing) setIsRefreshing(true)
      else setIsLoading(true)
      setError(null)
      try {
        setData(await getClientDetail(creditId, personId))
      } catch (reason) {
        setError(getErrorMessage(reason))
      } finally {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    },
    [creditId, personId],
  )

  useFocusEffect(
    useCallback(() => {
      void load()
    }, [load]),
  )

  return { data, error, isLoading, isRefreshing, refresh: () => load(true), retry: () => load() }
}
