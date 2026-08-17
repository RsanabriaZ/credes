import { ComponentType } from "react"
import { TextStyle, ViewStyle } from "react-native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { CalendarDays, CircleDollarSign, House, UserRound, UsersRound } from "lucide-react-native"

import { CreditDetailScreen } from "@/screens/CreditDetailScreen"
import { CreditsScreen } from "@/screens/CreditsScreen"
import { HomeScreen } from "@/screens/HomeScreen"
import { PlaceholderScreen } from "@/screens/PlaceholderScreen"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import type { CreditsStackParamList, MainTabParamList } from "./navigationTypes"

const Tabs = createBottomTabNavigator<MainTabParamList>()
const CreditsStack = createNativeStackNavigator<CreditsStackParamList>()

function CreditsNavigator() {
  return (
    <CreditsStack.Navigator screenOptions={{ headerShown: false }}>
      <CreditsStack.Screen name="CreditList" component={CreditsScreen} />
      <CreditsStack.Screen name="CreditDetail" component={CreditDetailScreen} />
    </CreditsStack.Navigator>
  )
}

const AgendaScreen = () => <PlaceholderScreen title="Agenda" />
const CollectionsScreen = () => <PlaceholderScreen title="Cobros" />
const ProfileScreen = () => <PlaceholderScreen title="Perfil" />

const icons: Record<keyof MainTabParamList, ComponentType<{ color?: string; size?: number }>> = {
  Inicio: House,
  Creditos: UsersRound,
  Agenda: CalendarDays,
  Cobros: CircleDollarSign,
  Perfil: UserRound,
}

export function MainTabNavigator() {
  const { themed, theme } = useAppTheme()

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => {
        const TabIcon = icons[route.name]
        return {
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: theme.colors.tint,
          tabBarInactiveTintColor: "#53678F",
          tabBarStyle: themed($tabBar),
          tabBarLabelStyle: themed($tabLabel),
          tabBarIcon: ({ color, size }) => <TabIcon color={color} size={size + 3} />,
        }
      }}
    >
      <Tabs.Screen name="Inicio" component={HomeScreen} />
      <Tabs.Screen name="Creditos" component={CreditsNavigator} options={{ title: "Créditos" }} />
      <Tabs.Screen name="Agenda" component={AgendaScreen} />
      <Tabs.Screen name="Cobros" component={CollectionsScreen} />
      <Tabs.Screen name="Perfil" component={ProfileScreen} />
    </Tabs.Navigator>
  )
}

const $tabBar: ThemedStyle<ViewStyle> = ({ colors }) => ({
  height: 72,
  paddingTop: 7,
  paddingBottom: 7,
  borderTopWidth: 0,
  backgroundColor: colors.palette.neutral100,
  shadowColor: "#0F172A",
  shadowOffset: { width: 0, height: -3 },
  shadowOpacity: 0.06,
  shadowRadius: 10,
  elevation: 8,
})
const $tabLabel: ThemedStyle<TextStyle> = ({ typography }) => ({
  fontFamily: typography.primary.medium,
  fontSize: 12,
})
