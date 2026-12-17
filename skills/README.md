# Skills do case

Cada fase do case virou uma **Agent Skill** própria: um passo a passo reutilizável, com perguntas, critérios de qualidade e formato de entrega, que o agente (Claude Code) segue sob a minha direção. As análises, hipóteses e critérios são meus; a skill registra o método para que ele possa ser repetido em outros cases.

Os prompts completos ficam em um repositório privado. Aqui está o que cada skill faz.

## hotmart-okr-prd-bmad · Fase 1

**Faz:** a base estratégica do redesign.
- **Entrada:** briefing do desafio.
- **Como:** perguntas estratégicas numeradas, com uma recomendação marcada, para decidir público, objetivo, dor, métrica norte e restrições.
- **Entrega:** OKRs fictícios sinalizados e PRD no método BMAD, com épicos e histórias ([`docs/01-okrs-prd`](../docs/01-okrs-prd)).
- **Critérios:** toda decisão vira premissa revisável; nenhum número sem o aviso de que é fictício.

## hotmart-home-ux-audit · Fase 2

**Faz:** o diagnóstico UX da home atual.
- **Entrada:** prints da tela, avaliações das lojas e Reclame Aqui, PRD da Fase 1.
- **Como:** redundâncias, nomenclatura, hierarquia, engajamento, 10 heurísticas de Nielsen com severidade e pontos de acessibilidade.
- **Entrega:** diagnóstico com prints embutidos e cada dor ligada a um KR e a um épico ([`docs/02-diagnostico-ux`](../docs/02-diagnostico-ux)).
- **Critérios:** percepções da designer tratadas como hipóteses e confrontadas; dados pessoais ocultados.

## hotmart-home-nav-benchmark-flow · Fases 3 e 4

**Faz:** o benchmark de navegação e o fluxograma da nova home.
- **Entrada:** PRD, dores do diagnóstico e notas das lojas.
- **Como:** só dois apps com nota 4,8 ou mais, cada um cobrindo um lado do conceito, com apenas os pontos muito fortes; fluxograma desenhado no FigJam por MCP.
- **Entrega:** [`docs/04-benchmark`](../docs/04-benchmark) e [`docs/03-wireframes`](../docs/03-wireframes), com as quatro homes.
- **Critérios:** cada ponto forte ligado a uma dor; o que não vamos trazer, com o motivo.

## hotmart-home-design-system · Fase 5

**Faz:** o design system da home no Figma.
- **Entrada:** PRD, diagnóstico e fluxograma.
- **Como:** perguntas de direção visual antes de criar; tokens como variáveis com escopo e modos; só os componentes que a home usa, com todos os estados de cada cenário; criado no Figma por MCP.
- **Entrega:** arquivo Figma e [`docs/05-design-system`](../docs/05-design-system).
- **Critérios:** WCAG 2.2 AA, linguagem sem termos capacitistas, nada fora do inventário de componentes.
