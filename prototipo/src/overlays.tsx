import { AnimatePresence, LayoutGroup, animate, motion, useDragControls, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { courses, interestsAll, picks } from './data'
import * as I from './icons'
import { useApp, type SheetState } from './store'
import { EmberRing, Img, Press, Progress, spring } from './ui'

/* ---------------------------------------------------------------
   Aula: a capa do Continuar expande até virar o player.
   Arrastar o player para baixo fecha.
---------------------------------------------------------------- */

export function LessonView() {
  const { lesson, closeLesson, scenario } = useApp()
  const drag = useDragControls()
  const [playing, setPlaying] = useState(false)
  const c = lesson ? courses[lesson.course] : null
  const l = c && lesson ? c.lessons[Math.min(lesson.lessonOffset, c.lessons.length - 1)] : null
  const startAt = lesson && lesson.lessonOffset === 0 ? c?.progress ?? 0 : 0
  const prog = useMotionValue(startAt)
  const [p, setP] = useState(startAt)
  const y = useMotionValue(0)
  const bgOpacity = useTransform(y, [0, 300], [1, 0.3])

  useEffect(() => {
    prog.set(startAt)
    setP(startAt)
    setPlaying(false)
  }, [lesson?.course, lesson?.lessonOffset])

  useEffect(() => {
    if (!playing) return
    const ctrl = animate(prog, 1, {
      duration: (1 - prog.get()) * 9,
      ease: 'linear',
      onUpdate: (v) => setP(v),
      onComplete: () => {
        setPlaying(false)
        setTimeout(() => closeLesson(true), 450)
      },
    })
    return () => ctrl.stop()
  }, [playing])

  if (!lesson || !c || !l) return null
  const total = l.minutes * 60
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
  const nextLessons = c.lessons.slice(lesson.lessonOffset)
  const num = c.lessonIndex + lesson.lessonOffset

  return (
    <motion.div
      className="lesson"
      style={{ y, background: 'transparent' }}
      drag="y"
      dragListener={false}
      dragControls={drag}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.7 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 110 || info.velocity.y > 600) closeLesson(false)
      }}
      exit={{ transition: { duration: 0.4 } }}
    >
      <motion.div
        style={{ position: 'absolute', inset: 0, background: 'var(--bg-base)', opacity: bgOpacity, zIndex: 0 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="player" onPointerDown={(e) => drag.start(e)} style={{ touchAction: 'none' }}>
          <motion.div
            layoutId={lesson.shared ? `cover-${c.id}` : undefined}
            initial={lesson.shared ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={lesson.shared ? undefined : { opacity: 0 }}
            transition={spring.base}
            style={{ position: 'absolute', inset: 0, borderRadius: 0, overflow: 'hidden' }}
          >
            <Img src={c.cover} />
          </motion.div>
          <motion.div className="shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ...spring.base, delay: 0.12 }}>
            <Press className="icon-btn close" aria-label="Fechar aula" onClick={() => closeLesson(false)} scale={0.9}>
              <I.ChevronDown size={20} />
            </Press>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ ...spring.bouncy, delay: 0.18 }} style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
            <Press className="big-play" style={{ pointerEvents: 'auto' }} aria-label={playing ? 'Pausar' : 'Reproduzir'} onClick={() => setPlaying(!playing)} onPointerDown={(e) => e.stopPropagation()} scale={0.9}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={playing ? 'pa' : 'pl'} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={spring.snappy} style={{ display: 'grid' }}>
                  {playing ? <I.Pause size={30} /> : <I.Play size={30} />}
                </motion.span>
              </AnimatePresence>
            </Press>
          </motion.div>
          <motion.div className="scrub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.2 }}>
            <span>{fmt(p * total)}</span>
            <div className="progress">
              <div style={{ transform: `scaleX(${p})` }} />
            </div>
            <span>{fmt(total)}</span>
          </motion.div>
        </div>

        <motion.div
          className="lesson-body"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24, transition: { duration: 0.18 } }}
          transition={{ ...spring.soft, delay: 0.1 }}
        >
          <div className="eyebrow">
            {c.title}
            {scenario === 'sem-conexao' && ' · offline'}
          </div>
          <h1>{l.title}</h1>
          <div className="sub">
            Módulo {c.module} · Aula {num} de {c.lessonsInModule} · {l.minutes} min
          </div>
          <div style={{ height: 20 }} />
          <Press className="btn primary" onClick={() => closeLesson(true)}>
            <I.Check size={20} /> Concluir aula
          </Press>
          <div style={{ height: 28 }} />
          <div className="eyebrow">Neste módulo</div>
          <div className="next-list glass">
            {nextLessons.map((n, i) => (
              <div className="next" key={n.title}>
                <span className={`num ${i === 0 ? 'on' : ''}`}>{i === 0 ? <I.Play size={12} /> : num + i}</span>
                <span className="t">{n.title}</span>
                <span className="d">{n.minutes} min</span>
              </div>
            ))}
          </div>
          <div style={{ height: 20 }} />
          <div className="eyebrow">Material da aula</div>
          <div className="next-list glass">
            <div className="next">
              <span className="num">
                <I.Download size={14} />
              </span>
              <span className="t">Resumo e exercício em PDF</span>
              <span className="d">2 MB</span>
            </div>
            <div className="next">
              <span className="num">
                <I.Users size={14} />
              </span>
              <span className="t">Comentários da turma</span>
              <span className="d">18</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------
   Folha que sobe com mola e fecha ao arrastar para baixo
