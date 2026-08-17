import { ComponentType } from "react"
import { Pressable, RefreshControl, TextStyle, View, ViewStyle } from "react-native"
import { NavigationProp, useNavigation } from "@react-navigation/native"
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

import { Button } from "@/components/Button"
import { SummaryCard } from "@/components/home/SummaryCard"
import { VisitRow } from "@/components/home/VisitRow"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useHomeDashboard } from "@/hooks/useHomeDashboard"
import type { MainTabParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { DashboardAlert, DashboardClosing } from "@/types/home"

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

export function HomeScreen() {
  const { themed } = useAppTheme()
  const navigation = useNavigation<NavigationProp<MainTabParamList>>()
  const { data, error, greeting, isLoading, isRefreshing, refresh, retry } = useHomeDashboard()

  const openAlert = (alert: DashboardAlert) => {
    navigation.navigate(alert.creditId ? "Creditos" : "Agenda")
  }

  return (
    <Screen
      preset="scroll"
      safeAreaEdges={["top"]}
      systemBarStyle="light"
      backgroundColor="#032B69"
      ScrollViewProps={{
        showsVerticalScrollIndicator: false,
        contentContainerStyle: themed($scrollContent),
        refreshControl: <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />,
      }}
    >
      <View style={themed($header)}>
        <View style={$headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Abrir menú" hitSlop={12}>
            <Menu color="#FFFFFF" size={31} strokeWidth={2.1} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificaciones" hitSlop={12}>
            <Bell color="#FFFFFF" size={29} strokeWidth={2.1} />
            {!!data?.unreadNotifications && (
              <View style={themed($notificationBadge)}>
                <Text style={$notificationCount}>
                  {data.unreadNotifications > 99 ? "99+" : data.unreadNotifications}
                </Text>
              </View>
            )}
          </Pressable>
        </View>
        {data ? (
          <>
            <Text style={themed($greeting)}>
              ¡{greeting}, {data.firstName}!
            </Text>
            <Text style={themed($role)}>{data.roleName}</Text>
          </>
        ) : (
          <HeaderSkeleton />
        )}
      </View>

      <View style={themed($body)}>
        {isLoading && !data ? (
          <DashboardSkeleton />
        ) : error && !data ? (
          <ErrorCard message={error} onRetry={retry} />
        ) : data ? (
          <>
            {!!error && <InlineError message={error} onRetry={retry} />}
            <SectionCard style={themed($summarySection)}>
              <Text style={themed($sectionTitle)}>Resumen de hoy</Text>
              <View style={$summaryRow}>
                <SummaryCard
                  icon={WalletCards}
                  iconColor="#FFFFFF"
                  iconBackground="#4D96F8"
                  value={String(data.summary.assignedCredits)}
                  label={"Créditos\nasignados"}
                  onPress={() => navigation.navigate("Creditos")}
                />
                <View style={$summaryGap} />
                <SummaryCard
                  icon={CircleDollarSign}
                  iconColor="#FFFFFF"
                  iconBackground="#47C47A"
                  value={currency.format(data.summary.expectedAmount)}
                  label={"Monto esperado\nhoy"}
                />
              </View>
              <View style={$summaryRow}>
                <SummaryCard
                  icon={ReceiptText}
                  iconColor="#FFFFFF"
                  iconBackground="#8B68F6"
                  value={currency.format(data.summary.collectedAmount)}
                  label={"Monto cobrado\nhoy"}
                />
                <View style={$summaryGap} />
                <SummaryCard
                  icon={AlertCircle}
                  iconColor="#FFFFFF"
                  iconBackground="#FF5D63"
                  value={String(data.summary.overdueCredits)}
                  label={"Créditos\natrasados"}
                  onPress={() => navigation.navigate("Creditos")}
                />
              </View>
            </SectionCard>

            <SectionCard>
              <View style={themed($sectionHeader)}>
                <Text style={themed($sectionTitle)}>Próximas visitas</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Ver agenda"
                  onPress={() => navigation.navigate("Agenda")}
                >
                  <Text style={themed($sectionLink)}>Ver agenda</Text>
                </Pressable>
              </View>
              {data.visits.length ? (
                data.visits.map((visit, index) => (
                  <VisitRow
                    key={visit.id}
                    visit={visit}
                    isLast={index === data.visits.length - 1}
                    onPress={() => navigation.navigate("Agenda")}
                  />
                ))
              ) : (
                <EmptySection message="No tienes visitas pendientes para hoy." />
              )}
            </SectionCard>

            <SectionCard style={$alertsCard}>
              <Text style={themed([$sectionTitle, $alertsTitle])}>Alertas importantes</Text>
              {data.alerts.length ? (
                data.alerts.map((alert, index) => (
                  <AlertRow
                    key={alert.id}
                    alert={alert}
                    isLast={index === data.alerts.length - 1}
                    onPress={() => openAlert(alert)}
                  />
                ))
              ) : (
                <EmptySection message="No tienes alertas importantes." />
              )}
            </SectionCard>

            <QuickAction
              icon={ClipboardCheck}
              title="Registrar pago"
              description="Registra un nuevo pago rápidamente"
              onPress={() => navigation.navigate("Cobros")}
            />
            <QuickAction
              icon={CalendarDays}
              title="Cierre del día"
              description={closingDescription(data.closing.status)}
              onPress={() => navigation.navigate("Cobros")}
            />
          </>
        ) : null}
      </View>
    </Screen>
  )
}

function closingDescription(status: DashboardClosing["status"]) {
  if (status === "CERRADO") return "Consulta el resumen de tu jornada"
  if (status) return "Continúa el cierre de tu jornada"
  return "Revisa tu jornada y realiza el cierre"
}

function HeaderSkeleton() {
  return (
    <View accessibilityLabel="Cargando datos del usuario">
      <View style={[$skeleton, $headerSkeletonTitle]} />
      <View style={[$skeleton, $headerSkeletonRole]} />
    </View>
  )
}

function DashboardSkeleton() {
  return (
    <View accessibilityLabel="Cargando resumen de inicio">
      <View style={[$skeleton, $skeletonSummary]} />
      <View style={[$skeleton, $skeletonSection]} />
      <View style={[$skeleton, $skeletonSection]} />
    </View>
  )
}

function ErrorCard({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { themed } = useAppTheme()

  return (
    <SectionCard style={themed($errorCard)}>
      <AlertCircle color="#DC2626" size={32} />
      <Text weight="bold" style={themed($errorTitle)}>
        No pudimos cargar tu inicio
      </Text>
      <Text style={themed($errorMessage)}>{message}</Text>
      <Button text="Reintentar" preset="filled" onPress={onRetry} style={$retryButton} />
    </SectionCard>
  )
}

function InlineError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onRetry} style={$inlineError}>
      <AlertCircle color="#991B1B" size={20} />
      <Text style={$inlineErrorText} numberOfLines={2}>
        {message} Toca para reintentar.
      </Text>
    </Pressable>
  )
}

