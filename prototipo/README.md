# Protótipo navegável da nova home

Protótipo em código da nova home do App Hotmart (Fase 6 do case), feito com Vite, React e Motion. Conceito: **uma home personalizada e contextualizada**.

## O que dá para fazer

- **4 cenários**, trocados pelas teclas 1 a 4 (também pelo endereço `#padrao`, `#recem-comprou`, `#sem-compras`, `#sem-conexao`).
- **Abertura (só no cenário padrão):** a chama da Hotmart acende, "hotmart" abre ao lado e se fecha, a chama desliza até o anel da meta do dia e os cards da primeira dobra sobem um a um.
- **Primeira dobra:** meta do dia, Continuar aula (capa com movimento) e sugestão para agora cabem sem rolar.
- **Rolagem:** os cards abaixo da dobra se abrem conforme a rolagem. A barra de abas fica sempre fixa.
- **Interações da aba Início:** abrir e concluir uma aula (a meta do dia avança), folhas da meta, do sino e dos cursos, carrossel do Descobrir com dots, e segurar um card para o menu de contexto.
- **Biblioteca, Descobrir e Você** só mostram a tela: o escopo do case é a home.
- **Reduzir movimento:** respeita a preferência de acessibilidade do sistema.

## Apresentação e modos de exibição

- `index.html` (raiz) é a **apresentação do case** (`src/deck`); o protótipo fica em `prototipo/index.html`.
- `?embed`: o protótipo sem fundo, do tamanho exato do aparelho, para ser embutido. O mouse imita o toque (arrastar para rolar, com inércia).
- `?embed&demo`: demonstração automática em loop, com um dedo que rola a home, passa o carrossel e abre uma aula.

## Rodar localmente

```bash
npm install
npm run dev
```

`npm run build` gera a versão estática em `dist/`.

> Cursos, pessoas e números são fictícios.
