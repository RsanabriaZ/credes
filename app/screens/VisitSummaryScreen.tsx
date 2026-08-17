import { ComponentType, useState } from "react"
import { ActivityIndicator, Alert, Pressable, TextStyle, View, ViewStyle } from "react-native"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Coins,
  CreditCard,
  DollarSign,
  FileText,
  MapPin,
  MessageCircleMore,
  Paperclip,
  UsersRound,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useAgendaVisit } from "@/hooks/useAgendaVisit"
import { usePaymentDetail } from "@/hooks/usePaymentDetail"
import type { AgendaStackParamList } from "@/navigators/navigationTypes"
import { finalizeAgendaVisit } from "@/repositories/agendaRepository"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { VisitResult } from "@/types/agenda"
import type { PaymentMethod } from "@/types/collections"

type Props = NativeStackScreenProps<AgendaStackParamList, "VisitSummary">

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

const RESULT_LABELS: Record<VisitResult, string> = {
  REALIZADA: "Realizada",
  REPROGRAMADA: "Reprogramada",
  NO_REALIZADA: "No realizada",
  NO_APLICA: "No aplica",
}

const METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Efectivo",
  transfer: "Transferencia",
  check: "Cheque",
}

function formatDate(value: string | null) {
  if (!value) return "Sin fecha"
  return new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  })
    .format(new Date(`${value}T12:00:00Z`))
    .replaceAll(" de ", " ")
    .replace(".", "")
}

function formatTime(value: string | null) {
  if (!value) return "Sin hora"
  const [rawHour = "0", minute = "00"] = value.split(":")
  const hour = Number(rawHour)
  return `${String(hour % 12 || 12).padStart(2, "0")}:${minute} ${hour >= 12 ? "p. m." : "a. m."}`
}

