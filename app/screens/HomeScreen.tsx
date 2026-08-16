import { ComponentType } from "react"
import { Pressable, TextStyle, View, ViewStyle } from "react-native"
import {
  AlertCircle,
  Bell,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Menu,
  ReceiptText,
  WalletCards,
} from "lucide-react-native"

import { SummaryCard } from "@/components/home/SummaryCard"
import { VisitRow } from "@/components/home/VisitRow"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useHomeDashboard } from "@/hooks/useHomeDashboard"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { DashboardAlert } from "@/types/home"

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

export function HomeScreen() {
  const { themed } = useAppTheme()
  const { firstName, summary, visits, alerts } = useHomeDashboard()

  return (
    <Screen
      preset="scroll"
      safeAreaEdges={["top"]}
      systemBarStyle="light"
      backgroundColor="#032B69"
      ScrollViewProps={{
        showsVerticalScrollIndicator: false,
        contentContainerStyle: themed($scrollContent),
      }}
    >
      <View style={themed($header)}>
        <View style={$headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Abrir menú" hitSlop={12}>
            <Menu color="#FFFFFF" size={31} strokeWidth={2.1} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificaciones" hitSlop={12}>
            <Bell color="#FFFFFF" size={29} strokeWidth={2.1} />
            <View style={themed($notificationBadge)}>
              <Text style={$notificationCount}>3</Text>
            </View>
          </Pressable>
        </View>
        <Text style={themed($greeting)}>¡Buenos días, {firstName}!</Text>
        <Text style={themed($role)}>Asesor de crédito</Text>
      </View>

      <View style={themed($body)}>
        <SectionCard style={themed($summarySection)}>
          <Text style={themed($sectionTitle)}>Resumen de hoy</Text>
          <View style={$summaryRow}>
            <SummaryCard
              icon={WalletCards}
              iconColor="#FFFFFF"
              iconBackground="#4D96F8"
              value={String(summary.assignedCredits)}
              label={"Créditos\nasignados"}
            />
            <View style={$summaryGap} />
            <SummaryCard
              icon={CircleDollarSign}
              iconColor="#FFFFFF"
              iconBackground="#47C47A"
              value={currency.format(summary.expectedAmount)}
              label={"Monto esperado\nhoy"}
            />
          </View>
          <View style={$summaryRow}>
            <SummaryCard
              icon={ReceiptText}
              iconColor="#FFFFFF"
              iconBackground="#8B68F6"
              value={currency.format(summary.collectedAmount)}
              label={"Monto cobrado\nhoy"}
            />
            <View style={$summaryGap} />
            <SummaryCard
              icon={AlertCircle}
              iconColor="#FFFFFF"
              iconBackground="#FF5D63"
              value={String(summary.overdueCredits)}
              label={"Créditos\natrasados"}
            />
          </View>
        </SectionCard>

        <SectionCard>
          <View style={themed($sectionHeader)}>
            <Text style={themed($sectionTitle)}>Próximas visitas</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Ver agenda">
              <Text style={themed($sectionLink)}>Ver agenda</Text>
            </Pressable>
          </View>
          {visits.map((visit, index) => (
            <VisitRow key={visit.id} visit={visit} isLast={index === visits.length - 1} />
          ))}
        </SectionCard>

        <SectionCard style={$alertsCard}>
          <Text style={themed([$sectionTitle, $alertsTitle])}>Alertas importantes</Text>
          {alerts.map((alert, index) => (
            <AlertRow key={alert.id} alert={alert} isLast={index === alerts.length - 1} />
          ))}
        </SectionCard>

        <QuickAction
          icon={ClipboardCheck}
          title="Registrar pago"
          description="Registra un nuevo pago rápidamente"
        />
        <QuickAction
          icon={CalendarDays}
          title="Cierre del día"
          description="Revisa tu jornada y realiza el cierre"
        />
      </View>
    </Screen>
  )
}

function SectionCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { themed } = useAppTheme()
  return <View style={[themed($sectionCard), style]}>{children}</View>
}

function AlertRow({ alert, isLast }: { alert: DashboardAlert; isLast: boolean }) {
  const { themed } = useAppTheme()
  const danger = alert.tone === "danger"
  const Icon = danger ? AlertCircle : CalendarDays

  return (
    <Pressable accessibilityRole="button" style={[themed($alertRow), isLast && $lastAlertRow]}>
      <View style={[$alertIcon, danger ? $dangerAlertIcon : $warningAlertIcon]}>
        <Icon color={danger ? "#DC2626" : "#F59E0B"} size={25} />
      </View>
      <View style={$alertCopy}>
        <Text weight="bold" style={themed($alertTitle)} numberOfLines={1}>
          {alert.title}
        </Text>
        <Text style={themed($alertDescription)} numberOfLines={1}>
          {alert.description}
        </Text>
      </View>
      <ChevronRight color="#53678F" size={24} />
    </Pressable>
  )
}

