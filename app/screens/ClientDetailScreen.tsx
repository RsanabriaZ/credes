import { ComponentType } from "react"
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
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  ArrowLeft,
  Bell,
  Building2,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  IdCard,
  MapPin,
  Phone,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useClientDetail } from "@/hooks/useClientDetail"
import type { CreditsStackParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { ClientDetail } from "@/types/clients"
import type { CreditActivity, CreditListStatus } from "@/types/credits"

type Props = NativeStackScreenProps<CreditsStackParamList, "ClientDetail">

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

export function ClientDetailScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const { creditId, personId } = route.params
  const { data, error, isLoading, isRefreshing, refresh, retry } = useClientDetail(
    creditId,
    personId,
  )

  const callClient = async () => {
    if (!data?.phone) {
      Alert.alert("Teléfono no disponible", "Este cliente no tiene un teléfono registrado.")
      return
    }
    try {
      await Linking.openURL(`tel:${data.phone}`)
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
            accessibilityLabel="Volver al detalle del crédito"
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
          Detalle del cliente
        </Text>
        <Text style={$subtitle}>{data?.fullName ?? "Cargando información..."}</Text>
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
              No pudimos cargar el cliente
            </Text>
            <Text style={themed($stateText)}>{error}</Text>
            <Text weight="medium" style={$retryText}>
              Toca para reintentar
            </Text>
          </Pressable>
        ) : data ? (
          <>
            <ClientSummary client={data} onCall={() => void callClient()} />

            {!!error && (
              <Pressable onPress={retry} style={$inlineError}>
                <Text style={$inlineErrorText}>No se pudo actualizar. Toca para reintentar.</Text>
              </Pressable>
            )}

            <PersonalInformation client={data} />
            <CreditSummary client={data} onPress={navigation.goBack} />
            <RecentActivity activities={data.recentActivity} />
          </>
        ) : null}
      </View>
    </Screen>
  )
}

