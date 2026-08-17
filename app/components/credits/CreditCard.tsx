import { Pressable, TextStyle, View, ViewStyle } from "react-native"
import { CalendarDays, ChevronRight, UserRound, UsersRound } from "lucide-react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { CreditListItem, CreditListStatus } from "@/types/credits"

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

const statusLabels: Record<CreditListStatus, string> = {
  AL_DIA: "Al día",
  POR_VENCER: "Por vencer",
  ATRASADO: "Atrasado",
}

function formatPaymentDate(value: string | null) {
  if (!value) return "Sin fecha programada"
  return new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  })
    .format(new Date(`${value}T00:00:00Z`))
    .replace(".", "")
}

export function CreditCard({ credit, onPress }: { credit: CreditListItem; onPress?: () => void }) {
  const { themed } = useAppTheme()
  const BorrowerIcon = credit.borrowerType === "group" ? UsersRound : UserRound
  const memberLabel =
    credit.borrowerType === "person"
      ? "Crédito individual"
      : credit.memberCount === null
        ? "Grupo"
        : `${credit.memberCount} ${credit.memberCount === 1 ? "integrante" : "integrantes"}`

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`Ver crédito ${credit.creditNumber} de ${credit.borrowerName}`}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [themed($card), pressed && $pressed]}
    >
      <View style={$mainRow}>
        <View style={$borrowerIcon}>
          <BorrowerIcon color="#08A6AC" size={32} strokeWidth={1.9} />
        </View>

        <View style={$copy}>
          <Text weight="bold" style={themed($name)} numberOfLines={1}>
            {credit.borrowerName}
          </Text>
          <Text style={$creditNumber}>{credit.creditNumber}</Text>
          <View style={$metaRow}>
            <UsersRound color="#52678F" size={19} />
            <Text style={$metaText}>{memberLabel}</Text>
          </View>
        </View>

        <View style={$amountColumn}>
          <Text weight="bold" style={themed($amount)} numberOfLines={1} adjustsFontSizeToFit>
            {currency.format(credit.outstandingBalance)}
          </Text>
          <View style={[$statusBadge, statusBadgeStyle(credit.status)]}>
            <Text weight="medium" style={statusTextStyle(credit.status)}>
              {statusLabels[credit.status]}
            </Text>
          </View>
        </View>
        <ChevronRight color="#53678F" size={26} />
      </View>

      <View style={themed($paymentRow)}>
        <CalendarDays color="#52678F" size={20} />
        <Text style={$paymentText}>Próximo pago: {formatPaymentDate(credit.nextPaymentDate)}</Text>
      </View>
    </Pressable>
  )
}

function statusBadgeStyle(status: CreditListStatus): ViewStyle {
  if (status === "ATRASADO") return { backgroundColor: "#FEE5E5" }
  if (status === "POR_VENCER") return { backgroundColor: "#FFF2D9" }
  return { backgroundColor: "#E3F8EA" }
}

function statusTextStyle(status: CreditListStatus): TextStyle {
  if (status === "ATRASADO") return { color: "#E9343B" }
  if (status === "POR_VENCER") return { color: "#F59E0B" }
  return { color: "#16A34A" }
}

const $card: ThemedStyle<ViewStyle> = ({ colors }) => ({
  padding: 14,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
})
const $mainRow: ViewStyle = { flexDirection: "row", alignItems: "center" }
const $borrowerIcon: ViewStyle = {
  width: 58,
  height: 58,
  borderRadius: 29,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#E6F7F7",
}
const $copy: ViewStyle = { flex: 1, minWidth: 0, paddingHorizontal: 12 }
const $name: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.palette.neutral800,
  fontFamily: typography.primary.bold,
  fontSize: 18,
  lineHeight: 23,
})
const $creditNumber: TextStyle = { color: "#4772B3", fontSize: 15, lineHeight: 21 }
const $metaRow: ViewStyle = { flexDirection: "row", alignItems: "center", marginTop: 4 }
const $metaText: TextStyle = { marginLeft: 8, color: "#52678F", fontSize: 13, lineHeight: 18 }
const $amountColumn: ViewStyle = { minWidth: 92, alignItems: "flex-end", marginRight: 6 }
const $amount: ThemedStyle<TextStyle> = ({ colors }) => ({
  maxWidth: 110,
  color: colors.palette.neutral800,
  fontSize: 19,
  lineHeight: 25,
})
const $statusBadge: ViewStyle = {
  marginTop: 10,
  minWidth: 78,
  paddingHorizontal: 10,
  paddingVertical: 5,
  borderRadius: 14,
  alignItems: "center",
}
const $paymentRow: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flexDirection: "row",
  alignItems: "center",
  marginLeft: 70,
  marginTop: 11,
  paddingTop: 10,
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $paymentText: TextStyle = { marginLeft: 10, color: "#52678F", fontSize: 13, lineHeight: 19 }
const $pressed: ViewStyle = { opacity: 0.72 }
