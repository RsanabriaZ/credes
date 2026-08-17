import { ComponentType, useEffect, useMemo, useRef, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  TextStyle,
  View,
  ViewStyle,
} from "react-native"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import {
  ArrowLeft,
  Banknote,
  CalendarDays,
  Camera,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock3,
  Repeat2,
  UsersRound,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { useAgendaVisit } from "@/hooks/useAgendaVisit"
import { useCollection } from "@/hooks/useCollection"
import type { AgendaStackParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import type { PaymentMethod } from "@/types/collections"

type Props = NativeStackScreenProps<AgendaStackParamList, "Collection">
type EditableField = "date" | "time" | null

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

const PAYMENT_METHODS: Array<{
  icon: ComponentType<{ color?: string; size?: number }>
  label: string
  value: PaymentMethod
}> = [
  { value: "cash", label: "Efectivo", icon: Banknote },
  { value: "transfer", label: "Transferencia", icon: Repeat2 },
  { value: "check", label: "Cheque", icon: CheckSquare },
]

function getNowInElSalvador() {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
    minute: "2-digit",
    month: "2-digit",
    timeZone: "America/El_Salvador",
    year: "numeric",
  }).formatToParts(new Date())
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? ""
  return {
    date: `${part("year")}-${part("month")}-${part("day")}`,
    time: `${part("hour")}:${part("minute")}`,
  }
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

function formatTime(value: string) {
  const [rawHour = "0", minute = "00"] = value.split(":")
  const hour = Number(rawHour)
  return `${String(hour % 12 || 12).padStart(2, "0")}:${minute} ${hour >= 12 ? "p. m." : "a. m."}`
}

function parseAmount(value: string) {
  const normalized = value.replace(",", ".").replace(/[^\d.]/g, "")
  const [integer = "", ...decimals] = normalized.split(".")
  return decimals.length ? `${integer}.${decimals.join("").slice(0, 2)}` : integer
}

export function CollectionScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const visit = useAgendaVisit(route.params.agendaId)
  const collection = useCollection(route.params.agendaId, visit.data?.creditId)
  const now = useMemo(getNowInElSalvador, [])
  const [amount, setAmount] = useState("")
  const [method, setMethod] = useState<PaymentMethod>("cash")
  const [paymentDate, setPaymentDate] = useState(now.date)
  const [paymentTime, setPaymentTime] = useState(now.time)
  const [reference, setReference] = useState("")
  const [notes, setNotes] = useState("")
  const [editing, setEditing] = useState<EditableField>(null)
  const hasInitializedForm = useRef(false)

  useEffect(() => {
    if (collection.isLoading || hasInitializedForm.current) return

    if (collection.data) {
      setAmount(collection.data.amount.toFixed(2))
      setMethod(collection.data.paymentMethod)
      setPaymentDate(collection.data.paymentDate)
      setPaymentTime(collection.data.paymentTime)
      setReference(collection.data.reference)
      setNotes(collection.data.notes)
      hasInitializedForm.current = true
    } else if (visit.data) {
      if (visit.data.nextInstallmentAmount) {
        setAmount(visit.data.nextInstallmentAmount.toFixed(2))
      }
      hasInitializedForm.current = true
    }
  }, [collection.data, collection.isLoading, visit.data])

  const numericAmount = Number(amount || 0)

  const save = async (showConfirmation = true) => {
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      Alert.alert("Monto requerido", "Ingresa un monto recibido mayor que cero.")
      return null
    }
    if (visit.data && numericAmount > visit.data.outstandingBalance) {
      Alert.alert(
        "Monto mayor al saldo",
        "El monto recibido no puede superar el saldo pendiente del crédito.",
      )
      return null
    }

    const paymentId = await collection.save({
      amount: numericAmount,
      paymentDate,
      paymentTime,
      paymentMethod: method,
      reference,
      notes,
    })
    if (paymentId && showConfirmation) {
      Alert.alert(
        collection.paymentId ? "Cobro actualizado" : "Cobro guardado",
        "La información del pago se guardó correctamente.",
      )
    }
    return paymentId
  }

  const continueFlow = async () => {
    const paymentId = await save(false)
    if (!paymentId) return
    navigation.navigate("VisitSummary", {
      agendaId: route.params.agendaId,
      paymentId,
      visitResult: route.params.visitResult,
    })
  }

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
          accessibilityLabel="Volver a la visita"
          hitSlop={12}
          onPress={navigation.goBack}
        >
          <ArrowLeft color={theme.colors.text} size={29} />
        </Pressable>
        <Text weight="bold" style={themed($headerTitle)}>
          Cobro
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guardar cobro"
          disabled={!visit.data || collection.isLoading || collection.isSaving}
          hitSlop={10}
          onPress={() => void save()}
        >
          {collection.isSaving ? (
            <ActivityIndicator color="#0AAE9F" />
          ) : (
            <Text weight="semiBold" style={$saveText}>
              Guardar
            </Text>
          )}
        </Pressable>
      </View>

      <FlowStepper />

      {(visit.isLoading && !visit.data) || collection.isLoading ? (
        <View style={$state}>
          <ActivityIndicator size="large" color={theme.colors.tint} />
          <Text style={themed($stateText)}>Cargando información del cobro...</Text>
        </View>
      ) : (visit.error && !visit.data) || collection.loadError ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void visit.retry()
            void collection.retry()
          }}
          style={$state}
        >
          <Text weight="bold" style={themed($stateTitle)}>
            No pudimos cargar el cobro
          </Text>
          <Text style={themed($stateText)}>{visit.error || collection.loadError}</Text>
          <Text weight="medium" style={$retryText}>
            Toca para reintentar
          </Text>
        </Pressable>
      ) : visit.data ? (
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

          {!!collection.error && (
            <View style={$inlineError}>
              <Text style={$inlineErrorText}>{collection.error}</Text>
            </View>
          )}

          <Text weight="bold" style={themed($sectionTitle)}>
            Información del cobro
          </Text>
          <View style={themed($formCard)}>
            <Text style={$fieldLabel}>Monto recibido</Text>
            <View style={themed($amountWrapper)}>
              <Text weight="bold" style={themed($currencySymbol)}>
                $
              </Text>
              <TextField
                accessibilityLabel="Monto recibido"
                containerStyle={$amountFieldContainer}
                inputWrapperStyle={$borderlessField}
                keyboardType="decimal-pad"
                onChangeText={(value) => setAmount(parseAmount(value))}
                placeholder="0.00"
                style={$amountInput}
                value={amount}
              />
            </View>

            <Text style={[$fieldLabel, $methodLabel]}>Método de pago</Text>
            <View style={$methods}>
              {PAYMENT_METHODS.map((item) => {
                const selected = method === item.value
                const MethodIcon = item.icon
                return (
                  <Pressable
                    key={item.value}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    onPress={() => setMethod(item.value)}
                    style={({ pressed }) => [
                      themed($methodButton),
                      selected && $selectedMethod,
                      pressed && $pressed,
                    ]}
                  >
                    <MethodIcon color={selected ? "#08A99F" : "#52617A"} size={21} />
                    <Text style={themed($methodText)} numberOfLines={1}>
                      {item.label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>

            <View style={$dateTimeRow}>
              <CompactField
                icon={CalendarDays}
                label="Fecha de pago"
                value={formatDate(paymentDate)}
                onPress={() => setEditing("date")}
              />
              <CompactField
                icon={Clock3}
                label="Hora de pago"
                value={formatTime(paymentTime)}
                onPress={() => setEditing("time")}
              />
            </View>

            <TextField
              accessibilityLabel="Referencia o comprobante"
              containerStyle={$referenceContainer}
              inputWrapperStyle={themed($referenceWrapper)}
              label="Referencia / comprobante (opcional)"
              LabelTextProps={{ style: $fieldLabel }}
              onChangeText={setReference}
              placeholder="Opcional"
              style={$referenceInput}
              value={reference}
            />
          </View>

          <Text weight="bold" style={themed($sectionTitle)}>
            Aplicación del pago
          </Text>
          <View style={themed($applicationCard)}>
            <ApplicationMetric label="Cuota actual" value={currency.format(numericAmount)} accent />
            <View style={themed($metricDivider)} />
            <ApplicationMetric label="Mora / saldo vencido" value="—" />
            <View style={themed($metricDivider)} />
            <ApplicationMetric
              label="Total aplicado"
              value={currency.format(numericAmount)}
              accent
            />
          </View>

          <Text weight="bold" style={themed($sectionTitle)}>
            Comprobante <Text style={$optional}>(opcional)</Text>
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              Alert.alert(
                "Foto del comprobante",
                "La carga de fotografías se conectará cuando esté disponible el almacenamiento de comprobantes.",
              )
            }
            style={({ pressed }) => [themed($photoButton), pressed && $pressed]}
          >
            <View style={$photoIcon}>
              <Camera color="#0AB4AB" size={25} />
            </View>
            <View style={$photoCopy}>
              <Text weight="bold" style={themed($photoTitle)}>
                Agregar foto del comprobante
              </Text>
              <Text style={$photoSubtitle}>Puedes tomar la foto o seleccionar de la galería</Text>
            </View>
            <ChevronRight color="#42516A" size={21} />
          </Pressable>

          <Text weight="bold" style={themed($sectionTitle)}>
            Observaciones
          </Text>
          <View style={themed($notesWrapper)}>
            <TextField
              accessibilityLabel="Observaciones del cobro"
              containerStyle={$notesFieldContainer}
              inputWrapperStyle={$notesFieldWrapper}
              maxLength={250}
              multiline
              onChangeText={setNotes}
              placeholder="Escribe un comentario del cobro..."
              style={$notesInput}
              textAlignVertical="top"
              value={notes}
            />
            <Text style={$counter}>{notes.length}/250</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            disabled={collection.isSaving}
            onPress={() => void continueFlow()}
            style={({ pressed }) => [
              $continueButton,
              (pressed || collection.isSaving) && $buttonPressed,
            ]}
          >
            {collection.isSaving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text weight="bold" style={$continueText}>
                  Continuar
                </Text>
                <ChevronRight color="#FFFFFF" size={21} />
              </>
            )}
          </Pressable>
        </View>
      ) : null}

      <ValueEditorModal
        field={editing}
        value={editing === "date" ? paymentDate : paymentTime}
        onClose={() => setEditing(null)}
        onSave={(value) => {
          if (editing === "date") setPaymentDate(value)
          if (editing === "time") setPaymentTime(value)
          setEditing(null)
        }}
      />
    </Screen>
  )
}

