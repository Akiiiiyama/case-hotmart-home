# Fase 2 · Diagnóstico UX da home atual do App Hotmart

> Ponto de vista: **pessoa compradora** (aluna, consumidora). Base: 8 prints do app iOS feitos em 15/12/2026 com uma conta real de aluna, reviews da App Store e reclamações do Reclame Aqui. Números de OKR citados são os **fictícios** do [PRD](../01-okrs-prd/prd.md).

## Resumo

A home atual não responde à pergunta que leva a pessoa a abrir o app: **"onde eu parei?"**. O "Continue de onde parou" existe, mas está escondido na segunda aba. Na aba inicial, o primeiro bloco se chama "Novidades" e é um anúncio do Marketplace, que abre um site em um navegador dentro do app. Os produtos que a pessoa comprou aparecem em **5 pontos de entrada** com **4 nomes diferentes**, e um mesmo curso pode surgir até 4 vezes, às vezes como dois itens (a área de membros e o curso). O visual é pouco atrativo (carrosséis de cards iguais, capas quebradas), as conquistas da pessoa (51 conclusões) ficam escondidas no perfil, e não há nenhum mecanismo de engajamento ou gamificação que crie hábito.

Isso confirma as hipóteses 1, 2 e 3 do PRD e reforça o conceito **"uma home personalizada e contextualizada"**.

## Percepção inicial da designer, confrontada com a análise

| Percepção da Isa | O que a análise mostrou | Onde |
|---|---|---|
| **Extremamente redundante** | Confirmada: 5 entradas para os produtos comprados e até 4 repetições do mesmo curso | Seção 2 |
| **Falta de estratégia e de hierarquia da informação** | Confirmada: a home abre com um anúncio, o "Continuar" está em outra aba, e todos os blocos têm o mesmo peso visual | Seção 3 |
| **Design pouco atrativo** | Confirmada: carrosséis de cards iguais, capas sem tratamento ou ausentes, banner com foto de banco de imagem, descrições cinza explicando a interface. A tipografia serifada é o único traço de personalidade | Seção 3.3 |
| **Sem engajamento e sem gamificação** | Confirmada: não há meta, ofensiva, marco nem celebração. As 51 conclusões ficam no perfil, e a última notificação tem 2 anos | Seções 3.5 e 6 (D7, D8) |

## 1. Inventário das telas

| # | Tela | O que mostra | Print |
|---|---|---|---|
| 1 | Home, aba inicial (ícone 🔥) | Avatar, sino, 3 abas em pílula (🔥, Áreas de Membros, Produtos). Blocos: **Novidades** (banner "Explore mais conteúdos · Ir para Marketplace"), **Minhas Áreas de Membros** (carrossel), **Meus produtos** (carrossel) | [01](prints/01-home-inicio.jpg) |
| 2 | Marketplace | Abre **hotmart.com em navegador dentro do app**: banner de cookies, segundo cabeçalho com menu e busca, "O que você quer aprender hoje?" | [02](prints/02-marketplace-navegador.jpg) |
| 3 | Marketplace (rolagem) | "Mais acessados" por categoria e "Produtos bem avaliados" (Escola de Teologia, Ímã do Dinheiro) | [03](prints/03-marketplace-vitrine.jpg) |
| 4 | Aba Áreas de Membros | Lista de 5 áreas, uma sem capa | [04](prints/04-aba-areas-de-membros.jpg) |
| 5 | Aba Produtos | "Continue de onde parou" (1 card com progresso), "Meus produtos" com filtros Todos, Cursos, Comunidades, Mais filtros | [05](prints/05-aba-produtos.jpg) |
| 6 | Perfil | Trocar de perfil, Conclusões 51, Publicações 0, Comentários 0, **Meus produtos** de novo, com capas substituídas por um planeta genérico | [06](prints/06-perfil.jpg) |
| 7 | Sino › Novidades › Notificações | Uma única notificação, "Mais antigas", de **2 anos atrás** ("2 a") | [07](prints/07-novidades-notificacoes.jpg) |
| 8 | Sino › Novidades › Mensagens | Estado vazio ilustrado, "Sem novas mensagens" | [08](prints/08-novidades-mensagens.jpg) |