function QuickAction({
  icon: Icon,
  title,
  description,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  title: string
  description: string
}) {
  return (
    <Pressable accessibilityRole="button" style={$quickAction}>
      <View style={$quickIcon}>
        <Icon color="#0C3E91" size={26} />
      </View>
      <View style={$quickCopy}>
        <Text weight="bold" style={$quickTitle}>
          {title}
        </Text>
        <Text style={$quickDescription}>{description}</Text>
      </View>
      <ChevronRight color="#FFFFFF" size={27} />
    </Pressable>
  )
}

const $scrollContent: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flexGrow: 1,
  backgroundColor: colors.background,
  paddingBottom: 18,
})
const $header: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  height: 245,
  backgroundColor: "#032B69",
  paddingHorizontal: spacing.lg,
  paddingTop: spacing.md,
})
const $headerActions: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
}
const $notificationBadge: ThemedStyle<ViewStyle> = () => ({
  position: "absolute",
  right: -8,
  top: -8,
  minWidth: 23,
  height: 23,
  paddingHorizontal: 5,
  borderRadius: 12,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F32338",
  borderWidth: 2,
  borderColor: "#032B69",
})
const $notificationCount: TextStyle = { color: "#FFFFFF", fontSize: 11, lineHeight: 15 }
const $greeting: ThemedStyle<TextStyle> = ({ typography }) => ({
  marginTop: 34,
  color: "#FFFFFF",
  fontFamily: typography.primary.bold,
  fontSize: 29,
  lineHeight: 36,
})
const $role: ThemedStyle<TextStyle> = () => ({
  color: "#FFFFFF",
  fontSize: 18,
  lineHeight: 26,
  opacity: 0.92,
})
const $body: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  marginTop: -35,
  paddingHorizontal: spacing.md,
  backgroundColor: colors.background,
})
const $sectionCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  overflow: "hidden",
  marginBottom: 16,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 3,
})
const $summarySection: ThemedStyle<ViewStyle> = ({ spacing }) => ({ padding: spacing.md })
const $sectionHeader: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: spacing.md,
  paddingTop: spacing.md,
  paddingBottom: spacing.xs,
})
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.palette.neutral800,
  fontFamily: typography.primary.bold,
  fontSize: 20,
  lineHeight: 27,
})
const $sectionLink: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.tint,
  fontFamily: typography.primary.medium,
  fontSize: 15,
})
const $summaryRow: ViewStyle = { flexDirection: "row", marginTop: 12 }
const $summaryGap: ViewStyle = { width: 12 }
const $alertsCard: ViewStyle = { paddingHorizontal: 16, paddingTop: 12 }
const $alertsTitle: TextStyle = { marginBottom: 4 }
const $alertRow: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 68,
  flexDirection: "row",
  alignItems: "center",
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $lastAlertRow: ViewStyle = { borderBottomWidth: 0 }
const $alertIcon: ViewStyle = {
  width: 48,
  height: 48,
  borderRadius: 11,
  alignItems: "center",
  justifyContent: "center",
}
const $dangerAlertIcon: ViewStyle = { backgroundColor: "#FEE2E2" }
const $warningAlertIcon: ViewStyle = { backgroundColor: "#FFF3D6" }
const $alertCopy: ViewStyle = { flex: 1, paddingHorizontal: 12 }
const $alertTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 14,
  lineHeight: 19,
})
const $alertDescription: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  fontSize: 12,
  lineHeight: 17,
})
const $quickAction: ViewStyle = {
  minHeight: 76,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 16,
  marginBottom: 10,
  borderRadius: 17,
  backgroundColor: "#073B83",
}
const $quickIcon: ViewStyle = {
  width: 52,
  height: 52,
  borderRadius: 12,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#FFFFFF",
}
const $quickCopy: ViewStyle = { flex: 1, paddingHorizontal: 14 }
const $quickTitle: TextStyle = { color: "#FFFFFF", fontSize: 19, lineHeight: 24 }
const $quickDescription: TextStyle = {
  color: "#FFFFFF",
  fontSize: 13,
  lineHeight: 18,
  opacity: 0.94,
}
