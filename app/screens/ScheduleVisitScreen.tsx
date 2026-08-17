import { useEffect, useState } from "react"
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
  CheckCircle2,
  ChevronDown,
  Clock3,
  CreditCard,
  FileText,
  MapPin,
  Save,
  UserRound,
  UsersRound,
} from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { useCreditDetail } from "@/hooks/useCreditDetail"
import { useScheduleVisit } from "@/hooks/useScheduleVisit"
import type { CreditsStackParamList } from "@/navigators/navigationTypes"
import { getTodayInElSalvador } from "@/repositories/agendaRepository"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

type Props = NativeStackScreenProps<CreditsStackParamList, "ScheduleVisit">
type EditableField = "date" | "time" | null
type VisitReason = "Cobro" | "Seguimiento" | "Visita grupal" | "Otro"

const REASONS: VisitReason[] = ["Cobro", "Seguimiento", "Visita grupal", "Otro"]

function addDays(date: string, days: number) {
  const value = new Date(`${date}T12:00:00.000Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-SV", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  })
    .format(new Date(`${value}T12:00:00.000Z`))
    .replace(" de ", " ")
    .replace(" de ", " ")
    .replace(".", "")
}

function formatTime(value: string) {
  const [rawHour = "0", minute = "00"] = value.split(":")
  const hour = Number(rawHour)
  return `${String(hour % 12 || 12).padStart(2, "0")}:${minute} ${hour >= 12 ? "p. m." : "a. m."}`
}

export function ScheduleVisitScreen({ navigation, route }: Props) {
  const { themed, theme } = useAppTheme()
  const credit = useCreditDetail(route.params.creditId)
  const visit = useScheduleVisit(route.params.creditId)
  const today = getTodayInElSalvador()
  const [scheduledDate, setScheduledDate] = useState(addDays(today, 1))
  const [scheduledTime, setScheduledTime] = useState("10:30")
  const [reason, setReason] = useState<VisitReason>("Seguimiento")
  const [notes, setNotes] = useState("")
  const [editing, setEditing] = useState<EditableField>(null)

  const save = async () => {
    if (scheduledDate < today) {
      Alert.alert("Fecha no válida", "La visita debe programarse para hoy o una fecha futura.")
      return
    }

    const saved = await visit.schedule({
      scheduledDate,
      scheduledTime,
      notes: [`Motivo: ${reason}`, notes.trim()].filter(Boolean).join("\n"),
    })
    if (!saved) return

    Alert.alert("Visita programada", "La visita se agregó correctamente a tu agenda.", [
      { text: "Aceptar", onPress: navigation.goBack },
    ])
  }

  return (
    <Screen
      preset="scroll"
      safeAreaEdges={["top", "bottom"]}
      systemBarStyle="light"
      backgroundColor="#0967ED"
      contentContainerStyle={$screen}
      ScrollViewProps={{
        showsVerticalScrollIndicator: false,
        keyboardShouldPersistTaps: "handled",
      }}
    >
      <View style={$header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Volver al detalle del crédito"
          hitSlop={12}
          onPress={navigation.goBack}
          style={$backButton}
        >
          <ArrowLeft color="#FFFFFF" size={27} />
        </Pressable>
        <View>
          <Text weight="bold" style={$title}>
            Agendar visita
          </Text>
          <Text style={$subtitle}>Programar en agenda</Text>
        </View>
      </View>

      <View style={themed($body)}>
        <View style={themed($borrowerTabs)}>
          <BorrowerTab
            icon={UserRound}
            label="Persona"
            selected={credit.data?.borrowerType === "person"}
          />
          <BorrowerTab
            icon={UsersRound}
            label="Grupo"
            selected={credit.data?.borrowerType === "group"}
          />
        </View>

        {credit.isLoading && !credit.data ? (
          <View style={$state}>
            <ActivityIndicator size="large" color={theme.colors.tint} />
            <Text style={themed($stateText)}>Cargando información...</Text>
          </View>
        ) : credit.error && !credit.data ? (
          <Pressable accessibilityRole="button" onPress={credit.retry} style={$state}>
            <Text weight="bold" style={$errorTitle}>
              No pudimos cargar el crédito
            </Text>
            <Text style={themed($stateText)}>{credit.error}</Text>
            <Text weight="medium" style={$retryText}>
              Toca para reintentar
            </Text>
          </Pressable>
        ) : credit.data ? (
          <>
            <View style={themed($card)}>
              <View style={$identityRow}>
                <View style={$identityIcon}>
                  {credit.data.borrowerType === "group" ? (
                    <UsersRound color="#0967ED" size={31} />
                  ) : (
                    <UserRound color="#0967ED" size={31} />
                  )}
                </View>
                <View style={$identityCopy}>
                  <View style={$nameRow}>
                    <Text weight="bold" style={themed($borrowerName)} numberOfLines={1}>
                      {credit.data.borrowerName}
                    </Text>
                    <View style={$activeBadge}>
                      <Text weight="medium" style={$activeText}>
                        Activo
                      </Text>
                    </View>
                  </View>
                  <DetailLine
                    icon={credit.data.borrowerType === "group" ? UsersRound : UserRound}
                    text={`${credit.data.members.length} ${credit.data.members.length === 1 ? "integrante" : "integrantes"}`}
                  />
                  <DetailLine icon={CreditCard} text={`Crédito ${credit.data.creditNumber}`} />
                  <DetailLine icon={MapPin} text={`Dirección: ${credit.data.address}`} />
                </View>
              </View>
            </View>

            <View style={themed($card)}>
              <Text weight="bold" style={themed($sectionTitle)}>
                Agendar para {credit.data.borrowerType === "group" ? "grupo" : "persona"}
              </Text>
              <View style={$fieldsRow}>
                <ScheduleField
                  icon={CalendarDays}
                  label="Fecha"
                  value={formatDate(scheduledDate)}
                  onPress={() => setEditing("date")}
                />
                <ScheduleField
                  icon={Clock3}
                  label="Hora"
                  value={formatTime(scheduledTime)}
                  onPress={() => setEditing("time")}
                />
              </View>

              <Text weight="medium" style={themed($fieldLabel)}>
                Motivo de la visita
              </Text>
              <View style={$reasons}>
                {REASONS.map((item) => {
                  const selected = reason === item
                  return (
                    <Pressable
                      key={item}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setReason(item)}
                      style={[themed($reasonButton), selected && $selectedReason]}
                    >
                      <Text
                        weight="medium"
                        style={[themed($reasonText), selected && $selectedReasonText]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  )
                })}
              </View>

              <TextField
                label="Notas"
                multiline
                maxLength={500}
                onChangeText={setNotes}
                placeholder="Agrega notas adicionales sobre la visita..."
                value={notes}
                containerStyle={$notesContainer}
                inputWrapperStyle={themed($notesWrapper)}
                style={$notesInput}
              />
            </View>

            <View style={themed($card)}>
              <View style={$summaryTitleRow}>
                <FileText color="#08A6AC" size={22} />
                <Text weight="bold" style={themed($sectionTitle)}>
                  Resumen de la visita
                </Text>
              </View>
              <View style={$summaryContent}>
                <SummaryRow icon={UserRound} label="Tipo:" value="Visita" />
                <SummaryRow
                  icon={UsersRound}
                  label={credit.data.borrowerType === "group" ? "Grupo:" : "Persona:"}
                  value={credit.data.borrowerName}
                />
                <SummaryRow icon={CreditCard} label="Crédito:" value={credit.data.creditNumber} />
                <SummaryRow
                  icon={UsersRound}
                  label="Integrantes:"
                  value={String(credit.data.members.length)}
                />
                <SummaryRow
                  icon={CalendarDays}
                  label="Estado inicial:"
                  value="Programada"
                  highlighted
                />
              </View>
            </View>

            {!!visit.error && (
              <View style={$inlineError}>
                <Text style={$inlineErrorText}>{visit.error}</Text>
              </View>
            )}

            <Pressable
              accessibilityRole="button"
              disabled={visit.isSaving}
              onPress={() => void save()}
              style={({ pressed }) => [$saveButton, (pressed || visit.isSaving) && $buttonPressed]}
            >
              {visit.isSaving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Save color="#FFFFFF" size={22} />
                  <Text weight="bold" style={$saveButtonText}>
                    Guardar visita
                  </Text>
                </>
              )}
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={visit.isSaving}
              onPress={navigation.goBack}
              style={({ pressed }) => [$cancelButton, pressed && $buttonPressed]}
            >
              <Text weight="bold" style={$cancelButtonText}>
                Cancelar
              </Text>
            </Pressable>
          </>
        ) : null}
      </View>

      <ValueEditorModal
        field={editing}
        minimumDate={today}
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

function BorrowerTab({
  icon: Icon,
  label,
  selected,
}: {
  icon: typeof UserRound
  label: string
  selected: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={[themed($borrowerTab), selected && $selectedBorrowerTab]}>
      <Icon color={selected ? "#FFFFFF" : "#44506D"} size={23} />
      <Text weight="medium" style={[themed($borrowerTabText), selected && $selectedBorrowerText]}>
        {label}
      </Text>
    </View>
  )
}

function DetailLine({ icon: Icon, text }: { icon: typeof UserRound; text: string }) {
  return (
    <View style={$detailLine}>
      <Icon color="#53678F" size={18} />
      <Text style={$detailText} numberOfLines={2}>
        {text}
      </Text>
    </View>
  )
}

function ScheduleField({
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
    <View style={$field}>
      <Text weight="medium" style={themed($fieldLabel)}>
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Seleccionar ${label.toLocaleLowerCase("es")}`}
        onPress={onPress}
        style={({ pressed }) => [themed($fieldButton), pressed && $buttonPressed]}
      >
        <Icon color="#53678F" size={20} />
        <Text style={themed($fieldValue)} numberOfLines={1}>
          {value}
        </Text>
        <ChevronDown color="#53678F" size={18} />
      </Pressable>
    </View>
  )
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  highlighted = false,
}: {
  icon: typeof UserRound
  label: string
  value: string
  highlighted?: boolean
}) {
  const { themed } = useAppTheme()
  return (
    <View style={$summaryRow}>
      <Icon color="#08A6AC" size={18} />
      <Text weight="medium" style={themed($summaryLabel)}>
        {label}
      </Text>
      {highlighted ? (
        <View style={$programmedBadge}>
          <CheckCircle2 color="#FFFFFF" size={15} />
          <Text weight="medium" style={$programmedText}>
            {value}
          </Text>
        </View>
      ) : (
        <Text style={themed($summaryValue)} numberOfLines={1}>
          {value}
        </Text>
      )}
    </View>
  )
}