<table><tr><td align="center" valign="top"><img src="prints/01-home-inicio.jpg" width="200" alt="01 · Home, aba inicial"><br><sub>01 · Home, aba inicial</sub></td><td align="center" valign="top"><img src="prints/02-marketplace-navegador.jpg" width="200" alt="02 · Marketplace no navegador"><br><sub>02 · Marketplace no navegador</sub></td><td align="center" valign="top"><img src="prints/03-marketplace-vitrine.jpg" width="200" alt="03 · Vitrine do Marketplace"><br><sub>03 · Vitrine do Marketplace</sub></td><td align="center" valign="top"><img src="prints/04-aba-areas-de-membros.jpg" width="200" alt="04 · Aba Áreas de Membros"><br><sub>04 · Aba Áreas de Membros</sub></td></tr></table>

<table><tr><td align="center" valign="top"><img src="prints/05-aba-produtos.jpg" width="200" alt="05 · Aba Produtos"><br><sub>05 · Aba Produtos</sub></td><td align="center" valign="top"><img src="prints/06-perfil.jpg" width="200" alt="06 · Perfil"><br><sub>06 · Perfil</sub></td><td align="center" valign="top"><img src="prints/07-novidades-notificacoes.jpg" width="200" alt="07 · Notificações"><br><sub>07 · Notificações</sub></td><td align="center" valign="top"><img src="prints/08-novidades-mensagens.jpg" width="200" alt="08 · Mensagens"><br><sub>08 · Mensagens</sub></td></tr></table>


## 2. Redundâncias

### 2.1 O mesmo conteúdo em vários lugares

| Conteúdo | Onde aparece | Vezes |
|---|---|---|
| Produtos comprados | Home › Minhas Áreas de Membros · Home › Meus produtos · Aba Áreas de Membros · Aba Produtos › Meus produtos · Perfil › Meus produtos | **5 entradas** |
| Feux Academy | Home (Áreas de Membros) · Aba Áreas de Membros · Aba Produtos (filtro "Cursos", como "Área de membros") | 3 |
| Curso de Figma (Felipe Santana) | Home › Meus produtos · Aba Produtos › Continue · Aba Produtos › Meus produtos · Perfil | **4** |
| UX Writing (Plurix) | Home (Áreas de Membros) · Aba Áreas de Membros · Aba Produtos como "Área de membros" **e** como "Curso online" | **4, sendo 2 na mesma lista** |

Na aba Produtos, a lista agrupa os itens em pares: primeiro a área de membros, depois o curso dela. Para a pessoa compradora, é a mesma coisa que ela comprou. A separação reflete o modelo de dados do produtor, não o modelo mental de quem estuda.

<table><tr><td align="center" valign="top"><img src="prints/01-home-inicio.jpg" width="200" alt="Home: os mesmos produtos em dois carrosséis"><br><sub>Home: os mesmos produtos em dois carrosséis</sub></td><td align="center" valign="top"><img src="prints/04-aba-areas-de-membros.jpg" width="200" alt="Aba Áreas de Membros: as mesmas áreas de novo"><br><sub>Aba Áreas de Membros: as mesmas áreas de novo</sub></td><td align="center" valign="top"><img src="prints/05-aba-produtos.jpg" width="200" alt="Aba Produtos: área de membros e curso como dois itens"><br><sub>Aba Produtos: área de membros e curso como dois itens</sub></td><td align="center" valign="top"><img src="prints/06-perfil.jpg" width="200" alt="Perfil: "Meus produtos" pela terceira vez"><br><sub>Perfil: "Meus produtos" pela terceira vez</sub></td></tr></table>


