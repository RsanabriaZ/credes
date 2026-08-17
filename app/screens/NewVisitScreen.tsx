import { ComponentType, useEffect, useState } from "react"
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
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  MapPin,
  Minus,
  UsersRound,
  X,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { useAgendaVisit } from "@/hooks/useAgendaVisit"
import type { AgendaStackParamList } from "@/navigators/navigationTypes"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

type Props = NativeStackScreenProps<AgendaStackParamList, "NewVisit">
type VisitResult = "REALIZADA" | "REPROGRAMADA" | "NO_REALIZADA" | "NO_APLICA"
type EditableField = "date" | "time" | null

const currency = new Intl.NumberFormat("es-SV", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
})

const RESULTS: Array<{
  color: string
  icon: ComponentType<{ color?: string; size?: number; strokeWidth?: number }>
  label: string
  value: VisitResult
}> = [
  { value: "REALIZADA", label: "Realizada", icon: Check, color: "#0BAFA7" },
  { value: "REPROGRAMADA", label: "Reprogramada", icon: Clock3, color: "#EF9300" },
  { value: "NO_REALIZADA", label: "No realizada", icon: X, color: "#F04438" },
  { value: "NO_APLICA", label: "No aplica", icon: Minus, color: "#8491A7" },
]

function formatDate(value: string | null) {
  if (!value) return "Sin fecha"
  return new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  })
    .format(new Date(`${value}T12:00:00Z`))
    .replace(" de ", " ")
    .replace(" de ", " ")
    .replace(".", "")
}

function formatTime(value: string | null) {
  if (!value) return "Sin hora"
  const [rawHour = "0", minute = "00"] = value.split(":")
  const hour = Number(rawHour)
  return `${String(hour % 12 || 12).padStart(2, "0")}:${minute} ${hour >= 12 ? "p. m." : "a. m."}`
}