function ValueEditorModal({
  field,
  minimumDate,
  value,
  onClose,
  onSave,
}: {
  field: EditableField
  minimumDate: string
  value: string
  onClose: () => void
  onSave: (value: string) => void
}) {
  const { themed } = useAppTheme()
  const [draft, setDraft] = useState(value)

  useEffect(() => setDraft(value), [field, value])

  const validate = () => {
    const isDate = field === "date"
    const isValid = isDate
      ? /^\d{4}-\d{2}-\d{2}$/.test(draft) && !Number.isNaN(Date.parse(`${draft}T12:00:00Z`))
      : /^([01]\d|2[0-3]):[0-5]\d$/.test(draft)
    if (!isValid) {
      Alert.alert(
        "Formato incorrecto",
        isDate ? "Usa el formato AAAA-MM-DD." : "Usa HH:MM en formato de 24 horas.",
      )
      return
    }
    if (isDate && draft < minimumDate) {
      Alert.alert("Fecha no válida", "Selecciona hoy o una fecha futura.")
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
            keyboardType="numbers-and-punctuation"
            onChangeText={setDraft}
            placeholder={field === "date" ? minimumDate : "10:30"}
            value={draft}
            inputWrapperStyle={themed($modalInputWrapper)}
          />
          <View style={$modalActions}>
            <Pressable onPress={onClose} style={$modalButton}>
              <Text weight="medium" style={themed($modalCancelText)}>
                Cancelar
              </Text>
            </Pressable>
            <Pressable onPress={validate} style={[$modalButton, $modalConfirmButton]}>
              <Text weight="bold" style={$modalConfirmText}>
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
const $header: ViewStyle = {
  minHeight: 150,
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 18,
  paddingHorizontal: 20,
  paddingTop: 18,
  backgroundColor: "#0967ED",
}
const $backButton: ViewStyle = {
  width: 42,
  height: 42,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 22,
  backgroundColor: "rgba(255,255,255,0.13)",
}
const $title: TextStyle = { color: "#FFFFFF", fontSize: 27, lineHeight: 33 }
const $subtitle: TextStyle = { color: "#FFFFFF", fontSize: 16, opacity: 0.9 }
const $body: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  marginTop: -30,
  paddingHorizontal: 16,
  paddingBottom: 20,
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  backgroundColor: colors.background,
})
const $borrowerTabs: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 57,
  flexDirection: "row",
  padding: 4,
  borderRadius: 15,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 3,
})
const $borrowerTab: ThemedStyle<ViewStyle> = () => ({
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  borderRadius: 12,
})
const $selectedBorrowerTab: ViewStyle = { backgroundColor: "#0967ED" }
const $borrowerTabText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral700,
  fontSize: 16,
})
const $selectedBorrowerText: TextStyle = { color: "#FFFFFF" }
const $card: ThemedStyle<ViewStyle> = ({ colors }) => ({
  marginTop: 14,
  padding: 16,
  borderRadius: 17,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 9,
  elevation: 2,
})
const $identityRow: ViewStyle = { flexDirection: "row", alignItems: "center" }
const $identityIcon: ViewStyle = {
  width: 64,
  height: 64,
  alignItems: "center",
  justifyContent: "center",
  marginRight: 14,
  borderRadius: 32,
  backgroundColor: "#EAF1FF",
}
const $identityCopy: ViewStyle = { flex: 1, minWidth: 0, gap: 5 }
const $nameRow: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 9 }
const $borrowerName: ThemedStyle<TextStyle> = ({ colors }) => ({
  flexShrink: 1,
  color: colors.palette.neutral800,
  fontSize: 20,
})
const $activeBadge: ViewStyle = {
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 14,
  backgroundColor: "#E4F8EC",
}
const $activeText: TextStyle = { color: "#15985B", fontSize: 12 }
const $detailLine: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 8 }
const $detailText: TextStyle = { flex: 1, color: "#364664", fontSize: 14, lineHeight: 19 }
const $sectionTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 17,
})
const $fieldsRow: ViewStyle = { flexDirection: "row", gap: 12, marginTop: 13, marginBottom: 15 }
const $field: ViewStyle = { flex: 1 }
const $fieldLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginBottom: 7,
  color: colors.palette.neutral800,
  fontSize: 13,
})
const $fieldButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 46,
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
  paddingHorizontal: 11,
  borderWidth: 1,
  borderColor: colors.separator,
  borderRadius: 11,
})
const $fieldValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.palette.neutral700,
  fontSize: 13,
})
const $reasons: ViewStyle = { flexDirection: "row", gap: 8 }
const $reasonButton: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  minHeight: 38,
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 5,
  borderWidth: 1,
  borderColor: colors.separator,
  borderRadius: 10,
})
const $selectedReason: ViewStyle = { borderColor: "#08A6AC", backgroundColor: "#08A6AC" }
const $reasonText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral700,
  fontSize: 11,
  textAlign: "center",
})
const $selectedReasonText: TextStyle = { color: "#FFFFFF" }
const $notesContainer: ViewStyle = { marginTop: 16 }
const $notesWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  minHeight: 92,
  borderColor: colors.separator,
  borderRadius: 11,
})
const $notesInput: TextStyle = { minHeight: 72, textAlignVertical: "top" }
const $summaryTitleRow: ViewStyle = { flexDirection: "row", alignItems: "center", gap: 10 }
const $summaryContent: ViewStyle = { marginTop: 12, gap: 8 }
const $summaryRow: ViewStyle = { minHeight: 24, flexDirection: "row", alignItems: "center" }
const $summaryLabel: ThemedStyle<TextStyle> = ({ colors }) => ({
  width: 105,
  marginLeft: 10,
  color: colors.palette.neutral800,
  fontSize: 13,
})
const $summaryValue: ThemedStyle<TextStyle> = ({ colors }) => ({
  flex: 1,
  color: colors.palette.neutral700,
  fontSize: 13,
})
const $programmedBadge: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 5,
  paddingHorizontal: 10,
  paddingVertical: 5,
  borderRadius: 14,
  backgroundColor: "#08A6AC",
}
const $programmedText: TextStyle = { color: "#FFFFFF", fontSize: 12 }
const $saveButton: ViewStyle = {
  height: 54,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  marginTop: 14,
  borderRadius: 12,
  backgroundColor: "#0967ED",
}
const $saveButtonText: TextStyle = { color: "#FFFFFF", fontSize: 17 }
const $cancelButton: ViewStyle = {
  height: 48,
  alignItems: "center",
  justifyContent: "center",
  marginTop: 10,
  borderWidth: 1.5,
  borderColor: "#0967ED",
  borderRadius: 12,
}
const $cancelButtonText: TextStyle = { color: "#0967ED", fontSize: 16 }
const $buttonPressed: ViewStyle = { opacity: 0.7 }
const $state: ViewStyle = {
  minHeight: 300,
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
}
const $stateText: ThemedStyle<TextStyle> = ({ colors }) => ({
  marginTop: 10,
  color: colors.textDim,
  textAlign: "center",
})
const $errorTitle: TextStyle = { color: "#B91C1C", fontSize: 18, textAlign: "center" }
const $retryText: TextStyle = { marginTop: 14, color: "#0967ED" }
const $inlineError: ViewStyle = {
  marginTop: 12,
  padding: 11,
  borderRadius: 10,
  backgroundColor: "#FEE2E2",
}
const $inlineErrorText: TextStyle = { color: "#B91C1C", textAlign: "center" }
const $modalBackdrop: ViewStyle = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  backgroundColor: "rgba(15, 23, 42, 0.48)",
}
const $modalCard: ThemedStyle<ViewStyle> = ({ colors }) => ({
  width: "100%",
  maxWidth: 420,
  padding: 20,
  borderRadius: 18,
  backgroundColor: colors.palette.neutral100,
})
const $modalTitle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral800,
  fontSize: 19,
})
const $modalHint: TextStyle = { marginTop: 4, marginBottom: 12, color: "#64748B", fontSize: 13 }
const $modalInputWrapper: ThemedStyle<ViewStyle> = ({ colors }) => ({
  borderColor: colors.separator,
})
const $modalActions: ViewStyle = {
  flexDirection: "row",
  justifyContent: "flex-end",
  gap: 8,
  marginTop: 16,
}
const $modalButton: ViewStyle = {
  minWidth: 96,
  alignItems: "center",
  padding: 11,
  borderRadius: 10,
}
const $modalConfirmButton: ViewStyle = { backgroundColor: "#0967ED" }
const $modalCancelText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral700,
})
const $modalConfirmText: TextStyle = { color: "#FFFFFF" }