### 2.2 Os mesmos nomes para coisas diferentes, e nomes diferentes para a mesma coisa

| Termo | Onde | Problema |
|---|---|---|
| **Novidades** | Título do 1º bloco da home **e** título da tela do sino | Na home é publicidade do Marketplace; no sino são notificações e mensagens |
| **Meus produtos** | Home, aba Produtos e Perfil | Três telas, três layouts, mesmo título e até a mesma descrição ("Acesse seus cursos e continue aprendendo.") |
| **Produtos / Áreas de Membros / Minhas compras** | Abas do app e respostas do suporte no Reclame Aqui | Três rótulos para "o que eu comprei". "Área de membros" é jargão de quem vende |
| 🔥 | Primeira aba, sem rótulo | É o logo da Hotmart usado como "Início". Ninguém sabe que é a home. **Atenção para a Fase 5:** a chama é o símbolo universal de ofensiva (Duolingo); usar a chama da marca e a da ofensiva no mesmo app vai gerar confusão |

<table><tr><td align="center" valign="top"><img src="prints/01-home-inicio.jpg" width="200" alt=""Novidades" na home é um anúncio do Marketplace"><br><sub>"Novidades" na home é um anúncio do Marketplace</sub></td><td align="center" valign="top"><img src="prints/07-novidades-notificacoes.jpg" width="200" alt=""Novidades" no sino são notificações"><br><sub>"Novidades" no sino são notificações</sub></td></tr></table>


### 2.3 Contagem para o KR1.4

Aba inicial visível: 1 barra de abas + 3 blocos de conteúdo. **2 dos 3 blocos repetem produtos** (as áreas de membros e os produtos são, em boa parte, os mesmos itens), e o terceiro leva para fora do app. Somando as 3 abas do topo e o perfil, há **8 blocos com produtos da pessoa** em 4 telas.

> A linha de base do KR1.4 no PRD foi atualizada com esta medida observada (versão 0.7).

## 3. Hierarquia e arquitetura de informação

### 3.1 Ordem atual vs. ordem da intenção

| Posição | Hoje (aba inicial) | O que a pessoa procura (hipótese 1 do PRD) |
|---|---|---|
| 1º | Anúncio do Marketplace ("Novidades") | Continuar de onde parou |
| 2º | Minhas Áreas de Membros | Achar algo que comprou |
| 3º | Meus produtos | Ver o que há de novo nos meus produtos |
| — | "Continue de onde parou" **não existe na aba inicial** | Descobrir algo novo, por último |

A home está **invertida**: a vitrine vem primeiro, e a continuidade está a uma aba de distância.

<table><tr><td align="center" valign="top"><img src="prints/01-home-inicio.jpg" width="200" alt="Aba inicial: começa com vitrine, sem "Continuar""><br><sub>Aba inicial: começa com vitrine, sem "Continuar"</sub></td><td align="center" valign="top"><img src="prints/05-aba-produtos.jpg" width="200" alt=""Continue de onde parou" escondido na aba Produtos"><br><sub>"Continue de onde parou" escondido na aba Produtos</sub></td></tr></table>


### 3.2 Mapa de navegação atual

```
Home (🔥)
├── Novidades = banner → navegador interno → hotmart.com (Marketplace web)
├── Minhas Áreas de Membros → (igual à aba Áreas de Membros)
└── Meus produtos → (igual à aba Produtos)
Aba Áreas de Membros → lista das mesmas áreas
Aba Produtos → Continue de onde parou + Meus produtos (de novo) + filtros
Avatar → Perfil → Conclusões + Meus produtos (de novo)
Sino → "Novidades" (outro sentido) → Notificações | Mensagens
```

Três abas do topo competem com três blocos da home que levam aos mesmos lugares. A home não é um resumo das abas, é uma **cópia parcial** delas.

O banner "Novidades" tira a pessoa do app: abre o site da Hotmart em um navegador interno, com aviso de cookies, outro menu e outra busca, e uma vitrine que não conversa com o que a pessoa estuda.