export function VisitSummaryScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const visit = useAgendaVisit(route.params.agendaId)
  const payment = usePaymentDetail(route.params.paymentId)
  const [isSaving, setIsSaving] = useState(false)

  const finish = async () => {
    setIsSaving(true)
    try {
      await finalizeAgendaVisit(route.params.agendaId, route.params.visitResult)
      Alert.alert("Visita guardada", "La gestión se registró correctamente.", [
        { text: "Aceptar", onPress: () => navigation.popTo("AgendaList") },
      ])
    } catch (reason) {
      Alert.alert(
        "No se pudo guardar",
        reason instanceof Error ? reason.message : "Intenta nuevamente.",
      )
    } finally {
      setIsSaving(false)
    }
  }

  const isLoading = (visit.isLoading && !visit.data) || (payment.isLoading && !payment.data)
  const loadError = (!visit.data && visit.error) || (!payment.data && payment.error)

  return (
    <Screen
      preset="scroll"
      safeAreaEdges={["top", "bottom"]}
      backgroundColor="#F8FAFC"
      contentContainerStyle={$screen}
      ScrollViewProps={{ showsVerticalScrollIndicator: false }}
    >
      <View style={themed($header)}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Volver al cobro"
          hitSlop={12}
          onPress={navigation.goBack}
        >
          <ArrowLeft color={theme.colors.text} size={29} />
        </Pressable>
        <Text weight="bold" style={themed($headerTitle)}>
          Resumen
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Finalizar y guardar visita"
          disabled={!visit.data || !payment.data || isSaving}
          hitSlop={10}
          onPress={() => void finish()}
        >
          {isSaving ? (
            <ActivityIndicator color="#1261DE" />
          ) : (
            <Text weight="semiBold" style={$saveText}>
              Guardar
            </Text>
          )}
        </Pressable>
      </View>

      <FlowStepper />

      {isLoading ? (
        <View style={$state}>
          <ActivityIndicator size="large" color={theme.colors.tint} />
          <Text style={themed($stateText)}>Preparando resumen...</Text>
        </View>
      ) : loadError ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void visit.retry()
            void payment.retry()
          }}
          style={$state}
        >
          <Text weight="bold" style={themed($stateTitle)}>
            No pudimos cargar el resumen
          </Text>
          <Text style={themed($stateText)}>{loadError}</Text>
          <Text weight="medium" style={$retryText}>
            Toca para reintentar
          </Text>
        </Pressable>
      ) : visit.data && payment.data ? (
        <View style={$content}>
          <CreditSummary
            clientName={visit.data.clientName}
            creditNumber={visit.data.creditNumber}
            isActive={visit.data.isActive}
            nextInstallmentAmount={visit.data.nextInstallmentAmount}
            nextInstallmentDate={visit.data.nextInstallmentDate}
            outstandingBalance={visit.data.outstandingBalance}
            pendingInstallments={visit.data.pendingInstallments}
          />

          <SummaryCard title="Resumen de la visita">
            <SummaryRow
              icon={CalendarDays}
              label="Fecha"
              value={formatDate(visit.data.scheduledDate)}
            />
            <SummaryRow icon={Clock3} label="Hora" value={formatTime(visit.data.scheduledTime)} />
            <SummaryRow icon={MapPin} label="Ubicación" value={visit.data.address} />
            <SummaryRow
              icon={CheckCircle2}
              label="Resultado"
              value={RESULT_LABELS[route.params.visitResult]}
              badge
              isLast
            />
          </SummaryCard>

          <SummaryCard title="Resumen del cobro">
            <SummaryRow
              icon={DollarSign}
              label="Monto recibido"
              value={currency.format(payment.data.amount)}
            />
            <SummaryRow
              icon={CreditCard}
              label="Método de pago"
              value={METHOD_LABELS[payment.data.paymentMethod]}
            />
            <SummaryRow
              icon={CalendarDays}
              label="Fecha de pago"
              value={formatDate(payment.data.paymentDate)}
            />
            <SummaryRow
              icon={Clock3}
              label="Hora de pago"
              value={formatTime(payment.data.paymentTime)}
            />
            <SummaryRow
              icon={FileText}
              label="Referencia / comprobante"
              value={payment.data.reference || "Sin referencia"}
              isLast
            />
          </SummaryCard>

          <SummaryCard title="Aplicación del pago">
            <SummaryRow
              icon={Coins}
              label="Cuota actual"
              value={currency.format(payment.data.amount)}
            />
            <SummaryRow icon={AlertTriangle} label="Mora / saldo vencido" value="—" />
            <SummaryRow
              icon={DollarSign}
              label="Total aplicado"
              value={currency.format(payment.data.amount)}
              accent
              isLast
            />
          </SummaryCard>

          <View style={themed($noteCard)}>
            <MessageCircleMore color="#079E9A" size={22} />
            <View style={$noteCopy}>
              <Text weight="bold" style={themed($noteTitle)}>
                Observaciones
              </Text>
              <Text style={themed($noteText)}>
                {[visit.data.notes, payment.data.notes].filter(Boolean).join(" · ") ||
                  "Sin observaciones"}
              </Text>
            </View>
          </View>

          <View style={themed($receiptCard)}>
            <View style={$receiptIcon}>
              <Paperclip color="#536A98" size={25} />
            </View>
            <View style={$receiptCopy}>
              <Text weight="bold" style={themed($receiptTitle)}>
                Comprobante
              </Text>
              <Text style={themed($receiptText)}>Sin comprobante adjunto</Text>
            </View>
          </View>
        </View>
      ) : null}
    </Screen>
  )
}

function FlowStepper() {
  const steps = ["Cliente", "Visita", "Cobro", "Resumen"]
  return (
    <View style={$stepper}>
      <View style={$activeLine} />
      {steps.map((step, index) => (
        <View key={step} style={$step}>
          <View style={$activeStepCircle}>
            {index < 3 ? (
              <Check color="#FFFFFF" size={16} strokeWidth={3} />
            ) : (
              <Text style={$activeStepNumber}>4</Text>
            )}
          </View>
          <Text style={$activeStepLabel}>{step}</Text>
        </View>
      ))}
    </View>
  )
}

