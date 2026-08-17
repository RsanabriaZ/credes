import { Pressable, TextStyle, View, ViewStyle } from "react-native"
import {
  Check,
  ChevronRight,
  CircleDollarSign,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { AgendaVisit, AgendaVisitStatus } from "@/types/agenda"

const STATUS: Record<
  AgendaVisitStatus,
  { accent: string; background: string; color: string; label: string }
> = {
  AL_DIA: { accent: "#16B8AD", background: "#DFF8EC", color: "#089C59", label: "Al día" },
  POR_VENCER: {
    accent: "#F59E0B",
    background: "#FFF3D6",
    color: "#EA8500",
    label: "Por vencer",
  },
  ATRASADO: { accent: "#FF4D45", background: "#FEE9E7", color: "#F0443E", label: "Atrasado" },
  COMPLETADA: {
    accent: "#7186A8",
    background: "#DFF8EC",
    color: "#089C59",
    label: "Completada",
  },
}

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

function formatTime(value: string | null) {
  if (!value) return { hour: "--:--", period: "" }
  const [rawHour = "0", minute = "00"] = value.split(":")
  const hour = Number(rawHour)
  return {
    hour: `${String(hour % 12 || 12).padStart(2, "0")}:${minute}`,
    period: hour >= 12 ? "PM" : "AM",
  }
}

export function AgendaVisitCard({ visit, onPress }: { visit: AgendaVisit; onPress: () => void }) {
  const { themed } = useAppTheme()
  const status = STATUS[visit.status]
  const time = formatTime(visit.scheduledTime)
  const completed = visit.status === "COMPLETADA"

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ver ${visit.title}`}
      onPress={onPress}
      style={({ pressed }) => [themed($card), pressed && $pressed]}
    >
      <View style={[$accent, { backgroundColor: status.accent }]} />
      <View style={$timeColumn}>
        <Text weight="bold" style={themed($time)}>
          {time.hour}
        </Text>
        <Text style={$period}>{time.period}</Text>
        {completed && (
          <View style={$completeIcon}>
            <Check color="#FFFFFF" size={20} strokeWidth={3} />
          </View>
        )}
      </View>

      <View style={themed($divider)} />
      <View style={$content}>
        <View style={$topRow}>
          <View style={$copy}>
            <Text weight="bold" style={themed($title)} numberOfLines={1}>
              {visit.title}
            </Text>
            <View style={$addressRow}>
              <MapPin color="#536FA5" size={18} />
              <Text style={themed($address)} numberOfLines={2}>
                {visit.address}
              </Text>
            </View>
          </View>
          <View style={$amountColumn}>
            <Text weight="bold" style={themed($amount)}>
              {currency.format(visit.amount)}
            </Text>
            <View style={[$badge, { backgroundColor: status.background }]}>
              <Text style={[$badgeText, { color: status.color }]}>{status.label}</Text>
            </View>
          </View>
        </View>

        <View style={themed($actions)}>
          <Action icon={Phone} label="Llamar" disabled={completed} />
          <Action icon={Navigation} label="Ruta" color="#00A9A2" disabled={completed} />
          <Action icon={CircleDollarSign} label="Registrar pago" disabled={completed} />
          <ChevronRight color="#536A98" size={23} />
        </View>
      </View>
    </Pressable>
  )
}

function Action({
  icon: Icon,
  label,
  color = "#536FA5",
  disabled,
}: {
  icon: typeof Phone
  label: string
  color?: string
  disabled: boolean
}) {
  return (
    <View style={[$action, disabled && $disabled]}>
      <Icon color={color} size={18} />
      <Text style={$actionText} numberOfLines={1}>
        {label}
      </Text>
    </View>
  )
}

const $card: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 174,
  flexDirection: "row",
  overflow: "hidden",
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#16345C",
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 3,
})
const $pressed: ViewStyle = { opacity: 0.78 }
const $accent: ViewStyle = { width: 6 }
const $timeColumn: ViewStyle = { width: 76, alignItems: "center", paddingTop: 29 }
const $time: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 20,
})
const $period: TextStyle = { color: "#506899", fontSize: 16, lineHeight: 21 }
const $completeIcon: ViewStyle = {
  width: 34,
  height: 34,
  marginTop: 10,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 17,
  backgroundColor: "#7186A8",
}
const $divider: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: 1,
  marginVertical: 20,
  backgroundColor: colors.separator,
})
const $content: ViewStyle = { flex: 1, paddingLeft: 15, paddingRight: 12, paddingTop: 19 }
const $topRow: ViewStyle = { minHeight: 98, flexDirection: "row" }
const $copy: ViewStyle = { flex: 1, paddingRight: 6 }
const $title: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 17,
  lineHeight: 23,
})
const $addressRow: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 6,
  marginTop: 5,
}
const $address: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.textDim,
  fontSize: 13,
  lineHeight: 18,
})
const $amountColumn: ViewStyle = { alignItems: "flex-end" }
const $amount: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 17,
  lineHeight: 22,
})
const $badge: ViewStyle = {
  marginTop: 6,
  paddingHorizontal: 12,
  paddingVertical: 3,
  borderRadius: 18,
}
const $badgeText: TextStyle = { fontSize: 12, lineHeight: 17 }
const $actions: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 47,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $action: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 5 }
const $actionText: TextStyle = { color: "#536FA5", fontSize: 12 }
const $disabled: ViewStyle = { opacity: 0.42 }