<table><tr><td align="center" valign="top"><img src="prints/02-marketplace-navegador.jpg" width="200" alt="Site aberto dentro do app, com cookies"><br><sub>Site aberto dentro do app, com cookies</sub></td><td align="center" valign="top"><img src="prints/03-marketplace-vitrine.jpg" width="200" alt="Vitrine genérica: Teologia e Ímã do Dinheiro"><br><sub>Vitrine genérica: Teologia e Ímã do Dinheiro</sub></td></tr></table>


### 3.3 Hierarquia visual

- **Tudo tem o mesmo peso.** Cada bloco repete a fórmula título serifado + descrição cinza + carrossel de cards com borda. Nada indica o que é mais importante.
- **Descrições que explicam a interface** ("Aqui você encontra seus produtos adquiridos...", "Participe das comunidades, chat com o especialista e junte pontos...") são sinal de que a estrutura não se explica sozinha. Ocupam espaço nobre.
- **Capas sem tratamento.** Capas de criadores diferentes chegam em formatos diferentes: logos pequenos em caixas brancas, capas centralizadas com laterais desfocadas, capa vazia (Templates do Figma) e planeta genérico no perfil. O resultado parece quebrado, não editorial.
- **Títulos cortados** em quase todos os cards ("Curso de Figma co...", "UX Writing: quero ser um UX W...", "Templates do Figma - by...").
- **Carrosséis que escondem conteúdo:** o 3º item de cada carrossel aparece cortado, e não há indicação de quantos itens existem.
- **Dois estilos de item na mesma lista** (aba Produtos): áreas de membros com capa em caixa separada e curso com capa dentro do card; seta dentro ou fora da borda.

<table><tr><td align="center" valign="top"><img src="prints/04-aba-areas-de-membros.jpg" width="200" alt="Capa vazia e logos pequenos em caixas brancas"><br><sub>Capa vazia e logos pequenos em caixas brancas</sub></td><td align="center" valign="top"><img src="prints/05-aba-produtos.jpg" width="200" alt="Dois estilos de card e títulos cortados"><br><sub>Dois estilos de card e títulos cortados</sub></td><td align="center" valign="top"><img src="prints/06-perfil.jpg" width="200" alt="Capas trocadas por um planeta genérico"><br><sub>Capas trocadas por um planeta genérico</sub></td></tr></table>


### 3.4 Engajamento e gamificação

| Mecanismo | Existe hoje? | Observação |
|---|---|---|
| Meta de estudo | Não | Nenhuma forma de dizer quanto a pessoa quer estudar |
| Ofensiva (dias seguidos) | Não | A chama existe, mas é o logo, não um contador |
| Progresso visível | Parcial | Só no card "Continue", dentro da aba Produtos |
| Marcos e celebrações | Não | 51 conclusões viram apenas um número no perfil |
| Lembretes úteis | Não | A única notificação é uma publicação de 2 anos atrás |
| Social | Escondido | Publicações e comentários vivem dentro das áreas de membros; o perfil mostra 0 e 0 |
| Personalização | Não | Saudação, ordem e vitrine são iguais para qualquer pessoa |

Sem nenhum motivo para voltar amanhã, o app depende de a pessoa lembrar sozinha de estudar. É a lacuna que os Épicos 5, 6 e 7 do PRD cobrem.

<table><tr><td align="center" valign="top"><img src="prints/06-perfil.jpg" width="200" alt="51 conclusões escondidas no perfil"><br><sub>51 conclusões escondidas no perfil</sub></td><td align="center" valign="top"><img src="prints/07-novidades-notificacoes.jpg" width="200" alt="Única notificação: de 2 anos atrás"><br><sub>Única notificação: de 2 anos atrás</sub></td></tr></table>


### 3.5 O que funciona e vale manter