function CreditSummary({
  clientName,
  creditNumber,
  isActive,
  nextInstallmentAmount,
  nextInstallmentDate,
  outstandingBalance,
  pendingInstallments,
}: {
  clientName: string
  creditNumber: string
  isActive: boolean
  nextInstallmentAmount: number | null
  nextInstallmentDate: string | null
  outstandingBalance: number
  pendingInstallments: number
}) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($creditCard)}>
      <View style={$creditHeader}>
        <View style={$clientIcon}>
          <UsersRound color="#FFFFFF" size={28} />
        </View>
        <View style={$clientCopy}>
          <Text weight="bold" style={themed($clientName)} numberOfLines={1}>
            {clientName}
          </Text>
          <Text style={$creditNumber}>Crédito #{creditNumber}</Text>
        </View>
        <View style={[$activeBadge, !isActive && $inactiveBadge]}>
          <Text style={[$activeText, !isActive && $inactiveText]}>
            {isActive ? "Activo" : "Inactivo"}
          </Text>
        </View>
      </View>
      <View style={themed($creditMetrics)}>
        <View style={$creditMetric}>
          <Text style={$creditMetricLabel}>Próxima cuota</Text>
          <Text weight="bold" style={themed($creditMetricValue)}>
            {nextInstallmentAmount === null ? "—" : currency.format(nextInstallmentAmount)}
          </Text>
          <Text style={$creditMetricCaption}>{formatDate(nextInstallmentDate)}</Text>
        </View>
        <View style={themed($verticalDivider)} />
        <View style={$creditMetric}>
          <Text style={$creditMetricLabel}>Saldo pendiente</Text>
          <Text weight="bold" style={themed($creditMetricValue)}>
            {currency.format(outstandingBalance)}
          </Text>
          <Text style={$creditMetricCaption}>
            {pendingInstallments} {pendingInstallments === 1 ? "cuota" : "cuotas"}
          </Text>
        </View>
      </View>
    </View>
  )
}

function SummaryCard({ title, children }: { title: string; children: React.ReactNode }) {
  const { themed } = useAppTheme()
  return (
    <View style={themed($summaryCard)}>
      <Text weight="bold" style={themed($summaryTitle)}>
        {title}
      </Text>
      {children}
    </View>
  )
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  badge = false,
  accent = false,
  isLast = false,
}: {
  icon: ComponentType<{ color?: string; size?: number }>
  label: string
  value: string
  badge?: boolean
  accent?: boolean
  isLast?: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={[themed($summaryRow), !isLast && themed($rowBorder)]}>
      <Icon color="#079E9A" size={18} />
      <Text style={themed($rowLabel)}>{label}</Text>
      <View style={badge && $resultBadge}>
        <Text
          weight={accent ? "bold" : "medium"}
          style={[themed($rowValue), (accent || badge) && $accentText]}
          numberOfLines={2}
        >
          {value}
        </Text>
      </View>
    </View>
  )
}

