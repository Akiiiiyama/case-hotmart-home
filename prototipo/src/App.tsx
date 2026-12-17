import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { courses, scenarios, type Scenario } from './data'
import * as I from './icons'
import { ContextMenu, LessonView, Sheet, ToastView } from './overlays'
import { Biblioteca, Descobrir, HomePadrao, HomeRecemComprou, HomeSemCompras, HomeSemConexao, Screen, TabBar, Voce } from './screens'
import { AppCtx, useApp as useAppState, type AppState, type CtxMenu, type LessonState, type SheetState, type Tab, type Toast } from './store'
import { Splash } from './splash'
import { spring, useMediaQuery } from './ui'

const REPO = 'https://github.com/Akiiiiyama/case-hotmart-home'

const initial: Record<Scenario, { goal: number; done: number; streak: number; interests: string[] }> = {
  padrao: { goal: 15, done: 9, streak: 12, interests: ['Design', 'IA', 'Marketing'] },
  'recem-comprou': { goal: 10, done: 0, streak: 12, interests: ['Design', 'IA', 'Marketing'] },
  'sem-compras': { goal: 10, done: 0, streak: 0, interests: ['Design', 'IA'] },
  'sem-conexao': { goal: 15, done: 9, streak: 12, interests: ['Design', 'IA', 'Marketing'] },
}

const fromHash = (): Scenario => {
  const h = window.location.hash.replace('#', '') as Scenario
  return scenarios.some((s) => s.id === h) ? h : 'padrao'
}