- A **tipografia serifada** nos títulos já dá alguma personalidade, perto da visão "editorial" do PRD.
- O **"Continue de onde parou"** com barra de progresso é o componente certo, só está no lugar errado.
- O **estado vazio de Mensagens** tem ilustração com personalidade e usa o laranja com parcimônia.
- O contador de **Conclusões (51)** é um dado de orgulho que poderia virar motivação.

<table><tr><td align="center" valign="top"><img src="prints/05-aba-produtos.jpg" width="200" alt="Card de "Continue" com progresso"><br><sub>Card de "Continue" com progresso</sub></td><td align="center" valign="top"><img src="prints/08-novidades-mensagens.jpg" width="200" alt="Estado vazio com ilustração e personalidade"><br><sub>Estado vazio com ilustração e personalidade</sub></td></tr></table>


## 4. Heurísticas de Nielsen

Severidade de 0 (não é problema) a 4 (catástrofe de usabilidade).

| # | Heurística | Problema observado | Sev. |
|---|---|---|---|
| 1 | Visibilidade do status do sistema | O progresso só aparece em 1 card, na 2ª aba. Nos outros 4 lugares o mesmo curso aparece sem progresso. Nenhum status de "novo", "não iniciado" ou "baixado" | 3 |
| 2 | Correspondência com o mundo real | "Área de membros" é termo de produtor. O mesmo produto vira "Área de membros" e "Curso online". "2 a" para "2 anos" | 3 |
| 3 | Controle e liberdade | O banner tira a pessoa do app e abre um site com cookies e outro menu. A volta depende do "X" do navegador | 3 |
| 4 | Consistência e padrões | "Novidades" com dois sentidos; "Meus produtos" com 3 layouts; filtro "Cursos" mostra "Área de membros"; dois estilos de card na mesma lista | 4 |
| 5 | Prevenção de erros | Item sem capa parece não ter carregado e pode ser tomado como erro ou produto indisponível | 2 |
| 6 | Reconhecer em vez de lembrar | A pessoa precisa lembrar se o curso está em "Áreas de Membros" ou em "Produtos". Títulos cortados obrigam a reconhecer o curso pela capa, que às vezes não existe | 4 |
| 7 | Flexibilidade e eficiência | Não há busca nos produtos comprados (só a do Marketplace, que procura o que ela ainda não tem). Não há atalho para retomar a partir da aba inicial | 3 |
| 8 | Estética e design minimalista | Descrições explicativas em todo bloco, 5 entradas para o mesmo conteúdo, banner genérico com foto de banco de imagem | 3 |
| 9 | Ajudar a reconhecer e corrigir erros | Reclamações de "curso não aparece na minha conta" mostram que a home não explica estados como "aguardando liberação do produtor" ou "comprado com outro e-mail" | 3 |
| 10 | Ajuda e documentação | A ajuda depende do suporte, que responde no Reclame Aqui com "limpe o cache" e "use a aba Minhas compras", um nome que não existe no app | 2 |

**Acessibilidade (WCAG 2.2 AA, a validar com medição):** a aba 🔥 não tem rótulo visível e provavelmente não tem um nome claro para leitor de tela; capas sem imagem não têm texto alternativo útil; descrições em cinza claro sobre branco ficam perto do limite de contraste de 4,5:1; títulos cortados escondem informação de quem usa fonte grande.

## 5. O que dizem as pessoas compradoras

### App Store (Brasil)

Nota **4,7 com 57 mil avaliações**, mas as avaliações escritas recentes apontam:

- **"Interface confusa"** (30/11/2026): depois da mudança de interface, a pessoa tem dificuldade de "localizar os meus produtos dentro da plataforma".
- **"Melhorou bastante"** (06/02/2025): mudanças de layout ajudaram a continuar assistindo; pede um painel de anotações.
- **Erros ao abrir** ("Sequer abre", 28/08/2025; "PÉSSIMO DOS PÉSSIMOS", 10/12/2025; app parou após o iOS 26, 16/06/2025).
- **Perda de recurso** ("Péssima atualização", 28/05/2023): parou de tocar áudio em segundo plano.
- Experiência ruim em **Mac e iPad**, fora do escopo deste case.

