import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { Brasa } from '../icons'
import dsContinuar from './img/ds-continuar.webp'
import dsTipo from './img/ds-tipo.webp'
import dsVidro from './img/ds-vidro.webp'
import dsItens from './img/ds-itens.webp'
import dsMeta from './img/ds-meta.webp'
import dsBotoes from './img/ds-botoes.webp'
import dsChips from './img/ds-chips.webp'
import dsAnel from './img/ds-anel.webp'
import dsTokens from './img/ds-tokens.webp'
import printHome from './img/print-01-home-inicio.webp'
import printProdutos from './img/print-05-aba-produtos.webp'
import printNotif from './img/print-07-novidades-notificacoes.webp'
import homeDobra from './img/home-dobra.webp'
import homeAbaixo from './img/home-abaixo.webp'
import homeDescobrir from './img/home-descobrir.webp'

const REPO = 'https://github.com/Akiiiiyama/case-hotmart-home'
const FIGMA = 'https://www.figma.com/design/hQduTOmLXwy8g6yKr8rWP6'
const FIGJAM = 'https://www.figma.com/board/kYlmA2sK6ad3w1h7V41zBP'
const ease = [0.16, 1, 0.3, 1] as const

/* ---------- Peças leves: tipografia e respiro, sem caixas ---------- */

const up = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

function Slide({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`slide ${className}`} data-slide>
      <motion.div
        className="slide-inner"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      >
        {children}
      </motion.div>
    </section>
  )
}

type Tag = 'div' | 'p' | 'h2' | 'ol' | 'figure'

function M({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Tag }) {
  const C = motion[as]
  return (
    <C variants={up} className={className}>
      {children}
    </C>
  )
}

const Over = ({ children }: { children: ReactNode }) => <M className="over">{children}</M>

/* Entrada dos aparelhos: sobem inclinados e assentam com mola. */
const deviceIn = {
  initial: { opacity: 0, y: 110, scale: 0.9, rotateX: 14 },
  whileInView: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
  viewport: { once: true, amount: 0.25 },
}

function Phone({ src, alt, delay = 0 }: { src: string; alt: string; delay?: number }) {
  return (
    <motion.figure className="phone" {...deviceIn} transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 1, delay }}>
      <img src={src} alt={alt} loading="lazy" />
    </motion.figure>
  )
}

/* Um motivo por bloco: nome, uma frase e, em texto miúdo, a dor e o KR. */
function Reasons({ items }: { items: [string, string, string][] }) {
  return (
    <M as="ol" className="reasons">
      {items.map(([t, d, meta], i) => (
        <li key={t}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <b>{t}</b>
            <p>{d}</p>
            <small>{meta}</small>
          </div>
        </li>
      ))}
    </M>
  )
}

/* ---------- Protótipo: aparelho em escala ---------- */

const fitScale = () => Math.min(1, Math.max(0.6, (window.innerHeight - 100) / 822), (window.innerWidth - 32) / 412)

