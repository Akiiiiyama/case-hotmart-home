# Fluxograma da nova home · wireframe low-fi

> Parte do [benchmark de navegação](../04-benchmark/benchmark-navegacao.md), do [PRD](../01-okrs-prd/prd.md) e dos princípios do [diagnóstico UX](../02-diagnostico-ux/diagnostico-ux.md). Arquivo editável no FigJam: [Case Hotmart · Fluxograma da nova home](https://www.figma.com/board/kYlmA2sK6ad3w1h7V41zBP).

## O que este fluxograma mostra

O foco é **100% a home** da pessoa compradora. O fluxograma responde a duas perguntas:

1. **Qual home a pessoa vê**, conforme o momento dela: já consome, acabou de comprar, não tem compras ou está sem internet.
2. **Para onde cada bloco da home leva** com um toque. As telas de destino aparecem em cinza e não são redesenhadas.

![Fluxograma da nova home em wireframe](fluxograma-home.jpg)

## As quatro homes

| Home | Quando aparece | O que vem primeiro | Dor que resolve |
|---|---|---|---|
| **A · Padrão** | A pessoa já consome algum produto | Meta do dia e **Continuar**, com capa grande e um botão | D1 · não sei onde parei |
| **B · Acabou de comprar** | Tem um produto que nunca abriu | **Seu curso chegou** com "Começar agora", e a escolha da meta | D6 · comprei e não aparece |
| **C · Sem compras** | A conta não tem produtos | Estado vazio com **"Comprou com outro e-mail?"** e escolha de interesses | D3 e D6 · não sei onde está o que comprei |
| **D · Sem conexão** | O celular está sem internet | **Continuar o que foi baixado** e a lista de baixados | D11 · o app às vezes nem abre |

## A home padrão, de cima para baixo

| Camada | Conteúdo | Um toque leva a |
|---|---|---|
| Topo | Saudação pelo nome e pela hora, sino único e foto | Central de notificações |
| Meta do dia | Anel de progresso, minutos que faltam e dias de ofensiva | Detalhe da meta e da ofensiva (calendário, congelar, ajustar) |
| **Continuar** | Capa grande, curso, aula, tempo restante, progresso e um botão | Aula no ponto exato. Ao voltar, o anel e o progresso se preenchem e, se a meta foi batida, há uma celebração curta |
| Em andamento e novos | Até 3 cursos, com estado visível: em andamento, novo, aguardando liberação | Página do curso, explicação do "aguardando" ou a biblioteca completa |
| Novidades dos meus cursos e turmas | Aula nova e desafio da turma | Aula nova ou turma do curso |
| Descobrir para você | Dois cursos, cada um com o motivo da indicação | Página do curso indicado, ou "não tenho interesse" ao pressionar e segurar |
| Barra de abas | Início, Biblioteca, Descobrir e Você | Outras abas, fora do escopo |

## Regras que valem para todas as homes

- Cada produto aparece **uma vez por contexto**.
- A ordem das camadas é fixa: meta, continuar, em andamento e novos, novidades, descobrir.
- A home muda com a hora e o progresso: de manhã fala da meta, à noite resume o dia.
- Turma e ranking são opcionais e começam desligados (LGPD). O ranking é só entre amigos.
- O símbolo da ofensiva será definido na Fase 5, porque a chama já é a marca da Hotmart.
