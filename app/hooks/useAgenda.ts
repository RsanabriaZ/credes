import { useCallback, useRef, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"

import { getAgenda } from "@/repositories/agendaRepository"
import type { AgendaData } from "@/types/agenda"

type LoadKind = "initial" | "refresh"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  if (
    typeof reason === "object" &&
    reason !== null &&
    "message" in reason &&
    typeof reason.message === "string"
  ) {
    return reason.message
  }
  return "No se pudo cargar la agenda."
}

export function useAgenda() {
  const [data, setData] = useState<AgendaData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const hasLoaded = useRef(false)
  const requestId = useRef(0)

  const load = useCallback(async (kind: LoadKind) => {
    const currentRequest = ++requestId.current
    if (kind === "initial") setIsLoading(true)
    else setIsRefreshing(true)
    setError(null)

    try {
      const agenda = await getAgenda()
      if (requestId.current === currentRequest) {
        setData(agenda)
        hasLoaded.current = true
      }
    } catch (reason) {
      if (requestId.current === currentRequest) setError(getErrorMessage(reason))
    } finally {
      if (requestId.current === currentRequest) {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      void load(hasLoaded.current ? "refresh" : "initial")
      return () => {
        requestId.current += 1
      }
    }, [load]),
  )

  return {
    data,
    error,
    isLoading,
    isRefreshing,
    refresh: useCallback(() => load("refresh"), [load]),
    retry: useCallback(() => load(data ? "refresh" : "initial"), [data, load]),
  }
}
