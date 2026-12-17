# Case Hotmart · Nova Home do App

Desafio criativo: repensar a experiência visual da tela inicial do App Hotmart, com liberdade para propor nova organização, navegação e linguagem visual.

> **Aviso:** este é um exercício de portfólio. Todos os números, OKRs e métricas aqui são **fictícios e plausíveis**, criados para orientar decisões de design. Não representam dados internos da Hotmart.

## Como o case está organizado

O trabalho segue seis fases, em ordem. Cada fase tem sua pasta em `docs/` e vira uma skill reutilizável em `skills/`.

| Fase | Pasta | O que entrega | Status |
|---|---|---|---|
| 1. OKRs + PRD | [`docs/01-okrs-prd`](docs/01-okrs-prd) | Um arquivo só com premissas estratégicas, OKRs fictícios e PRD no modelo BMAD | ✅ |
| 2. Diagnóstico UX | [`docs/02-diagnostico-ux`](docs/02-diagnostico-ux) | Análise da home atual (redundância, hierarquia, Nielsen, reviews) e dores ligadas aos OKRs | ✅ |
| 3. Fluxograma da home | [`docs/03-wireframes`](docs/03-wireframes) | Fluxograma em wireframe low-fi das quatro homes (FigJam), com o destino de cada bloco | ✅ |
| 4. Benchmark | [`docs/04-benchmark`](docs/04-benchmark) | Benchmark de navegação com Duolingo e Domestika: por que esses dois, pontos muito fortes e como a nova home vai além | ✅ |
| 5. Design system | [`docs/05-design-system`](docs/05-design-system) | Design system enxuto no Figma: tokens, componentes e as 4 homes em dark mode | ✅ |
| 6. Entrega final | [`docs/06-entrega-final`](docs/06-entrega-final) | Apresentação do case com protótipo vivo ([`prototipo/`](prototipo)), do problema à meta, conceito e design system | ✅ publicado em [case-hotmart-home.vercel.app](https://case-hotmart-home.vercel.app) |

## Skills do case

A pasta [`skills/`](skills) descreve as skills criadas em cada fase: o que cada uma faz, as entradas, as entregas e os critérios. Os prompts completos ficam em um repositório privado.

| Skill | Fase |
|---|---|
| [`hotmart-okr-prd-bmad`](skills/README.md#hotmart-okr-prd-bmad--fase-1) | 1 |
| [`hotmart-home-ux-audit`](skills/README.md#hotmart-home-ux-audit--fase-2) | 2 |
| [`hotmart-home-nav-benchmark-flow`](skills/README.md#hotmart-home-nav-benchmark-flow--fases-3-e-4) | 3 e 4 |
| [`hotmart-home-design-system`](skills/README.md#hotmart-home-design-system--fase-5) | 5 |

## Entrega final

Protótipo visual e navegável da Home, com uma breve explicação do conceito e das escolhas criativas. A Fase 6 reúne tudo em:

- uma **apresentação do processo**, da estratégia (OKRs, PRD, diagnóstico, benchmark) ao visual (wireframes, design system, UI final);
- o **protótipo interativo**, embutido na própria apresentação: na capa ele se navega sozinho e, no fim, quem avalia navega à mão pelos 4 casos de uso. O código está em [`prototipo/`](prototipo) (Vite, React e Motion). Publicado em **[case-hotmart-home.vercel.app](https://case-hotmart-home.vercel.app)** (o protótipo em tela cheia fica em [/prototipo/](https://case-hotmart-home.vercel.app/prototipo/)).

## Principais achados até aqui

- **Fase 1:** conceito "uma home personalizada e contextualizada" (antes "menos vitrine, mais continuidade"), com a pessoa compradora no centro e métrica norte de tempo até retomar um conteúdo.
- **Fase 2:** a home atual está invertida (abre com vitrine, e o "Continuar" fica em outra aba), os produtos comprados aparecem em 5 entradas com 4 nomes diferentes, e não há nenhum mecanismo de engajamento ou gamificação. Detalhes no [diagnóstico](docs/02-diagnostico-ux/diagnostico-ux.md).
- **Fase 3:** o redesenho é 100% na home. São quatro homes conforme o momento da pessoa (já consome, acabou de comprar, sem compras, sem conexão), sempre na ordem meta do dia → continuar → em andamento e novos → novidades → descobrir. Detalhes no [fluxograma](docs/03-wireframes/fluxograma-home.md).
- **Fase 4:** só dois benchmarks, ambos com nota 4,8 ou mais. Do Duolingo vem a retomada imediata e o hábito (ofensiva flexível, compromisso com amigos). Do Domestika vem a biblioteca única e a comunidade dentro do curso. Os concorrentes diretos ficaram de fora porque seus apps de aluno são só players. Detalhes no [benchmark](docs/04-benchmark/benchmark-navegacao.md).
- **Fase 5:** home em dark mode premium, com vidro, laranja `#FF4000` e a ofensiva como anel em brasa inspirado no logo. A home aprende com a pessoa (sugestão para agora, interesses aprendidos, motivo em cada recomendação). Detalhes no [design system](docs/05-design-system/design-system.md) e no [Figma](https://www.figma.com/design/hQduTOmLXwy8g6yKr8rWP6). O PRD foi para a v0.8.
- **Fase 6:** protótipo navegável com abertura animada (a chama da Hotmart desliza até o anel da meta do dia), 4 cenários e as interações da aba Início. O engajamento principal fica todo na primeira dobra. A apresentação é uma página única de rolagem contínua: capa com o protótipo em demonstração automática, motivo de cada dobra, workflow agêntico com IA e guardrails, problema, meta, conceito, design system, casos de uso navegáveis e próxima fase (a home em React). Detalhes em [`docs/06-entrega-final`](docs/06-entrega-final).
