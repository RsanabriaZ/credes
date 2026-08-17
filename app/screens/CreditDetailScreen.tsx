import { ComponentType, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  RefreshControl,
  TextStyle,
  View,
  ViewStyle,
} from "react-native"
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Phone,
  UsersRound,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useCreditDetail } from "@/hooks/useCreditDetail"
import type { CreditsStackParamList, MainTabParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { CreditActivity, CreditListStatus, CreditMember } from "@/types/credits"

type Props = NativeStackScreenProps<CreditsStackParamList, "CreditDetail">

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

function formatDate(value: string | null) {
  if (!value) return "Sin fecha programada"
  return new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  })
    .format(new Date(value.length === 10 ? `${value}T00:00:00Z` : value))
    .replace(".", "")
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase("es"))
    .join("")
}

export function CreditDetailScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const [showAllMembers, setShowAllMembers] = useState(false)
  const { data, error, isLoading, isRefreshing, refresh, retry } = useCreditDetail(
    route.params.creditId,
  )

  const showPendingFeature = (title: string) => {
    Alert.alert(title, "Esta función se habilitará en el siguiente flujo.")
  }

  const callMember = async () => {
    const phone = data?.members.find((member) => member.phone)?.phone
    if (!phone) {
      Alert.alert("Teléfono no disponible", "No hay un teléfono registrado para este crédito.")
      return
    }
    try {
      await Linking.openURL(`tel:${phone}`)
    } catch {
      Alert.alert(
        "No se pudo iniciar la llamada",
        "Intenta nuevamente desde la aplicación Teléfono.",
      )
    }
  }

  return (
    <Screen
      preset="scroll"
      safeAreaEdges={["top"]}
      systemBarStyle="light"
      backgroundColor="#0756C9"
      ScrollViewProps={{
        showsVerticalScrollIndicator: false,
        refreshControl: <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />,
      }}
      contentContainerStyle={$screen}
    >
      <View style={themed($header)}>
        <View style={$headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Volver a créditos"
            hitSlop={12}
            onPress={navigation.goBack}
          >
            <ArrowLeft color="#FFFFFF" size={31} strokeWidth={2.2} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificaciones" hitSlop={12}>
            <Bell color="#FFFFFF" size={27} strokeWidth={2.1} />
          </Pressable>
        </View>
        <Text weight="bold" style={$title}>
          Detalle del crédito
        </Text>
        <Text style={$subtitle}>{data?.borrowerName ?? "Cargando información..."}</Text>
      </View>

      <View style={themed($body)}>
        {isLoading && !data ? (
          <View style={$stateContainer}>
            <ActivityIndicator size="large" color={theme.colors.tint} />
            <Text style={themed($stateText)}>Cargando detalle...</Text>
          </View>
        ) : error && !data ? (
          <Pressable accessibilityRole="button" onPress={retry} style={$stateContainer}>
            <Text weight="bold" style={themed($errorTitle)}>
              No pudimos cargar el crédito
            </Text>
            <Text style={themed($stateText)}>{error}</Text>
            <Text weight="medium" style={$retryText}>
              Toca para reintentar
            </Text>
          </Pressable>
        ) : data ? (
          <>
            <SummaryCard
              creditNumber={data.creditNumber}
              status={data.status}
              originalAmount={data.originalAmount}
              outstandingBalance={data.outstandingBalance}
              weeklyPayment={data.weeklyPayment}
              nextPaymentDate={data.nextPaymentDate}
            />

            {!!error && (
              <Pressable onPress={retry} style={$inlineError}>
                <Text style={$inlineErrorText}>No se pudo actualizar. Toca para reintentar.</Text>
              </Pressable>
            )}

            <SectionCard title={data.borrowerType === "group" ? "Integrantes" : "Cliente"}>
              {data.members.length ? (
                data.members.slice(0, showAllMembers ? undefined : 3).map((member, index) => (
                  <MemberRow
                    key={member.id}
                    member={member}
                    onPress={() =>
                      navigation.navigate("ClientDetail", {
                        creditId: data.id,
                        personId: member.id,
                      })
                    }
                    isLast={
                      index ===
                      Math.min(data.members.length, showAllMembers ? data.members.length : 3) - 1
                    }
                  />
                ))
              ) : (
                <Text style={themed($emptySection)}>No hay personas registradas.</Text>
              )}
              {data.members.length > 3 && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setShowAllMembers((visible) => !visible)}
                  style={$sectionLinkButton}
                >
                  <Text weight="medium" style={$sectionLink}>
                    {showAllMembers ? "Ver menos" : `Ver todos (${data.members.length})`}
                  </Text>
                </Pressable>
              )}
            </SectionCard>

            <SectionCard title="Historial reciente">
              {data.recentActivity.length ? (
                data.recentActivity.map((activity, index) => (
                  <ActivityRow
                    key={`${activity.type}-${activity.id}`}
                    activity={activity}
                    isLast={index === data.recentActivity.length - 1}
                    onPress={
                      activity.type === "VISIT"
                        ? () =>
                            navigation
                              .getParent<BottomTabNavigationProp<MainTabParamList>>()
                              ?.navigate("Agenda", {
                                screen: "NewVisit",
                                params: { agendaId: activity.id, returnToCreditId: data.id },
                              })
                        : undefined
                    }
                  />
                ))
              ) : (
                <Text style={themed($emptySection)}>Aún no hay actividad registrada.</Text>
              )}
            </SectionCard>

            <SectionCard title="Acciones rápidas">
              <View style={$quickActions}>
                <QuickAction
                  icon={CircleDollarSign}
                  label="Registrar pago"
                  onPress={() => showPendingFeature("Registrar pago")}
                />
                <QuickAction
                  icon={CalendarDays}
                  label="Agendar visita"
                  onPress={() => navigation.navigate("ScheduleVisit", { creditId: data.id })}
                />
                <QuickAction icon={Phone} label="Llamar" onPress={() => void callMember()} />
                <QuickAction
                  icon={ClipboardList}
                  label="Notas"
                  onPress={() => showPendingFeature("Notas")}
                />
              </View>
            </SectionCard>

            <Pressable
              accessibilityRole="button"
              onPress={() => showPendingFeature("Registrar pago")}
              style={({ pressed }) => [$primaryButton, pressed && $pressed]}
            >
              <Text weight="bold" style={$primaryButtonText}>
                Registrar pago
              </Text>
            </Pressable>
          </>
        ) : null}
      </View>
    </Screen>
  )
}