const $screen: ViewStyle = { flexGrow: 1 }
const $header: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 60,
  paddingHorizontal: 18,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: colors.background,
})
const $headerTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 19 })
const $saveText: TextStyle = { minWidth: 58, color: "#1261DE", fontSize: 16, textAlign: "right" }
const $stepper: ViewStyle = {
  height: 72,
  paddingHorizontal: 18,
  flexDirection: "row",
  justifyContent: "space-between",
}
const $activeLine: ViewStyle = {
  position: "absolute",
  top: 14,
  left: "12.5%",
  right: "12.5%",
  height: 2,
  backgroundColor: "#079E9A",
}
const $step: ViewStyle = { width: "22%", alignItems: "center" }
const $activeStepCircle: ViewStyle = {
  width: 27,
  height: 27,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 14,
  backgroundColor: "#079E9A",
}
const $activeStepNumber: TextStyle = { color: "#FFFFFF", fontSize: 13 }
const $activeStepLabel: TextStyle = { marginTop: 5, color: "#076F70", fontSize: 11 }
const $content: ViewStyle = { paddingHorizontal: 10, paddingBottom: 24, gap: 8 }
const $state: ViewStyle = {
  minHeight: 300,
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  padding: 24,
}
const $stateTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 18 })
const $stateText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  textAlign: "center",
})
const $retryText: TextStyle = { color: "#079E9A" }
const $creditCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  overflow: "hidden",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 13,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#1B3558",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 2,
})
const $creditHeader: ViewStyle = {
  minHeight: 68,
  paddingHorizontal: 15,
  flexDirection: "row",
  alignItems: "center",
}
const $clientIcon: ViewStyle = {
  width: 50,
  height: 50,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 25,
  backgroundColor: "#5B91F5",
}
const $clientCopy: ViewStyle = { flex: 1, paddingHorizontal: 12 }
const $clientName: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 17 })
const $creditNumber: TextStyle = { color: "#64748B", fontSize: 13 }
const $activeBadge: ViewStyle = {
  paddingHorizontal: 11,
  paddingVertical: 3,
  borderRadius: 12,
  backgroundColor: "#DDF6DF",
}
const $activeText: TextStyle = { color: "#258437", fontSize: 11 }
const $inactiveBadge: ViewStyle = { backgroundColor: "#F1F5F9" }
const $inactiveText: TextStyle = { color: "#64748B" }
const $creditMetrics: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 59,
  paddingVertical: 8,
  flexDirection: "row",
  borderTopWidth: 1,
  borderTopColor: colors.separator,
})
const $creditMetric: ViewStyle = { flex: 1, alignItems: "center", justifyContent: "center" }
const $creditMetricLabel: TextStyle = { color: "#64748B", fontSize: 11 }
const $creditMetricValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
  fontSize: 16,
})
const $creditMetricCaption: TextStyle = { color: "#27364E", fontSize: 10 }
const $verticalDivider: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: 1,
  backgroundColor: colors.separator,
})
const $summaryCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  paddingHorizontal: 18,
  paddingTop: 10,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 13,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#1B3558",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.04,
  shadowRadius: 6,
  elevation: 1,
})
const $summaryTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginBottom: 2,
  color: colors.text,
  fontSize: 15,
})
const $summaryRow: ThemedStyle<ViewStyle> = () => ({
  minHeight: 34,
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
})
const $rowBorder: ThemedStyle<ViewStyle> = ({ colors }) => ({
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $rowLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.text,
  fontSize: 12,
})
const $rowValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  maxWidth: 245,
  color: colors.text,
  fontSize: 12,
  textAlign: "right",
})
const $resultBadge: ViewStyle = {
  paddingHorizontal: 10,
  paddingVertical: 3,
  borderRadius: 12,
  backgroundColor: "#DDF6DF",
}
const $accentText: TextStyle = { color: "#078F8B" }
const $noteCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 69,
  padding: 14,
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 12,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 13,
  backgroundColor: colors.palette.neutral100,
})
const $noteCopy: ViewStyle = { flex: 1 }
const $noteTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 14 })
const $noteText: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 2,
  color: colors.textDim,
  fontSize: 12,
  lineHeight: 17,
})
const $receiptCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 66,
  padding: 12,
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 13,
  backgroundColor: colors.palette.neutral100,
})
const $receiptIcon: ViewStyle = {
  width: 40,
  height: 40,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 9,
  backgroundColor: "#EEF3FA",
}
const $receiptCopy: ViewStyle = { flex: 1 }
const $receiptTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 14 })
const $receiptText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  fontSize: 12,
})
