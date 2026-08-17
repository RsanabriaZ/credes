import { useCallback, useRef, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"

import { getAssignedCredits } from "@/repositories/creditsRepository"
import type { CreditListItem } from "@/types/credits"

type LoadKind = "initial" | "refresh"

function getErrorMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message
  return "No se pudieron cargar los créditos."
}

export function useCredits() {
  const [credits, setCredits] = useState<CreditListItem[]>([])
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
      const result = await getAssignedCredits()
      if (requestId.current === currentRequest) {
        setCredits(result)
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
    credits,
    error,
    isLoading,
    isRefreshing,
    refresh: () => load("refresh"),
    retry: () => load(credits.length ? "refresh" : "initial"),
  }
}
