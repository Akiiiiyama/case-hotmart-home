# Design system da nova home · Fase 5

> Parte do case Hotmart. Base: [PRD](../01-okrs-prd/prd.md), [diagnóstico UX](../02-diagnostico-ux/diagnostico-ux.md) e [fluxograma da home](../03-wireframes/fluxograma-home.md). Arquivo editável no Figma: [Case Hotmart · Design system da home](https://www.figma.com/design/hQduTOmLXwy8g6yKr8rWP6).

## Por que enxuto

O desafio é a home. Então o design system tem só o que a home precisa nos 4 cenários do fluxograma (padrão, acabou de comprar, sem compras e sem conexão): tokens, 18 componentes e 14 ícones. Nada de formulário, modal ou tabela que a home não usa.

![As 4 homes em dark mode: padrão, acabou de comprar, sem compras e sem conexão](previews/homes-dark.png)

## Direção visual

| Decisão | Escolha | Por quê |
|---|---|---|
| Modo | **Dark como principal**, light só para comparação | Aspecto mais inovador e premium; capas e brilho da brasa ganham força no escuro |
| Cor | **Laranja Hotmart `#FF4000`** preservado, neutros quase pretos | A marca continua reconhecível; o laranja aparece só na ação principal, na ofensiva e no que é novo |
| Tipografia | **Inter** em toda a interface | Sans neutra e legível, livre para usar no Figma e na web. Seriedade pelo peso e pelo tamanho, com tracking negativo nos títulos |
| Ofensiva | **Anel em brasa** | O símbolo no centro do anel se aproxima da brasa do logo Hotmart (chama arredondada com núcleo vazado). A ofensiva vira uma extensão da marca |
| Imagem | **Capas grandes** + ilustração só nos estados especiais, sempre com **vidro** | As capas dos cursos são o conteúdo mais bonito que a pessoa tem; o vidro dá profundidade sem excesso de caixas |
| Personalização | **A home aprende com a pessoa** e sempre mostra o porquê | Sugestão para agora, interesses aprendidos e motivo em cada recomendação |
| Tom | Próximo, calmo e inclusivo | "Faltam 6 min", "Seu curso chegou", sem termos capacitistas |
| Movimento | Em toda a home, com molas suaves | Cards sobem e descem com o dedo; tudo responde ao toque |
| Forma | Cantos generosos, separação por espaço | Cards só onde agrupam: Seus cursos fica num único card de vidro, não um card por curso |

## Tokens

Variáveis no Figma, com nome de código (`var(--color-…)`) para o protótipo.

- **Primitivos:** laranja 300 a 700 (500 = `#FF4000`), âmbar, escala de tinta (ink) do preto ao papel, branco e preto translúcidos.
- **Cor semântica (Dark e Light):** `bg/base`, `bg/elevated`, `bg/raised`, `surface/glass`, `surface/glass-subtle`, `surface/scrim`, `border/glass`, `border/subtle`, `text/primary`, `text/secondary`, `text/tertiary`, `text/on-accent`, `accent/primary`, `accent/pressed`, `accent/soft`, `accent/text`, `ember/core`, `ember/glow`, `ember/track`, `status/success`.
- **Espaço:** base 4 (4, 8, 12, 16, 20, 24, 32, 40, 56). Camadas da home separadas por 32.
- **Raio:** 12, 20, 28, 36 e pílula.
- **Tipografia (Inter):** Display/Saudação 34, Title/Large 28, Title/Medium 22, Headline 17, Body 15, Callout 13, Caption 12, Label 11 em caixa alta, Numeric/Ring 22.
- **Efeitos:** Glass/Regular (desfoque 40), Glass/Thick (72), Elevação/Flutuante, Brasa/Brilho.
- **Movimento:** micro 120 ms, fast 220, base 380, slow 620, cascata de 40 ms.

![Cores em dark e light](previews/cores.png)

## Componentes

| Componente | Variantes | Onde aparece |
|---|---|---|
| Topo | data, saudação e avatar padrão | Todas as homes |
| Meta do dia | Em progresso, Batida | Home padrão |
| Anel em brasa | Apagado, Aquecendo, Acesa | Meta do dia, seletor de meta, estado vazio |
| Continuar | Continuar, Chegou, Offline | Padrão, acabou de comprar, sem conexão |
| Sugestão inteligente | título e motivo | Home padrão, logo abaixo do Continuar |
| Seletor de meta | 5, 10, 20, 30 min | Acabou de comprar |
| Item de curso | Em andamento, Novo, Aguardando liberação, Baixado | Seus cursos e Baixados, dentro de um card de vidro |
| Novidade | Aula nova, Desafio da turma | Home padrão |
| Interesses aprendidos | interesses e "Ajustar" | Abre o Descobrir |
| Card Descobrir | título e motivo da indicação | Padrão, acabou de comprar, sem compras |
| Estado vazio | brasa adormecida | Sem compras |
| Chip de interesse | Selecionado sim ou não | Sem compras, interesses aprendidos |
| Chip de estado | Em andamento, Novo, Aguardando, Baixado, Concluído | Item de curso |
| Progresso | 25, 60, 90 | Continuar, item de curso |
| Botão | Primário, Glass, Texto × Grande, Médio | Todas |
| Cabeçalho de seção | sobretítulo, título, ação | Todas |
| Aviso sem conexão | | Sem conexão |
| Barra de abas | Início, Biblioteca, Descobrir, Você | Todas |

Mais 14 ícones de traço (sino, play, baixar, offline, abas, seta, brasa, turma, novo, check, relógio).

![Anel em brasa: apagado, aquecendo e acesa](previews/anel-em-brasa.png)

![Componente Continuar nas 3 variantes](previews/componente-continuar.png)

## Personalização inteligente

A home aprende com o que a pessoa mais estuda e procura (categorias, buscas, horário e duração das sessões) e usa isso em três lugares, sempre explicando o porquê:

1. **Sugestão para agora**, abaixo do Continuar: o próximo passo que cabe no tempo e no momento da pessoa.
2. **Interesses aprendidos**, no topo do Descobrir: mostra o que a home entendeu e deixa ajustar.
3. **Motivo em cada recomendação**: "Porque você está fazendo Design de interfaces", "Pessoas com seu perfil em Design também estudam".

![Sugestão para agora](previews/sugestao-inteligente.png)

![Descobrir personalizado](previews/descobrir-personalizado.png)

## Tom de voz e content

- **Próximo e calmo:** fala com a pessoa pelo nome e pelo momento ("Boa noite, Isa", "Faltam 6 min").
- **Sem termos capacitistas:** a interface não pressupõe um sentido. Nada de "ver", "veja", "olhe" ou "assista" como verbo de ação. Use "mostrar", "explorar", "abrir", "conferir" ou o próprio objetivo ("Continuar aula").

| Evitar | Usar |
|---|---|
| Ver tudo | Mostrar tudo · Explorar tudo |
| Veja tudo num lugar só | Tenha tudo num lugar só |
| Ver aula | Abrir aula · Continuar aula |

- **Incentivo, nunca cobrança:** a ofensiva celebra o que foi feito; um dia perdido vira "congelar", não "você falhou".

## Movimento

| Momento | O que acontece | Ritmo |
|---|---|---|
| Entrada da home | Camadas sobem 16 px e aparecem em cascata | 380 ms, mola suave, 40 ms entre camadas |
| Toque em card | Card afunda (0,97) e volta com mola | 120 ms + mola 380 ms |
| Capa para aula | A capa do Continuar expande até virar a aula | Transição compartilhada, 380 ms |
| Rolagem | Saudação encolhe para título em vidro; abas somem e voltam | Acompanha o dedo |
| Pressionar e segurar | Card de Descobrir sobe, fundo desfoca, "Não tenho interesse" | 380 ms |
| Voltar da aula | Progresso e anel se preenchem do valor antigo ao novo | 620 ms |
| Meta batida | Anel acende e o núcleo pulsa uma vez | 620 ms + háptico leve |
| Marcos 7, 30, 100 | Brasa cresce no centro com partículas âmbar | 1,2 s, raro de propósito |
| Troca de aba | Pílula de vidro desliza até a aba | 220 ms |

Com "reduzir movimento" ativo, as molas viram fades de 220 ms e os pulsos somem.

## Dark e light

![Home padrão em dark e em light](previews/home-dark-vs-light.png)

O light usa os mesmos componentes trocando só o modo das variáveis. Fica mais leve e "papel", mas perde o brilho da brasa e o contraste das capas, que são o coração da proposta. Por isso o dark segue como principal.

## Observações

- As capas dos cursos foram geradas com IA para o case. A persona é a Isa, e os cursos (Design de interfaces, IA generativa, UX Research, Copywriting, Fotografia, Finanças) são fictícios.
- Texto branco sobre `#FF4000` tem contraste 3,5:1: passa para texto grande e ícones, mas não para texto pequeno no padrão WCAG AA. Decisão pendente, registrada no NFR1 do [PRD](../01-okrs-prd/prd.md).
- O logo da Hotmart não aparece na home: a marca já está no ícone do app e na brasa da ofensiva; a aba Início usa uma casa para não repetir o símbolo.
