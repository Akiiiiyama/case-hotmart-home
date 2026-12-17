// Modo toque (?embed sem demo): o mouse se comporta como um dedo no aparelho.
// Cursor redondo, ponto de toque ao pressionar, arrastar para rolar e inércia ao soltar.

export function enableTouchMode() {
  document.documentElement.classList.add('touchmode')
  const dot = document.createElement('div')
  dot.className = 'demo-touch'
  document.body.appendChild(dot)

  let drag: { y: number; top: number; el: HTMLElement; moved: boolean; v: number; t: number; last: number } | null = null
  let raf = 0

  const place = (e: PointerEvent) => {
    dot.style.left = `${e.clientX}px`
    dot.style.top = `${e.clientY}px`
  }

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      place(e)
      dot.classList.remove('on')
      dot.classList.add('hold')
      cancelAnimationFrame(raf)
      const target = e.target as HTMLElement
      const scroller = target.closest<HTMLElement>('.scroller')
      // carrosséis já têm o próprio arraste horizontal
      if (scroller && !target.closest('.carousel')) {
        drag = { y: e.clientY, top: scroller.scrollTop, el: scroller, moved: false, v: 0, t: performance.now(), last: e.clientY }
      }
    },
    true,
  )

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      if (dot.classList.contains('hold')) place(e)
      if (!drag) return
      const dy = e.clientY - drag.y
      if (!drag.moved && Math.abs(dy) > 6) drag.moved = true
      if (drag.moved) {
        drag.el.scrollTop = drag.top - dy
        const now = performance.now()
        const dt = Math.max(1, now - drag.t)
        drag.v = 0.8 * ((drag.last - e.clientY) / dt) + 0.2 * drag.v
        drag.t = now
        drag.last = e.clientY
        drag.el.dispatchEvent(new Event('scroll'))
      }
    },
    true,
  )

  const release = () => {
    dot.classList.remove('hold')
    if (!drag) return
    const d = drag
    drag = null
    if (!d.moved) return
    // impede que o arraste vire clique
    const block = (ev: Event) => {
      ev.stopPropagation()
      ev.preventDefault()
    }
    window.addEventListener('click', block, { capture: true, once: true })
    setTimeout(() => window.removeEventListener('click', block, true), 50)
    // inércia
    let v = d.v * 16
    const step = () => {
      if (Math.abs(v) < 0.4) return
      d.el.scrollTop += v
      v *= 0.94
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  }
  window.addEventListener('pointerup', release, true)
  window.addEventListener('pointercancel', release, true)
  window.addEventListener('wheel', () => cancelAnimationFrame(raf), { passive: true })
}