function SummaryCard({
  creditNumber,
  status,
  originalAmount,
  outstandingBalance,
  weeklyPayment,
  nextPaymentDate,
}: {
  creditNumber: string
  status: CreditListStatus
  originalAmount: number
  outstandingBalance: number
  weeklyPayment: number | null
  nextPaymentDate: string | null
}) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($summaryCard)}>
      <View style={$summaryTopRow}>
        <View style={$summaryIdentity}>
          <View style={$groupIcon}>
            <UsersRound color="#08A6AC" size={31} strokeWidth={1.9} />
          </View>
          <View>
            <Text weight="bold" style={themed($creditNumber)}>
              {creditNumber}
            </Text>
            <View style={[$statusBadge, statusBadgeStyle(status)]}>
              <Text weight="medium" style={statusTextStyle(status)}>
                {statusLabels[status]}
              </Text>
            </View>
          </View>
        </View>
        <Metric label="Monto del crédito" value={currency.format(originalAmount)} bordered />
        <Metric label="Saldo pendiente" value={currency.format(outstandingBalance)} bordered />
      </View>
      <View style={themed($summaryBottomRow)}>
        <Metric
          label="Cuota semanal"
          value={weeklyPayment === null ? "—" : currency.format(weeklyPayment)}
        />
        <View style={$nextPayment}>
          <Text style={$metricLabel}>Próximo pago</Text>
          <View style={$dateRow}>
            <CalendarDays color="#53678F" size={20} />
            <Text weight="medium" style={themed($dateText)}>
              {formatDate(nextPaymentDate)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}

function Metric({
  label,
  value,
  bordered = false,
}: {
  label: string
  value: string
  bordered?: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={[$metric, bordered && $borderedMetric]}>
      <Text style={$metricLabel}>{label}</Text>
      <Text weight="bold" style={themed($metricValue)} adjustsFontSizeToFit numberOfLines={1}>
        {value}
      </Text>
    </View>
  )
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($sectionCard)}>
      <Text weight="bold" style={themed($sectionTitle)}>
        {title}
      </Text>
      {children}
    </View>
  )
}

