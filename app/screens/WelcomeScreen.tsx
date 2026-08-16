import { FC } from "react"
import { Image, ImageStyle, TextStyle, View, ViewStyle } from "react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { $styles } from "@/theme/styles"
import type { ThemedStyle } from "@/theme/types"
import { useSafeAreaInsetsStyle } from "@/utils/useSafeAreaInsetsStyle"

const credesIcon = require("@assets/images/credes-app-icon.png")

export const WelcomeScreen: FC = function WelcomeScreen() {
  const { themed } = useAppTheme()

  const $bottomContainerInsets = useSafeAreaInsetsStyle(["bottom"])

  return (
    <Screen preset="fixed" contentContainerStyle={$styles.flex1}>
      <View style={themed($topContainer)}>
        <Image style={themed($credesIcon)} source={credesIcon} resizeMode="contain" />
        <Text
          testID="welcome-heading"
          style={themed($welcomeHeading)}
          tx="welcomeScreen:readyForLaunch"
          preset="heading"
        />
        <Text tx="welcomeScreen:exciting" preset="subheading" style={themed($welcomeSubtitle)} />
      </View>

      <View style={themed([$bottomContainer, $bottomContainerInsets])}>
        <Text tx="welcomeScreen:postscript" size="md" />
      </View>
    </Screen>
  )
}

const $topContainer: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  flexShrink: 1,
  flexGrow: 1,
  flexBasis: "62%",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: spacing.lg,
})

const $bottomContainer: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  flexShrink: 1,
  flexGrow: 0,
  flexBasis: "38%",
  backgroundColor: colors.palette.primary100,
  borderTopLeftRadius: spacing.xl,
  borderTopRightRadius: spacing.xl,
  paddingHorizontal: spacing.lg,
  justifyContent: "space-around",
})

const $credesIcon: ThemedStyle<ImageStyle> = ({ spacing }) => ({
  height: 176,
  width: 176,
  borderRadius: spacing.xl,
  marginBottom: spacing.xl,
})

const $welcomeHeading: ThemedStyle<TextStyle> = ({ spacing }) => ({
  marginBottom: spacing.md,
  textAlign: "center",
})

const $welcomeSubtitle: ThemedStyle<TextStyle> = () => ({
  textAlign: "center",
})
