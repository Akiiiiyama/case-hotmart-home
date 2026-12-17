// Modo demonstração (?demo): na capa da apresentação, a home se navega sozinha.
// Usa os mesmos elementos da interface, com um ponto de toque visível a cada ação.

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function animate(el: HTMLElement, prop: 'scrollTop' | 'scrollLeft', to: number, ms: number) {
  const from = el[prop]
  const start = performance.now()
  return new Promise<void>((done) => {
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      el[prop] = from + (to - from) * ease(t)
      if (t < 1) requestAnimationFrame(step)
      else done()
    }
    requestAnimationFrame(step)
  })
}

let dot: HTMLDivElement | null = null
async function touch(x: number, y: number) {
  if (!dot) {
    dot = document.createElement('div')
    dot.className = 'demo-touch'
    document.body.appendChild(dot)
  }
  dot.style.left = `${x}px`
  dot.style.top = `${y}px`
  dot.classList.remove('on')
  void dot.offsetWidth
  dot.classList.add('on')
  await wait(260)
}

// Dedo arrastando: o ponto aparece, acompanha o movimento e solta no fim.
function finger(): HTMLDivElement {
  if (!dot) {
    dot = document.createElement('div')
    dot.className = 'demo-touch'
    document.body.appendChild(dot)
  }
  return dot
}

async function drag(x0: number, y0: number, x1: number, y1: number, move: () => Promise<void>, ms: number) {
  const d = finger()
  d.classList.remove('on')
  d.style.left = `${x0}px`
  d.style.top = `${y0}px`
  d.classList.add('hold')
  await wait(180)
  const start = performance.now()
  let live = true
  const follow = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    const e = ease(t)
    d.style.left = `${x0 + (x1 - x0) * e}px`
    d.style.top = `${y0 + (y1 - y0) * e}px`
    if (live && t < 1) requestAnimationFrame(follow)
  }
  requestAnimationFrame(follow)
  await move()
  live = false
  d.classList.remove('hold')
  await wait(200)
}

async function tap(el: Element | null) {
  if (!(el instanceof HTMLElement)) return false
  const r = el.getBoundingClientRect()
  await touch(r.left + r.width / 2, r.top + Math.min(r.height / 2, 140))
  el.click()
  return true
}

async function swipe(carousel: HTMLElement | undefined) {
  if (!carousel) return
  const card = carousel.firstElementChild as HTMLElement | null
  const stepPx = card ? card.getBoundingClientRect().width + 12 : 240
  const r = carousel.getBoundingClientRect()
  const y = r.top + r.height / 2
  const to = Math.min(stepPx, carousel.scrollWidth - carousel.clientWidth)
  carousel.style.scrollSnapType = 'none'
  await drag(r.left + r.width * 0.8, y, r.left + r.width * 0.25, y, () => animate(carousel, 'scrollLeft', to, 900), 900)
  await wait(1300)
  await drag(r.left + r.width * 0.25, y, r.left + r.width * 0.8, y, () => animate(carousel, 'scrollLeft', 0, 900), 900)
  carousel.style.scrollSnapType = ''
}

const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)

async function scrollToEl(scroller: HTMLElement, el: Element | undefined | null, offset = 140, ms = 1500) {
  if (!el) return
  const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - offset
  await animate(scroller, 'scrollTop', Math.max(0, Math.min(top, scroller.scrollHeight - scroller.clientHeight)), ms)
}

export async function runDemo() {
  document.documentElement.classList.add('demo')
  await wait(6200) // abertura da chama e cascata dos cards
  for (;;) {
    const scroller = q('.scroller')
    if (!scroller) {
      await wait(500)
      continue
    }
    // 1. Primeira dobra em destaque
    await wait(1800)
    // 2. Desce com calma, bloco a bloco
    const max = () => scroller.scrollHeight - scroller.clientHeight
    const sr = scroller.getBoundingClientRect()
    const fx = sr.left + sr.width * 0.62
    while (scroller.scrollTop < max() - 4) {
      const to = Math.min(max(), scroller.scrollTop + scroller.clientHeight * 0.6)
      const dy = (to - scroller.scrollTop)
      const y0 = sr.top + sr.height * 0.72
      await drag(fx, y0, fx, y0 - Math.min(dy, sr.height * 0.5), () => animate(scroller, 'scrollTop', to, 1300), 1300)
      await wait(1200)
    }
    // 3. Passa o carrossel do Descobrir
    const carousels = [...document.querySelectorAll<HTMLElement>('.carousel')]
    const last = carousels[carousels.length - 1]
    if (last) {
      const lt = last.getBoundingClientRect().top - sr.top + scroller.scrollTop - 220
      if (Math.abs(lt - scroller.scrollTop) > 8) {
        const y0 = sr.top + sr.height * 0.3
        await drag(fx, y0, fx, y0 + Math.min(260, Math.abs(lt - scroller.scrollTop)), () => animate(scroller, 'scrollTop', Math.max(0, lt), 900), 900)
      }
      await swipe(last)
      await wait(800)
    }
    // 4. Volta ao topo e retoma a aula
    {
      const y0 = sr.top + sr.height * 0.25
      await drag(fx, y0, fx, sr.top + sr.height * 0.8, () => animate(scroller, 'scrollTop', 0, 1600), 1600)
    }
    await wait(1200)
    if (await tap(q('.continue'))) {
      await wait(3000)
      await tap(q('[aria-label="Fechar aula"]'))
    }
    await wait(2500)
  }
}
