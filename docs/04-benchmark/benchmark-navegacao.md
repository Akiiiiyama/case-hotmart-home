# Benchmark de navegação · Duolingo e Domestika

> Etapa anterior ao fluxograma da nova home. Parte do [PRD](../01-okrs-prd/prd.md) e dos princípios do [diagnóstico UX](../02-diagnostico-ux/diagnostico-ux.md) (seção 8). Prints públicos das lojas e do blog oficial de cada app, usados apenas para análise.

## Resumo

Analisamos só dois apps, os dois com nota 4,8 ou mais na App Store, e trouxemos apenas os pontos muito fortes de cada um. O **Duolingo** ensina como criar hábito sem esforço: a próxima ação está sempre no topo, a ofensiva é visível e flexível e o compromisso com amigos segura a pessoa. O **Domestika** ensina como organizar cursos de criadores: tudo o que é meu fica em um único lugar, a comunidade nasce dentro do curso e quem ensina ganha destaque editorial.

A nova home não copia nenhum dos dois. Ela pega a **retomada imediata e o hábito** do Duolingo, a **biblioteca única e a comunidade por curso** do Domestika, e vai além com uma home calma, que fala com a pessoa, mostra o estado de cada compra e explica por que cada curso foi indicado.

---

## 1. Por que só dois, e por que esses dois

### O critério

1. **Muito bem avaliados:** nota 4,8 ou mais na App Store, com volume alto de avaliações.
2. **Cada um cobre um lado do conceito** "menos vitrine, mais continuidade":

| App | Nota (App Store Brasil) | Lado do conceito que cobre | Épicos do PRD |
|---|---|---|---|
| **Duolingo** | **4,9** · 1,2 milhão de avaliações | Hábito: retomar todo dia, ofensiva, metas e estudo com amigos | 2 · Continuar, 5 · Ofensiva e metas, 7 · Estudo em grupo |
| **Domestika** | **4,8** · 2,7 mil avaliações | O que é meu: cursos de criadores, biblioteca, comunidade por curso, capas editoriais | 3 · Biblioteca, 6 · Recomendações, 7 · Estudo em grupo, 8 · Acabamento |
| Hotmart (hoje) | 4,7 · 57 mil avaliações | Referência do [diagnóstico](../02-diagnostico-ux/diagnostico-ux.md) | — |

O Domestika tem o mesmo modelo da Hotmart: **cursos feitos por criadores diferentes**, cada um com sua capa, comunidade e estilo. Por isso ele enfrenta o mesmo desafio de fazer conteúdos de origens diferentes conviverem bem. O Duolingo é a referência de mercado em hábito de estudo diário no celular.

### Por que não os concorrentes diretos

A Hotmart tem concorrentes diretos com app de aluno, mas eles são players de curso, sem uma home pensada para a pessoa compradora. Pela descrição nas lojas, nenhum deles tem meta, ofensiva ou recomendação.

| App de aluno | Empresa | Nota (App Store) | O que oferece à pessoa compradora |
|---|---|---|---|
| Kiwify | Kiwify | 4,9 · 21 mil | O mesmo app serve a produtor (vendas) e aluno (aulas e download) |
| Nutror | Eduzz | 4,6 · 5,9 mil | Lista de cursos, certificados, notificações de novo conteúdo, download |
| Membertizze | Monetizze | 1,9 · 33 | Acesso aos cursos, certificados e comentários; reclamações de vídeos que não carregam |

Fazer benchmark com eles nivelaria a proposta por baixo. A nota alta do Kiwify vem em boa parte do uso pelo produtor, e a experiência de aluno descrita na loja se limita a assistir e baixar aulas.

### Por que não Udemy, Coursera, Alura ou Skillshare

São bem avaliados (Udemy 4,7, Coursera 4,8, Skillshare 4,8), mas as homes deles repetem o padrão que o PRD quer romper: carrosséis de cards iguais, com a vitrine em primeiro plano. Ficam como referência de apoio, não como benchmark.

---

## 2. Duolingo

<table><tr><td align="center" valign="top"><img src="prints/duolingo-01-seis-abas.jpg" width="420" alt="As seis abas do Duolingo após o redesign de 2026: Início (trilha), Missões, Ligas, Videochamada, Perfil e Feed"><br><sub>As seis abas após o redesign de 2026: Início (trilha), Missões, Ligas, Videochamada, Perfil e Feed. Fonte: blog oficial do Duolingo.</sub></td></tr></table>

**Estrutura:** seis abas na barra inferior (Início, Missões, Ligas, Videochamada, Perfil e Feed). No topo da aba Início ficam sempre o curso atual, a ofensiva e as gemas.

