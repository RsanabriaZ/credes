import { ComponentType } from "react"
import { TextStyle, View, ViewStyle } from "react-native"
import { LucideProps } from "lucide-react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface SummaryCardProps {
  icon: ComponentType<LucideProps>
  iconColor: string
  iconBackground: string
  value: string
  label: string
}

export function SummaryCard({
  icon: Icon,
  iconColor,
  iconBackground,
  value,
  label,
}: SummaryCardProps) {
  const { themed } = useAppTheme()

  return (
    <View style={themed($card)}>
      <View style={[$iconCircle, { backgroundColor: iconBackground }]}>
        <Icon size={30} color={iconColor} strokeWidth={2} />
      </View>
      <View style={$copy}>
        <Text style={themed($value)} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.72}>
          {value}
        </Text>
        <Text style={themed($label)}>{label}</Text>
      </View>
    </View>
  )
}

const $card: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 116,
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 14,
  paddingVertical: 16,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 16,
  backgroundColor: colors.palette.neutral100,
})

const $iconCircle: ViewStyle = {
  width: 64,
  height: 64,
  borderRadius: 32,
  alignItems: "center",
  justifyContent: "center",
  marginRight: 12,
}

const $copy: ViewStyle = { flex: 1 }

const $value: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.palette.neutral800,
  fontFamily: typography.primary.bold,
  fontSize: 23,
  lineHeight: 28,
})

const $label: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 15,
  lineHeight: 20,
  marginTop: 2,
})
