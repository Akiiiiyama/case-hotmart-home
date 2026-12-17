import copywriting from './assets/capas/copywriting.webp'
import design from './assets/capas/design.webp'
import financas from './assets/capas/financas.webp'
import fotografia from './assets/capas/fotografia.webp'
import ia from './assets/capas/ia.webp'
import ux_research from './assets/capas/ux-research.webp'
// Dados fictícios do protótipo. A persona é a Isa e os cursos são inventados para o case.

export type CourseId = 'design' | 'copy' | 'ia' | 'foto'

export type Lesson = { title: string; minutes: number }

export type Course = {
  id: CourseId
  title: string
  cover: string
  category: string
  modules: number
  totalLessons: number
  lessons: Lesson[] // trilha do módulo atual, a partir da aula em andamento
  module: number
  lessonIndex: number // aula atual dentro do módulo (1-based)
  lessonsInModule: number
  progress: number // 0..1 da aula atual
  courseProgress: number // 0..1 do curso
  downloaded?: boolean
}

export const courses: Record<CourseId, Course> = {
  design: {
    id: 'design',
    title: 'Design de interfaces',
    cover: design,
    category: 'Design',
    modules: 6,
    totalLessons: 42,
    module: 3,
    lessonIndex: 2,
    lessonsInModule: 10,
    progress: 0.6,
    courseProgress: 0.38,
    downloaded: true,
    lessons: [
      { title: 'Grids e hierarquia tipográfica', minutes: 20 },
      { title: 'Espaçamento e ritmo vertical', minutes: 14 },
      { title: 'Contraste com intenção', minutes: 11 },
      { title: 'Desafio: redesenhe um card', minutes: 25 },
    ],
  },
  copy: {
    id: 'copy',
    title: 'Copywriting que vende',
    cover: copywriting,
    category: 'Marketing',
    modules: 5,
    totalLessons: 36,
    module: 2,
    lessonIndex: 4,
    lessonsInModule: 12,
    progress: 0.2,
    courseProgress: 0.42,
    downloaded: true,
    lessons: [
      { title: 'Headlines que prendem', minutes: 12 },
      { title: 'A promessa em uma frase', minutes: 9 },
      { title: 'Prova e objeções', minutes: 16 },
    ],
  },
  ia: {
    id: 'ia',
    title: 'IA generativa na prática',
    cover: ia,
    category: 'IA',
    modules: 4,
    totalLessons: 16,
    module: 1,
    lessonIndex: 1,
    lessonsInModule: 4,
    progress: 0,
    courseProgress: 0,
    lessons: [
      { title: 'Boas-vindas e como estudar', minutes: 6 },
      { title: 'Prompts que funcionam', minutes: 12 },
      { title: 'Imagens com intenção', minutes: 15 },
    ],
  },
  foto: {
    id: 'foto',
    title: 'Fotografia com celular',
    cover: fotografia,
    category: 'Fotografia',
    modules: 4,
    totalLessons: 20,
    module: 1,
    lessonIndex: 1,
    lessonsInModule: 5,
    progress: 0,
    courseProgress: 0,
    lessons: [{ title: 'Luz natural', minutes: 10 }],
  },
}

export type Pick = {
  id: string
  title: string
  cover: string
  reason: string
  author: string
  lessons: number
  hours: string
  category: string
  about: string
}

export const picks: Record<string, Pick> = {
  ux: {
    id: 'ux',
    title: 'UX Research na prática',
    cover: ux_research,
    reason: 'Porque você está fazendo Design de interfaces',
    author: 'Marina Okada',
    lessons: 22,
    hours: '5 h 10 min',
    category: 'Design',
    about: 'Entrevistas, testes de usabilidade e síntese, do roteiro ao insight que muda o produto.',
  },
  fin: {
    id: 'fin',
    title: 'Finanças para freelancers',
    cover: financas,
    reason: 'Pessoas com seu perfil em Design também estudam',
    author: 'Rafael Lima',
    lessons: 14,
    hours: '3 h 05 min',
    category: 'Finanças',
    about: 'Precificação, reserva e impostos para quem trabalha por projeto, sem planilhas intimidadoras.',
  },
  copy: {
    id: 'copy',
    title: 'Copywriting que vende',
    cover: copywriting,
    reason: 'Combina com seu interesse em Marketing',
    author: 'Bruna Torres',
    lessons: 36,
    hours: '6 h 40 min',
    category: 'Marketing',
    about: 'Escrita persuasiva para páginas, e-mails e anúncios, com exercícios corrigidos pela turma.',
  },
  designC: {
    id: 'designC',
    title: 'Design de interfaces',
    cover: design,
    reason: 'Porque você escolheu Design',
    author: 'Caio Nunes',
    lessons: 42,
    hours: '9 h 20 min',
    category: 'Design',
    about: 'Do grid ao protótipo: hierarquia, tipografia, cor e componentes para interfaces que respiram.',
  },
  iaC: {
    id: 'iaC',
    title: 'IA generativa na prática',
    cover: ia,
    reason: 'O mais escolhido por quem gosta de IA',
    author: 'Lia Moraes',
    lessons: 16,
    hours: '3 h 40 min',
    category: 'IA',
    about: 'Prompts, imagens e fluxos de trabalho com IA, aplicados a projetos reais.',
  },
  fotoC: {
    id: 'fotoC',
    title: 'Fotografia com celular',
    cover: fotografia,
    reason: 'Em alta entre quem começou agora',
    author: 'Davi Prado',
    lessons: 20,
    hours: '4 h 15 min',
    category: 'Fotografia',
    about: 'Luz, composição e edição usando só o celular que já está no seu bolso.',
  },
}

export type Scenario = 'padrao' | 'recem-comprou' | 'sem-compras' | 'sem-conexao'

export const scenarios: { id: Scenario; label: string; hint: string }[] = [
  { id: 'padrao', label: 'Padrão', hint: 'Quem estuda com frequência: meta do dia, continuar e descobrir.' },
  { id: 'recem-comprou', label: 'Acabou de comprar', hint: 'O curso novo vira o protagonista e a meta é combinada ali mesmo.' },
  { id: 'sem-compras', label: 'Sem compras', hint: 'Primeiro acesso: juntar contas ou escolher o que aprender.' },
  { id: 'sem-conexao', label: 'Sem conexão', hint: 'Só o que está baixado, sem tela de erro.' },
]

export const interestsAll = ['Design', 'IA', 'Marketing', 'Programação', 'Finanças', 'Fotografia', 'Idiomas']