### Pontos muito fortes

**1. A home é a próxima ação.** A aba Início abre na trilha do curso, já com a próxima lição marcada e um botão "Começar". A pessoa não precisa decidir nada para retomar. É exatamente a resposta para a dor D1 ("não sei onde parei").

**2. A ofensiva é visível, flexível e escolhida pela pessoa.** A chama com os dias seguidos fica sempre no topo. No onboarding a pessoa escolhe uma meta de tempo e de dias seguidos, e pode "congelar" a ofensiva em um dia de folga. Segundo o próprio Duolingo:

- quem chega a 7 dias de ofensiva tem **3,6 vezes** mais chance de concluir o curso;
- permitir até 2 congelamentos aumentou em **0,38%** as pessoas ativas por dia, sem incentivar mais pausas;
- a animação ao estender a ofensiva aumentou em **1,7%** a chance de um aluno novo continuar após 7 dias.

**3. O compromisso com outra pessoa segura o hábito.** A "ofensiva com amigos" (2026) permite manter uma sequência compartilhada com até cinco amigos, e quem tem pelo menos uma tem **22%** mais chance de completar a lição do dia. As "missões com amigos" juntam duas pessoas em um desafio semanal, com botão para incentivar quem ficou para trás.

**4. Menos caixas, mais respiro.** No redesign das abas de 2026, o Duolingo trocou contêineres por espaço em branco, padronizou os cabeçalhos e reduziu estilos de texto, e relatou mais engajamento sem perda nas métricas de aprendizagem. É a mesma direção do PRD: menos cards, mais hierarquia tipográfica.

### O que não vamos trazer

- **Seis abas.** Para quem compra cursos, muitas abas repetiriam o problema de entradas demais do app atual.
- **Ligas públicas com ranking de XP.** Geram competição e ansiedade. O PRD pede progresso como incentivo, nunca como cobrança.
- **Corações que bloqueiam o estudo** e notificações em tom de culpa.
- **A chama como símbolo da ofensiva**, porque a chama já é a marca da Hotmart (conflito apontado no diagnóstico).

---

## 3. Domestika

<table><tr><td align="center" valign="top"><img src="prints/domestika-01-descobrir.jpg" width="200" alt="Descobrir: categorias com retratos de quem ensina"><br><sub>Descobrir: categorias com retratos de quem ensina</sub></td><td align="center" valign="top"><img src="prints/domestika-03-meus-cursos.jpg" width="200" alt="Meus cursos: cursos e downloads no mesmo lugar"><br><sub>Meus cursos: cursos e downloads no mesmo lugar</sub></td><td align="center" valign="top"><img src="prints/domestika-02-curso-conteudo-comunidade.jpg" width="200" alt="Curso: conteúdo e comunidade lado a lado, com progresso na aula"><br><sub>Curso: conteúdo e comunidade lado a lado, com progresso na aula</sub></td></tr></table>

<sub>Fonte: capturas oficiais da App Store Brasil.</sub>

**Estrutura:** cinco abas na barra inferior, só com ícones: Descobrir, Busca, Meus cursos, Salvos e Perfil.

### Pontos muito fortes

**1. Tudo o que é meu em um só lugar.** "Meus cursos" é uma aba única, com duas abas internas: Cursos e Downloads. Não há outra entrada para o mesmo conteúdo. É o oposto das 5 entradas com 4 nomes diferentes que o diagnóstico encontrou na Hotmart (dores D2 e D3).

**2. A comunidade nasce dentro do curso.** A página do curso tem duas abas, Conteúdo e Comunidade. A pessoa encontra quem estuda o mesmo que ela sem sair do contexto, e o professor responde ali. Na Hotmart, a comunidade fica escondida em "Áreas de Membros" (dor D9).

**3. Quem ensina é o rosto do produto.** A descoberta usa retratos fotográficos de professores, com fundos de cor sólida e tratamento editorial. As capas conversam entre si porque seguem um padrão de produção.

**4. Progresso e download aula a aula.** Na lista de aulas, a aula atual fica destacada com barra de progresso, e cada aula tem seu próprio botão de download, com o estado visível (baixando, baixado).

### O que não vamos trazer

- **A vitrine como primeira aba.** O Domestika abre em Descobrir, como a Hotmart faz hoje. Para quem já comprou, a primeira coisa deve ser continuar.
- **Abas só com ícones**, sem rótulo, que pioram a leitura e a acessibilidade.
- **O padrão de capa por produção própria.** A Hotmart não controla as capas dos criadores, então a nova home precisa tratar as capas pelo sistema (moldura, cor dominante e fallback tipográfico, princípio 6 do diagnóstico).

