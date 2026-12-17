import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Brasa } from './icons'

// Molas suaves. "base" segue o token de 380 ms do design system.
const easeOut = [0.16, 1, 0.3, 1] as const

export const spring = {
  base: { type: 'spring', stiffness: 320, damping: 32, mass: 1 } as Transition,
  soft: { type: 'spring', stiffness: 200, damping: 28 } as Transition,
  snappy: { type: 'spring', stiffness: 520, damping: 34 } as Transition,
  bouncy: { type: 'spring', stiffness: 380, damping: 22 } as Transition,
}

// Entrada em cascata: cada camada sobe 28 px e aparece, 200 ms depois da anterior.
export const cascade = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.05 } },
}

export const rise = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: easeOut } },
}

// Revelação na rolagem: o card cresce, sobe e ganha foco; os itens de dentro vêm em seguida.
export const reveal = {
  hidden: { opacity: 0, y: 48, scale: 0.94, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: easeOut, staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

export const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
}

export const itemSide = {
  hidden: { opacity: 0, x: 48 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeOut } },
}

// Botão que afunda (0,97) e volta com mola.
export function Press({ children, className, scale = 0.97, ...rest }: HTMLMotionProps<'button'> & { scale?: number }) {
  return (
    <motion.button className={className} whileTap={{ scale }} transition={spring.snappy} {...rest}>
      {children}
    </motion.button>
  )
}

export function Progress({ value, delay = 0 }: { value: number; delay?: number }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: value }}
        transition={{ type: 'spring', stiffness: 90, damping: 20, delay }}
      />
    </div>
  )
}

export function SectionHead({ over, title, action, onAction }: { over: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">{over}</div>
        <h2>{title}</h2>
      </div>
      {action && (
        <Press className="text-btn" onClick={onAction}>
          {action}
        </Press>
      )}
    </div>
  )
}

// Anel em brasa: apagado (0), aquecendo (0 < v < 1) e aceso (1).
export function EmberRing({ value, size = 72, stroke = 5, celebrate = 0, sleeping = false, target = false }: { value: number; size?: number; stroke?: number; celebrate?: number; sleeping?: boolean; target?: boolean }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const lit = value >= 1
  const reduce = useReducedMotion()
  const gid = `ring-${size}`
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      {lit && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.62 }}
          style={{ position: 'absolute', inset: -8, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,106,46,.45), transparent)', filter: 'blur(6px)' }}
        />
      )}
      <svg width={size} height={size} style={{ position: 'relative', transform: 'rotate(-90deg)' }} aria-hidden>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF4000" />
            <stop offset="1" stopColor="#FFB02E" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.1)" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - Math.min(value, 1)) }}
          transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.25 }}
        />
      </svg>
      <motion.div
        key={celebrate}
        style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: value > 0 ? (lit ? '#FFB02E' : '#FF4000') : sleeping ? '#FF4000' : '#6E6E78' }}
        initial={celebrate ? { scale: 1 } : false}
        animate={celebrate && !reduce ? { scale: [1, 1.35, 1] } : sleeping && !reduce ? { opacity: [0.55, 1, 0.55] } : { scale: 1 }}
        transition={celebrate ? { duration: 0.62, ease: [0.2, 0.8, 0.2, 1] } : sleeping ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } : undefined}
      >
        <span data-ember-target={target ? '' : undefined} style={{ display: 'grid' }}>
          <Brasa size={size * 0.36} />
        </span>
      </motion.div>
      {celebrate > 0 && !reduce && <Sparks key={`s${celebrate}`} size={size} />}
    </div>
  )
}

function Sparks({ size }: { size: number }) {
  const n = 10
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.4
        const d = size * (0.55 + Math.random() * 0.35)
        return (
          <motion.span
            key={i}
            className="spark"
            style={{ left: size / 2 - 2.5, top: size / 2 - 2.5 }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d - 8, opacity: 0, scale: 0.4 }}
            transition={{ duration: 1.1, ease: [0.1, 0.7, 0.3, 1], delay: 0.15 + Math.random() * 0.1 }}
          />
        )
      })}
    </>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button className="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}>
      <motion.span className="knob" layout transition={spring.snappy} />
    </button>
  )
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const h = () => setM(mq.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [q])
  return m
}

export function Img({ src, alt = '' }: { src: string; alt?: string }) {
  return <img src={src} alt={alt} draggable={false} loading="eager" decoding="async" />
}

export function Fade({ children, k }: { children: ReactNode; k: string }) {
  return (
    <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
      {children}
    </motion.div>
  )
}
