import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { createContext, useContext, useRef, useState, type ReactNode, type PointerEvent as RPE } from 'react'
import { useInView, useTransform, type MotionValue } from 'motion/react'
import { courses, interestsAll, picks, scenarios, type Course, type Pick } from './data'
import * as I from './icons'
import { useApp, type Tab } from './store'
import { EmberRing, Img, Press, Progress, SectionHead, Toggle, cascade, item, itemSide, reveal, rise, spring } from './ui'

/* ---------------------------------------------------------------
   Tela com rolagem: título grande que vira barra de vidro e
   barra de abas que some ao descer e volta ao subir.
---------------------------------------------------------------- */

// Só a home padrão tem entrada em cascata e revelação na rolagem; os outros cenários abrem prontos.
type ScreenInfo = { entrance: boolean; root: React.RefObject<HTMLDivElement | null> | null; scrollY: MotionValue<number> | null }
const ScreenCtx = createContext<ScreenInfo>({ entrance: false, root: null, scrollY: null })

export function Screen({ title, children, onTabHidden, entrance, go = true, scrollable, scrollRef: ext }: { title: string; children: ReactNode; onTabHidden: (h: boolean) => void; entrance: boolean; go?: boolean; scrollable: boolean; scrollRef?: React.RefObject<HTMLDivElement | null> }) {
  const own = useRef<HTMLDivElement>(null)
  const ref = ext ?? own
  const { scrollY } = useScroll({ container: ref })
  const [compact, setCompact] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    // A barra de abas fica sempre fixa (pedido da Isa); só o título vira barra de vidro.
    setCompact(y > 64)
  })
  return (
    <>
      <AnimatePresence>
        {compact && (
          <motion.div className="compact-bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <motion.span initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }} transition={spring.base}>
              {title}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={scrollable ? 'scroller' : 'scroller static'} ref={ref}>
        <motion.div
          className="aurora"
          animate={{ opacity: [0.85, 1, 0.85], scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ScreenCtx.Provider value={{ entrance, root: ref, scrollY }}>
          {entrance ? (
            <motion.div className="stack" variants={cascade} initial="hidden" animate={go ? 'show' : 'hidden'}>
              {children}
            </motion.div>
          ) : (
            <div className="stack">{children}</div>
          )}
        </ScreenCtx.Provider>
      </div>
    </>
  )
}

// "tight" aproxima as camadas da primeira dobra: meta, continuar e sugestão cabem sem rolar.
// Na home padrão, a primeira dobra entra em cascata e o resto se abre conforme a rolagem.
function Layer({ children, className, id, tight }: { children: ReactNode; className?: string; id?: string; tight?: boolean }) {
  const { entrance } = useContext(ScreenCtx)
  const cls = [className, tight ? 'tight' : ''].filter(Boolean).join(' ') || undefined
  const fold = tight || className?.includes('top')
  if (!entrance)
    return (
      <section className={cls} id={id}>
        {children}
      </section>
    )
  if (fold)
    return (
      <motion.section variants={rise} className={cls} id={id}>
        {children}
      </motion.section>
    )
  return (
    <Reveal className={cls} id={id}>
      {children}
    </Reveal>
  )
}

// Abaixo da primeira dobra: o card só se abre quando entra na tela, acima da barra de abas.
function Reveal({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  const { root } = useContext(ScreenCtx)
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { root: root ?? undefined, once: true, amount: 0.3, margin: '0px 0px -110px 0px' })
  return (
    <motion.section ref={ref} className={className} id={id} variants={reveal} initial="hidden" animate={seen ? 'show' : 'hidden'}>
      {children}
    </motion.section>
  )
}

/* ---------------------------------------------------------------
   Blocos da home
---------------------------------------------------------------- */

function Top({ greeting, date = 'Terça, 16 de dezembro' }: { greeting: string; date?: string }) {
  const { setSheet, setTab } = useApp()
  return (
    <Layer className="top">
      <div>
        <div className="date">{date}</div>
        <h1>{greeting}</h1>
      </div>
      <div className="actions">
        <Press className="icon-btn" aria-label="Novidades, 2 não lidas" onClick={() => setSheet({ kind: 'notif' })} scale={0.9}>
          <I.Bell size={20} />
          <span className="badge" />
        </Press>
        <Press className="avatar-btn" aria-label="Você" onClick={() => setTab('voce')} scale={0.9}>
          <I.Avatar />
        </Press>
      </div>
    </Layer>
  )
}

function MetaCard() {
  const { metaGoal, metaDone, streak, celebrate, setSheet } = useApp()
  const done = metaDone >= metaGoal
  const left = Math.max(metaGoal - metaDone, 0)
  return (
    <Layer tight>
      <Press className="meta glass" onClick={() => setSheet({ kind: 'meta' })} aria-label={done ? 'Meta de hoje batida' : `Meta de hoje, faltam ${left} minutos`}>
        <EmberRing value={metaDone / metaGoal} celebrate={celebrate} size={58} stroke={4.5} target />
        <div className="txt">
          <div className="k">Meta de hoje · {metaGoal} min</div>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={done ? 'd' : 'p'} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={spring.base}>
              <div className="v">{done ? 'Meta batida!' : `Faltam ${left} min`}</div>
              <div className="s">{streak} dias seguidos</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <I.Chevron size={18} style={{ color: 'var(--text-3)' }} />
      </Press>
    </Layer>
  )
}

// Capa viva: zoom lento (Ken Burns), parallax com a rolagem e a luz da luminária respirando.
function LivingCover({ src }: { src: string }) {
  const { scrollY } = useContext(ScreenCtx)
  const fallback = useRef(0)
  const y = useTransform(scrollY ?? (fallback as unknown as MotionValue<number>), [0, 400], [0, 36])
  return (
    <>
      <motion.div
        style={{ position: 'absolute', inset: '-12% 0', y: scrollY ? y : 0 }}
        initial={{ scale: 1.04 }}
        animate={{ scale: 1.14, x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <Img src={src} />
      </motion.div>
      <motion.div
        className="lamp-glow"
        animate={{ opacity: [0.55, 0.95, 0.7, 1, 0.55] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  )
}

type ContinueProps = {
  course: Course
  pill: ReactNode
  title: string
  line: string
  progress?: number
  cta: string
  onOpen: () => void
}

function ContinueCard({ course, pill, title, line, progress, cta, onOpen, alive }: ContinueProps & { alive?: boolean }) {
  return (
    <motion.div className="continue" whileTap={{ scale: 0.985 }} transition={spring.snappy} onClick={onOpen} role="button" tabIndex={0} aria-label={`${cta}: ${title}`} onKeyDown={(e) => e.key === 'Enter' && onOpen()}>
      <motion.div className="cover" layoutId={`cover-${course.id}`} style={{ borderRadius: 36 }} transition={spring.base}>
        {alive ? <LivingCover src={course.cover} /> : <Img src={course.cover} />}
      </motion.div>
      <span className="pill">{pill}</span>
      <div className="panel">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={spring.base}>
            <div className="cat">{course.title}</div>
            <h2>{title}</h2>
            <div className="meta-line">{line}</div>
            {progress !== undefined && <Progress value={progress} delay={0.4} />}
          </motion.div>
        </AnimatePresence>
        <div style={{ height: 16 }} />
        <div className="btn primary">
          <I.Play size={18} /> {cta}
        </div>
      </div>
    </motion.div>
  )
}

function Suggest() {
  const { openLesson, metaDone, metaGoal } = useApp()
  const done = metaDone >= metaGoal
  return (
    <Press className="suggest glass" onClick={() => openLesson({ course: 'ia', lessonOffset: 1, shared: false })}>
      <div className="thumb">
        <Img src={courses.ia.cover} />
      </div>
      <div>
        <div className="lbl">
          <I.Sparkle size={13} /> Sugestão para agora
        </div>
        <h3>Prompts que funcionam</h3>
        <p>{done ? 'Meta batida. Se quiser manter o ritmo, essa aula de 12 min combina com o que você estudou hoje.' : '12 min de IA generativa: fecha sua meta de hoje, no horário em que você costuma estudar.'}</p>
      </div>
    </Press>
  )
}

type Row = { id: keyof typeof courses; sub: string; progress?: number; chip?: { text: string; kind?: 'new'; icon?: ReactNode } }

function CourseList({ rows }: { rows: Row[] }) {
  const { setSheet } = useApp()
  return (
    <div className="list-card glass">
      {rows.map((r, i) => (
        <Press key={r.id} variants={item} className="item" onClick={() => setSheet({ kind: 'course', id: r.id })} scale={0.98}>
          <div className="thumb">
            <Img src={courses[r.id].cover} />
          </div>
          <div className="body">
            <h3>{courses[r.id].title}</h3>
            <div className="sub">{r.sub}</div>
            {r.progress !== undefined && <Progress value={r.progress} delay={0.5 + i * 0.08} />}
            {r.chip && (
              <span className={`state-chip ${r.chip.kind ?? ''}`}>
                {r.chip.icon}
                {r.chip.text}
              </span>
            )}
          </div>
        </Press>
      ))}
    </div>
  )
}

function News() {
  const { openLesson, setSheet } = useApp()
  return (
    <div className="list-card glass">
      <Press variants={item} className="news" onClick={() => openLesson({ course: 'copy', lessonOffset: 0, shared: false })} scale={0.98}>
        <span className="ic accent">
          <I.Sparkle size={18} />
        </span>
        <div>
          <div className="from">Copywriting que vende</div>
          <div className="what">Aula nova: Headlines que prendem</div>
          <div className="when">há 2 h</div>
        </div>
      </Press>
      <Press variants={item} className="news" onClick={() => setSheet({ kind: 'desafio' })} scale={0.98}>
        <span className="ic">
          <I.Users size={18} />
        </span>
        <div>
          <div className="from">Turma de Design de interfaces</div>
          <div className="what">Desafio: redesenhar uma tela em 7 dias</div>
          <div className="when">4 de 9 colegas já começaram</div>
        </div>
      </Press>
    </div>
  )
}

/* Card de Descobrir: toque abre o curso; pressionar e segurar abre o menu de contexto. */
function DiscoverCard({ pick, reason }: { pick: Pick; reason?: string }) {
  const { setSheet, setCtx, deviceRef } = useApp()
  const imgRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const start = useRef({ x: 0, y: 0 })
  const fired = useRef(false)

  const down = (e: RPE) => {
    fired.current = false
    start.current = { x: e.clientX, y: e.clientY }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const el = imgRef.current
      const dev = deviceRef.current
      if (!el || !dev) return
      fired.current = true
      const a = el.getBoundingClientRect()
      const b = dev.getBoundingClientRect()
      if (navigator.vibrate) navigator.vibrate(8)
      setCtx({ pickId: pick.id, rect: { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height } })
    }, 460)
  }
  const move = (e: RPE) => {
    if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8) window.clearTimeout(timer.current)
  }
  const up = () => window.clearTimeout(timer.current)

  return (
    <motion.div
      layout
      variants={itemSide}
      className="dcard glass"
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}
      transition={spring.base}
      whileTap={{ scale: 0.97 }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={up}
      onContextMenu={(e) => e.preventDefault()}
      onClick={() => !fired.current && setSheet({ kind: 'pick', id: pick.id })}
      role="button"
      tabIndex={0}
      aria-label={`${pick.title}. ${reason ?? pick.reason}`}
      onKeyDown={(e) => e.key === 'Enter' && setSheet({ kind: 'pick', id: pick.id })}
    >
      <div className="img" ref={imgRef}>
        <Img src={pick.cover} />
      </div>
      <h3>{pick.title}</h3>
      <div className="reason">
        <I.Brasa size={13} />
        <span>{reason ?? pick.reason}</span>
      </div>
    </motion.div>
  )
}

// Carrossel de Descobrir: rola na horizontal (dedo, trackpad ou arrastando com o mouse) e os dots acompanham.
function DiscoverRow({ items }: { items: { id: string; reason?: string }[] }) {
  const { hiddenPicks } = useApp()
  const visible = items.filter((i) => !hiddenPicks.includes(i.id))
  const total = visible.length
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const drag = useRef<{ x: number; left: number; on: boolean } | null>(null)

  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const i = max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (total - 1))
    setActive(Math.min(total - 1, Math.max(0, i)))
  }

  return (
    <>
      <div
        className="carousel"
        ref={ref}
        onScroll={onScroll}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !ref.current) return
          drag.current = { x: e.clientX, left: ref.current.scrollLeft, on: false }
        }}
        onPointerMove={(e) => {
          const el = ref.current
          if (!drag.current || !el) return
          const dx = e.clientX - drag.current.x
          // só vira arrasto depois de 6 px, para o toque no card continuar funcionando
          if (!drag.current.on && Math.abs(dx) > 6) {
            drag.current.on = true
            el.style.scrollSnapType = 'none'
            el.setPointerCapture(e.pointerId)
          }
          if (drag.current.on) el.scrollLeft = drag.current.left - dx
        }}
        onPointerUp={() => {
          const el = ref.current
          if (!drag.current || !el) return
          const { on: was, left: from } = drag.current
          drag.current = null
          if (!was) return
          // vai para o card seguinte (ou anterior) na direção do arrasto, sem passar do fim da faixa
          const card = 232
          const max = el.scrollWidth - el.clientWidth
          const moved = el.scrollLeft - from
          const base = Math.round(from / card)
          const next = Math.abs(moved) < 30 ? base : base + Math.sign(moved)
          const left = Math.max(0, Math.min(max, next * card))
          el.scrollTo({ left, behavior: 'smooth' })
          window.setTimeout(() => (el.style.scrollSnapType = ''), 450)
        }}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((i) => (
            <DiscoverCard key={i.id} pick={picks[i.id]} reason={i.reason} />
          ))}
        </AnimatePresence>
      </div>
      <div className="dots" aria-hidden>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className="dot-slot">
            {i === active ? <motion.span className="dot on" layoutId={`dot-${items.map((x) => x.id).join('')}`} transition={spring.bouncy} /> : <span className="dot" />}
          </span>
        ))}
      </div>
    </>
  )
}