function ClientSummary({ client, onCall }: { client: ClientDetail; onCall: () => void }) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($summaryCard)}>
      <View style={$identityRow}>
        <View style={$avatar}>
          <Text weight="medium" style={$avatarText}>
            {getInitials(client.fullName)}
          </Text>
        </View>
        <View style={$identityCopy}>
          <Text weight="bold" style={themed($clientName)} numberOfLines={1}>
            {client.fullName}
          </Text>
          <View style={$badgesRow}>
            <View style={$roleBadge}>
              <Text weight="medium" style={$roleBadgeText}>
                {client.membershipLabel}
              </Text>
            </View>
            <View style={client.isActive ? $activeBadge : $inactiveBadge}>
              <Text weight="medium" style={client.isActive ? $activeText : $inactiveText}>
                {client.isActive ? "Activo" : "Inactivo"}
              </Text>
            </View>
          </View>
        </View>
        <View style={themed($groupBlock)}>
          <Text style={$summaryLabel} numberOfLines={1}>
            {client.credit.groupName}
          </Text>
          <Text style={$summaryCredit} numberOfLines={1}>
            Crédito <Text style={$summaryCreditNumber}>{client.credit.creditNumber}</Text>
          </Text>
        </View>
      </View>

      <View style={themed($contactRow)}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Llamar a ${client.fullName}`}
          onPress={onCall}
          style={({ pressed }) => [$contactItem, pressed && $pressed]}
        >
          <RoundIcon icon={Phone} />
          <View style={$contactCopy}>
            <Text style={$detailLabel}>Teléfono</Text>
            <Text weight="medium" style={themed($detailValue)} numberOfLines={1}>
              {client.phone ?? "No registrado"}
            </Text>
          </View>
        </Pressable>
        <View style={$contactDivider} />
        <View style={$contactItem}>
          <RoundIcon icon={IdCard} />
          <View style={$contactCopy}>
            <Text style={$detailLabel}>Identidad</Text>
            <Text weight="medium" style={themed($detailValue)} numberOfLines={1}>
              {client.identification ?? "No registrada"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}

function PersonalInformation({ client }: { client: ClientDetail }) {
  return (
    <SectionCard title="Información personal">
      <InformationRow icon={MapPin} label="Dirección" value={client.address ?? "No registrada"} />
      <InformationRow icon={Building2} label="Ciudad" value="No registrada" />
      <InformationRow icon={ClipboardList} label="Referencia" value="No registrada" />
      <InformationRow
        icon={CalendarDays}
        label="Fecha de ingreso"
        value={formatDate(client.joinedAt)}
        isLast
      />
    </SectionCard>
  )
}

function CreditSummary({ client, onPress }: { client: ClientDetail; onPress: () => void }) {
  const { themed } = useAppTheme()
  const { credit } = client
  return (
    <SectionCard
      title="Crédito asociado"
      action={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Ver crédito ${credit.creditNumber}`}
          onPress={onPress}
          style={({ pressed }) => [$sectionAction, pressed && $pressed]}
        >
          <Text weight="medium" style={$sectionActionText}>
            Ver crédito
          </Text>
          <ChevronRight color="#53678F" size={22} />
        </Pressable>
      }
    >
      <View style={$creditMetrics}>
        <CreditMetric label="Crédito" value={credit.creditNumber} />
        <CreditMetric label="Grupo" value={credit.groupName} bordered />
        <CreditMetric
          label="Monto asociado"
          value={currency.format(credit.originalAmount)}
          bordered
        />
        <View style={$statusMetric}>
          <Text style={$metricLabel}>Estado del crédito</Text>
          <View style={[$statusBadge, statusBadgeStyle(credit.status)]}>
            <Text weight="medium" style={statusTextStyle(credit.status)}>
              {statusLabels[credit.status]}
            </Text>
          </View>
        </View>
      </View>
      <View style={themed($creditBottomRow)}>
        <View style={$nextPayment}>
          <CalendarDays color="#53678F" size={20} />
          <View>
            <Text style={$metricLabel}>Próximo pago</Text>
            <Text weight="medium" style={themed($metricValue)}>
              {formatDate(credit.nextPaymentDate)}
            </Text>
          </View>
        </View>
        <View style={$balanceMetric}>
          <Text style={$metricLabel}>Saldo pendiente</Text>
          <Text weight="medium" style={themed($metricValue)}>
            {currency.format(credit.outstandingBalance)}
          </Text>
        </View>
      </View>
    </SectionCard>
  )
}

function RecentActivity({ activities }: { activities: CreditActivity[] }) {
  const { themed } = useAppTheme()
  return (
    <SectionCard title="Historial reciente">
      {activities.length ? (
        activities.map((activity, index) => {
          const isPayment = activity.type === "PAYMENT"
          const Icon = isPayment ? CircleDollarSign : ClipboardList
          const title = isPayment
            ? "Pago registrado"
            : activity.status === "completed"
              ? "Visita realizada"
              : activity.status === "rescheduled"
                ? "Visita reprogramada"
                : activity.status === "cancelled"
                  ? "Visita cancelada"
                  : "Visita programada"
          return (
            <View
              key={`${activity.type}-${activity.id}`}
              style={[$activityRow, index < activities.length - 1 && themed($rowBorder)]}
            >
              <RoundIcon icon={Icon} blue={!isPayment} small />
              <Text weight="medium" style={themed($activityTitle)} numberOfLines={1}>
                {title}
              </Text>
              <View style={$activityDate}>
                <CalendarDays color="#53678F" size={17} />
                <Text style={$activityDateText}>{formatDate(activity.occurredAt)}</Text>
              </View>
              <Text
                weight="medium"
                style={isPayment ? $paymentAmount : $activityNote}
                numberOfLines={1}
              >
                {isPayment
                  ? `+${currency.format(activity.amount)}`
                  : activity.notes || "Sin novedad"}
              </Text>
            </View>
          )
        })
      ) : (
        <Text style={themed($emptySection)}>Aún no hay actividad registrada.</Text>
      )}
    </SectionCard>
  )
}