---

## 4. O que levamos e como vamos além

| O que o benchmark faz bem | Como a nova home da Hotmart reinterpreta | Épico |
|---|---|---|
| Próxima ação no topo (Duolingo) | **Capa editorial do "Continuar"** ocupando o primeiro plano, uma coisa por vez, com um botão e a capa se expandindo até a aula | 2 |
| Ofensiva visível e flexível (Duolingo) | **Ofensiva calma:** meta em minutos e dias da semana escolhida pela pessoa, congelar ofensiva, linguagem de incentivo e um símbolo próprio, sem a chama | 5 |
| Compromisso com amigos (Duolingo) | **Turma do curso e desafio coletivo**, com ranking só entre amigos, opcional e desligado por padrão (LGPD) | 7 |
| Tudo o que é meu em um lugar (Domestika) | **Biblioteca única** com busca, filtros e estados visíveis: novo, em andamento, concluído, baixado, aguardando liberação | 3 |
| Comunidade dentro do curso (Domestika) | **Turma acessível a partir do curso e da home**, sem uma área separada de "Áreas de Membros" | 7 |
| Quem ensina como rosto do produto (Domestika) | Criador em destaque nas novidades dos meus cursos e nas recomendações | 6 · 8 |

**Onde vamos além dos dois:**

- **Uma home que fala com a pessoa** e muda com a hora do dia e o progresso ("Bom dia, faltam 6 minutos para sua meta").
- **Recomendação com motivo**, no fim da home e nunca no topo ("Porque você concluiu UX Writing").
- **Primeiro acesso pós-compra** com caminho direto para começar, e **estado de cada compra** visível, atacando o "comprei e não aparece" do Reclame Aqui.
- **Uma home que resume, não que copia:** cada produto aparece uma vez, com nomes na língua de quem estuda.

## 5. O que isso muda na home (insumo para o fluxograma)

O redesenho é **100% focado na home**. As outras telas do app aparecem no fluxograma só como destino de um toque, sem redesenho. A partir do benchmark, a home se organiza em camadas, de cima para baixo:

| Camada da home | Responde a | Inspiração | Para onde leva |
|---|---|---|---|
| **1. Saudação e meta do dia** | "Como estou hoje?" | Ofensiva do Duolingo, reinterpretada | Detalhe da meta e da ofensiva |
| **2. Continuar** | "Onde parei?" | Próxima ação no topo (Duolingo) | Aula, no ponto exato |
| **3. Outros em andamento e novos** | "O que mais estou fazendo? O que comprei e não comecei?" | Meus cursos (Domestika) | Curso, ou biblioteca completa |
| **4. Novidades dos meus cursos e turmas** | "O que há de novo no que é meu?" | Comunidade dentro do curso (Domestika) | Aula nova, post da turma, desafio |
| **5. Descobrir para você** | "O que mais combina comigo?" | Quem ensina como rosto do produto (Domestika) | Página do curso, com o motivo da indicação |

As notificações ganham **um ponto de entrada único** no topo da home, e as turmas aparecem na home só quando há atividade.

---

## Fontes

- [Duolingo na App Store Brasil](https://apps.apple.com/br/app/duolingo-aprenda-idiomas/id570060128) (nota e capturas consultadas em 16/12/2026).
- Blog do Duolingo: [redesign das abas principais (fev/2026)](https://blog.duolingo.com/core-tabs-redesign), [nova home em trilha](https://blog.duolingo.com/new-duolingo-home-screen-design), [como a ofensiva cria hábito](https://blog.duolingo.com/how-duolingo-streak-builds-habit), [ofensiva com amigos](https://blog.duolingo.com/friend-streak-social-feature/), [missões com amigos](https://blog.duolingo.com/friends-quests/). Os números são do próprio Duolingo, sem verificação independente.
- [Domestika na App Store Brasil](https://apps.apple.com/br/app/domestika-cursos-online/id1444399346) (nota e capturas consultadas em 16/12/2026).
- Concorrentes diretos na App Store: [Kiwify](https://apps.apple.com/BR/app/id1533272574), [Nutror (Eduzz)](https://apps.apple.com/BR/app/id1485462403), [Membertizze (Monetizze)](https://apps.apple.com/br/app/id1581476493).
- Referências de apoio: [Udemy](https://apps.apple.com/app/id562413829), [Coursera](https://apps.apple.com/app/coursera-learn-career-skills/id736535961), [Skillshare](https://apps.apple.com/us/app/id916819843).