export default function App() {
  const isMobile = useMediaQuery('(max-width: 760px)') && !document.documentElement.classList.contains('embed')
  const [scenario, setScenarioRaw] = useState<Scenario>(fromHash)
  const [tab, setTabRaw] = useState<Tab>('inicio')
  const [lesson, setLesson] = useState<LessonState>(null)
  const [sheet, setSheet] = useState<SheetState>(null)
  const [ctx, setCtx] = useState<CtxMenu>(null)
  const [toastS, setToastS] = useState<Toast>(null)
  const [metaGoal, setMetaGoal] = useState(initial[scenario].goal)
  const [metaDone, setMetaDone] = useState(initial[scenario].done)
  const [streak, setStreak] = useState(initial[scenario].streak)
  const [celebrate, setCelebrate] = useState(0)
  const [designStep, setDesignStep] = useState(0)
  const [interests, setInterests] = useState(initial[scenario].interests)
  const [hiddenPicks, setHidden] = useState<string[]>([])
  const [reduceMotion, setReduceMotion] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const [bootKey, setBootKey] = useState(0)
  const deviceRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const toast = useCallback((text: string, icon?: 'brasa' | 'check' | 'info') => {
    window.clearTimeout(toastTimer.current)
    setToastS({ id: Date.now(), text, icon })
    toastTimer.current = window.setTimeout(() => setToastS(null), 2600)
  }, [])

  const setScenario = useCallback((s: Scenario) => {
    setScenarioRaw(s)
    setTabRaw('inicio')
    setLesson(null)
    setSheet(null)
    setCtx(null)
    setMetaGoal(initial[s].goal)
    setMetaDone(initial[s].done)
    setStreak(initial[s].streak)
    setInterests(initial[s].interests)
    setDesignStep(0)
    setHidden([])
    setRunKey((k) => k + 1)
    history.replaceState(null, '', `#${s}`)
  }, [])

  useEffect(() => {
    const onHash = () => {
      const s = fromHash()
      if (s !== scenario) setScenario(s)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [scenario, setScenario])

  // Atalhos de teclado: 1 a 4 trocam o cenário.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const i = Number(e.key) - 1
      if (i >= 0 && i < scenarios.length) setScenario(scenarios[i].id)
      if (e.key === 'Escape') {
        setSheet(null)
        setCtx(null)
        setLesson(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setScenario])

  const setTab = (t: Tab) => {
    setSheet(null)
    setTabRaw(t)
  }

  const closeLesson = (completed: boolean) => {
    const l = lesson
    setLesson(null)
    if (!l || !completed) return
    const c = courses[l.course]
    const minutes = l.lessonOffset === 0 && c.progress > 0 ? Math.round(c.lessons[0].minutes * (1 - c.progress)) : c.lessons[l.lessonOffset].minutes
    if (l.course === 'design' && l.lessonOffset === designStep && designStep < c.lessons.length - 1) {
      setTimeout(() => setDesignStep((s) => s + 1), 450)
    }
    setTimeout(() => {
      const before = metaDone
      const after = metaDone + minutes
      setMetaDone(after)
      if (before < metaGoal && after >= metaGoal) {
        setStreak((s) => s + 1)
        setCelebrate((n) => n + 1)
        if (navigator.vibrate) navigator.vibrate([12, 40, 12])
        toast(`Meta batida! ${streak + 1} dias seguidos`, 'brasa')
      } else {
        toast('Aula concluída', 'check')
      }
    }, 650)
  }

  const state: AppState = {
    scenario,
    setScenario,
    tab,
    setTab,
    lesson,
    openLesson: (l) => {
      setCtx(null)
      setLesson(l)
    },
    closeLesson,
    sheet,
    setSheet,
    ctx,
    setCtx,
    toast,
    toastState: toastS,
    metaGoal,
    setMetaGoal,
    metaDone,
    streak,
    celebrate,
    designStep,
    interests,
    setInterests,
    hiddenPicks,
    hidePick: (id) => setHidden((h) => [...h, id]),
    reduceMotion,
    setReduceMotion,
    deviceRef,
    isMobile,
  }

  return (
    <AppCtx.Provider value={state}>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        <div className="stage">
          <aside className="side">
            <div className="eyebrow accent">Case Hotmart · nova home do app</div>
            <h1>Uma home personalizada e contextualizada.</h1>
            <p>
              A home aprende com a Isa e se adapta ao momento dela: abre onde ela parou, mostra a meta do dia em forma de brasa e sugere o próximo passo com o motivo de cada indicação. Troque o cenário para
              conferir como ela se adapta a cada momento.
            </p>
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              Cenários
            </div>
            <LayoutGroup id="scen">
              <div className="scenario-list">
                {scenarios.map((s, i) => (
                  <motion.button key={s.id} className="scenario-btn" aria-pressed={scenario === s.id} onClick={() => setScenario(s.id)} whileTap={{ scale: 0.98 }}>
                    {scenario === s.id && <motion.span className="bg" layoutId="scen-bg" transition={spring.base} />}
                    <span className="t">
                      <span className="dot" />
                      {s.label}
                      <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{i + 1}</span>
                    </span>
                    <span className="h" style={{ display: 'block' }}>
                      {s.hint}
                    </span>
                  </motion.button>
                ))}
              </div>
            </LayoutGroup>
            <button
              className="replay"
              onClick={() => {
                if (scenario !== 'padrao') setScenario('padrao')
                else setBootKey((k) => k + 1)
              }}
            >
              <I.Brasa size={14} style={{ color: 'var(--accent)' }} /> Rever a abertura do app
            </button>
            <a className="side-link" href={REPO} target="_blank" rel="noreferrer">
              <I.Link size={15} /> Processo completo no GitHub
            </a>
          </aside>

          <Phone runKey={runKey} bootKey={bootKey} />

        </div>
      </MotionConfig>
    </AppCtx.Provider>
  )
}

function Phone({ runKey, bootKey }: { runKey: number; bootKey: number }) {
  const s = useAppState()
  const [tabHidden, setTabHidden] = useState(false)
  // Abertura: a home só monta quando a chama abre, para a cascata de entrada começar junto.
  // A abertura e a entrada em cascata existem só no cenário padrão.
  const [splash, setSplash] = useState(s.scenario === 'padrao')
  const [opened, setOpened] = useState(s.scenario !== 'padrao')
  // a cascata da primeira dobra só começa quando a chama sai em direção ao anel
  const [go, setGo] = useState(s.scenario !== 'padrao')
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const play = s.scenario === 'padrao'
    setOpened(!play)
    setGo(!play)
    setSplash(play)
  }, [bootKey, runKey])
  useEffect(() => setTabHidden(false), [s.tab, s.scenario])
  const covered = s.sheet !== null

  const home =
    s.scenario === 'padrao' ? <HomePadrao /> : s.scenario === 'recem-comprou' ? <HomeRecemComprou /> : s.scenario === 'sem-compras' ? <HomeSemCompras /> : <HomeSemConexao />
  const titles: Record<Tab, string> = { inicio: 'Início', biblioteca: 'Biblioteca', descobrir: 'Descobrir', voce: 'Você' }

  return (
    <div className="device" ref={s.deviceRef}>
      <div className="island" />
      <div className="statusbar">
        <span>21:14</span>
        <span className="ind">
          <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
            <rect x="0" y="8" width="3" height="4" rx="1" fill="#fff" />
            <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#fff" />
            <rect x="10" y="3" width="3" height="9" rx="1" fill="#fff" />
            <rect x="15" y="0" width="3" height="12" rx="1" fill={s.scenario === 'sem-conexao' ? 'rgba(255,255,255,.3)' : '#fff'} />
          </svg>
          <svg width="27" height="13" viewBox="0 0 27 13" aria-hidden>
            <rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="rgba(255,255,255,.4)" />
            <rect x="2" y="2" width="18" height="9" rx="2" fill="#fff" />
            <rect x="25" y="4.5" width="1.5" height="4" rx=".75" fill="rgba(255,255,255,.4)" />
          </svg>
        </span>
      </div>
      <div className="screen">
        <LayoutGroup id="shared">
          {opened && (
          <motion.div
            className="app-layer"
            animate={covered ? { scale: 0.93, borderRadius: 40, filter: 'brightness(0.7)' } : { scale: 1, borderRadius: 0, filter: 'brightness(1)' }}
            transition={spring.base}
            style={{ y: covered ? 8 : 0 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${runKey}-${s.tab}`} style={{ position: 'absolute', inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                <Screen title={titles[s.tab]} onTabHidden={setTabHidden} entrance={s.scenario === 'padrao' && s.tab === 'inicio'} go={go} scrollable={s.tab === 'inicio'}>
                  {s.tab === 'inicio' ? home : s.tab === 'biblioteca' ? <Biblioteca /> : s.tab === 'descobrir' ? <Descobrir /> : <Voce />}
                </Screen>
              </motion.div>
            </AnimatePresence>
            <TabBar hidden={tabHidden && !s.lesson} />
          </motion.div>
          )}
          <AnimatePresence>{s.lesson && <LessonView key={`${s.lesson.course}-${s.lesson.lessonOffset}`} />}</AnimatePresence>
        </LayoutGroup>
        <Sheet />
        <ContextMenu />
        {splash && <Splash key={`${bootKey}-${runKey}`} deviceRef={s.deviceRef} onOpen={() => setOpened(true)} onReveal={() => setGo(true)} onDone={() => { setGo(true); setSplash(false) }} />}
        <ToastView t={s.toastState} />
      </div>
      <div className="home-indicator" />
    </div>
  )
}