function SectionCard({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($sectionCard)}>
      <View style={$sectionHeading}>
        <Text weight="bold" style={themed($sectionTitle)}>
          {title}
        </Text>
        {action}
      </View>
      {children}
    </View>
  )
}

function InformationRow({
  icon,
  label,
  value,
  isLast = false,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  label: string
  value: string
  isLast?: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={[$informationRow, !isLast && themed($rowBorder)]}>
      <RoundIcon icon={icon} small />
      <Text weight="medium" style={themed($informationLabel)}>
        {label}
      </Text>
      <Text style={$informationValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  )
}

function RoundIcon({
  icon: Icon,
  blue = false,
  small = false,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  blue?: boolean
  small?: boolean
}) {
  return (
    <View style={[$roundIcon, small && $smallRoundIcon, blue && $blueRoundIcon]}>
      <Icon color={blue ? "#0967ED" : "#08A6AC"} size={small ? 20 : 23} />
    </View>
  )
}

function CreditMetric({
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
    <View style={[$creditMetric, bordered && $borderedMetric]}>
      <Text style={$metricLabel}>{label}</Text>
      <Text weight="medium" style={themed($metricValue)} numberOfLines={1}>
        {value}
      </Text>
    </View>
  )
}

function statusBadgeStyle(status: CreditListStatus): ViewStyle {
  if (status === "ATRASADO") return { backgroundColor: "#FEE5E5" }
  if (status === "POR_VENCER") return { backgroundColor: "#FFF2D9" }
  return { backgroundColor: "#E3F8EA" }
}

function statusTextStyle(status: CreditListStatus): TextStyle {
  if (status === "ATRASADO") return { color: "#E9343B", fontSize: 12 }
  if (status === "POR_VENCER") return { color: "#F59E0B", fontSize: 12 }
  return { color: "#16A34A", fontSize: 12 }
}

const $screen: ViewStyle = { flexGrow: 1 }
const $header: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  height: 238,
  paddingHorizontal: spacing.lg,
  paddingTop: spacing.md,
  backgroundColor: "#0756C9",
})
const $headerActions: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
}
const $title: TextStyle = { marginTop: 27, color: "#FFFFFF", fontSize: 29, lineHeight: 36 }
const $subtitle: TextStyle = { color: "#FFFFFF", fontSize: 17, lineHeight: 25, opacity: 0.92 }
const $body: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  marginTop: -24,
  paddingHorizontal: 16,
  paddingBottom: 20,
  borderTopLeftRadius: 26,
  borderTopRightRadius: 26,
  backgroundColor: colors.background,
})
const $summaryCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  marginTop: -40,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.09,
  shadowRadius: 12,
  elevation: 4,
})
const $identityRow: ViewStyle = {
  minHeight: 91,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 14,
}
const $avatar: ViewStyle = {
  width: 54,
  height: 54,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 27,
  backgroundColor: "#E6F7F7",
}
const $avatarText: TextStyle = { color: "#07988C", fontSize: 20 }
const $identityCopy: ViewStyle = { flex: 1, minWidth: 0, paddingLeft: 12 }
const $clientName: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 20,
  lineHeight: 25,
})
const $badgesRow: ViewStyle = { flexDirection: "row", gap: 7, marginTop: 4 }
const $roleBadge: ViewStyle = {
  paddingHorizontal: 9,
  paddingVertical: 3,
  borderRadius: 10,
  backgroundColor: "#E5EEFF",
}
const $roleBadgeText: TextStyle = { color: "#2458B8", fontSize: 12 }
const $activeBadge: ViewStyle = {
  paddingHorizontal: 9,
  paddingVertical: 3,
  borderRadius: 10,
  backgroundColor: "#E3F8EA",
}
const $inactiveBadge: ViewStyle = { ...$activeBadge, backgroundColor: "#F1F5F9" }
const $activeText: TextStyle = { color: "#16A34A", fontSize: 12 }
const $inactiveText: TextStyle = { color: "#64748B", fontSize: 12 }
const $groupBlock: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: "37%",
  minWidth: 0,
  paddingLeft: 14,
  borderLeftWidth: 1,
  borderLeftColor: colors.separator,
})
const $summaryLabel: TextStyle = { color: "#263461", fontSize: 14 }
const $summaryCredit: TextStyle = { marginTop: 5, color: "#53678F", fontSize: 14 }
const $summaryCreditNumber: TextStyle = { color: "#0967ED" }
const $contactRow: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 70,
  flexDirection: "row",
  alignItems: "center",
  marginHorizontal: 14,
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $contactItem: ViewStyle = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center" }
const $contactDivider: ViewStyle = {
  width: 1,
  height: 38,
  marginHorizontal: 11,
  backgroundColor: "#E2E8F0",
}
const $contactCopy: ViewStyle = { flex: 1, minWidth: 0, marginLeft: 10 }
const $detailLabel: TextStyle = { color: "#53678F", fontSize: 12 }
const $detailValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 14,
})
const $roundIcon: ViewStyle = {
  width: 39,
  height: 39,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 20,
  backgroundColor: "#E6F7F7",
}
const $smallRoundIcon: ViewStyle = { width: 35, height: 35, borderRadius: 18 }
const $blueRoundIcon: ViewStyle = { backgroundColor: "#EAF1FF" }
const $sectionCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  marginTop: 12,
  paddingHorizontal: 14,
  paddingTop: 11,
  paddingBottom: 5,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 9,
  elevation: 2,
})
const $sectionHeading: ViewStyle = {
  minHeight: 29,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
}
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 18,
  lineHeight: 24,
})
const $sectionAction: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 5 }
const $sectionActionText: TextStyle = { color: "#079A94", fontSize: 14 }
const $informationRow: ViewStyle = { minHeight: 48, flexDirection: "row", alignItems: "center" }
const $rowBorder: ThemedStyle<ViewStyle> = ({ colors }) => ({
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $informationLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  width: 105,
  marginLeft: 10,
  color: colors.palette.neutral800,
  fontSize: 13,
})
const $informationValue: TextStyle = { flex: 1, color: "#53678F", fontSize: 13 }
const $creditMetrics: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  paddingVertical: 10,
}
const $creditMetric: ViewStyle = { flex: 1, minWidth: 0, paddingHorizontal: 7 }
const $borderedMetric: ViewStyle = { borderLeftWidth: 1, borderLeftColor: "#E2E8F0" }
const $statusMetric: ViewStyle = { flex: 1, minWidth: 0, paddingLeft: 7 }
const $metricLabel: TextStyle = { color: "#53678F", fontSize: 11, lineHeight: 16 }
const $metricValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 2,
  color: colors.palette.neutral800,
  fontSize: 13,
})
const $statusBadge: ViewStyle = {
  alignSelf: "flex-start",
  marginTop: 2,
  paddingHorizontal: 8,
  paddingVertical: 2,
  borderRadius: 10,
}
const $creditBottomRow: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 60,
  flexDirection: "row",
  alignItems: "center",
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $nextPayment: ViewStyle = { flex: 1.35, flexDirection: "row", alignItems: "center", gap: 10 }
const $balanceMetric: ViewStyle = {
  flex: 1,
  paddingLeft: 17,
  borderLeftWidth: 1,
  borderLeftColor: "#E2E8F0",
}
const $activityRow: ViewStyle = { minHeight: 49, flexDirection: "row", alignItems: "center" }
const $activityTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  minWidth: 78,
  marginLeft: 8,
  color: colors.palette.neutral800,
  fontSize: 12,
})
const $activityDate: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 4 }
const $activityDateText: TextStyle = { color: "#53678F", fontSize: 10 }
const $paymentAmount: TextStyle = {
  width: 71,
  marginLeft: 5,
  color: "#08A66C",
  fontSize: 12,
  textAlign: "right",
}
const $activityNote: TextStyle = {
  width: 78,
  marginLeft: 5,
  color: "#53678F",
  fontSize: 10,
  textAlign: "right",
}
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
