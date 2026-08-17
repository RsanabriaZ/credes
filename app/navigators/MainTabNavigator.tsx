import { ComponentType } from "react"
import { TextStyle, ViewStyle } from "react-native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { getFocusedRouteNameFromRoute } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { CalendarDays, CircleDollarSign, House, UserRound, UsersRound } from "lucide-react-native"

import { AgendaScreen } from "@/screens/AgendaScreen"
import { ClientDetailScreen } from "@/screens/ClientDetailScreen"
import { CollectionScreen } from "@/screens/CollectionScreen"
import { CreditDetailScreen } from "@/screens/CreditDetailScreen"
import { CreditsScreen } from "@/screens/CreditsScreen"
import { HomeScreen } from "@/screens/HomeScreen"
import { NewVisitScreen } from "@/screens/NewVisitScreen"
import { PlaceholderScreen } from "@/screens/PlaceholderScreen"
import { ScheduleVisitScreen } from "@/screens/ScheduleVisitScreen"
import { VisitSummaryScreen } from "@/screens/VisitSummaryScreen"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import type {
  AgendaStackParamList,
  CreditsStackParamList,
  MainTabParamList,
} from "./navigationTypes"

const Tabs = createBottomTabNavigator<MainTabParamList>()
const CreditsStack = createNativeStackNavigator<CreditsStackParamList>()
const AgendaStack = createNativeStackNavigator<AgendaStackParamList>()

function CreditsNavigator() {
  return (
    <CreditsStack.Navigator screenOptions={{ headerShown: false }}>
      <CreditsStack.Screen name="CreditList" component={CreditsScreen} />
      <CreditsStack.Screen name="CreditDetail" component={CreditDetailScreen} />
      <CreditsStack.Screen name="ClientDetail" component={ClientDetailScreen} />
      <CreditsStack.Screen name="ScheduleVisit" component={ScheduleVisitScreen} />
    </CreditsStack.Navigator>
  )
}

function AgendaNavigator() {
  return (
    <AgendaStack.Navigator screenOptions={{ headerShown: false }}>
      <AgendaStack.Screen name="AgendaList" component={AgendaScreen} />
      <AgendaStack.Screen name="NewVisit" component={NewVisitScreen} />
      <AgendaStack.Screen name="Collection" component={CollectionScreen} />
      <AgendaStack.Screen name="VisitSummary" component={VisitSummaryScreen} />
    </AgendaStack.Navigator>
  )
}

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
      <Tabs.Screen
        name="Creditos"
        component={CreditsNavigator}
        options={({ route }) => ({
          title: "Créditos",
          tabBarStyle: ["ClientDetail", "ScheduleVisit"].includes(
            getFocusedRouteNameFromRoute(route) ?? "",
          )
            ? { display: "none" }
            : themed($tabBar),
        })}
      />
      <Tabs.Screen
        name="Agenda"
        component={AgendaNavigator}
        options={({ route }) => ({
          tabBarStyle: ["NewVisit", "Collection", "VisitSummary"].includes(
            getFocusedRouteNameFromRoute(route) ?? "",
          )
            ? { display: "none" }
            : themed($tabBar),
        })}
      />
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