function EmptySection({ message }: { message: string }) {
  const { themed } = useAppTheme()
  return <Text style={themed($emptySection)}>{message}</Text>
}

function SectionCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { themed } = useAppTheme()
  return <View style={[themed($sectionCard), style]}>{children}</View>
}

function AlertRow({
  alert,
  isLast,
  onPress,
}: {
  alert: DashboardAlert
  isLast: boolean
  onPress: () => void
}) {
  const { themed } = useAppTheme()
  const danger = alert.tone === "danger"
  const Icon = danger ? AlertCircle : CalendarDays

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [themed($alertRow), isLast && $lastAlertRow, pressed && $pressed]}
    >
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
  onPress,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  title: string
  description: string
  onPress: () => void
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [$quickAction, pressed && $pressed]}
    >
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
const $pressed: ViewStyle = { opacity: 0.72 }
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
const $skeleton: ViewStyle = { backgroundColor: "#DCE3EE" }
const $headerSkeletonTitle: ViewStyle = {
  width: "72%",
  height: 34,
  marginTop: 35,
  borderRadius: 10,
  opacity: 0.38,
}
const $headerSkeletonRole: ViewStyle = {
  width: "42%",
  height: 20,
  marginTop: 10,
  borderRadius: 7,
  opacity: 0.3,
}
const $skeletonSummary: ViewStyle = { height: 286, marginBottom: 16, borderRadius: 18 }
const $skeletonSection: ViewStyle = { height: 190, marginBottom: 16, borderRadius: 18 }
const $errorCard: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  alignItems: "center",
  padding: spacing.lg,
})
const $errorTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 18,
  marginTop: 10,
})
const $errorMessage: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  textAlign: "center",
  marginTop: 6,
})
const $retryButton: ViewStyle = { alignSelf: "stretch", marginTop: 18 }
const $inlineError: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  padding: 12,
  marginBottom: 12,
  borderRadius: 12,
  backgroundColor: "#FEE2E2",
}
const $inlineErrorText: TextStyle = { flex: 1, color: "#991B1B", marginLeft: 8, fontSize: 13 }
const $emptySection: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.textDim,
  paddingHorizontal: spacing.md,
  paddingTop: spacing.sm,
  paddingBottom: spacing.lg,
  textAlign: "center",
})