export function NewVisitScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const { data, error, isLoading, isSaving, retry, save } = useAgendaVisit(route.params.agendaId)
  const [scheduledDate, setScheduledDate] = useState("")
  const [scheduledTime, setScheduledTime] = useState("")
  const [notes, setNotes] = useState("")
  const [result, setResult] = useState<VisitResult>("REALIZADA")
  const [editing, setEditing] = useState<EditableField>(null)

  useEffect(() => {
    if (!data) return
    setScheduledDate(data.scheduledDate)
    setScheduledTime(data.scheduledTime?.slice(0, 5) ?? "")
    setNotes(data.notes)
  }, [data])

  const saveDraft = async (showConfirmation = true) => {
    const wasSaved = await save({
      scheduledDate,
      scheduledTime: scheduledTime || null,
      notes,
    })
    if (wasSaved && showConfirmation)
      Alert.alert("Visita guardada", "Los datos se guardaron correctamente.")
    return wasSaved
  }

  const continueFlow = async () => {
    const wasSaved = await saveDraft(false)
    if (!wasSaved) return
    Alert.alert(
      "Información guardada",
      `Resultado: ${RESULTS.find((item) => item.value === result)?.label}. El siguiente paso será registrar el cobro.`,
    )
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
          accessibilityLabel="Volver a la agenda"
          hitSlop={12}
          onPress={navigation.goBack}
        >
          <ArrowLeft color={theme.colors.text} size={29} />
        </Pressable>
        <Text weight="bold" style={themed($headerTitle)}>
          Nueva visita
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guardar visita"
          disabled={!data || isSaving}
          hitSlop={10}
          onPress={() => void saveDraft()}
        >
          {isSaving ? (
            <ActivityIndicator color="#0AAE9F" />
          ) : (
            <Text weight="semiBold" style={$saveText}>
              Guardar
            </Text>
          )}
        </Pressable>
      </View>

      <VisitStepper />

      {isLoading && !data ? (
        <View style={$state}>
          <ActivityIndicator size="large" color={theme.colors.tint} />
          <Text style={themed($stateText)}>Cargando visita...</Text>
        </View>
      ) : error && !data ? (
        <Pressable accessibilityRole="button" onPress={() => void retry()} style={$state}>
          <Text weight="bold" style={themed($stateTitle)}>
            No pudimos cargar la visita
          </Text>
          <Text style={themed($stateText)}>{error}</Text>
          <Text weight="medium" style={$retryText}>
            Toca para reintentar
          </Text>
        </Pressable>
      ) : data ? (
        <View style={$content}>
          <CreditSummary
            clientName={data.clientName}
            creditNumber={data.creditNumber}
            isActive={data.isActive}
            nextInstallmentAmount={data.nextInstallmentAmount}
            nextInstallmentDate={data.nextInstallmentDate}
            outstandingBalance={data.outstandingBalance}
            pendingInstallments={data.pendingInstallments}
          />

          {!!error && (
            <Pressable onPress={() => void retry()} style={$inlineError}>
              <Text style={$inlineErrorText}>{error} Toca para reintentar.</Text>
            </Pressable>
          )}

          <Text weight="bold" style={themed($sectionTitle)}>
            Información de la visita
          </Text>
          <View style={themed($informationCard)}>
            <InformationRow
              icon={CalendarDays}
              label="Fecha de visita"
              value={formatDate(scheduledDate)}
              onPress={() => setEditing("date")}
            />
            <InformationRow
              icon={Clock3}
              label="Hora de visita"
              value={formatTime(scheduledTime)}
              onPress={() => setEditing("time")}
            />
            <InformationRow icon={MapPin} label="Ubicación" value={data.address} isLast />
          </View>

          <Text weight="bold" style={themed($sectionTitle)}>
            Resultado de la visita
          </Text>
          <View style={$results}>
            {RESULTS.map((item) => {
              const selected = result === item.value
              const ResultIcon = item.icon
              return (
                <Pressable
                  key={item.value}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => setResult(item.value)}
                  style={({ pressed }) => [
                    themed($resultCard),
                    selected && $selectedResultCard,
                    pressed && $pressed,
                  ]}
                >
                  <View
                    style={[
                      $resultIcon,
                      selected && { backgroundColor: item.color, borderColor: item.color },
                    ]}
                  >
                    <ResultIcon
                      color={selected ? "#FFFFFF" : item.color}
                      size={18}
                      strokeWidth={2.2}
                    />
                  </View>
                  <Text style={themed($resultLabel)} numberOfLines={2}>
                    {item.label}
                  </Text>
                </Pressable>
              )
            })}
          </View>

          <Text weight="bold" style={themed($sectionTitle)}>
            Observaciones
          </Text>
          <View style={themed($notesWrapper)}>
            <TextField
              accessibilityLabel="Observaciones de la visita"
              containerStyle={$notesFieldContainer}
              inputWrapperStyle={$notesFieldWrapper}
              maxLength={250}
              multiline
              onChangeText={setNotes}
              placeholder="Escribe aquí las observaciones de la visita..."
              placeholderTextColor="#9AA6BA"
              style={$notesInput}
              textAlignVertical="top"
              value={notes}
            />
            <Text style={$counter}>{notes.length}/250</Text>
          </View>

          <Text weight="bold" style={themed($sectionTitle)}>
            Fotos <Text style={$optional}>(opcional)</Text>
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              Alert.alert(
                "Fotos de la visita",
                "La carga de fotografías se conectará cuando esté disponible el almacenamiento de evidencias.",
              )
            }
            style={({ pressed }) => [themed($photoButton), pressed && $pressed]}
          >
            <View style={$photoIcon}>
              <Camera color="#0AB4AB" size={25} />
            </View>
            <View style={$photoCopy}>
              <Text weight="bold" style={themed($photoTitle)}>
                Agregar fotos
              </Text>
              <Text style={$photoSubtitle}>Puedes tomar fotos o seleccionar de la galería</Text>
            </View>
            <ChevronRight color="#42516A" size={21} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={isSaving}
            onPress={() => void continueFlow()}
            style={({ pressed }) => [$continueButton, (pressed || isSaving) && $buttonPressed]}
          >
            {isSaving ? (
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
        value={editing === "date" ? scheduledDate : scheduledTime}
        onClose={() => setEditing(null)}
        onSave={(value) => {
          if (editing === "date") setScheduledDate(value)
          if (editing === "time") setScheduledTime(value)
          setEditing(null)
        }}
      />
    </Screen>
  )
}

function VisitStepper() {
  const steps = ["Cliente", "Visita", "Cobro", "Resumen"]
  return (
    <View style={$stepper}>
      <View style={$stepLines}>
        <View style={$activeLine} />
        <View style={$inactiveLine} />
      </View>
      {steps.map((step, index) => {
        const completed = index === 0
        const active = index === 1
        return (
          <View key={step} style={$step}>
            <View style={[$stepCircle, (completed || active) && $activeStepCircle]}>
              {completed ? (
                <Check color="#FFFFFF" size={16} strokeWidth={3} />
              ) : (
                <Text style={[themedStepNumber, (completed || active) && $activeStepNumber]}>
                  {index + 1}
                </Text>
              )}
            </View>
            <Text style={[(completed || active) && $activeStepLabel, $stepLabel]}>{step}</Text>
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
        <View style={themed($verticalDivider)} />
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

function InformationRow({
  icon: Icon,
  label,
  value,
  isLast = false,
  onPress,
}: {
  icon: typeof CalendarDays
  label: string
  value: string
  isLast?: boolean
  onPress?: () => void
}) {
  const { themed } = useAppTheme()
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        themed($informationRow),
        !isLast && themed($rowBorder),
        pressed && $pressed,
      ]}
    >
      <Icon color="#0CB4AC" size={21} />
      <View style={$informationCopy}>
        <Text style={$informationLabel}>{label}</Text>
        <Text style={themed($informationValue)} numberOfLines={2}>
          {value}
        </Text>
      </View>
      {onPress && <ChevronDown color="#32425F" size={20} />}
    </Pressable>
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
            {field === "date" ? "Fecha de visita" : "Hora de visita"}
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
const $activeLine: ViewStyle = { width: "34%", backgroundColor: "#0DB5AC" }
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
const themedStepNumber: TextStyle = { color: "#8C96A6", fontSize: 13, lineHeight: 17 }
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
  minHeight: 91,
  flexDirection: "row",
  borderTopWidth: 1,
  borderTopColor: colors.separator,
  paddingVertical: 13,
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
const $verticalDivider: ThemedStyle<ViewStyle> = ({ colors }) => ({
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
  marginTop: 17,
  marginBottom: 8,
  color: colors.text,
  fontSize: 14,
})
const $informationCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  overflow: "hidden",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 14,
  backgroundColor: colors.palette.neutral100,
})
const $informationRow: ThemedStyle<ViewStyle> = () => ({
  minHeight: 56,
  paddingHorizontal: 16,
  flexDirection: "row",
  alignItems: "center",
  gap: 12,
})
const $rowBorder: ThemedStyle<ViewStyle> = ({ colors }) => ({
  borderBottomWidth: 1,
  borderBottomColor: colors.separator,
})
const $informationCopy: ViewStyle = { flex: 1, paddingVertical: 7 }
const $informationLabel: TextStyle = { color: "#748096", fontSize: 11 }
const $informationValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
  fontSize: 13,
  lineHeight: 18,
})
const $results: ViewStyle = { flexDirection: "row", gap: 8 }
const $resultCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  minHeight: 79,
  paddingHorizontal: 3,
  paddingVertical: 10,
  alignItems: "center",
  justifyContent: "space-between",
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 11,
  backgroundColor: colors.palette.neutral100,
})
const $selectedResultCard: ViewStyle = { borderColor: "#69D8D0", backgroundColor: "#EEFBFA" }
const $resultIcon: ViewStyle = {
  width: 24,
  height: 24,
  alignItems: "center",
  justifyContent: "center",
  borderWidth: 1.5,
  borderColor: "transparent",
  borderRadius: 12,
}
const $resultLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
  fontSize: 10,
  lineHeight: 13,
  textAlign: "center",
})
const $notesWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 92,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 14,
  backgroundColor: colors.palette.neutral100,
})
const $notesFieldContainer: ViewStyle = { flex: 1 }
const $notesFieldWrapper: ViewStyle = { flex: 1, minHeight: 0, borderWidth: 0 }
const $notesInput: TextStyle = {
  paddingHorizontal: 14,
  paddingTop: 12,
  paddingBottom: 25,
  fontSize: 13,
}
const $counter: TextStyle = {
  position: "absolute",
  right: 12,
  bottom: 8,
  color: "#69758A",
  fontSize: 11,
}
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
const $continueButton: ViewStyle = {
  height: 52,
  marginTop: 14,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  borderRadius: 11,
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
