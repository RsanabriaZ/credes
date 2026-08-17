import { ComponentProps } from "react"
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import {
  CompositeScreenProps,
  NavigationContainer,
  NavigatorScreenParams,
} from "@react-navigation/native"
import { NativeStackScreenProps } from "@react-navigation/native-stack"

import type { VisitResult } from "@/types/agenda"

// Demo Tab Navigator types
export type DemoTabParamList = {
  DemoCommunity: undefined
  DemoShowroom: { queryIndex?: string; itemIndex?: string }
  DemoDebug: undefined
  DemoPodcastList: undefined
}

// App Stack Navigator types
export type AppStackParamList = {
  Main: undefined
  Welcome: undefined
  Login: undefined
  Demo: NavigatorScreenParams<DemoTabParamList>
  // 🔥 Your screens go here
  // IGNITE_GENERATOR_ANCHOR_APP_STACK_PARAM_LIST
}

export type CreditsStackParamList = {
  CreditList: undefined
  CreditDetail: { creditId: string }
  ClientDetail: { creditId: string; personId: string }
  ScheduleVisit: { creditId: string }
}

export type AgendaStackParamList = {
  AgendaList: undefined
  NewVisit: { agendaId: string; returnToCreditId?: string }
  Collection: { agendaId: string; visitResult: VisitResult }
  VisitSummary: { agendaId: string; paymentId: string; visitResult: VisitResult }
}

export type MainTabParamList = {
  Inicio: undefined
  Creditos: NavigatorScreenParams<CreditsStackParamList> | undefined
  Agenda: NavigatorScreenParams<AgendaStackParamList> | undefined
  Cobros: undefined
  Perfil: undefined
}

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>

export type DemoTabScreenProps<T extends keyof DemoTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<DemoTabParamList, T>,
  AppStackScreenProps<keyof AppStackParamList>
>

export interface NavigationProps extends Partial<
  ComponentProps<typeof NavigationContainer<AppStackParamList>>
> {}