---------------------------------------------------------------- */

export function Sheet() {
  const { sheet, setSheet } = useApp()
  const close = () => setSheet(null)
  return (
    <AnimatePresence>
      {sheet && (
        <>
          <motion.div key="bd" className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={close} />
          <motion.div
            key="sh"
            className="sheet"
            role="dialog"
            aria-modal="true"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 36 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.8 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 500) close()
            }}
          >
            <div className="grabber" />
            <div className="sheet-scroll" onPointerDownCapture={(e) => (e.currentTarget.scrollTop > 0 ? e.stopPropagation() : undefined)}>
              <SheetBody s={sheet} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function SheetBody({ s }: { s: NonNullable<SheetState> }) {
  switch (s.kind) {
    case 'meta':
      return <MetaSheet />
    case 'notif':
      return <NotifSheet />
    case 'course':
      return <CourseSheet id={s.id} />
    case 'pick':
      return <PickSheet id={s.id} />
    case 'interests':
      return <InterestsSheet />
    case 'contas':
      return <ContasSheet />
    case 'desafio':
      return <DesafioSheet />
  }
}

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: spring.soft } }
const S = ({ children }: { children: ReactNode }) => (
  <motion.div variants={stagger} initial="hidden" animate="show">
    {children}
  </motion.div>
)
const It = ({ children, style }: { children: ReactNode; style?: React.CSSProperties }) => (
  <motion.div variants={item} style={style}>
    {children}
  </motion.div>
)

