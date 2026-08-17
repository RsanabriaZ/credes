import { useMemo, useState } from "react"
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  TextStyle,
  View,
  ViewStyle,
} from "react-native"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import {
  AlertCircle,
  Bell,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Map,
  UsersRound,
} from "lucide-react-native"

import { AgendaVisitCard } from "@/components/agenda/AgendaVisitCard"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useAgenda } from "@/hooks/useAgenda"
import type { MainTabParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { AgendaFilter, AgendaVisit } from "@/types/agenda"

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

const FILTERS: { label: string; value: AgendaFilter }[] = [
  { label: "Hoy", value: "HOY" },
  { label: "Próximas", value: "PROXIMAS" },
  { label: "Completadas", value: "COMPLETADAS" },
]

function formatHeaderDate(date: string) {
  const value = new Date(`${date}T12:00:00.000Z`)
  const dateText = new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(value)
    .replace("de ", "")
    .replace(" de ", " ")
  const weekday = new Intl.DateTimeFormat("es-SV", { weekday: "long", timeZone: "UTC" }).format(
    value,
  )
  return {
    date: `Hoy, ${dateText.replace(/^\w/, (letter) => letter.toUpperCase())}`,
    weekday: weekday.replace(/^\w/, (letter) => letter.toUpperCase()),
  }
}

export function AgendaScreen() {
  const { themed, theme } = useAppTheme()
  const navigation = useNavigation<NavigationProp<MainTabParamList>>()
  const { data, error, isLoading, isRefreshing, refresh, retry } = useAgenda()
  const [filter, setFilter] = useState<AgendaFilter>("HOY")
  const date = formatHeaderDate(data?.today ?? new Date().toISOString().slice(0, 10))

  const visits = useMemo(() => {
    if (!data) return []
    if (filter === "HOY") return data.visits.filter((visit) => visit.scheduledDate === data.today)
    if (filter === "PROXIMAS") {
      return data.visits.filter(
        (visit) => visit.scheduledDate > data.today && visit.status !== "COMPLETADA",
      )
    }
    return data.visits
      .filter((visit) => visit.status === "COMPLETADA")
      .sort((a, b) => b.scheduledDate.localeCompare(a.scheduledDate))
  }, [data, filter])

  const openVisit = (visit: AgendaVisit) => {
    navigation.navigate("Creditos", {
      screen: "CreditDetail",
      params: { creditId: visit.creditId },
    })
  }

  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["top"]}
      systemBarStyle="light"
      backgroundColor="#0756C9"
      contentContainerStyle={$screen}
    >
      <View style={$header}>
        <View style={$headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificaciones" hitSlop={12}>
            <Bell color="#FFFFFF" size={28} />
          </Pressable>
        </View>
        <Text weight="bold" style={$headerTitle}>
          Agenda
        </Text>
        <Text style={$headerSubtitle}>Visitas y actividades</Text>

        <View style={themed($summaryCard)}>
          <View style={$dateRow}>
            <View style={$calendarIcon}>
              <CalendarDays color="#0DB5AC" size={25} />
            </View>
            <View style={$dateCopy}>
              <Text weight="bold" style={themed($dateTitle)}>
                {date.date}
              </Text>
              <Text style={$weekday}>{date.weekday}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setFilter("PROXIMAS")}
              style={themed($calendarButton)}
            >
              <CalendarDays color="#0DB5AC" size={21} />
              <Text style={$calendarButtonText}>Ver calendario</Text>
            </Pressable>
          </View>
          <View style={themed($metrics)}>
            <Metric
              icon={UsersRound}
              color="#0DB5AC"
              background="#E5F8F5"
              value={String(data?.summary.visits ?? 0)}
              label="visitas"
            />
            <View style={themed($metricDivider)} />
            <Metric
              icon={CircleDollarSign}
              color="#0DB5AC"
              background="#EAF6F7"
              value={currency.format(data?.summary.expectedAmount ?? 0)}
              label="esperado"
            />
            <View style={themed($metricDivider)} />
            <Metric
              icon={Clock3}
              color="#FF4D45"
              background="#FFF0EE"
              value={String(data?.summary.overdue ?? 0)}
              label="atrasada"
            />
          </View>
        </View>
      </View>

      <View style={themed($body)}>
        <FlatList
          data={visits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AgendaVisitCard visit={item} onPress={() => openVisit(item)} />
          )}
          ItemSeparatorComponent={() => <View style={$gap} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={$listContent}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
          ListHeaderComponent={
            <>
              <View style={$filters}>
                {FILTERS.map((item) => {
                  const selected = filter === item.value
                  return (
                    <Pressable
                      key={item.value}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setFilter(item.value)}
                      style={[themed($filterButton), selected && $selectedFilter]}
                    >
                      <Text
                        weight="medium"
                        style={[themed($filterText), selected && $selectedFilterText]}
                      >
                        {item.label}
                      </Text>
                    </Pressable>
                  )
                })}
              </View>
              <Text weight="bold" style={themed($sectionTitle)}>
                {filter === "HOY"
                  ? "Agenda de hoy"
                  : filter === "PROXIMAS"
                    ? "Próximas visitas"
                    : "Visitas completadas"}
              </Text>
              {!!error && !!data && (
                <Pressable accessibilityRole="button" onPress={retry} style={$inlineError}>
                  <AlertCircle color="#991B1B" size={19} />
                  <Text style={$inlineErrorText} numberOfLines={2}>
                    {error} Toca para reintentar.
                  </Text>
                </Pressable>
              )}
            </>
          }
          ListFooterComponent={visits.length ? <MapCard /> : null}
          ListEmptyComponent={
            <View style={$empty}>
              {isLoading ? (
                <ActivityIndicator color={theme.colors.tint} size="large" />
              ) : error ? (
                <AlertCircle color="#DC2626" size={34} />
              ) : (
                <CalendarDays color="#94A3B8" size={36} />
              )}
              <Text weight="bold" style={themed($emptyTitle)}>
                {isLoading
                  ? "Cargando agenda..."
                  : error
                    ? "No pudimos cargar la agenda"
                    : "No hay visitas en esta sección"}
              </Text>
              {!!error && (
                <Pressable accessibilityRole="button" onPress={retry}>
                  <Text weight="medium" style={$retry}>
                    Toca para reintentar
                  </Text>
                </Pressable>
              )}
            </View>
          }
        />
      </View>
    </Screen>
  )
}

