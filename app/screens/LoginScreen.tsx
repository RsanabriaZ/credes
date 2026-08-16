import { ComponentRef, useEffect, useRef, useState } from "react"
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  Pressable,
  TextStyle,
  View,
  ViewStyle,
} from "react-native"

import { Button } from "@/components/Button"
import { Icon } from "@/components/Icon"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { Checkbox } from "@/components/Toggle/Checkbox"
import { supabase } from "@/services/supabase"
import { useAppTheme } from "@/theme/context"
import { $styles } from "@/theme/styles"
import type { ThemedStyle } from "@/theme/types"
import { loadString, remove, saveString } from "@/utils/storage"

const credesIcon = require("@assets/images/credes-app-icon.png")

const REMEMBERED_EMAIL_KEY = "auth.rememberedEmail"

function getLoginErrorMessage(message?: string) {
  const normalizedMessage = message?.toLowerCase() ?? ""

  if (normalizedMessage.includes("invalid login credentials")) {
    return "El correo o la contraseña son incorrectos."
  }

  if (normalizedMessage.includes("email not confirmed")) {
    return "Debes confirmar tu correo antes de iniciar sesión."
  }

  if (normalizedMessage.includes("network") || normalizedMessage.includes("fetch")) {
    return "No pudimos conectarnos. Revisa tu conexión e inténtalo de nuevo."
  }

  return "No se pudo iniciar sesión. Inténtalo de nuevo."
}

export const LoginScreen = () => {
  const { themed, theme } = useAppTheme()
  const passwordInput = useRef<ComponentRef<typeof TextField>>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const rememberedEmail = loadString(REMEMBERED_EMAIL_KEY)

    if (rememberedEmail) {
      setEmail(rememberedEmail)
      setRememberMe(true)
    }
  }, [])

  const handleSubmit = async () => {
    const cleanedEmail = email.trim()

    if (!cleanedEmail || !password) {
      setErrorMessage("Ingresa tu correo y contraseña para continuar.")
      return
    }

    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanedEmail,
        password,
      })

      if (error) {
        setErrorMessage(getLoginErrorMessage(error.message))
        return
      }

      if (rememberMe) {
        saveString(REMEMBERED_EMAIL_KEY, cleanedEmail)
      } else {
        remove(REMEMBERED_EMAIL_KEY)
      }
    } catch (error) {
      setErrorMessage(getLoginErrorMessage(error instanceof Error ? error.message : undefined))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Screen
      preset="auto"
      contentContainerStyle={$styles.flex1}
      safeAreaEdges={["top", "bottom"]}
      systemBarStyle="light"
      keyboardShouldPersistTaps="handled"
    >
      <View style={themed($screen)}>
        <View style={themed($header)}>
          <Image style={themed($logo)} source={credesIcon} resizeMode="contain" />
          <Text preset="heading" style={themed($title)}>
            Gestor de Créditos
          </Text>
          <Text preset="subheading" style={themed($subtitle)}>
            Inicia sesión para continuar
          </Text>
        </View>

        <View style={themed($formCard)}>
          <TextField
            label="Correo electrónico"
            value={email}
            onChangeText={(value) => {
              setEmail(value)
              if (errorMessage) setErrorMessage(null)
            }}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            keyboardType="email-address"
            returnKeyType="next"
            onSubmitEditing={() => passwordInput.current?.focus()}
            placeholder="Ingresa tu correo"
            LeftAccessory={(props) => (
              <Icon
                icon="ladybug"
                color={theme.colors.tint}
                size={24}
                containerStyle={props.style}
              />
            )}
            containerStyle={themed($fieldContainer)}
            inputWrapperStyle={themed($inputWrapper)}
            style={themed($inputText)}
            status={errorMessage && !email.trim() ? "error" : undefined}
          />

          <TextField
            ref={passwordInput}
            label="Contraseña"
            value={password}
            onChangeText={(value) => {
              setPassword(value)
              if (errorMessage) setErrorMessage(null)
            }}
            placeholder="Ingresa tu contraseña"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={() => void handleSubmit()}
            LeftAccessory={(props) => (
              <Icon icon="lock" color={theme.colors.tint} size={22} containerStyle={props.style} />
            )}
            RightAccessory={(props) => (
              <Pressable
                onPress={() => setShowPassword((value) => !value)}
                accessibilityRole="button"
                accessibilityLabel={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                style={props.style}
              >
                <Icon icon={showPassword ? "hidden" : "view"} color={theme.colors.tint} size={22} />
              </Pressable>
            )}
            containerStyle={themed($fieldContainer)}
            inputWrapperStyle={themed($inputWrapper)}
            style={themed($inputText)}
            status={errorMessage && !password ? "error" : undefined}
          />

          <Checkbox
            value={rememberMe}
            onValueChange={setRememberMe}
            label="Recordar correo"
            containerStyle={themed($rememberRow)}
            labelStyle={themed($rememberText)}
            inputInnerStyle={themed($checkboxChecked)}
          />

          {errorMessage && (
            <Text accessibilityRole="alert" style={themed($errorText)}>
              {errorMessage}
            </Text>
          )}

          <Button
            text={isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
            preset="filled"
            onPress={handleSubmit}
            disabled={isSubmitting}
            accessibilityState={{ busy: isSubmitting, disabled: isSubmitting }}
            style={themed($submitButton)}
            textStyle={themed($submitButtonText)}
            LeftAccessory={
              isSubmitting
                ? () => <ActivityIndicator size="small" color={theme.colors.palette.neutral100} />
                : undefined
            }
          />
        </View>
      </View>
    </Screen>
  )
}

const $screen: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flex: 1,
  backgroundColor: colors.palette.primary600,
})

