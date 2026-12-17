import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { useEffect, type RefObject } from 'react'
import { Brasa } from './icons'

/*
  Abertura do app, em quatro tempos:
  1. A chama da Hotmart acende no escuro, com mola.
  2. A palavra "hotmart" sai de dentro dela, ao lado.
  3. A palavra se fecha de volta na chama.
  4. A chama voa até o primeiro card e pousa no anel da meta do dia;
     o fundo se abre e os cards da primeira dobra sobem um a um,
     com o anel da meta pronto quando a chama chega.
*/

const SIZE = 76
const SHIFT = -84 // quanto a chama anda para a esquerda para a marca ficar centralizada
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

export function Splash({ deviceRef, onOpen, onReveal, onDone }: { deviceRef: RefObject<HTMLDivElement | null>; onOpen: () => void; onReveal: () => void; onDone: () => void }) {
  const reduce = useReducedMotion()
  const lockup = useAnimationControls()
  const flame = useAnimationControls()
  const word = useAnimationControls()
  const veil = useAnimationControls()
  const glow = useAnimationControls()

  useEffect(() => {
    const dev = deviceRef.current
    if (reduce || !dev) {
      onOpen()
      onReveal()
      onDone()
      return
    }
    let alive = true
    dev.classList.add('flying')
    const end = () => {
      dev.classList.remove('flying')
      onDone()
    }
    ;(async () => {
      // 1. a chama acende
      glow.start({ opacity: 1, scale: 1, transition: { duration: 1.6, ease: [0.2, 0.8, 0.2, 1] } })
      await flame.start({ scale: 1, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } })
      await wait(250)
      if (!alive) return
      // 2. "hotmart" sai ao lado
      lockup.start({ x: SHIFT, transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } })
      await word.start({ opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } })
      await wait(900)
      if (!alive) return
      // 3. a palavra se fecha de volta na chama
      lockup.start({ x: 0, transition: { duration: 0.75, ease: [0.65, 0, 0.35, 1] } })
      await word.start({ opacity: 0, x: -24, clipPath: 'inset(0 100% 0 0)', transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } })
      await wait(250)
      if (!alive) return
      // 4. a home monta por baixo, a chama voa até o anel da meta e o fundo se abre
      onOpen()
      await frame()
      const target = dev.querySelector('[data-ember-target]')
      const d = dev.getBoundingClientRect()
      glow.start({ opacity: 0, scale: 1.4, y: -380, transition: { duration: 1.4, ease: [0.65, 0, 0.25, 1] } })
      veil.start({ opacity: 0, transition: { duration: 0.6, ease: 'easeOut' } })
      // os cards da primeira dobra sobem um a um enquanto a chama desliza; o anel da meta chega junto com ela
      onReveal()
      if (!target) {
        await flame.start({ opacity: 0, transition: { duration: 0.3 } })
        end()
        return
      }
      const t = target.getBoundingClientRect()
      // a camada da meta ainda está 28 px abaixo, subindo na cascata de entrada
      const tx = t.left + t.width / 2 - (d.left + d.width / 2)
      const ty = t.top + t.height / 2 - 28 - (d.top + d.height / 2)
      // desliza num só movimento contínuo até o anel, sem arranque nem quique;
      // o brilho se apaga no caminho para a chama pousar igual ao ícone do anel
      await flame.start({
        x: tx,
        y: ty,
        scale: t.width / SIZE,
        filter: 'drop-shadow(0 0 0px rgba(255, 64, 0, 0))',
        transition: { duration: 1.6, ease: [0.4, 0, 0.2, 1] },
      })
      // troca suave: o ícone do anel aparece por baixo e a chama da abertura se dissolve nele
      dev.classList.remove('flying')
      await flame.start({ opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } })
      end()
    })()
    return () => {
      alive = false
      dev.classList.remove('flying')
    }
  }, [])

  if (reduce) return null

  return (
    <div className="splash" aria-label="Abrindo o app Hotmart" role="img">
      <motion.div className="splash-veil" initial={{ opacity: 1 }} animate={veil} />
      <motion.div className="splash-glow" initial={{ opacity: 0, scale: 0.3, y: 0 }} animate={glow} />
      <motion.div className="splash-lockup" initial={{ x: 0 }} animate={lockup}>
        <motion.div className="splash-flame" initial={{ scale: 0.6, opacity: 0, x: 0, y: 0, filter: 'drop-shadow(0 0 18px rgba(255, 64, 0, 0.5))' }} animate={flame}>
          <Brasa size={SIZE} />
        </motion.div>
        <motion.span className="splash-word" initial={{ opacity: 0, x: -24, clipPath: 'inset(0 100% 0 0)' }} animate={word}>
          hotmart
        </motion.span>
      </motion.div>
    </div>
  )
}