function FlowStepper() {
  const steps = ["Cliente", "Visita", "Cobro", "Resumen"]
  return (
    <View style={$stepper}>
      <View style={$stepLines}>
        <View style={$activeLine} />
        <View style={$inactiveLine} />
      </View>
      {steps.map((step, index) => {
        const completed = index < 2
        const active = index === 2
        return (
          <View key={step} style={$step}>
            <View style={[$stepCircle, (completed || active) && $activeStepCircle]}>
              {completed ? (
                <Check color="#FFFFFF" size={16} strokeWidth={3} />
              ) : (
                <Text style={[$stepNumber, active && $activeStepNumber]}>{index + 1}</Text>
              )}
            </View>
            <Text style={[$stepLabel, (completed || active) && $activeStepLabel]}>{step}</Text>
          </View>
        )
      })}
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
    <View style={themed($summaryCard)}>
      <View style={$summaryHeader}>
        <View style={$clientIcon}>
          <UsersRound color="#0BB0AA" size={27} />
        </View>
        <View style={$clientCopy}>
          <Text weight="bold" style={themed($clientName)} numberOfLines={1}>
            {clientName}
          </Text>
          <Text style={$creditNumber}>Crédito #{creditNumber}</Text>
        </View>
        <View style={[$activeBadge, !isActive && $inactiveBadge]}>
          <Text weight="medium" style={[$activeText, !isActive && $inactiveText]}>
            {isActive ? "Activo" : "Inactivo"}
          </Text>
        </View>
      </View>
      <View style={themed($summaryMetrics)}>
        <View style={$summaryMetric}>
          <Text style={themed($metricLabel)}>Próxima cuota</Text>
          <Text weight="bold" style={$nextAmount}>
            {nextInstallmentAmount === null ? "—" : currency.format(nextInstallmentAmount)}
          </Text>
          <Text weight="medium" style={themed($metricCaption)}>
            {formatDate(nextInstallmentDate)}
          </Text>
        </View>
        <View style={themed($metricDivider)} />
        <View style={$summaryMetric}>
          <Text style={themed($metricLabel)}>Saldo pendiente</Text>
          <Text weight="bold" style={themed($balance)}>
            {currency.format(outstandingBalance)}
          </Text>
          <Text weight="medium" style={themed($metricCaption)}>
            {pendingInstallments} {pendingInstallments === 1 ? "cuota" : "cuotas"}
          </Text>
        </View>
      </View>
    </View>
  )
}