function useFit() {
  // Já nasce na escala certa: ao rever a abertura, o aparelho não muda de tamanho.
  const [scale, setScale] = useState(fitScale)
  useEffect(() => {
    const fit = () => setScale(fitScale())
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

function Device({ src, title, frameRef }: { src: string; title: string; frameRef?: Ref<HTMLIFrameElement> }) {
  const scale = useFit()
  // Moldura preta do aparelho por fora; o iframe tem o tamanho exato da tela
  // e fica recortado nos cantos, sem nenhuma sobra entre a tela e a moldura.
  const bezel = 11 * scale
  return (
    <div className="device-frame" style={{ padding: bezel, borderRadius: 56 * scale + bezel }}>
      <div className="device-clip" style={{ width: 390 * scale, height: 800 * scale, borderRadius: 56 * scale }}>
        <iframe ref={frameRef} title={title} src={src} style={{ width: 390, height: 800, transform: `scale(${scale})`, transformOrigin: 'top left' }} />
      </div>
    </div>
  )
}

/* Capa: a home padrão se navega sozinha. */
function LivePrototype() {
  const [boot, setBoot] = useState(0)
  const [ready, setReady] = useState(false)
  const scale = useFit()

  // Só monta o protótipo com a página à vista e depois da entrada do texto,
  // para a abertura da Hotmart (chama e logo) sempre aparecer do início.
  useEffect(() => {
    let t = 0
    const start = () => {
      if (document.visibilityState !== 'visible') return
      document.removeEventListener('visibilitychange', start)
      t = window.setTimeout(() => setReady(true), 700)
    }
    document.addEventListener('visibilitychange', start)
    start()
    return () => {
      document.removeEventListener('visibilitychange', start)
      clearTimeout(t)
    }
  }, [])
  return (
    <div className="live">
      <div className="live-copy">
        <Over>Case Hotmart · Nova home do app</Over>
        <M as="h2" className="display">
          Uma home personalizada e contextualizada.
        </M>
        <M as="p" className="lead">
          Como repensamos a experiência da home do app para engajar quem estuda, do incentivo à compra ao hábito de estudar.
        </M>
      </div>
      <M className="live-phone">
        <button className="replay" onClick={() => setBoot((b) => b + 1)} aria-label="Rever a abertura" title="Rever a abertura">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l6.6-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z" fill="currentColor" />
          </svg>
        </button>
        {ready ? (
          <Device key={boot} src="prototipo/?embed&demo#padrao" title="Demonstração automática da nova home do App Hotmart" />
        ) : (
          <div style={{ width: 412 * scale, height: 822 * scale }} />
        )}
      </M>
    </div>
  )
}

/* Final: o protótipo à mão, com os casos de uso. */
const casos = [
  { id: 'padrao', t: 'Já estuda', d: 'Meta do dia, Continuar e uma sugestão para agora, tudo na primeira dobra.' },
  { id: 'recem-comprou', t: 'Acabou de comprar', d: 'O curso novo abre a home, pronto para a primeira aula.' },
  { id: 'sem-compras', t: 'Ainda sem compras', d: 'Nada de tela vazia: interesses e cursos para começar, com o motivo.' },
  { id: 'sem-conexao', t: 'Sem conexão', d: 'As aulas baixadas seguem a um toque e o progresso sincroniza depois.' },
]

function ManualPrototype() {
  const frame = useRef<HTMLIFrameElement>(null)
  const [sc, setSc] = useState('padrao')
  const caso = casos.find((c) => c.id === sc)!
  const go = (id: string) => {
    setSc(id)
    const w = frame.current?.contentWindow
    if (w) w.location.hash = id
  }
  return (
    <div className="live">
      <div className="live-copy">
        <Over>Casos de uso</Over>
        <M as="h2">Agora é a sua vez de navegar.</M>
        <M as="p" className="lead">
          A mesma home muda com o momento de quem estuda. Escolha um caso e toque à vontade.
        </M>
        <M className="tabs">
          {casos.map((c) => (
            <button key={c.id} className={sc === c.id ? 'on' : ''} onClick={() => go(c.id)}>
              {c.t}
            </button>
          ))}
        </M>
        <M as="p" className="caso">
          {caso.d}
        </M>
        <M className="links">
          <a href={`prototipo/#${sc}`} target="_blank" rel="noreferrer">
            Abrir em tela cheia ↗
          </a>
        </M>
      </div>
      <motion.div className="live-phone" {...deviceIn} transition={{ type: 'spring', stiffness: 70, damping: 18 }}>
        <Device frameRef={frame} src="prototipo/?embed#padrao" title="Protótipo navegável da nova home do App Hotmart" />
      </motion.div>
    </div>
  )
}

/* ---------- Recorte do design system ---------- */

const dsTiles = [
  { src: dsContinuar, size: 'w8', cap: 'Continuar, o herói da home: continuar, curso que chegou e offline', alt: 'Componente Continuar em três variantes' },
  { src: dsTipo, size: 'w4', cap: 'Tipografia Inter: 10 estilos, do display ao número do anel', alt: 'Escala tipográfica' },
  { src: dsMeta, size: 'w5', cap: 'Meta do dia: em progresso e batida', alt: 'Componente Meta do dia' },
  { src: dsAnel, size: 'w3', cap: 'Anel em brasa: apagado, aquecendo e aceso', alt: 'Anel em brasa em três estados' },
  { src: dsItens, size: 'w12', cap: 'Item de curso: em andamento, novo, aguardando liberação e baixado', alt: 'Item de curso em quatro estados' },
  { src: dsTokens, size: 'w7', cap: 'Tokens de cor do dark mode, com par no light', alt: 'Tokens de cor' },
  { src: dsVidro, size: 'w5', cap: 'Vidro, elevação e brilho da brasa', alt: 'Efeitos de vidro e elevação' },
  { src: dsBotoes, size: 'w7', cap: 'Botão: primário, vidro e texto, em dois tamanhos', alt: 'Botões' },
  { src: dsChips, size: 'w5', cap: 'Chip de estado do curso', alt: 'Chips de estado' },
]

/* ---------- Navegação: uma página contínua ---------- */

const ids = ['inicio', 'dobra', 'abaixo', 'workflow', 'problema', 'meta', 'conceito', 'design-system', 'casos', 'obrigada']

export default function Deck() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  const goTo = useCallback(
    (i: number) => document.getElementById(ids[i])?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }),
    [reduce],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-glow" aria-hidden />
      <motion.div className="progress" style={{ scaleX }} aria-hidden />

      <main className="deck">
        {/* 1 · O protótipo vivo */}
        <Slide id="inicio" className="proto">
          <LivePrototype />
        </Slide>

        {/* 2 · Primeira dobra */}
        <Slide id="dobra">
          <div className="split">
            <Phone src={homeDobra} alt="Primeira dobra da nova home: meta do dia, Continuar e sugestão para agora" />
            <div>
              <Over>A primeira dobra</Over>
              <M as="h2">Os três gatilhos que mais geram engajamento.</M>
              <Reasons
                items={[
                  ['Meta do dia', 'O gatilho do hábito vem primeiro: quanto falta hoje e há quantos dias a pessoa estuda.', 'Dor: nada me traz de volta · KR ofensiva de 7 dias: 0 → 25%'],
                  ['Continuar', 'Capa grande, a aula exata e um botão. Responde “onde eu parei?” em um toque.', 'Dor: não sei onde parei · KR tempo até retomar: 41 s → 12 s'],
                  ['Sugestão para agora', 'Um próximo passo que cabe no tempo e no horário da pessoa, sempre com o motivo.', 'Dor: sugestões sem nada a ver comigo · KR dias de estudo: 1,6 → 2,8'],
                ]}
              />
            </div>
          </div>
        </Slide>

        {/* 3 · Abaixo da dobra */}
        <Slide id="abaixo">
          <div className="split reverse">
            <div>
              <Over>Abaixo da dobra</Over>
              <M as="h2">Primeiro o que é meu, depois o que posso descobrir.</M>
              <Reasons
                items={[
                  ['Em andamento e novos', 'Um só lugar para os cursos, com o estado de cada um: novo, em andamento, aguardando liberação.', 'Dor: comprei e não aparece · KR entradas para o que comprei: 5 → 1'],
                  ['Novidades dos meus cursos', 'Aula nova e desafio da turma. Novidade volta a ser do que é meu, nunca anúncio.', 'Dor: a home me vende antes de ajudar · KR retorno em 7 dias: 40% → 50%'],
                  ['Descobrir para você', 'Por último, com os interesses que a home aprendeu e o motivo de cada curso.', 'Dor: vitrine genérica · KR conversão das recomendações: 0,8% → 2,5%'],
                ]}
              />
            </div>
            <div className="phones">
              <Phone src={homeAbaixo} alt="Em andamento e novos e Novidades" />
              <Phone src={homeDescobrir} alt="Descobrir para você, com o motivo de cada curso" delay={0.18} />
            </div>
          </div>
        </Slide>

        {/* 4 · Workflow com IA */}
        <Slide id="workflow">
          <Over>Como trabalhei</Over>
          <M as="h2" className="wide">
            Um workflow agêntico com IA, do PRD ao protótipo, com human in the loop.
          </M>
          <M as="p" className="lead">
            <b>Todas as análises foram criadas por mim e direcionadas por guardrails.</b> O Claude (Claude Code) atuou como agente, conectado por MCP ao Figma, ao FigJam e ao GitHub, e cada fase virou uma Agent Skill, com método, critérios e formato de entrega reutilizáveis.
          </M>
          <M as="ol" className="flow">
            {[
              ['Estratégia', 'OKRs e PRD no método BMAD', 'skills/hotmart-okr-prd-bmad--fase-1'],
              ['Diagnóstico', 'prints, reviews das lojas e heurísticas', 'skills/hotmart-home-ux-audit--fase-2'],
              ['Fluxo', 'benchmark e fluxograma no FigJam via MCP', 'skills/hotmart-home-nav-benchmark-flow--fases-3-e-4'],
              ['Design system', 'tokens, componentes e homes no Figma via MCP', 'skills/hotmart-home-design-system--fase-5'],
              ['Protótipo', 'React, TypeScript e Motion, testado com Playwright', 'prototipo'],
            ].map(([t, d, path]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
                <a href={path.startsWith('skills/') ? `${REPO}/blob/main/skills/README.md#${path.slice(7)}` : `${REPO}/tree/main/${path}`} target="_blank" rel="noreferrer">
                  {path.replace('skills/', '').replace(/--fase.*/, '')}
                </a>
              </li>
            ))}
          </M>
          <div className="guard">
            <Over>Guardrails</Over>
            <M as="ol" className="plain">
              <li>
                <b>Autoria e aprovação humana:</b> eu defino a análise, a hipótese e o critério de cada fase; a IA executa, eu reviso, e nada vai para o GitHub sem o meu ok.
              </li>
              <li>
                <b>Dados e privacidade:</b> métricas fictícias sinalizadas e prints reais com o nome ocultado, porque o repositório é público.
              </li>
              <li>
                <b>Qualidade:</b> WCAG 2.2 AA, linguagem sem termos capacitistas, só tokens do design system e cada mudança rastreável no Git.
              </li>
            </M>
          </div>
        </Slide>

        {/* 5 · O problema */}
        <Slide id="problema">
          <div className="split">
            <div>
              <Over>O problema</Over>
              <M as="h2">A home atual está invertida.</M>
              <M as="p" className="lead">
                Ela abre com um anúncio e esconde o que a pessoa veio fazer: continuar de onde parou.
              </M>
              <M className="facts">
                <p>
                  <b>5</b> entradas para os mesmos produtos
                </p>
                <p>
                  <b>2ª aba</b> é onde fica o “Continuar”
                </p>
                <p>
                  <b>0</b> metas, ofensivas ou lembretes
                </p>
              </M>
              <M as="p" className="fine">
                <a href={`${REPO}/blob/main/docs/02-diagnostico-ux/diagnostico-ux.md`} target="_blank" rel="noreferrer">
                  Diagnóstico completo, com reviews das lojas ↗
                </a>
              </M>
            </div>
            <M className="prints">
              <img src={printHome} alt="Home atual: começa com um anúncio do Marketplace" loading="lazy" />
              <img src={printProdutos} alt="Aba Produtos: o Continuar fica aqui, fora da home" loading="lazy" />
              <img src={printNotif} alt="A única notificação tem dois anos" loading="lazy" />
            </M>
          </div>
        </Slide>

        {/* 6 · A meta */}
        <Slide id="meta" className="center">
          <Over>A meta</Over>
          <M className="huge">
            41 s <span>→</span> <em>12 s</em>
          </M>
          <M as="p" className="lead">
            Tempo mediano entre abrir o app e começar a estudar. É a métrica norte, apoiada em três objetivos: retomar em segundos, avançar até concluir e transformar hábito em novas vendas.
          </M>
          <M as="p" className="fine">
            Números fictícios e plausíveis, criados para orientar o design.{' '}
            <a href={`${REPO}/blob/main/docs/01-okrs-prd/prd.md`} target="_blank" rel="noreferrer">
              OKRs e PRD completos ↗
            </a>
          </M>
        </Slide>

        {/* 7 · O conceito */}
        <Slide id="conceito">
          <Over>O conceito</Over>
          <M as="h2" className="display">
            <em>Personalizada</em>, porque aprende com a pessoa. <em>Contextualizada</em>, porque muda com o momento dela.
          </M>
          <M as="p" className="lead">
            A home entende o que a pessoa estuda, procura e quando estuda, e explica cada sugestão. São quatro versões: para quem já estuda, quem acabou de comprar, quem ainda não comprou e quem está sem conexão.
          </M>
          <M as="p" className="fine">
            <a href={`${REPO}/tree/main/docs/04-benchmark`} target="_blank" rel="noreferrer">
              Benchmark com Duolingo e Domestika ↗
            </a>
          </M>
        </Slide>

        {/* 8 · Design system */}
        <Slide id="design-system">
          <Over>Design system</Over>
          <M as="h2" className="wide">
            Um sistema completo, pronto para virar código e escalar.
          </M>
          <M as="p" className="lead">
            Documentado no Figma com variáveis e pronto para virar componentes em React: tokens de cor, tipografia, espaço, raio, vidro e movimento, e componentes com todos os estados de cada cenário.
          </M>
          <M className="ds-stats">
            <p><b>40+</b> tokens</p>
            <p><b>18</b> componentes</p>
            <p><b>39</b> variantes e estados</p>
            <p><b>14</b> ícones</p>
          </M>
          <M className="ds-board">
            {dsTiles.map((t) => (
              <figure key={t.alt} className={`tile ${t.size}`}>
                <img src={t.src} alt={t.alt} loading="lazy" />
                <figcaption>{t.cap}</figcaption>
              </figure>
            ))}
          </M>
          <M className="links">
            <a href={FIGMA} target="_blank" rel="noreferrer">
              Design system no Figma ↗
            </a>
          </M>
        </Slide>

        {/* 9 · Casos de uso, à mão */}
        <Slide id="casos" className="proto">
          <ManualPrototype />
        </Slide>

        {/* 10 · Obrigada */}
        <Slide id="obrigada" className="center thanks">
          <M className="mark">
            <motion.span
              style={{ display: 'inline-flex' }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Brasa size={48} />
            </motion.span>
          </M>
          <M as="h2" className="display">
            Obrigada até aqui!
          </M>
          <M as="p" className="sign">
            Isabela Yukari · Design Engineer
          </M>
          <M as="p" className="next">
            Próxima fase: levar essa experiência para o código, construindo toda a home em <em>React</em>.
          </M>
          <M className="links">
            <button onClick={() => goTo(0)}>Voltar ao protótipo ↑</button>
            <a href={REPO} target="_blank" rel="noreferrer">
              Processo completo no GitHub ↗
            </a>
          </M>
        </Slide>
      </main>
    </MotionConfig>
  )
}