function MetaSheet() {
  const { metaGoal, setMetaGoal, metaDone, streak, celebrate } = useApp()
  const done = metaDone >= metaGoal
  const days = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
  const on = [true, true, done, false, false, false, false]
  return (
    <S>
      <It style={{ display: 'grid', placeItems: 'center', marginTop: 6 }}>
        <EmberRing value={metaDone / metaGoal} size={108} stroke={7} celebrate={celebrate} />
      </It>
      <It style={{ textAlign: 'center' }}>
        <h2 style={{ marginTop: 14 }}>{streak} dias seguidos</h2>
        <p>{done ? 'Meta de hoje batida. Sua brasa está acesa até amanhã.' : `Faltam ${metaGoal - metaDone} min para acender a brasa de hoje.`}</p>
      </It>
      <It>
        <div className="week">
          {days.map((d, i) => (
            <div className="day" key={i}>
              <span className={`dot ${on[i] ? 'on' : ''} ${i === 2 ? 'today' : ''}`}>
                <I.Brasa size={16} />
              </span>
              {d}
            </div>
          ))}
        </div>
      </It>
      <It>
        <div className="stat-row">
          <div className="stat glass">
            <div className="n">21</div>
            <div className="l">dias de recorde</div>
          </div>
          <div className="stat glass">
            <div className="n">1</div>
            <div className="l">dia para congelar</div>
          </div>
        </div>
      </It>
      <It>
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          Meta diária
        </div>
        <LayoutGroup id="meta-seg">
          <div className="seg">
            {[5, 10, 15, 20, 30].map((m) => (
              <button key={m} aria-pressed={metaGoal === m} onClick={() => setMetaGoal(m)}>
                {metaGoal === m && <motion.span className="on" layoutId="meta-on" transition={spring.bouncy} />}
                <span>{m}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <p style={{ fontSize: 12.5, marginTop: 10 }}>Perdeu um dia? Você pode congelar a ofensiva uma vez por semana, sem perder o que construiu.</p>
      </It>
    </S>
  )
}

function NotifSheet() {
  const { setSheet, openLesson } = useApp()
  return (
    <S>
      <It>
        <h2>Novidades</h2>
        <p>Só o que vem dos seus cursos e da sua turma.</p>
      </It>
      <It>
        <div className="list-card glass">
          <Press
            className="list-row"
            onClick={() => {
              setSheet(null)
              setTimeout(() => openLesson({ course: 'copy', lessonOffset: 0, shared: false }), 250)
            }}
            scale={0.98}
          >
            <span className="news">
              <span className="ic accent">
                <I.Sparkle size={18} />
              </span>
            </span>
            <span className="grow">
              <div style={{ fontWeight: 550 }}>Aula nova: Headlines que prendem</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Copywriting que vende · há 2 h</div>
            </span>
          </Press>
          <Press className="list-row" onClick={() => setSheet({ kind: 'desafio' })} scale={0.98}>
            <span className="news">
              <span className="ic">
                <I.Users size={18} />
              </span>
            </span>
            <span className="grow">
              <div style={{ fontWeight: 550 }}>Desafio da turma começou</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Design de interfaces · ontem</div>
            </span>
          </Press>
          <div className="list-row">
            <span className="news">
              <span className="ic">
                <I.Clock size={18} />
              </span>
            </span>
            <span className="grow">
              <div style={{ fontWeight: 550 }}>Fotografia com celular libera em 3 dias</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>Avisamos quando abrir</div>
            </span>
          </div>
        </div>
      </It>
    </S>
  )
}

function CourseSheet({ id }: { id: keyof typeof courses }) {
  const { setSheet, openLesson, toast } = useApp()
  const c = courses[id]
  const waiting = id === 'foto'
  return (
    <S>
      <It>
        <div className="hero">
          <Img src={c.cover} />
        </div>
      </It>
      <It>
        <div className="eyebrow">{c.category} · {c.totalLessons} aulas</div>
        <h2>{c.title}</h2>
        <p>{waiting ? 'O produtor libera o conteúdo em 3 dias. Vamos te avisar quando abrir.' : `Módulo ${c.module} de ${c.modules} · ${Math.round(c.courseProgress * 100)}% concluído`}</p>
      </It>
      {!waiting && (
        <It style={{ marginBottom: 18 }}>
          <Progress value={c.courseProgress} />
        </It>
      )}
      <It>
        {waiting ? (
          <Press
            className="btn glass-btn"
            onClick={() => {
              setSheet(null)
              toast('Pronto, avisamos quando liberar', 'check')
            }}
          >
            <I.Bell size={18} /> Me avise quando liberar
          </Press>
        ) : (
          <Press
            className="btn primary"
            onClick={() => {
              setSheet(null)
              setTimeout(() => openLesson({ course: id, lessonOffset: 0, shared: false }), 250)
            }}
          >
            <I.Play size={18} /> {c.progress > 0 ? 'Continuar aula' : 'Começar agora'}
          </Press>
        )}
      </It>
      {!waiting && (
        <It style={{ marginTop: 22 }}>
          <div className="eyebrow">Próximas aulas</div>
          <div className="next-list glass">
            {c.lessons.map((n, i) => (
              <div className="next" key={n.title}>
                <span className={`num ${i === 0 ? 'on' : ''}`}>{c.lessonIndex + i}</span>
                <span className="t">{n.title}</span>
                <span className="d">{n.minutes} min</span>
              </div>
            ))}
          </div>
        </It>
      )}
    </S>
  )
}

function PickSheet({ id }: { id: string }) {
  const { setSheet, toast } = useApp()
  const p = picks[id]
  return (
    <S>
      <It>
        <div className="hero" style={{ height: 240 }}>
          <Img src={p.cover} />
        </div>
      </It>
      <It>
        <div className="eyebrow">
          {p.category} · {p.lessons} aulas · {p.hours}
        </div>
        <h2>{p.title}</h2>
        <div className="reason" style={{ marginBottom: 12, fontSize: 13.5 }}>
          <I.Brasa size={14} />
          <span>{p.reason}</span>
        </div>
        <p>{p.about}</p>
        <p style={{ fontSize: 13, marginTop: -8 }}>Com {p.author}</p>
      </It>
      <It style={{ display: 'grid', gap: 10 }}>
        <Press
          className="btn primary"
          onClick={() => {
            setSheet(null)
            toast('Abrindo a página do curso', 'info')
          }}
        >
          Conhecer o curso
        </Press>
        <Press
          className="btn glass-btn"
          onClick={() => {
            setSheet(null)
            toast('Salvo para depois', 'check')
          }}
        >
          <I.Bookmark size={18} /> Salvar para depois
        </Press>
      </It>
    </S>
  )
}

function InterestsSheet() {
  const { interests, setInterests } = useApp()
  const toggle = (t: string) => setInterests(interests.includes(t) ? interests.filter((x) => x !== t) : [...interests, t])
  return (
    <S>
      <It>
        <h2>O que a home aprendeu</h2>
        <p>Usamos o que você mais estuda e procura para sugerir cursos. Ajuste quando quiser: as indicações mudam na hora.</p>
      </It>
      <It>
        <div className="chips">
          {interestsAll.map((t) => (
            <motion.button key={t} className="chip" aria-pressed={interests.includes(t)} onClick={() => toggle(t)} whileTap={{ scale: 0.92 }} transition={spring.bouncy}>
              {interests.includes(t) && <I.Check size={15} />}
              {t}
            </motion.button>
          ))}
        </div>
      </It>
      <It style={{ marginTop: 22 }}>
        <div className="eyebrow" style={{ marginBottom: 6 }}>
          Por que esses?
        </div>
        <p style={{ fontSize: 13 }}>Design e IA são os cursos em que você mais passa tempo. Marketing veio das suas buscas desta semana.</p>
      </It>
    </S>
  )
}

function ContasSheet() {
  const { setSheet, toast } = useApp()
  return (
    <S>
      <It>
        <div style={{ width: 56, height: 56, borderRadius: 28, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)', marginBottom: 12 }}>
          <I.Link size={26} />
        </div>
        <h2>Juntar minhas contas</h2>
        <p>Se você comprou com outro e-mail, a gente encontra esses cursos e traz tudo para cá. Você confirma pelo e-mail antigo.</p>
      </It>
      <It>
        <div className="glass" style={{ borderRadius: 18, padding: '14px 16px', fontSize: 15, color: 'var(--text-3)', marginBottom: 14 }}>
          E-mail da outra conta
        </div>
        <Press
          className="btn primary"
          onClick={() => {
            setSheet(null)
            toast('Enviamos um link de confirmação', 'check')
          }}
        >
          Enviar confirmação
        </Press>
      </It>
    </S>
  )
}

function DesafioSheet() {
  const { setSheet, toast } = useApp()
  return (
    <S>
      <It>
        <div style={{ width: 56, height: 56, borderRadius: 28, display: 'grid', placeItems: 'center', background: 'rgba(255,255,255,.08)', marginBottom: 12 }}>
          <I.Users size={26} />
        </div>
        <div className="eyebrow">Turma de Design de interfaces</div>
        <h2>Redesenhar uma tela em 7 dias</h2>
        <p>Um passo por dia, com feedback da turma no final. 4 de 9 colegas já começaram.</p>
      </It>
      <It>
        <Press
          className="btn primary"
          onClick={() => {
            setSheet(null)
            toast('Você entrou no desafio da turma', 'brasa')
          }}
        >
          Participar do desafio
        </Press>
      </It>
    </S>
  )
}

/* ---------------------------------------------------------------
   Pressionar e segurar um card de Descobrir
---------------------------------------------------------------- */

export function ContextMenu() {
  const { ctx, setCtx, hidePick, toast, setSheet, deviceRef } = useApp()
  const close = () => setCtx(null)
  const devH = deviceRef.current?.clientHeight ?? 800
  return (
    <AnimatePresence>
      {ctx && (
        <motion.div className="ctx-layer" key="ctx" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div className="ctx-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={close} />
          {(() => {
            const r = ctx.rect
            const menuH = 140
            const below = r.y + r.h + 12 + menuH < devH - 20
            const cardY = below ? r.y : Math.max(70, devH - 20 - menuH - 12 - r.h)
            const menuY = cardY + r.h + 12
            const x = Math.min(Math.max(16, r.x), 390 - 16 - 250)
            return (
              <>
                <motion.div
                  className="ctx-card"
                  style={{ left: r.x, width: r.w, height: r.h }}
                  initial={{ top: r.y, scale: 1 }}
                  animate={{ top: cardY, scale: 1.04 }}
                  exit={{ top: r.y, scale: 1, opacity: 0, transition: { duration: 0.25 } }}
                  transition={spring.bouncy}
                >
                  <Img src={picks[ctx.pickId].cover} />
                </motion.div>
                <motion.div className="ctx-menu" style={{ left: x, top: menuY }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={spring.bouncy} role="menu">
                  <button
                    role="menuitem"
                    onClick={() => {
                      close()
                      toast('Salvo para depois', 'check')
                    }}
                  >
                    Salvar para depois <I.Bookmark size={18} />
                  </button>
                  <button
                    role="menuitem"
                    onClick={() => {
                      close()
                      setTimeout(() => setSheet({ kind: 'pick', id: ctx.pickId }), 200)
                    }}
                  >
                    Por que essa indicação? <I.Info size={18} />
                  </button>
                  <button
                    role="menuitem"
                    className="danger"
                    onClick={() => {
                      const id = ctx.pickId
                      close()
                      setTimeout(() => {
                        hidePick(id)
                        toast('Entendido. Menos indicações como essa', 'check')
                      }, 250)
                    }}
                  >
                    Não tenho interesse <I.EyeOff size={18} />
                  </button>
                </motion.div>
              </>
            )
          })()}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------------------------------------------------------------
   Aviso no topo, como uma ilha que se abre
---------------------------------------------------------------- */

export function ToastView({ t }: { t: { id: number; text: string; icon?: 'brasa' | 'check' | 'info' } | null }) {
  return (
    <AnimatePresence>
      {t && (
        <motion.div
          key={t.id}
          className="toast"
          role="status"
          initial={{ x: '-50%', scaleX: 0.35, scaleY: 0.8, opacity: 0 }}
          animate={{ x: '-50%', scaleX: 1, scaleY: 1, opacity: 1 }}
          exit={{ x: '-50%', scaleX: 0.35, scaleY: 0.8, opacity: 0 }}
          style={{ transformOrigin: '50% 50%' }}
          transition={spring.bouncy}
        >
          <span className="ic">{t.icon === 'check' ? <I.Check size={16} /> : t.icon === 'info' ? <I.Info size={16} /> : <I.Brasa size={15} />}</span>
          {t.text}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