function LearnedInterests() {
  const { interests } = useApp()
  return (
    <>
      <div className="learned">
        <span>Feito com o que você mais estuda e procura</span>
      </div>
      <motion.div className="chips" layout style={{ marginBottom: 16 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {interests.map((t) => (
            <motion.span key={t} layout className="chip sm" aria-pressed="true" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring.bouncy}>
              <I.Check size={14} /> {t}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

/* ---------------------------------------------------------------
   Os 4 cenários da home
---------------------------------------------------------------- */

export function HomePadrao() {
  const { openLesson, designStep, setTab } = useApp()
  const c = courses.design
  const lesson = c.lessons[designStep]
  const n = c.lessonIndex + designStep
  return (
    <>
      <Top greeting="Boa noite, Isa" />
      <MetaCard />
      <Layer tight>
        <ContinueCard
          course={c}
          pill={
            <>
              <I.Play size={12} /> Continuar de onde parou
            </>
          }
          title={lesson.title}
          line={designStep === 0 ? `Módulo ${c.module} · Aula ${n} · faltam 8 min` : `Módulo ${c.module} · Aula ${n} · ${lesson.minutes} min`}
          progress={designStep === 0 ? c.progress : 0}
          cta={designStep === 0 ? 'Continuar aula' : 'Começar aula'}
          alive
          onOpen={() => openLesson({ course: 'design', lessonOffset: designStep, shared: true })}
        />
        <div style={{ height: 10 }} />
        <Suggest />
      </Layer>
      <Layer>
        <SectionHead over="Seus cursos" title="Em andamento e novos" action="Mostrar tudo" onAction={() => setTab('biblioteca')} />
        <CourseList
          rows={[
            { id: 'copy', sub: 'Módulo 2 · Aula 4 de 12', progress: 0.55 },
            { id: 'ia', sub: 'Comprado ontem · 16 aulas', chip: { text: 'Novo', kind: 'new', icon: <I.Brasa size={11} /> } },
            { id: 'foto', sub: 'Libera em 3 dias', chip: { text: 'Aguardando liberação', icon: <I.Clock size={12} /> } },
          ]}
        />
      </Layer>
      <Layer>
        <SectionHead over="Dos seus cursos" title="Novidades" />
        <News />
      </Layer>
      <Layer>
        <SectionHead over="Para você" title="Descobrir" action="Explorar tudo" onAction={() => setTab('descobrir')} />
        <LearnedInterests />
        <DiscoverRow items={[{ id: 'ux' }, { id: 'fin' }]} />
      </Layer>
    </>
  )
}

export function HomeRecemComprou() {
  const { openLesson, metaGoal, setMetaGoal, toast, setTab } = useApp()
  const c = courses.ia
  const opts = [5, 10, 20, 30]
  return (
    <>
      <Top greeting="Boa tarde, Isa" />
      <Layer tight>
        <ContinueCard
          course={c}
          pill={
            <>
              <I.Sparkle size={13} style={{ color: 'var(--accent-text)' }} /> Seu curso chegou
            </>
          }
          title="Comece pela primeira aula"
          line="16 aulas · 3 h 40 min no total"
          cta="Começar agora"
          onOpen={() => openLesson({ course: 'ia', lessonOffset: 0, shared: true })}
        />
      </Layer>
      <Layer tight>
        <div className="goal-card glass">
          <div className="head">
            <EmberRing value={opts.includes(metaGoal) ? opts.indexOf(metaGoal) / 4 + 0.25 : 0} size={48} stroke={4} />
            <div>
              <h3>Quanto tempo por dia?</h3>
              <div className="hint">Sua brasa acende quando você bate a meta.</div>
            </div>
          </div>
          <LayoutGroup id="goal">
            <div className="goal-opts" role="radiogroup" aria-label="Meta diária">
              {opts.map((o) => (
                <motion.button
                  key={o}
                  role="radio"
                  aria-checked={metaGoal === o}
                  aria-pressed={metaGoal === o}
                  whileTap={{ scale: 0.94 }}
                  transition={spring.snappy}
                  onClick={() => {
                    setMetaGoal(o)
                    toast(`Meta de ${o} min por dia combinada`, 'brasa')
                  }}
                >
                  {metaGoal === o && <motion.span className="sel" layoutId="goal-sel" transition={spring.bouncy} />}
                  <span>{o} min</span>
                </motion.button>
              ))}
            </div>
          </LayoutGroup>
          <div className="foot">Seg a sex · dá para mudar quando quiser</div>
        </div>
      </Layer>
      <Layer>
        <SectionHead over="Seus cursos" title="Em andamento e novos" action="Mostrar tudo" onAction={() => setTab('biblioteca')} />
        <CourseList
          rows={[
            { id: 'ia', sub: 'Comprado agora · 16 aulas', chip: { text: 'Novo', kind: 'new', icon: <I.Brasa size={11} /> } },
            { id: 'design', sub: 'Módulo 3 · Aula 2 de 10', progress: 0.38 },
          ]}
        />
      </Layer>
      <Layer>
        <SectionHead over="Para você" title="Descobrir" action="Explorar tudo" onAction={() => setTab('descobrir')} />
        <DiscoverRow items={[{ id: 'ux', reason: 'Quem comprou IA generativa na prática também fez' }, { id: 'copy' }]} />
      </Layer>
    </>
  )
}

export function HomeSemCompras() {
  const { setSheet, interests, setInterests, setTab } = useApp()
  const sel = interests
  const toggle = (t: string) => setInterests(sel.includes(t) ? sel.filter((x) => x !== t) : [...sel, t])
  const all = ['designC', 'iaC', 'fotoC', 'copy', 'fin']
  const ranked = [...all].sort((a, b) => Number(sel.includes(picks[b].category)) - Number(sel.includes(picks[a].category)))
  return (
    <>
      <Top greeting="Bom dia, Isa" />
      <Layer className="empty">
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <div style={{ width: 112, height: 112, borderRadius: 56, display: 'grid', placeItems: 'center', background: 'radial-gradient(closest-side, rgba(255,64,0,.18), rgba(255,64,0,.04) 70%, transparent)', border: '1px solid rgba(255,64,0,.18)' }}>
            <EmberRing value={0} size={64} stroke={4} sleeping />
          </div>
        </div>
        <h2>Seus cursos vão aparecer aqui</h2>
        <p>Comprou com outro e-mail? Junte as contas e tenha tudo num lugar só.</p>
        <Press className="btn primary" onClick={() => setSheet({ kind: 'contas' })}>
          Juntar minhas contas
        </Press>
        <Press
          className="text-btn"
          style={{ marginTop: 18, display: 'inline-block' }}
          onClick={() => document.getElementById('interesses')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          Ainda não comprei, quero explorar
        </Press>
      </Layer>
      <Layer id="interesses">
        <SectionHead over="Para começar" title="O que você quer aprender?" />
        <div className="chips">
          {interestsAll.map((t) => {
            const on = sel.includes(t)
            return (
              <motion.button key={t} className="chip" aria-pressed={on} onClick={() => toggle(t)} whileTap={{ scale: 0.92 }} layout transition={spring.bouncy}>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span initial={{ width: 0, opacity: 0 }} animate={{ width: 16, opacity: 1 }} exit={{ width: 0, opacity: 0 }} transition={spring.snappy} style={{ display: 'inline-flex', overflow: 'hidden' }}>
                      <I.Check size={15} />
                    </motion.span>
                  )}
                </AnimatePresence>
                {t}
              </motion.button>
            )
          })}
        </div>
      </Layer>
      <Layer>
        <SectionHead over="Para você" title="Descobrir" action="Explorar tudo" onAction={() => setTab('descobrir')} />
        <DiscoverRow items={ranked.map((id) => ({ id }))} />
      </Layer>
    </>
  )
}

export function HomeSemConexao() {
  const { openLesson } = useApp()
  const c = courses.design
  return (
    <>
      <motion.div variants={{ hidden: { y: -40, opacity: 0 }, show: { y: 0, opacity: 1, transition: spring.bouncy } }}>
        <div className="offline-banner glass">
          <I.Offline size={16} /> Sem conexão. Mostrando o que você baixou.
        </div>
      </motion.div>
      <Top greeting="Boa noite, Isa" />
      <Layer tight>
        <ContinueCard
          course={c}
          pill={
            <>
              <I.Download size={13} /> Baixado · funciona sem internet
            </>
          }
          title={c.lessons[0].title}
          line="Aula baixada · faltam 8 min"
          progress={c.progress}
          cta="Continuar offline"
          onOpen={() => openLesson({ course: 'design', lessonOffset: 0, shared: true })}
        />
      </Layer>
      <Layer>
        <SectionHead over="No seu celular" title="Baixados" />
        <CourseList
          rows={[
            { id: 'design', sub: '3 aulas baixadas · 42 min', chip: { text: 'Baixado', icon: <I.Download size={12} /> } },
            { id: 'copy', sub: '2 aulas baixadas · 25 min', chip: { text: 'Baixado', icon: <I.Download size={12} /> } },
          ]}
        />
      </Layer>
    </>
  )
}

/* ---------------------------------------------------------------
   Outras abas (só o necessário para a navegação fazer sentido)
---------------------------------------------------------------- */

export function Biblioteca() {
  const { scenario } = useApp()
  const [f, setF] = useState<'tudo' | 'andamento' | 'baixados'>(scenario === 'sem-conexao' ? 'baixados' : 'tudo')
  const rows: Row[] = [
    { id: 'design', sub: `${Math.round(courses.design.courseProgress * 100)}% concluído`, progress: courses.design.courseProgress },
    { id: 'copy', sub: `${Math.round(courses.copy.courseProgress * 100)}% concluído`, progress: courses.copy.courseProgress },
    { id: 'ia', sub: 'Novo · 16 aulas', chip: { text: 'Novo', kind: 'new', icon: <I.Brasa size={11} /> } },
    { id: 'foto', sub: 'Libera em 3 dias', chip: { text: 'Aguardando liberação', icon: <I.Clock size={12} /> } },
  ]
  const shown = rows.filter((r) => (f === 'tudo' ? true : f === 'andamento' ? r.progress !== undefined : courses[r.id].downloaded))
  return (
    <>
      <Layer className="top">
        <div>
          <div className="date">Tudo o que você comprou</div>
          <h1>Biblioteca</h1>
        </div>
      </Layer>
      {scenario === 'sem-compras' ? (
        <Layer className="empty">
          <p style={{ marginTop: 40 }}>Quando você comprar um curso, ele aparece aqui, sempre no mesmo lugar.</p>
        </Layer>
      ) : (
        <>
          <Layer>
            <LayoutGroup id="lib">
              <div className="seg">
                {(
                  [
                    ['tudo', 'Tudo'],
                    ['andamento', 'Em andamento'],
                    ['baixados', 'Baixados'],
                  ] as const
                ).map(([k, l]) => (
                  <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>
                    {f === k && <motion.span className="on" layoutId="lib-seg" transition={spring.bouncy} />}
                    <span>{l}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </Layer>
          <Layer>
            <motion.div layout transition={spring.base}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={f} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <CourseList rows={shown} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </Layer>
        </>
      )}
    </>
  )
}

export function Descobrir() {
  const { scenario, setSheet, hiddenPicks } = useApp()
  if (scenario === 'sem-conexao')
    return (
      <>
        <Layer className="top">
          <div>
            <div className="date">Para você</div>
            <h1>Descobrir</h1>
          </div>
        </Layer>
        <Layer className="empty">
          <div style={{ display: 'grid', placeItems: 'center', color: 'var(--text-3)', marginTop: 40 }}>
            <I.Offline size={40} />
          </div>
          <h2 style={{ fontSize: 22 }}>Sem conexão agora</h2>
          <p>As indicações voltam assim que a internet voltar. Seus cursos baixados continuam na Biblioteca.</p>
        </Layer>
      </>
    )
  const list = ['ux', 'fin', 'copy', 'fotoC'].filter((x) => !hiddenPicks.includes(x))
  const [hero, ...rest] = list
  return (
    <>
      <Layer className="top">
        <div>
          <div className="date">Para você</div>
          <h1>Descobrir</h1>
        </div>
      </Layer>
      <Layer>
        <LearnedInterests />
      </Layer>
      {hero && (
        <Layer>
          <Press className="continue" style={{ height: 300 }} onClick={() => setSheet({ kind: 'pick', id: hero })} scale={0.985}>
            <div className="cover" style={{ borderRadius: 36 }}>
              <Img src={picks[hero].cover} />
            </div>
            <span className="pill" style={{ maxWidth: 'calc(100% - 32px)' }}>
              <I.Brasa size={12} style={{ color: 'var(--accent-text)', flex: 'none' }} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{picks[hero].reason}</span>
            </span>
            <div className="panel" style={{ padding: '16px 18px' }}>
              <div className="cat">{picks[hero].category} · {picks[hero].lessons} aulas</div>
              <h2 style={{ fontSize: 22, margin: '6px 0 0' }}>{picks[hero].title}</h2>
            </div>
          </Press>
        </Layer>
      )}
      <Layer>
        <SectionHead over="Combina com você" title="Mais indicações" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {rest.map((id) => (
            <Press key={id} onClick={() => setSheet({ kind: 'pick', id })} scale={0.97} style={{ display: 'block' }}>
              <div className="dcard" style={{ width: '100%' }}>
                <div className="img" style={{ height: 200, borderRadius: 24 }}>
                  <Img src={picks[id].cover} />
                </div>
                <h3 style={{ fontSize: 15 }}>{picks[id].title}</h3>
                <div className="reason">
                  <I.Brasa size={12} />
                  <span>{picks[id].reason}</span>
                </div>
              </div>
            </Press>
          ))}
        </div>
      </Layer>
    </>
  )
}

export function Voce() {
  const { streak, metaGoal, metaDone, setSheet, reduceMotion, setReduceMotion, scenario, celebrate } = useApp()
  return (
    <>
      <Layer className="top">
        <div>
          <div className="date">Seu perfil</div>
          <h1>Você</h1>
        </div>
      </Layer>
      <Layer>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <I.Avatar size={64} />
          <div>
            <div style={{ fontSize: 20, fontWeight: 650, letterSpacing: '-0.02em' }}>Isa</div>
            <div style={{ fontSize: 13.5, color: 'var(--text-2)' }}>Estudando desde 2024 · 4 cursos</div>
          </div>
        </div>
      </Layer>
      {scenario !== 'sem-compras' && (
        <Layer>
          <Press className="meta glass" onClick={() => setSheet({ kind: 'meta' })}>
            <EmberRing value={metaDone / metaGoal} celebrate={celebrate} />
            <div className="txt">
              <div className="k">Ofensiva</div>
              <div className="v">{streak} dias seguidos</div>
              <div className="s">Seu recorde é 21 dias</div>
            </div>
            <I.Chevron size={18} style={{ color: 'var(--text-3)' }} />
          </Press>
        </Layer>
      )}
      <Layer>
        <SectionHead over="Ajustes" title="Do seu jeito" />
        <div className="list-card glass">
          <Press className="list-row" onClick={() => setSheet({ kind: 'meta' })} scale={0.98}>
            <I.Brasa size={18} style={{ color: 'var(--accent)' }} />
            <span className="grow">Meta diária</span>
            <span className="val">{metaGoal} min</span>
          </Press>
          <Press className="list-row" onClick={() => setSheet({ kind: 'interests' })} scale={0.98}>
            <I.Sparkle size={18} />
            <span className="grow">Interesses</span>
            <I.Chevron size={16} style={{ color: 'var(--text-3)' }} />
          </Press>
          <Press className="list-row" onClick={() => setSheet({ kind: 'contas' })} scale={0.98}>
            <I.Link size={18} />
            <span className="grow">Juntar contas</span>
            <I.Chevron size={16} style={{ color: 'var(--text-3)' }} />
          </Press>
          <div className="list-row">
            <I.Motion size={18} />
            <span className="grow">Reduzir movimento</span>
            <Toggle on={reduceMotion} onChange={setReduceMotion} label="Reduzir movimento" />
          </div>
        </div>
      </Layer>
      <Layer>
        <p style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--text-3)', margin: 0 }}>
          Protótipo do case Hotmart, feito por Isabela Yukari. Cursos, pessoas e números são fictícios. O processo completo está no{' '}
          <a href="https://github.com/Akiiiiyama/case-hotmart-home" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-text)' }}>
            repositório do case
          </a>
          .
        </p>
      </Layer>
    </>
  )
}

/* ---------------------------------------------------------------
   Barra de abas com pílula de vidro que desliza
---------------------------------------------------------------- */

const tabs: { id: Tab; label: string; Icon: (p: { size?: number }) => ReactNode }[] = [
  { id: 'inicio', label: 'Início', Icon: I.Home },
  { id: 'biblioteca', label: 'Biblioteca', Icon: I.Library },
  { id: 'descobrir', label: 'Descobrir', Icon: I.Compass },
  { id: 'voce', label: 'Você', Icon: I.User },
]

export function TabBar({ hidden }: { hidden: boolean }) {
  const { tab, setTab } = useApp()
  return (
    <motion.div className="tabbar-wrap" animate={{ y: hidden ? 130 : 0 }} transition={spring.base}>
      <div className="tabbar-veil" />
      <nav className="tabbar" aria-label="Navegação principal">
        <LayoutGroup id="tabs">
          {tabs.map(({ id, label, Icon }) => (
            <motion.button key={id} className="tab" aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)} whileTap={{ scale: 0.9 }} transition={spring.snappy}>
              {tab === id && <motion.span className="pillbg" layoutId="tab-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <Icon size={21} />
              <span>{label}</span>
            </motion.button>
          ))}
        </LayoutGroup>
      </nav>
    </motion.div>
  )
}
