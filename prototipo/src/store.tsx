import { createContext, useContext, type RefObject } from 'react'
import type { CourseId, Scenario } from './data'

export type Tab = 'inicio' | 'biblioteca' | 'descobrir' | 'voce'

export type SheetState =
  | { kind: 'meta' }
  | { kind: 'notif' }
  | { kind: 'course'; id: CourseId }
  | { kind: 'pick'; id: string }
  | { kind: 'interests' }
  | { kind: 'contas' }
  | { kind: 'desafio' }
  | null

export type LessonState = { course: CourseId; lessonOffset: number; shared: boolean } | null

export type CtxMenu = { pickId: string; rect: { x: number; y: number; w: number; h: number } } | null

export type Toast = { id: number; text: string; icon?: 'brasa' | 'check' | 'info' } | null

export type AppState = {
  scenario: Scenario
  setScenario: (s: Scenario) => void
  tab: Tab
  setTab: (t: Tab) => void
  lesson: LessonState
  openLesson: (l: NonNullable<LessonState>) => void
  closeLesson: (completed: boolean) => void
  sheet: SheetState
  setSheet: (s: SheetState) => void
  ctx: CtxMenu
  setCtx: (c: CtxMenu) => void
  toast: (text: string, icon?: 'brasa' | 'check' | 'info') => void
  toastState: Toast

  // progresso da Isa
  metaGoal: number
  setMetaGoal: (n: number) => void
  metaDone: number
  streak: number
  celebrate: number
  designStep: number // quantas aulas de Design de interfaces ela concluiu nesta sessão
  interests: string[]
  setInterests: (i: string[]) => void
  hiddenPicks: string[]
  hidePick: (id: string) => void
  reduceMotion: boolean
  setReduceMotion: (v: boolean) => void
  deviceRef: RefObject<HTMLDivElement | null>
  isMobile: boolean
}

export const AppCtx = createContext<AppState>(null as unknown as AppState)
export const useApp = () => useContext(AppCtx)