const $header: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  alignItems: "center",
  justifyContent: "center",
  paddingTop: spacing.xl,
  paddingBottom: spacing.xl,
})

const $logo: ThemedStyle<ImageStyle> = ({ spacing }) => ({
  width: 120,
  height: 120,
  borderRadius: spacing.xl,
  marginBottom: spacing.xl,
})

const $title: ThemedStyle<TextStyle> = ({ spacing, colors }) => ({
  color: colors.palette.neutral100,
  fontSize: 42,
  lineHeight: 50,
  textAlign: "center",
  marginBottom: spacing.md,
})

const $subtitle: ThemedStyle<TextStyle> = ({ colors, spacing }) => ({
  color: colors.palette.neutral100,
  textAlign: "center",
  opacity: 0.9,
  marginBottom: spacing.lg,
})

const $formCard: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  backgroundColor: colors.palette.neutral100,
  borderTopLeftRadius: spacing.xl,
  borderTopRightRadius: spacing.xl,
  marginTop: spacing.md,
  paddingHorizontal: spacing.xl,
  paddingTop: spacing.xl,
  paddingBottom: spacing.xl,
  flex: 1,
})

const $fieldContainer: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  marginBottom: spacing.lg,
})

const $inputWrapper: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  flexDirection: "row",
  alignItems: "center",
  borderWidth: 1,
  borderColor: colors.palette.neutral400,
  borderRadius: spacing.md,
  backgroundColor: colors.palette.neutral100,
  minHeight: 56,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.sm,
})

const $inputText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
  fontSize: 18,
})

const $rememberRow: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flexDirection: "row",
  alignItems: "center",
  marginBottom: spacing.xl,
})

const $checkboxChecked: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.palette.primary500,
  borderColor: colors.palette.primary500,
})

const $rememberText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
  fontSize: 18,
})

const $submitButton: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  backgroundColor: colors.palette.primary500,
  borderRadius: spacing.md,
  minHeight: 64,
  marginTop: spacing.sm,
})

const $submitButtonText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.palette.neutral100,
  fontSize: 24,
  fontWeight: "700",
})

const $errorText: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.error,
  fontSize: 14,
  marginBottom: 12,
})
