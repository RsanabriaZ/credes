import { useCallback, useRef, useState } from "react"
import { useFocusEffect } from "@react-navigation/native"

import { getHomeDashboard } from "@/repositories/homeRepository"
import type { HomeDashboardData } from "@/types/home"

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
  return "No se pudo cargar el inicio."
}

export function getSalvadorGreeting(date = new Date()) {
  const hourPart = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hourCycle: "h23",
    timeZone: "America/El_Salvador",
  })
    .formatToParts(date)
    .find((part) => part.type === "hour")
  const hour = Number(hourPart?.value ?? 0)

  if (hour < 12) return "Buenos días"
  if (hour < 18) return "Buenas tardes"
  return "Buenas noches"
}

export function useHomeDashboard() {
  const [data, setData] = useState<HomeDashboardData | null>(null)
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
      const dashboard = await getHomeDashboard()
      if (requestId.current === currentRequest) {
        setData(dashboard)
        hasLoaded.current = true
      }
    } catch (reason) {
      if (requestId.current === currentRequest) {
        setError(getErrorMessage(reason))
      }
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

  const refresh = useCallback(() => load("refresh"), [load])
  const retry = useCallback(() => load(data ? "refresh" : "initial"), [data, load])

  return {
    data,
    error,
    isLoading,
    isRefreshing,
    greeting: getSalvadorGreeting(),
    refresh,
    retry,
  }
}