function MemberRow({
  member,
  isLast,
  onPress,
}: {
  member: CreditMember
  isLast: boolean
  onPress: () => void
}) {
  const { themed } = useAppTheme()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ver detalle de ${member.fullName}`}
      onPress={onPress}
      style={({ pressed }) => [$row, !isLast && themed($rowBorder), pressed && $pressed]}
    >
      <View style={$avatar}>
        <Text weight="medium" style={$avatarText}>
          {getInitials(member.fullName)}
        </Text>
      </View>
      <View style={$rowCopy}>
        <Text weight="bold" style={themed($rowTitle)} numberOfLines={1}>
          {member.fullName}
        </Text>
        <Text style={$rowSubtitle}>{member.phone ?? "Teléfono no registrado"}</Text>
      </View>
      <ChevronRight color="#53678F" size={24} />
    </Pressable>
  )
}

function ActivityRow({
  activity,
  isLast,
  onPress,
}: {
  activity: CreditActivity
  isLast: boolean
  onPress?: () => void
}) {
  const { themed } = useAppTheme()
  const isPayment = activity.type === "PAYMENT"
  const Icon = isPayment ? CircleDollarSign : ClipboardList
  const visitLabel =
    activity.type === "VISIT"
      ? {
          pending: "Visita programada",
          completed: "Visita realizada",
          cancelled: "Visita cancelada",
          rescheduled: "Visita reprogramada",
        }[activity.status]
      : null
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={onPress ? `Abrir ${visitLabel?.toLocaleLowerCase("es")}` : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [$activityRow, !isLast && themed($rowBorder), pressed && $pressed]}
    >
      <View style={[$activityIcon, !isPayment && $visitIcon]}>
        <Icon color={isPayment ? "#08A6AC" : "#0967ED"} size={23} />
      </View>
      <Text weight="medium" style={themed($activityTitle)}>
        {isPayment ? "Pago registrado" : visitLabel}
      </Text>
      <View style={$activityDate}>
        <CalendarDays color="#53678F" size={19} />
        <Text style={$activityDateText}>{formatDate(activity.occurredAt)}</Text>
      </View>
      <Text weight="medium" style={isPayment ? $paymentAmount : $activityNote} numberOfLines={1}>
        {isPayment ? `+${currency.format(activity.amount)}` : activity.notes ? "Nota agregada" : ""}
      </Text>
      <ChevronRight color="#53678F" size={22} />
    </Pressable>
  )
}

function QuickAction({
  icon: Icon,
  label,
  onPress,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  label: string
  onPress: () => void
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [$quickAction, pressed && $pressed]}
    >
      <View style={$quickActionIcon}>
        <Icon color="#08A6AC" size={24} />
      </View>
      <Text weight="medium" style={$quickActionText} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  )
}

function statusBadgeStyle(status: CreditListStatus): ViewStyle {
  if (status === "ATRASADO") return { backgroundColor: "#FEE5E5" }
  if (status === "POR_VENCER") return { backgroundColor: "#FFF2D9" }
  return { backgroundColor: "#E3F8EA" }
}

function statusTextStyle(status: CreditListStatus): TextStyle {
  if (status === "ATRASADO") return { color: "#E9343B", fontSize: 13 }
  if (status === "POR_VENCER") return { color: "#F59E0B", fontSize: 13 }
  return { color: "#16A34A", fontSize: 13 }
}

const $screen: ViewStyle = { flexGrow: 1 }
const $header: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  height: 230,
  paddingHorizontal: spacing.lg,
  paddingTop: spacing.md,
  backgroundColor: "#0756C9",
})
const $headerActions: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
}
const $title: TextStyle = { marginTop: 30, color: "#FFFFFF", fontSize: 29, lineHeight: 36 }
const $subtitle: TextStyle = { color: "#FFFFFF", fontSize: 17, lineHeight: 25, opacity: 0.92 }
const $body: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  marginTop: -24,
  paddingHorizontal: 16,
  paddingBottom: 18,
  borderTopLeftRadius: 26,
  borderTopRightRadius: 26,
  backgroundColor: colors.background,
})
const $summaryCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  marginTop: -40,
  padding: 14,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.09,
  shadowRadius: 12,
  elevation: 4,
})
const $summaryTopRow: ViewStyle = { flexDirection: "row", alignItems: "center" }
const $summaryIdentity: ViewStyle = {
  width: "35%",
  flexDirection: "row",
  alignItems: "center",
  gap: 9,
}
const $groupIcon: ViewStyle = {
  width: 48,
  height: 48,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 24,
  backgroundColor: "#E6F7F7",
}
const $creditNumber: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 16,
  lineHeight: 21,
})
const $statusBadge: ViewStyle = {
  alignSelf: "flex-start",
  marginTop: 4,
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 11,
}
const $metric: ViewStyle = { flex: 1, minWidth: 0, paddingHorizontal: 10 }
const $borderedMetric: ViewStyle = { borderLeftWidth: 1, borderLeftColor: "#E2E8F0" }
const $metricLabel: TextStyle = { color: "#53678F", fontSize: 12, lineHeight: 17 }
const $metricValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 3,
  color: colors.palette.neutral800,
  fontSize: 18,
  lineHeight: 23,
})
const $summaryBottomRow: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flexDirection: "row",
  marginTop: 14,
  paddingTop: 12,
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $nextPayment: ViewStyle = {
  flex: 1.6,
  paddingHorizontal: 14,
  borderLeftWidth: 1,
  borderLeftColor: "#E2E8F0",
}
const $dateRow: ViewStyle = { flexDirection: "row", alignItems: "center", marginTop: 3, gap: 8 }
const $dateText: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.palette.neutral800,
  fontSize: 14,
  lineHeight: 20,
})
const $sectionCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  marginTop: 14,
  paddingHorizontal: 14,
  paddingTop: 13,
  paddingBottom: 9,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 9,
  elevation: 2,
})
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 19,
  lineHeight: 25,
})
const $row: ViewStyle = { minHeight: 62, flexDirection: "row", alignItems: "center" }
const $rowBorder: ThemedStyle<ViewStyle> = ({ colors }) => ({
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $avatar: ViewStyle = {
  width: 43,
  height: 43,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 22,
  backgroundColor: "#E6F7F7",
}
const $avatarText: TextStyle = { color: "#0BA48B", fontSize: 16 }
const $rowCopy: ViewStyle = { flex: 1, minWidth: 0, paddingHorizontal: 11 }
const $rowTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 16,
  lineHeight: 21,
})
const $rowSubtitle: TextStyle = { color: "#53678F", fontSize: 13, lineHeight: 18 }
const $sectionLinkButton: ViewStyle = { alignItems: "center", paddingVertical: 9 }
const $sectionLink: TextStyle = { color: "#08A691", fontSize: 16 }
const $activityRow: ViewStyle = { minHeight: 61, flexDirection: "row", alignItems: "center" }
const $activityIcon: ViewStyle = {
  width: 39,
  height: 39,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 20,
  backgroundColor: "#E6F7F7",
}
const $visitIcon: ViewStyle = { backgroundColor: "#EAF1FF" }
const $activityTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  minWidth: 100,
  marginLeft: 9,
  color: colors.palette.neutral800,
  fontSize: 14,
})
const $activityDate: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 5 }
const $activityDateText: TextStyle = { color: "#53678F", fontSize: 11 }
const $paymentAmount: TextStyle = {
  width: 76,
  marginLeft: 6,
  color: "#08A66C",
  fontSize: 13,
  textAlign: "right",
}
const $activityNote: TextStyle = {
  width: 76,
  marginLeft: 6,
  color: "#53678F",
  fontSize: 11,
  textAlign: "right",
}
const $quickActions: ViewStyle = {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: 8,
  paddingTop: 9,
}
const $quickAction: ViewStyle = {
  width: "48.7%",
  minHeight: 55,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 11,
  borderWidth: 1,
  borderColor: "#D9E1EC",
  borderRadius: 13,
}
const $quickActionIcon: ViewStyle = {
  width: 39,
  height: 39,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 20,
  backgroundColor: "#E6F7F7",
}
const $quickActionText: TextStyle = {
  flex: 1,
  marginLeft: 9,
  color: "#14213D",
  fontSize: 13,
}
const $primaryButton: ViewStyle = {
  minHeight: 55,
  alignItems: "center",
  justifyContent: "center",
  marginTop: 14,
  borderRadius: 14,
  backgroundColor: "#0967ED",
}
const $primaryButtonText: TextStyle = { color: "#FFFFFF", fontSize: 18 }
const $emptySection: ThemedStyle<TextStyle> = ({ colors }) => ({
  paddingVertical: 18,
  color: colors.textDim,
  textAlign: "center",
})
const $stateContainer: ViewStyle = { alignItems: "center", paddingHorizontal: 24, paddingTop: 100 }
const $stateText: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 10,
  color: colors.textDim,
  textAlign: "center",
})
const $errorTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.error,
  fontSize: 18,
  textAlign: "center",
})
const $retryText: TextStyle = { marginTop: 14, color: "#2563EB" }
const $inlineError: ViewStyle = {
  marginTop: 12,
  padding: 10,
  borderRadius: 10,
  backgroundColor: "#FEE2E2",
}
const $inlineErrorText: TextStyle = { color: "#B91C1C", textAlign: "center" }
const $pressed: ViewStyle = { opacity: 0.7 }