### Reclame Aqui (01/06 a 30/11/2026)

- Nota **8,4 ("Ótima")**, **5.699 reclamações**, 87% resolvidas, 77,9% voltariam a fazer negócio.
- Principal problema: **estorno do valor pago (31,25%)**. Principal produto: **"Conteúdo" (25,04%)**.
- Padrão recorrente: **"comprei e o curso não aparece"**. Exemplos: "o curso não está mais aparecendo na minha conta" (03/10/2025, comprado com outro e-mail); "o conteúdo não está disponível na plataforma" (05/01/2026, liberação pendente do produtor); "não consigo acessar minhas aulas" (21/07/2025).
- A resposta padrão do suporte é limpar o cache, testar em aba anônima e **usar o app**, e direcionar ao produtor. Ou seja, o app é a solução recomendada, mas ele não deixa claro o estado de cada compra.

> Leitura: boa parte dos problemas de acesso depende do produtor e não se resolve na home. O que a home pode fazer é **mostrar o estado de cada compra** com clareza (liberado, aguardando liberação, expirado, outra conta) e evitar o "sumiu" que gera reembolso e ticket.

**Limite da pesquisa:** não foi possível ler as avaliações da Google Play nesta etapa. Vale complementar antes do teste de usabilidade.

## 6. Dores da pessoa compradora, ligadas aos OKRs e épicos

| # | Dor | Evidência | OKR / KR | Épico · Requisito |
|---|---|---|---|---|
| D1 | **Não sei onde parei.** O "Continue" não está na aba inicial | Prints 01 e 05 | O1 · KR1.1, KR1.2 | Épico 2 · FR1, FR2 |
| D2 | **Vejo o mesmo curso várias vezes e não sei qual tocar** | Seção 2.1 | O1 · KR1.4 · KR1.3 | Épico 1 · FR9 |
| D3 | **Não sei onde fica o que comprei**; os nomes mudam | Seção 2.2, review "Interface confusa", suporte cita "Minhas compras" | O3 · KR3.2 · KR1.3 | Épico 1 (1.3) · Épico 3 · FR4 |
| D4 | **A home me vende antes de me ajudar.** "Novidades" é anúncio e me tira do app | Prints 01 a 03 | O1 · KR1.3 · O3 · KR3.1 | Épico 1 · Épico 6 · FR6, FR7 |
| D5 | **As sugestões não têm nada a ver comigo** (Teologia e Ímã do Dinheiro para quem estuda design e inglês) | Print 03 | O3 · KR3.3, KR3.4 | Épico 6 · FR7, FR16 |
| D6 | **Comprei e o curso não aparece** ou não sei se foi liberado | Reclame Aqui (seção 5) | O2 · KR2.1 · O3 · KR3.2 · proteção: reembolso | Épico 4 · FR3 · FR11 (estados) |
| D7 | **Não vejo meu progresso nem minhas conquistas** (51 conclusões no perfil) | Prints 05 e 06 | O2 · KR2.2, KR2.5 | Épico 2 · Épico 5 · FR5, FR10, FR15 |
| D8 | **Nada me traz de volta todo dia**: sem meta, sem ofensiva, notificações de 2 anos atrás | Print 07 | O2 · KR2.3, KR2.4, KR2.6 | Épico 5 · FR12, FR13, FR14 · Épico 6.1 |
| D9 | **Estudo sozinha.** Publicações 0, comentários 0, comunidades escondidas em "Áreas de Membros" | Prints 04 e 06 | O2 · KR2.7 · O3 · KR3.6 | Épico 7 · FR17 a FR20 |
| D10 | **A home parece quebrada**: capas vazias, planeta genérico, títulos cortados | Prints 01, 04, 06 | O3 · KR3.1 | Épico 8 · NFR7 · Épico 3 (3.2) |
| D11 | **O app às vezes nem abre** | App Store (seção 5) | Proteção: crash e carregamento | Épico 8 (8.3, 8.4) · NFR2 |

