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
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { AlertCircle, Bell, Menu, Search } from "lucide-react-native"

import { CreditCard } from "@/components/credits/CreditCard"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { useCredits } from "@/hooks/useCredits"
import type { CreditsStackParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { CreditListStatus } from "@/types/credits"

type Filter = "TODOS" | CreditListStatus

const filters: { label: string; value: Filter }[] = [
  { label: "Todos", value: "TODOS" },
  { label: "Al día", value: "AL_DIA" },
  { label: "Atrasados", value: "ATRASADO" },
  { label: "Por vencer", value: "POR_VENCER" },
]

export function CreditsScreen() {
  const { themed, theme } = useAppTheme()
  const { credits, error, isLoading, isRefreshing, refresh, retry } = useCredits()
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("TODOS")
  const navigation = useNavigation<NativeStackNavigationProp<CreditsStackParamList>>()

  const visibleCredits = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es")
    return credits.filter((credit) => {
      const matchesFilter = filter === "TODOS" || credit.status === filter
      const matchesSearch =
        !normalizedQuery ||
        credit.borrowerName.toLocaleLowerCase("es").includes(normalizedQuery) ||
        credit.creditNumber.toLocaleLowerCase("es").includes(normalizedQuery)
      return matchesFilter && matchesSearch
    })
  }, [credits, filter, query])

  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["top"]}
      systemBarStyle="light"
      backgroundColor="#0756C9"
      contentContainerStyle={$screen}
    >
      <View style={themed($header)}>
        <View style={$headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Abrir menú" hitSlop={12}>
            <Menu color="#FFFFFF" size={31} strokeWidth={2.1} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificaciones" hitSlop={12}>
            <Bell color="#FFFFFF" size={28} strokeWidth={2.1} />
          </Pressable>
        </View>
        <Text weight="bold" style={$title}>
          Mis créditos
        </Text>
        <Text style={$subtitle}>Créditos asignados</Text>
        <TextField
          accessibilityLabel="Buscar grupo o código"
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar grupo o código"
          placeholderTextColor="#66789A"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          containerStyle={$searchContainer}
          inputWrapperStyle={$searchBox}
          style={themed($searchInput)}
          LeftAccessory={(props) => (
            <View style={props.style}>
              <Search color="#53678F" size={25} />
            </View>
          )}
        />
      </View>

      <View style={themed($body)}>
        <FlatList
          data={visibleCredits}
          keyExtractor={(credit) => credit.id}
          renderItem={({ item }) => (
            <CreditCard
              credit={item}
              onPress={() => navigation.navigate("CreditDetail", { creditId: item.id })}
            />
          )}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={$listContent}
          ItemSeparatorComponent={() => <View style={$cardGap} />}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
          ListHeaderComponent={
            <View style={$filterRow}>
              {filters.map((item) => {
                const selected = filter === item.value
                return (
                  <Pressable
                    key={item.value}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setFilter(item.value)}
                    style={[$filterButton, filterButtonStyle(item.value, selected)]}
                  >
                    <Text weight="medium" style={filterTextStyle(item.value, selected)}>
                      {item.label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          }
          ListEmptyComponent={
            isLoading ? (
              <View style={$emptyState}>
                <ActivityIndicator size="large" color={theme.colors.tint} />
                <Text style={themed($emptyText)}>Cargando créditos...</Text>
              </View>
            ) : error ? (
              <Pressable accessibilityRole="button" onPress={retry} style={$emptyState}>
                <AlertCircle color="#DC2626" size={34} />
                <Text weight="bold" style={themed($emptyTitle)}>
                  No pudimos cargar tus créditos
                </Text>
                <Text style={themed($emptyText)}>{error}</Text>
                <Text weight="medium" style={$retryText}>
                  Toca para reintentar
                </Text>
              </Pressable>
            ) : (
              <View style={$emptyState}>
                <Search color="#94A3B8" size={34} />
                <Text weight="bold" style={themed($emptyTitle)}>
                  {query.trim() || filter !== "TODOS"
                    ? "No encontramos coincidencias"
                    : "No tienes créditos asignados"}
                </Text>
                <Text style={themed($emptyText)}>
                  {query.trim() || filter !== "TODOS"
                    ? "Prueba con otra búsqueda o cambia el filtro."
                    : "Los créditos que te asignen aparecerán aquí."}
                </Text>
              </View>
            )
          }
        />
      </View>
    </Screen>
  )
}

function filterButtonStyle(value: Filter, selected: boolean): ViewStyle {
  if (selected) return { backgroundColor: "#0967ED", borderColor: "#0967ED" }
  if (value === "AL_DIA") return { borderColor: "#BFE8D5" }
  if (value === "ATRASADO") return { borderColor: "#F5CBCB" }
  if (value === "POR_VENCER") return { borderColor: "#F5D89F" }
  return { borderColor: "#D5DEE9" }
}

function filterTextStyle(value: Filter, selected: boolean): TextStyle {
  if (selected) return { color: "#FFFFFF", fontSize: 14 }
  if (value === "AL_DIA") return { color: "#09A87C", fontSize: 14 }
  if (value === "ATRASADO") return { color: "#EE454B", fontSize: 14 }
  if (value === "POR_VENCER") return { color: "#F59E0B", fontSize: 14 }
  return { color: "#53678F", fontSize: 14 }
}

const $screen: ViewStyle = { flex: 1 }
const $header: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  height: 292,
  paddingHorizontal: spacing.lg,
  paddingTop: spacing.md,
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
  backgroundColor: "#0756C9",
})
const $headerActions: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
}
const $title: TextStyle = { marginTop: 32, color: "#FFFFFF", fontSize: 29, lineHeight: 36 }
const $subtitle: TextStyle = { color: "#FFFFFF", fontSize: 17, lineHeight: 25, opacity: 0.9 }
const $searchContainer: ViewStyle = { marginTop: 21 }
const $searchBox: ViewStyle = {
  height: 55,
  alignItems: "center",
  paddingHorizontal: 9,
  borderWidth: 0,
  borderRadius: 16,
  backgroundColor: "#FFFFFF",
}
const $searchInput: ThemedStyle<TextStyle> = ({ typography }) => ({
  flex: 1,
  height: "100%",
  paddingVertical: 0,
  color: "#14213D",
  fontFamily: typography.primary.normal,
  fontSize: 16,
})
const $body: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  backgroundColor: colors.background,
})
const $listContent: ViewStyle = { flexGrow: 1, paddingHorizontal: 16, paddingBottom: 20 }
const $filterRow: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 7,
  paddingTop: 20,
  paddingBottom: 18,
}
const $filterButton: ViewStyle = {
  flex: 1,
  minHeight: 40,
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 5,
  borderWidth: 1,
  borderRadius: 12,
  backgroundColor: "#FFFFFF",
}
const $cardGap: ViewStyle = { height: 12 }
const $emptyState: ViewStyle = { alignItems: "center", paddingHorizontal: 30, paddingTop: 55 }
const $emptyTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 12,
  color: colors.palette.neutral800,
  fontSize: 18,
  textAlign: "center",
})
const $emptyText: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 6,
  color: colors.textDim,
  textAlign: "center",
})
const $retryText: TextStyle = { marginTop: 14, color: "#2563EB" }
