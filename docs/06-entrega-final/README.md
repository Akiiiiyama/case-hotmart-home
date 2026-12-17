# Fase 6 · Entrega final

**Link público:** [case-hotmart-home.vercel.app](https://case-hotmart-home.vercel.app)

Esta fase reúne o case para quem vai avaliar:

- **Protótipo interativo publicado:** a nova home navegável, com abertura animada, 4 cenários e as interações da aba Início. Código em [`prototipo/`](../../prototipo).
- **Apresentação do processo:** da estratégia (premissas, OKRs e PRD, diagnóstico UX, benchmark) ao visual (wireframes, design system e UI final), com o conceito e as escolhas criativas. Pronta: fica na raiz de [`prototipo/`](../../prototipo) (código em `src/deck`).

## Conceito

**Uma home personalizada e contextualizada.** A home aprende com a pessoa (o que ela estuda, procura e quando costuma estudar) e se adapta ao momento dela: já consome, acabou de comprar, ainda não comprou ou está sem conexão.

## Decisões do protótipo

- A abertura usa a chama da Hotmart como fio condutor: ela vira o anel da meta do dia, o primeiro card da home.
- Todo o engajamento principal (meta, continuar, sugestão) fica na primeira dobra, sem rolar.
- O motion de entrada existe só no cenário padrão. Os outros cenários abrem prontos.
- As demais abas só mostram a tela, porque o foco do case é a home.

## Estrutura da apresentação

Página única, de rolagem contínua, sem quebras por seção:

1. **Capa:** "Uma home personalizada e contextualizada", com o protótipo padrão navegando sozinho (abertura da chama, rolagem com o dedo, carrossel e abrir uma aula). Um botão pequeno de play reinicia a demonstração.
2. **A primeira dobra:** os três gatilhos que mais geram engajamento (meta do dia, continuar, sugestão para agora), cada um ligado a uma dor e a um KR.
3. **Abaixo da dobra:** primeiro o que é meu, depois o que posso descobrir.
4. **Como trabalhei:** workflow agêntico com IA (Claude Code ligado por MCP ao Figma, FigJam e GitHub), uma Agent Skill por fase, human in the loop e guardrails.
5. **O problema**, **a meta** (41 s → 12 s, números fictícios) e **o conceito**.
6. **Design system:** recorte do Figma com tokens, componentes e estados.
7. **Casos de uso:** o protótipo navegável à mão, nos 4 cenários.
8. **Obrigada até aqui!** e a próxima fase: construir toda a home em React.