## 7. Hipóteses do PRD: o que o diagnóstico mostrou

| Hipótese | Resultado | Por quê |
|---|---|---|
| H1 · A pessoa abre o app para continuar, achar e ver novidades, e a home espalha essas respostas | **Confirmada** | Continuar na 2ª aba, produtos em 5 entradas, novidades com dois sentidos |
| H2 · Redundância aumenta a carga cognitiva | **Confirmada** (evidência indireta) | Até 4 repetições do mesmo item, review "Interface confusa"; falta medir com teste |
| H3 · Hierarquia continuar → biblioteca → novidades → descobrir reduz o tempo até consumir | **Reforçada** | A ordem atual é exatamente a inversa |
| H4 · Quem acabou de comprar precisa de outra home | **Reforçada** | Padrão "comprei e não aparece" no Reclame Aqui; nenhum destaque para produto novo |
| H5 · Quem conclui mais compra de novo | **Não testável aqui** | Precisa de dados de coorte |
| H6 e H7 · Ofensiva e metas criam hábito | **Oportunidade aberta** | Não há nenhum mecanismo de hábito hoje |
| H8 · Estudo em grupo aumenta compromisso | **Oportunidade aberta** | Social existe só nas áreas de membros e está pouco visível |
| H9 · Recomendação pelo perfil vende mais que vitrine genérica | **Reforçada** | A vitrine atual ignora os interesses visíveis da pessoa |

## 8. Princípios para a nova home (insumo para as Fases 3 a 5)

1. **Um lugar para cada coisa.** Cada produto aparece uma vez por contexto, e a área de membros e o curso viram um item só.
2. **Continuar é a primeira coisa da tela**, na aba inicial, com capa grande e um botão.
3. **Uma palavra por conceito**, na língua de quem estuda: "Continuar", "Minha biblioteca", "Novidades dos meus cursos", "Descobrir".
4. **O que é meu vem antes do que posso comprar**, e a descoberta fica dentro do app, explicando por que cada curso foi indicado.
5. **Estados visíveis:** novo, em andamento, concluído, baixado, aguardando liberação.
6. **Capas tratadas pelo sistema** (moldura, cor dominante, fallback tipográfico com o nome do curso) para que capas de criadores diferentes convivam bem.
7. **Conquistas na home, não no perfil:** progresso, conclusões e ofensiva como motivação.
8. **Chama com um só significado:** decidir na Fase 5 se a ofensiva usa outro símbolo ou se a marca deixa de ser o ícone da aba.

## Fontes

- Prints do app iOS, conta de aluna, 15/12/2026 (pasta [`prints/`](prints)); nome da pessoa ocultado.
- [Hotmart na App Store (Brasil)](https://apps.apple.com/br/app/hotmart/id1066849827?l=en-GB) e [avaliações](https://apps.apple.com/br/app/hotmart/id1066849827?see-all=reviews&platform=mac).
- [Reputação da Hotmart no Reclame Aqui](https://www.reclameaqui.com.br/empresa/hotmart/).
- Reclame Aqui: [curso não aparece na conta](https://www.reclameaqui.com.br/hotmart/curso-nao-disponivel-na-hotmart-mesmo-com-pagamento-em-dia_5Aru3o6kxG5cmwN8/), [conteúdo indisponível após a compra](https://www.reclameaqui.com.br/hotmart/conteudo-do-curso-nao-disponivel-na-plataforma-hotmart-apos-a-compra-e-confirmacao-de-acesso_0rSEiJsedWZCVu65/), [dificuldade de acesso ao curso](https://www.reclameaqui.com.br/hotmart/dificuldade-de-acesso-ao-curso-de-ia-na-hotmart_WLyxQaARjHm_FK3H/).
