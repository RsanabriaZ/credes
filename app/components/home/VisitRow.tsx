import { Pressable, TextStyle, View, ViewStyle } from "react-native"
import { MapPin } from "lucide-react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { DashboardVisit, VisitStatus } from "@/types/home"

const STATUS: Record<VisitStatus, { background: string; color: string; label: string }> = {
  AL_DIA: { background: "#DCFCE7", color: "#15803D", label: "Al día" },
  POR_VENCER: { background: "#FFF3D6", color: "#EA8500", label: "Por vencer" },
  ATRASADO: { background: "#FEE2E2", color: "#DC2626", label: "Atrasado" },
}

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

function formatTime(date: string | null) {
  if (!date) return "Sin\nhora"

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/El_Salvador",
  })
    .format(new Date(date))
    .replace(" ", "\n")
}

export function VisitRow({
  visit,
  isLast,
  onPress,
}: {
  visit: DashboardVisit
  isLast: boolean
  onPress?: () => void
}) {
  const { themed } = useAppTheme()
  const status = STATUS[visit.status]

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [themed($row), isLast && $lastRow, pressed && $pressed]}
    >
      <View style={themed($timeBox)}>
        <Text style={themed($time)}>{formatTime(visit.startsAt)}</Text>
      </View>

      <View style={$visitCopy}>
        <Text weight="bold" style={themed($title)} numberOfLines={1}>
          {visit.title}
        </Text>
        <View style={$addressRow}>
          <MapPin size={17} color="#53678F" />
          <Text style={themed($address)} numberOfLines={1}>
            {visit.address}
          </Text>
        </View>
      </View>

      <View style={$amountColumn}>
        <Text weight="bold" style={themed($amount)}>
          {currency.format(visit.amount)}
        </Text>
        <View style={[$status, { backgroundColor: status.background }]}>
          <Text style={[$statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>
    </Pressable>
  )
}

const $row: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flexDirection: "row",
  alignItems: "center",
  minHeight: 100,
  paddingHorizontal: 16,
  paddingVertical: 12,
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $lastRow: ViewStyle = { borderBottomWidth: 0 }
const $pressed: ViewStyle = { opacity: 0.72 }
const $timeBox: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: 72,
  height: 64,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 12,
  backgroundColor: colors.palette.primary100,
})
const $time: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.tint,
  fontFamily: typography.primary.semiBold,
  textAlign: "center",
  fontSize: 16,
  lineHeight: 23,
})
const $visitCopy: ViewStyle = { flex: 1, paddingHorizontal: 14 }
const $title: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.palette.neutral800 })
const $addressRow: ViewStyle = { flexDirection: "row", alignItems: "center", marginTop: 5 }
const $address: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.textDim,
  fontSize: 13,
  lineHeight: 18,
  marginLeft: 5,
})
const $amountColumn: ViewStyle = { alignItems: "flex-end" }
const $amount: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 17,
  lineHeight: 23,
})
const $status: ViewStyle = {
  borderRadius: 20,
  paddingHorizontal: 12,
  paddingVertical: 3,
  marginTop: 7,
}
const $statusText: TextStyle = { fontSize: 12, lineHeight: 17 }