function CompactField({
  icon: Icon,
  label,
  value,
  onPress,
}: {
  icon: typeof CalendarDays
  label: string
  value: string
  onPress: () => void
}) {
  const { themed } = useAppTheme()
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [themed($compactField), pressed && $pressed]}
    >
      <Text style={$compactLabel}>{label}</Text>
      <View style={$compactValueRow}>
        <Icon color="#0CB4AC" size={20} />
        <Text style={themed($compactValue)} numberOfLines={1}>
          {value}
        </Text>
        <ChevronDown color="#32425F" size={18} />
      </View>
    </Pressable>
  )
}

function ApplicationMetric({
  label,
  value,
  accent = false,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={$applicationMetric}>
      <Text style={$applicationLabel} numberOfLines={1}>
        {label}
      </Text>
      <Text weight="bold" style={[themed($applicationValue), accent && $accentValue]}>
        {value}
      </Text>
    </View>
  )
}

function ValueEditorModal({
  field,
  value,
  onClose,
  onSave,
}: {
  field: EditableField
  value: string
  onClose: () => void
  onSave: (value: string) => void
}) {
  const { themed } = useAppTheme()
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value, field])

  const validateAndSave = () => {
    const isValid =
      field === "date"
        ? /^\d{4}-\d{2}-\d{2}$/.test(draft) && !Number.isNaN(Date.parse(`${draft}T12:00:00Z`))
        : /^([01]\d|2[0-3]):[0-5]\d$/.test(draft)
    if (!isValid) {
      Alert.alert(
        "Formato incorrecto",
        field === "date" ? "Usa el formato AAAA-MM-DD." : "Usa una hora entre 00:00 y 23:59.",
      )
      return
    }
    onSave(draft)
  }

  return (
    <Modal animationType="fade" transparent visible={field !== null} onRequestClose={onClose}>
      <View style={$modalBackdrop}>
        <View style={themed($modalCard)}>
          <Text weight="bold" style={themed($modalTitle)}>
            {field === "date" ? "Fecha de pago" : "Hora de pago"}
          </Text>
          <Text style={$modalHint}>{field === "date" ? "AAAA-MM-DD" : "HH:MM (24 horas)"}</Text>
          <TextField
            autoFocus
            inputWrapperStyle={themed($modalInputWrapper)}
            keyboardType="numbers-and-punctuation"
            onChangeText={setDraft}
            placeholder={field === "date" ? "2026-08-16" : "09:30"}
            style={$modalInput}
            value={draft}
          />
          <View style={$modalActions}>
            <Pressable onPress={onClose} style={$modalButton}>
              <Text weight="medium" style={themed($cancelText)}>
                Cancelar
              </Text>
            </Pressable>
            <Pressable onPress={validateAndSave} style={[$modalButton, $confirmButton]}>
              <Text weight="bold" style={$confirmText}>
                Aceptar
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const $screen: ViewStyle = { flexGrow: 1 }
const $header: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 62,
  paddingHorizontal: 18,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: colors.background,
})
const $headerTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 18 })
const $saveText: TextStyle = { minWidth: 58, color: "#08A99C", fontSize: 15, textAlign: "right" }
const $stepper: ViewStyle = {
  height: 78,
  paddingHorizontal: 18,
  flexDirection: "row",
  justifyContent: "space-between",
}
const $stepLines: ViewStyle = {
  position: "absolute",
  top: 15,
  left: "12.5%",
  right: "12.5%",
  height: 2,
  flexDirection: "row",
}
const $activeLine: ViewStyle = { width: "67%", backgroundColor: "#0DB5AC" }
const $inactiveLine: ViewStyle = { flex: 1, backgroundColor: "#D6DCE5" }
const $step: ViewStyle = { width: "22%", alignItems: "center" }
const $stepCircle: ViewStyle = {
  width: 29,
  height: 29,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 15,
  borderWidth: 2,
  borderColor: "#CDD3DD",
  backgroundColor: "#F8FAFC",
}
const $activeStepCircle: ViewStyle = { borderColor: "#0DB5AC", backgroundColor: "#0DB5AC" }
const $stepNumber: TextStyle = { color: "#8C96A6", fontSize: 13, lineHeight: 17 }
const $activeStepNumber: TextStyle = { color: "#FFFFFF" }
const $stepLabel: TextStyle = { marginTop: 6, color: "#687386", fontSize: 12 }
const $activeStepLabel: TextStyle = { color: "#079F99" }
const $content: ViewStyle = { paddingHorizontal: 18, paddingBottom: 24 }
const $state: ViewStyle = {
  minHeight: 280,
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
const $retryText: TextStyle = { color: "#0AAEA5" }
const $summaryCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  overflow: "hidden",
  borderRadius: 16,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#1B3558",
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.09,
  shadowRadius: 12,
  elevation: 3,
})
const $summaryHeader: ViewStyle = {
  minHeight: 70,
  paddingHorizontal: 16,
  flexDirection: "row",
  alignItems: "center",
}
const $clientIcon: ViewStyle = {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: "#EAF9F7",
  alignItems: "center",
  justifyContent: "center",
}
const $clientCopy: ViewStyle = { flex: 1, paddingHorizontal: 11 }
const $clientName: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 16 })
const $creditNumber: TextStyle = { marginTop: 2, color: "#647087", fontSize: 13 }
const $activeBadge: ViewStyle = {
  paddingHorizontal: 10,
  paddingVertical: 5,
  borderRadius: 7,
  backgroundColor: "#E5F8F3",
}
const $activeText: TextStyle = { color: "#09A095", fontSize: 12 }
const $inactiveBadge: ViewStyle = { backgroundColor: "#F1F5F9" }
const $inactiveText: TextStyle = { color: "#64748B" }
const $summaryMetrics: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 84,
  flexDirection: "row",
  borderTopWidth: 1,
  borderTopColor: colors.separator,
  paddingVertical: 11,
})
const $summaryMetric: ViewStyle = { flex: 1, alignItems: "center", justifyContent: "center" }
const $metricLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.textDim,
  fontSize: 12,
})
const $nextAmount: TextStyle = { marginTop: 1, color: "#08AA9F", fontSize: 19 }
const $balance: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 1,
  color: colors.text,
  fontSize: 19,
})
const $metricCaption: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 1,
  color: colors.text,
  fontSize: 12,
})
const $metricDivider: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: 1,
  backgroundColor: colors.separator,
})
const $inlineError: ViewStyle = {
  marginTop: 10,
  padding: 10,
  borderRadius: 8,
  backgroundColor: "#FEE2E2",
}
const $inlineErrorText: TextStyle = { color: "#991B1B", fontSize: 12 }
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 16,
  marginBottom: 7,
  color: colors.text,
  fontSize: 14,
})
const $formCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  padding: 14,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 14,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#1B3558",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.04,
  shadowRadius: 8,
  elevation: 1,
})
const $fieldLabel: TextStyle = { color: "#334155", fontSize: 11, lineHeight: 15 }
const $amountWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 46,
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#AAB8CD",
  borderRadius: 7,
  backgroundColor: colors.palette.neutral100,
})
const $currencySymbol: ThemedStyle<TextStyle> = ({ colors }) => ({
  paddingLeft: 9,
  color: colors.text,
  fontSize: 22,
})
const $amountFieldContainer: ViewStyle = { flex: 1 }
const $borderlessField: ViewStyle = { minHeight: 44, borderWidth: 0 }
const $amountInput: TextStyle = { paddingHorizontal: 4, fontSize: 22 }
const $methodLabel: TextStyle = { marginTop: 9, marginBottom: 4 }
const $methods: ViewStyle = { flexDirection: "row", gap: 10 }
const $methodButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  height: 45,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 8,
  backgroundColor: colors.palette.neutral100,
})
const $selectedMethod: ViewStyle = { borderColor: "#08A99F", backgroundColor: "#F1FBFA" }
const $methodText: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 11 })
const $dateTimeRow: ViewStyle = { marginTop: 15, flexDirection: "row", gap: 12 }
const $compactField: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  height: 48,
  paddingHorizontal: 10,
  justifyContent: "center",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 8,
  backgroundColor: colors.palette.neutral100,
})
const $compactLabel: TextStyle = {
  position: "absolute",
  top: -8,
  left: 8,
  paddingHorizontal: 4,
  color: "#475569",
  backgroundColor: "#FFFFFF",
  fontSize: 10,
}
const $compactValueRow: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 7 }
const $compactValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.text,
  fontSize: 12,
})
const $referenceContainer: ViewStyle = { marginTop: 12 }
const $referenceWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 44,
  borderColor: colors.border,
  borderRadius: 8,
})
const $referenceInput: TextStyle = { paddingHorizontal: 10, fontSize: 12 }
const $applicationCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 69,
  paddingVertical: 12,
  flexDirection: "row",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 14,
  backgroundColor: colors.palette.neutral100,
})
const $applicationMetric: ViewStyle = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 4,
}
const $applicationLabel: TextStyle = { color: "#64748B", fontSize: 10 }
const $applicationValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 2,
  color: colors.text,
  fontSize: 17,
})
const $accentValue: TextStyle = { color: "#08A99F" }
const $optional: TextStyle = { color: "#7A8598", fontSize: 14 }
const $photoButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 70,
  paddingHorizontal: 14,
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderStyle: "dashed",
  borderColor: "#B7C1D1",
  borderRadius: 13,
  backgroundColor: colors.palette.neutral100,
})
const $photoIcon: ViewStyle = {
  width: 45,
  height: 45,
  borderRadius: 23,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#E7F9F7",
}
const $photoCopy: ViewStyle = { flex: 1, paddingHorizontal: 12 }
const $photoTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 13 })
const $photoSubtitle: TextStyle = { marginTop: 2, color: "#7A8598", fontSize: 10, lineHeight: 14 }
const $notesWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 82,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 10,
  backgroundColor: colors.palette.neutral100,
})
const $notesFieldContainer: ViewStyle = { flex: 1 }
const $notesFieldWrapper: ViewStyle = { flex: 1, minHeight: 0, borderWidth: 0 }
const $notesInput: TextStyle = {
  paddingHorizontal: 12,
  paddingTop: 10,
  paddingBottom: 24,
  fontSize: 12,
}
const $counter: TextStyle = {
  position: "absolute",
  right: 10,
  bottom: 7,
  color: "#69758A",
  fontSize: 10,
}
const $continueButton: ViewStyle = {
  height: 52,
  marginTop: 12,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  borderRadius: 10,
  backgroundColor: "#1261DE",
}
const $continueText: TextStyle = { color: "#FFFFFF", fontSize: 14 }
const $pressed: ViewStyle = { opacity: 0.72 }
const $buttonPressed: ViewStyle = { opacity: 0.7 }
const $modalBackdrop: ViewStyle = {
  flex: 1,
  padding: 24,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgba(15, 23, 42, 0.45)",
}
const $modalCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: "100%",
  maxWidth: 420,
  padding: 20,
  borderRadius: 16,
  backgroundColor: colors.palette.neutral100,
})
const $modalTitle: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.text, fontSize: 18 })
const $modalHint: TextStyle = { marginTop: 4, color: "#718096", fontSize: 12 }
const $modalInputWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 50,
  minHeight: 50,
  marginTop: 14,
  borderColor: colors.border,
  borderRadius: 10,
})
const $modalInput: TextStyle = { paddingHorizontal: 12, fontSize: 16 }
const $modalActions: ViewStyle = {
  marginTop: 18,
  flexDirection: "row",
  justifyContent: "flex-end",
  gap: 10,
}
const $modalButton: ViewStyle = {
  minWidth: 90,
  height: 42,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 9,
}
const $confirmButton: ViewStyle = { backgroundColor: "#0BAFA7" }
const $cancelText: ThemedStyle<TextStyle> = ({ colors }) => ({ color: colors.textDim })
const $confirmText: TextStyle = { color: "#FFFFFF" }
