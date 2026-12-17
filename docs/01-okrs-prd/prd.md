# Nova Home do App Hotmart para pessoas compradoras · Premissas, OKRs e PRD

> Estrutura baseada no template padrão de PRD do [BMAD Method](https://docs.bmad-method.org/) (`prd-tmpl`), em versão enxuta focada em design. Dados e metas são **fictícios**.

## Goals and Background Context

### Goals

- Fazer a pessoa compradora retomar o que comprou em um toque, a partir de onde parou.
- Reduzir o tempo mediano até começar a consumir de 41 s para 12 s (detalhes nos [OKRs](#okrs-q1-2027)).
- Eliminar redundância: cada produto aparece uma única vez por contexto na home.
- Dar a quem acabou de comprar um caminho direto até o primeiro acesso.
- Separar com clareza "o que é meu" de "o que posso descobrir".
- Aumentar as vendas de cursos, criando o hábito de estudo diário e recomendando cursos que fazem sentido para o perfil de cada pessoa.
- Criar uma home **encantadora e disruptiva**, que fuja do padrão de vitrine com carrosséis de cards e faça a pessoa ter vontade de abrir o app todos os dias.
- Fazer a home **aprender com cada pessoa** (o que ela mais estuda, procura e quando estuda) e se adaptar a ela, sempre explicando por que mostra cada coisa.

### Background Context

A pessoa compradora usa o app da Hotmart para acessar cursos, e-books e comunidades que comprou de diferentes criadores. Ela abre o app com uma intenção simples: continuar de onde parou. A home atual mistura conteúdo comprado, vitrine e novidades, e repete os mesmos produtos em blocos diferentes, sem hierarquia clara. A pessoa rola, procura e às vezes desiste.

A proposta é trocar a lógica de "vitrine com tudo" por **"uma home personalizada e contextualizada"**: a home aprende com a pessoa, se adapta ao momento dela e vira uma companhia de aprendizado que mostra onde a pessoa parou, o que há de novo nos produtos dela e, só depois, o que mais ela pode descobrir.

### Change Log

| Data | Versão | Descrição | Autor |
|---|---|---|---|
| 2026-12-16 | 0.1 | Primeira versão, com foco no produtor | Isa Yukari + Claude |
| 2026-12-16 | 0.2 | Público foco alterado para pessoas compradoras | Isa Yukari + Claude |
| 2026-12-16 | 0.3 | Premissas e OKRs incorporados ao PRD, em um arquivo único | Isa Yukari + Claude |
| 2026-12-16 | 0.4 | Objetivo de vendas de cursos, ofensiva de estudo e recomendações personalizadas | Isa Yukari + Claude |
| 2026-12-16 | 0.5 | Metas semanais personalizadas, congelar ofensiva e estudo em grupo | Isa Yukari + Claude |
| 2026-12-16 | 0.6 | Visão de experiência encantadora e disruptiva | Isa Yukari + Claude |
| 2026-12-16 | 0.7 | Linha de base do KR1.4 medida no diagnóstico UX (Fase 2) | Isa Yukari + Claude |
| 2026-12-16 | 0.8 | Personalização inteligente, 4 cenários do fluxograma, navegação em 4 abas, referências do benchmark, direção visual da Fase 5 (dark, vidro, `#FF4000`, anel em brasa), motion e content inclusivo | Isa Yukari + Claude |
| 2026-12-16 | 0.9 | Conceito renomeado para "uma home personalizada e contextualizada" | Isa Yukari + Claude |

## Premissas estratégicas

Respostas às perguntas estratégicas que orientam os OKRs e os requisitos. **Confirmada** é o que a Isa definiu; **premissa** é recomendação adotada que ainda pode ser revista.

| # | Pergunta | Resposta | Origem |
|---|---|---|---|
| 1 | Público foco da home | **Pessoas compradoras** (quem compra e consome produtos digitais: cursos, e-books, comunidades) | confirmada |
| 2 | Objetivo de negócio | **Aumentar as vendas de cursos** + **criar o hábito de estudar todos os dias** | confirmada |
| 3 | Dor principal | **Informação redundante, sem hierarquia** + **a pessoa não sabe por onde continuar** | premissa, alinhada à percepção da Isa |
| 4 | Métrica norte | **Tempo até retomar um conteúdo** (abrir aula, e-book ou comunidade) | premissa |
| 5 | Horizonte dos OKRs | **1 trimestre** (Q1 2027) | premissa |
| 6 | Restrições | Só mobile (iOS e Android) · WCAG 2.2 AA · livre do design system atual | premissa |
| 7 | Profundidade do PRD | **Enxuto**, focado em design: épicos com histórias resumidas | premissa |
| 8 | Material de apoio | Prints da home atual do app iOS, analisados na [Fase 2](../02-diagnostico-ux/diagnostico-ux.md) | confirmada |
| 9 | Conceito e personalidade | **"Uma home personalizada e contextualizada"**: a home como companhia de aprendizado, que aprende com a pessoa, se adapta ao momento dela (já consome, acabou de comprar, sem compras, sem conexão) e mostra onde ela parou e o próximo passo. Personalidade **encantadora e disruptiva** | confirmada |
| 10 | Personalização | **Home inteligente**: aprende com o que a pessoa mais estuda e procura, e mostra o motivo de cada sugestão | confirmada |
| 11 | Direção visual | **Dark mode premium** com vidro, laranja Hotmart `#FF4000`, tipografia Inter e ofensiva como **anel em brasa** inspirado no logo | confirmada |

### Hipóteses de trabalho

1. A pessoa compradora abre o app para três coisas: *continuar de onde parou*, *achar algo que comprou* e *saber o que há de novo nos produtos dela*. A home atual espalha essas respostas e mistura conteúdo comprado com vitrine.
2. Redundância (o mesmo produto em vários blocos, atalhos e menus) aumenta a carga cognitiva e faz a pessoa se perder.
3. Uma home com hierarquia clara (continuar → minha biblioteca → novidades → descobrir) reduz o tempo até o consumo e aumenta o retorno.
4. Quem acabou de comprar precisa de uma home diferente de quem já consome: um caminho direto para o primeiro acesso.
5. Quem conclui mais conteúdo tem mais chance de comprar de novo; por isso, engajamento vem antes de vitrine.
6. As pessoas perdem o ritmo de estudo. Uma **ofensiva de estudo diário** (dias seguidos estudando, no estilo dos apps de idiomas) cria hábito e traz a pessoa de volta todo dia.
7. Metas escolhidas pela própria pessoa (minutos por dia) tornam a ofensiva realista para a rotina dela e reduzem o abandono.
8. Estudar com outras pessoas (turmas, desafios coletivos, ranking entre amigos) aumenta o compromisso e espalha o produto por indicação.
9. Recomendações baseadas no perfil (interesses, cursos concluídos, progresso) vendem mais do que uma vitrine genérica, desde que expliquem por que aquele curso faz sentido.
10. Uma home que aprende com o comportamento (categorias estudadas, buscas, horário e duração das sessões) e mostra o que aprendeu gera mais confiança e mais cliques do que uma personalização invisível.

> **Validação na Fase 2:** o [diagnóstico](../02-diagnostico-ux/diagnostico-ux.md) confirmou as hipóteses 1, 2, 4 e 9 (dores D1 a D6) e mostrou que não há hoje nenhum mecanismo de hábito ou estudo em grupo (D8 e D9).

### O que fica fora do escopo

- Experiência do produtor e do afiliado.
- Checkout, pagamentos e regras de reembolso.
- Player de vídeo e leitor por dentro (só a entrada a partir da home).
- Versão web e tablet.

## OKRs (Q1 2027)

> Fictícios: linhas de base e metas são estimativas plausíveis para orientar o design, não dados reais da Hotmart.

**Métrica norte:** tempo mediano entre abrir o app e começar a consumir um conteúdo (aula, e-book, comunidade).


### O1 · Fazer a pessoa retomar o que comprou em segundos

Hoje a home repete produtos e mistura o que a pessoa comprou com vitrine. Queremos que ela responda de imediato: *onde eu parei e como continuo?*

| KR | Linha de base | Meta | Como medir |
|---|---|---|---|
| KR1.1 Reduzir o tempo mediano até começar a consumir | 41 s | **12 s** | `content_start` − `home_view` |
| KR1.2 Aumentar as sessões em que o consumo começa pela home | 38% | **60%** | Sessões com `content_start` originado na home ÷ sessões com home vista |
| KR1.3 Reduzir as saídas da home sem nenhuma interação | 30% | **15%** | Sessões encerradas na home sem toque |
| KR1.4 Reduzir elementos redundantes na home | 5 entradas para os produtos comprados, até 4 repetições do mesmo item (observado na [Fase 2](../02-diagnostico-ux/diagnostico-ux.md)) | **1 entrada por contexto, 0 repetições** | Auditoria de conteúdo (Fase 2) |

### O2 · Ajudar a pessoa a avançar e concluir o que comprou

Quem compra e não consome se frustra, pede reembolso e não compra de novo.

| KR | Linha de base | Meta | Como medir |
|---|---|---|---|
| KR2.1 Aumentar quem acessa o produto em até 7 dias após a compra | 55% | **75%** | Coorte de compras semanal |
| KR2.2 Aumentar a taxa média de conclusão de cursos | 18% | **25%** | Aulas concluídas ÷ aulas totais, por matrícula |
| KR2.3 Aumentar o retorno em 7 dias (D7) de quem já consome | 40% | **50%** | Coorte semanal |
| KR2.4 Aumentar quem mantém uma ofensiva de 7 dias ou mais | 0% (não existe) | **25% dos ativos** | Pessoas com ofensiva ≥ 7 ÷ pessoas ativas no mês |
| KR2.5 Aumentar os dias de estudo por semana | 1,6 | **2,8** | Média de dias com consumo por pessoa ativa |
| KR2.6 Aumentar quem define uma meta diária própria | 0% (não existe) | **40% dos ativos** | Pessoas com meta configurada ÷ pessoas ativas |
| KR2.7 Aumentar quem participa de turma ou desafio coletivo | 0% (não existe) | **15% dos ativos** | Pessoas em turma ou desafio ÷ pessoas ativas |

### O3 · Transformar hábito de estudo em novas vendas de cursos

| KR | Linha de base | Meta | Como medir |
|---|---|---|---|
| KR3.1 Aumentar a satisfação com a home (CSAT) | 3,5 / 5 | **4,3 / 5** | Pesquisa in-app após 3ª sessão |
| KR3.2 Reduzir tickets do tipo "não encontro o que comprei" | 2.400 / mês | **−30%** | Tag de suporte |
| KR3.3 Aumentar a recompra em 90 dias iniciada pelo app | 6% | **9%** | Compras com origem no app ÷ compradores ativos |
| KR3.4 Aumentar a conversão das recomendações personalizadas | 0,8% | **2,5%** | Compras ÷ visualizações de recomendação |
| KR3.6 Gerar compras por convite de amigos | — | **5% das vendas pelo app** | Compras com origem em link de convite |
| KR3.5 Aumentar a receita de cursos vendidos pelo app | — | **+20% vs. Q4** | Vendas com origem no app |
| KR3.7 Aumentar o toque na sugestão para agora | 0% (não existe) | **20% das sessões** | Toques na sugestão ÷ sessões com a sugestão exibida |

### Métricas de proteção (não podem piorar)

- Taxa de reembolso por "não consegui acessar".
- Desativação de notificações (recomendações e lembretes da ofensiva não podem virar ruído).
- Conclusão de cursos: a ofensiva não pode trocar aprendizado real por cliques rápidos.
- Denúncias e bloqueios nos recursos sociais.
- Taxa de crash e carregamento da home (p75 ≤ 1,5 s), inclusive offline.
- Dispensas de recomendação e de interesses aprendidos ("não tenho interesse", "ajustar"): a personalização não pode parecer invasiva.

### Como os OKRs guiam o design

| OKR | Pergunta de design |
|---|---|
| O1 | O que a pessoa precisa encontrar primeiro, e o que pode sair da home? |
| O2 | Como a home mostra progresso e dá vontade de continuar, sem cobrar? |
| O3 | Como recomendar cursos que fazem sentido, no momento certo, sem competir com o que a pessoa já comprou? |
| O2 + O3 | Como a ofensiva motiva sem gerar culpa quando a pessoa perde um dia? |
| O2 + O3 | Como o estudo em grupo cria compromisso sem expor quem não quer comparação? |

## Requirements

### Functional

- **FR1:** A home abre com o bloco **"Continuar"**, que mostra o último conteúdo acessado, o progresso e um botão que retoma no ponto exato.
- **FR2:** Até 3 outros conteúdos em andamento aparecem logo abaixo, ordenados pelo acesso mais recente.
- **FR3:** Um produto recém-comprado e ainda não acessado ganha destaque de **"Começar agora"** até o primeiro acesso.
- **FR4:** A **biblioteca** reúne todos os produtos comprados em um só lugar, com busca e filtros (em andamento, não iniciados, concluídos, favoritos, baixados).
- **FR5:** Cada produto mostra seu progresso de forma consistente em toda a home.
- **FR6:** Novidades dos produtos comprados (novas aulas, lives, posts de comunidade) ficam em um único bloco ou ponto de entrada, sem duplicar produtos.
- **FR7:** Recomendações **personalizadas** de cursos aparecem depois do conteúdo da pessoa, visualmente separadas, com o motivo da indicação (ex.: "porque você concluiu X", "combina com seu interesse em Y").
- **FR8:** Conteúdos baixados ficam acessíveis pela home mesmo sem conexão.
- **FR9:** Nenhum produto aparece duplicado no mesmo contexto da home.
- **FR10:** A conclusão de um produto gera celebração e acesso ao certificado, quando houver.
- **FR11:** A home possui estados desenhados de carregamento, vazio (nenhuma compra), erro e sem conexão.
- **FR12:** A home mostra a **ofensiva de estudo**: dias seguidos estudando, o progresso da meta do dia e um toque para cumprir a meta.
- **FR13:** **Metas semanais personalizadas:** a pessoa escolhe quantos minutos por dia quer estudar (ex.: 5, 10, 20 ou 30) e em quais dias da semana, e a ofensiva se adapta a essa rotina. A meta pode ser alterada a qualquer momento.
- **FR14:** **Congelar ofensiva:** a pessoa pode congelar a ofensiva em um dia perdido sem perder a sequência (ex.: 2 congelamentos por semana), e recebe lembrete diário opcional no horário que escolher.
- **FR15:** Marcos da ofensiva (7, 30, 100 dias) geram celebração.
- **FR16:** A pessoa pode ajustar interesses e dispensar recomendações, e isso refina as próximas indicações.
- **FR17:** **Turmas:** a pessoa encontra quem está fazendo o mesmo curso e pode entrar em uma turma para estudar no mesmo ritmo.
- **FR18:** **Desafios coletivos:** desafios com prazo (ex.: "terminar o módulo 1 em 7 dias") que a turma ou um grupo de amigos completa junto, com progresso compartilhado.
- **FR19:** **Ranking entre amigos:** ranking semanal opcional por minutos estudados ou dias de ofensiva, só entre pessoas que a pessoa adicionou. A participação é opcional e a pessoa controla o que compartilha.
- **FR20:** A pessoa pode convidar amigos para um curso ou desafio por link.
- **FR21:** **Home inteligente:** a home aprende com o que a pessoa mais estuda e procura (categorias, buscas, horário e duração das sessões) e usa isso para ordenar e escolher o que mostra em cada camada.
- **FR22:** **Sugestão para agora:** abaixo do Continuar, a home sugere um próximo passo que cabe no tempo e no momento da pessoa, com o motivo (ex.: "Você costuma estudar à noite, e esta aula fecha sua meta de hoje").
- **FR23:** **Interesses aprendidos:** a camada Descobrir mostra os interesses que a home entendeu e permite ajustar, e cada recomendação mostra o motivo.
- **FR24:** A home tem **4 cenários**, definidos no [fluxograma](../03-wireframes/fluxograma-home.md): padrão (já consome), acabou de comprar, sem compras e sem conexão.
- **FR25:** A navegação principal tem **4 abas** (Início, Biblioteca, Descobrir e Você) e um **sino único** para notificações.
- **FR26:** A home muda com a hora do dia e com o progresso (saudação, meta, resumo à noite).

### Non Functional

- **NFR1:** Conformidade com WCAG 2.2 AA: contraste mínimo 4,5:1, alvos de toque de 44×44 pt, suporte a leitor de tela e a tamanhos de fonte dinâmicos. **Decisão pendente:** texto branco sobre o laranja `#FF4000` tem contraste 3,5:1, abaixo de 4,5:1 para texto pequeno (passa para texto grande e ícones). Alternativas: manter e registrar como exceção de marca, aumentar o rótulo do botão para texto grande ou usar texto quase preto sobre o laranja (6:1).
- **NFR2:** Carregamento perceptível da home em até 1,5 s (p75), com skeleton em vez de spinner.
- **NFR3:** O bloco "Continuar" funciona offline com dados em cache.
- **NFR4:** Animações respeitam a preferência de movimento reduzido do sistema.
- **NFR5:** **Dark mode como tema principal**, com superfícies de vidro. O tema claro existe nos tokens e é mostrado para comparação.
- **NFR6:** Layout consistente em iOS e Android, de 360 pt a 430 pt de largura.
- **NFR7:** Capas e títulos longos de produtos de criadores diferentes mantêm a legibilidade sem quebrar o layout.
- **NFR8:** **Content inclusivo:** tom próximo e calmo, sem termos capacitistas (ex.: "Mostrar tudo" e "Explorar tudo" no lugar de "Ver tudo").
- **NFR9:** **Privacidade da personalização:** a pessoa pode conferir, ajustar e desligar os interesses aprendidos (LGPD).

## User Interface Design Goals

### Overall UX Vision

Uma home **encantadora e disruptiva**: acolhedora no ritmo, ousada na forma. Ela abre com a continuidade (onde parei), segue com a minha biblioteca e as novidades dos meus produtos e termina com a descoberta. Menos cards, mais hierarquia tipográfica, capas em destaque e respiro.

**Encantadora** significa que a home reage à pessoa. Ela muda com a hora do dia e com o progresso, celebra conquistas com microinterações e mostra a ofensiva como um elemento vivo, não como um número num canto da tela.

**Disruptiva** significa romper com o padrão de apps de cursos, que empilham carrosséis de cards iguais. Princípios:

- **Uma coisa por vez no topo:** a capa do conteúdo atual ocupa o primeiro plano, em tamanho editorial, com um único botão para continuar.
- **Tipografia como protagonista:** títulos grandes e expressivos fazem a hierarquia, no lugar de caixas e bordas.
- **Movimento em toda a home, com propósito:** interações com molas suaves; cards sobem e descem com o dedo, a capa se expande até o conteúdo ao tocar, o progresso se preenche ao voltar para a home e a ofensiva ganha vida ao bater a meta.
- **Linguagem pessoal e inclusiva:** a home fala com a pessoa ("Bom dia, faltam 6 minutos para sua meta") em vez de exibir rótulos genéricos, e evita termos capacitistas.
- **Inteligência visível:** a home aprende com a pessoa e mostra o porquê de cada sugestão.
- **Surpresa sem ruído:** momentos de encanto (marcos de ofensiva, conclusão de curso) são raros e significativos, e respeitam a preferência de movimento reduzido.

### Key Interaction Paradigms

- Um toque para retomar: a ação principal está sempre no topo.
- Progresso e ofensiva como incentivo, nunca como cobrança.
- Leitura em camadas: resumo primeiro, detalhe sob demanda.
- Microinterações que celebram conquistas, como primeiro acesso e conclusão, sem virar ruído.
- Transições que levam a capa da home até o conteúdo, preservando o contexto.

### Core Screens and Views

O foco do redesenho é **100% a home**, nos 4 cenários do [fluxograma](../03-wireframes/fluxograma-home.md). As outras telas aparecem só como destino de um toque.

1. **Home A · Padrão:** meta do dia, Continuar, sugestão para agora, em andamento e novos, novidades, Descobrir personalizado (D1, D2, D4, D5, D7, D8)
2. **Home B · Acabou de comprar:** "Seu curso chegou" e escolha da meta (D6)
3. **Home C · Sem compras:** juntar contas e escolha de interesses (D3, D6)
4. **Home D · Sem conexão:** continuar o que foi baixado (D11)

Destinos fora do escopo visual: biblioteca, detalhe da meta, turma e desafio, página do curso e aula.

### Referências

O [benchmark](../04-benchmark/benchmark-navegacao.md) usou dois apps com nota 4,8 ou mais: **Duolingo** (retomada imediata, ofensiva flexível e estudo com amigos) e **Domestika** (cursos de criadores, biblioteca única, comunidade por curso e capas editoriais). A home pega o melhor de cada um sem copiar nenhum.

### Privacy

Recursos sociais são opcionais e desligados por padrão. A pessoa escolhe o que compartilha (nome, foto, progresso) e com quem, em conformidade com a LGPD.

### Accessibility

WCAG 2.2 AA.

### Branding

Livre do design system atual, definida no [design system da Fase 5](../05-design-system/design-system.md): **dark mode premium** com vidro, laranja Hotmart **`#FF4000`** só na ação principal, na ofensiva e no que é novo, tipografia **Inter**, capas grandes dos cursos e ofensiva como **anel em brasa**, com um símbolo inspirado na brasa do logo. O logo continua sendo o da Hotmart.

### Target Device and Platforms

Mobile, iOS e Android.

## Technical Assumptions

- **Repository Structure:** não se aplica (case de design).
- **Service Architecture:** assume-se que compras, progresso, downloads e novidades já existem em APIs e que a home apenas os reorganiza.
- **Testing Requirements:** teste de usabilidade moderado com 5 pessoas compradoras (3 que já consomem e 2 que acabaram de comprar) sobre o protótipo navegável, medindo tempo até retomar um conteúdo e sucesso em achar um produto.
- **Additional Technical Assumptions:** no MVP, a ordem do "Continuar" segue o acesso mais recente; as recomendações combinam interesses declarados, interesses aprendidos (categorias estudadas, buscas, horário e duração das sessões), categorias dos cursos concluídos e cursos do mesmo criador; a ofensiva conta um dia quando a meta diária é cumprida no fuso da pessoa.

## Epic List

1. **Épico 1 · Fundação e hierarquia da home:** nova estrutura em camadas (continuar, biblioteca, novidades, descobrir) e remoção de redundâncias.
2. **Épico 2 · Continuar de onde parei:** retomada em um toque, com progresso.
3. **Épico 3 · Biblioteca:** todos os produtos comprados em um só lugar, com busca e filtros.
4. **Épico 4 · Primeiro acesso após a compra:** caminho direto para quem acabou de comprar.
5. **Épico 5 · Ofensiva e metas personalizadas:** meta de minutos por dia escolhida pela pessoa, ofensiva adaptada à rotina, congelar ofensiva, lembretes e marcos.
6. **Épico 6 · Novidades e personalização inteligente:** novidades dos produtos comprados, sugestão para agora, interesses aprendidos e cursos indicados pelo perfil, com o motivo da indicação.
7. **Épico 7 · Estudo em grupo:** turmas, desafios coletivos, ranking entre amigos e convites.
8. **Épico 8 · Personalidade e acabamento:** dark mode com vidro, anel em brasa, motion em toda a home, celebrações, modo offline e estados.

## Epic Details

### Épico 1 · Fundação e hierarquia da home

Objetivo: definir a arquitetura da informação e a grade da nova home, garantindo que cada produto apareça uma vez por contexto.

- 1.1 Auditar a home atual e mapear redundâncias (feito na Fase 2: [diagnóstico UX](../02-diagnostico-ux/diagnostico-ux.md)).
- 1.2 Definir a hierarquia em camadas e a grade de layout.
- 1.3 Definir o ponto de entrada único para notificações.

### Épico 2 · Continuar de onde parei

Objetivo: responder "onde eu parei?" em uma leitura e retomar em um toque.

- 2.1 Desenhar o bloco "Continuar" com capa, progresso e retomada.
- 2.2 Desenhar a fila de outros conteúdos em andamento.
- 2.3 Desenhar a transição da home para o conteúdo.

### Épico 3 · Biblioteca

Objetivo: acabar com o "não encontro o que comprei".

- 3.1 Desenhar a biblioteca com busca e filtros.
- 3.2 Padronizar a exibição de progresso e de status (baixado, concluído).

### Épico 4 · Primeiro acesso após a compra

Objetivo: levar quem acabou de comprar ao primeiro consumo.

- 4.1 Desenhar o destaque "Começar agora" para produtos não acessados.
- 4.2 Desenhar a home de quem fez a primeira compra, com boas-vindas e caminho direto.

### Épico 5 · Ofensiva e metas personalizadas

Objetivo: ajudar a pessoa a não perder o ritmo, com uma meta que cabe na rotina dela.

- 5.1 Desenhar a definição da meta (minutos por dia e dias da semana) no primeiro acesso e nas configurações.
- 5.2 Desenhar o componente de ofensiva na home com o progresso da meta do dia.
- 5.3 Desenhar o "congelar ofensiva" e o lembrete diário.
- 5.4 Desenhar as celebrações de marcos.

### Épico 6 · Novidades e personalização inteligente

Objetivo: manter a pessoa por dentro dos produtos dela e vender cursos que fazem sentido para o perfil dela, sem virar vitrine.

- 6.1 Desenhar o bloco de novidades dos produtos comprados.
- 6.2 Desenhar o bloco de recomendações com o motivo da indicação.
- 6.3 Desenhar o ajuste de interesses e o "não tenho interesse".
- 6.4 Desenhar a sugestão para agora e os interesses aprendidos, sempre com o motivo.

### Épico 7 · Estudo em grupo

Objetivo: criar compromisso e indicação por meio de outras pessoas, sem expor quem não quer.

- 7.1 Desenhar a entrada em turmas a partir do curso e da home.
- 7.2 Desenhar os desafios coletivos com progresso compartilhado.
- 7.3 Desenhar o ranking semanal entre amigos e os controles de privacidade.
- 7.4 Desenhar o convite de amigos por link.

### Épico 8 · Personalidade e acabamento

Objetivo: elevar o craft visual e o cuidado nos detalhes.

- 8.1 Dark mode premium com vidro (light só para comparação).
- 8.2 Motion em toda a home: molas, transições e celebração de conclusão.
- 8.3 Modo offline.
- 8.4 Estados de carregamento, vazio e erro.

## Checklist Results Report

A rodar após a revisão da Isa, usando o checklist de PM do BMAD.

## Next Steps

### UX Expert Prompt

Com base neste PRD e nos OKRs acima, faça o diagnóstico UX da home atual do App Hotmart do ponto de vista da pessoa compradora (Fase 2): mapeie redundâncias, pontos em que ela se perde e dores, e valide ou refute as hipóteses de trabalho das premissas acima.

### Design Prompt

Com base no [diagnóstico UX](../02-diagnostico-ux/diagnostico-ux.md), no [benchmark](../04-benchmark/benchmark-navegacao.md) e no [fluxograma](../03-wireframes/fluxograma-home.md) dos 4 cenários da home, crie o design system enxuto e a UI da home (Fase 5).

### Entrega Prompt

Na Fase 6, monte uma apresentação de todo o processo, da estratégia ao visual, e publique o protótipo interativo para que quem avalia possa navegar.