function Metric({
  icon: Icon,
  color,
  background,
  value,
  label,
}: {
  icon: typeof UsersRound
  color: string
  background: string
  value: string
  label: string
}) {
  return (
    <View style={$metric}>
      <View style={[$metricIcon, { backgroundColor: background }]}>
        <Icon color={color} size={22} />
      </View>
      <View style={$metricCopy}>
        <Text weight="bold" style={$metricValue} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
        <Text style={$metricLabel}>{label}</Text>
      </View>
    </View>
  )
}

function MapCard() {
  const { themed } = useAppTheme()
  return (
    <View style={themed($mapCard)}>
      <View style={$mapIcon}>
        <Map color="#0DB5AC" size={25} />
      </View>
      <View style={$mapCopy}>
        <Text weight="bold" style={themed($mapTitle)}>
          Ver mapa de visitas
        </Text>
        <Text style={$mapSubtitle}>Planifica tu ruta y optimiza tu día</Text>
      </View>
      <ChevronRight color="#536A98" size={24} />
    </View>
  )
}

const $screen: ViewStyle = { flex: 1 }
const $header: ViewStyle = {
  height: 230,
  paddingHorizontal: 22,
  paddingTop: 12,
  backgroundColor: "#0756C9",
  zIndex: 2,
}
const $headerActions: ViewStyle = {
  flexDirection: "row",
  justifyContent: "flex-end",
  alignItems: "center",
}
const $headerTitle: TextStyle = { marginTop: 20, color: "#FFFFFF", fontSize: 29, lineHeight: 35 }
const $headerSubtitle: TextStyle = { color: "#FFFFFF", fontSize: 17, opacity: 0.92 }
const $summaryCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  position: "absolute",
  top: 150,
  left: 22,
  right: 22,
  height: 180,
  padding: 13,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#16345C",
  shadowOffset: { width: 0, height: 7 },
  shadowOpacity: 0.11,
  shadowRadius: 15,
  elevation: 6,
})
const $dateRow: ViewStyle = { height: 76, flexDirection: "row", alignItems: "center" }
const $calendarIcon: ViewStyle = {
  width: 48,
  height: 48,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 24,
  backgroundColor: "#E5F8F5",
}
const $dateCopy: ViewStyle = { flex: 1, paddingLeft: 12 }
const $dateTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 16,
  lineHeight: 22,
})
const $weekday: TextStyle = { color: "#536FA5", fontSize: 14, lineHeight: 20 }
const $calendarButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 43,
  flexDirection: "row",
  alignItems: "center",
  gap: 7,
  paddingHorizontal: 12,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
})
const $calendarButtonText: TextStyle = { color: "#0AA9A3", fontSize: 13 }
const $metrics: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 13,
})
const $metric: ViewStyle = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 5,
}
const $metricIcon: ViewStyle = {
  width: 38,
  height: 38,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 19,
}
const $metricCopy: ViewStyle = { flex: 1, paddingLeft: 7 }
const $metricValue: TextStyle = { color: "#0F1C4D", fontSize: 16, lineHeight: 20 }
const $metricLabel: TextStyle = { color: "#536A98", fontSize: 12, lineHeight: 17 }
const $metricDivider: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: 1,
  height: 46,
  backgroundColor: colors.separator,
})
const $body: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  paddingTop: 100,
  backgroundColor: colors.background,
})
const $listContent: ViewStyle = { flexGrow: 1, paddingHorizontal: 22, paddingBottom: 20 }
const $filters: ViewStyle = { flexDirection: "row", gap: 10, marginBottom: 20 }
const $filterButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 42,
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 22,
  backgroundColor: colors.palette.neutral100,
})
const $selectedFilter: ViewStyle = { borderColor: "#0967ED", backgroundColor: "#0967ED" }
const $filterText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  fontSize: 14,
})
const $selectedFilterText: TextStyle = { color: "#FFFFFF" }
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginBottom: 11,
  color: colors.palette.neutral800,
  fontSize: 20,
  lineHeight: 27,
})
const $gap: ViewStyle = { height: 11 }
const $empty: ViewStyle = { alignItems: "center", paddingTop: 40, paddingHorizontal: 30 }
const $emptyTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 12,
  color: colors.palette.neutral800,
  textAlign: "center",
})
const $retry: TextStyle = { marginTop: 10, color: "#2563EB" }
const $inlineError: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
  marginBottom: 10,
  padding: 10,
  borderRadius: 10,
  backgroundColor: "#FEE2E2",
}
const $inlineErrorText: TextStyle = { flex: 1, color: "#991B1B", fontSize: 12, lineHeight: 17 }
const $mapCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 76,
  flexDirection: "row",
  alignItems: "center",
  marginTop: 12,
  paddingHorizontal: 15,
  borderRadius: 17,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#16345C",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.07,
  shadowRadius: 10,
  elevation: 2,
})
const $mapIcon: ViewStyle = {
  width: 44,
  height: 44,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 22,
  backgroundColor: "#E5F8F5",
}
const $mapCopy: ViewStyle = { flex: 1, paddingLeft: 12 }
const $mapTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 15,
})
const $mapSubtitle: TextStyle = { color: "#536FA5", fontSize: 12, lineHeight: 17 }
