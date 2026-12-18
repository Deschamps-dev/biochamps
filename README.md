# Biochamps

Site de estudos de Biologia de **Deschamps Biologia** para o ensino médio: apostilas, flashcards, mapas mentais e fichas interativas. Site estático, hospedado de graça no GitHub Pages.

## Como adicionar um material

1. Coloque o PDF em `materiais/` (ex.: `materiais/1ano-citologia.pdf`).
2. Gere a capa (primeira página) em `materiais/capas/` com o mesmo nome em `.jpg`.
3. Acrescente um item na lista `materiais` de `data/materiais.json`, com `serie` e `tema` iguais aos ids definidos em `series`.

## Apostilas e slides feitos aqui

Seguem a identidade "Deschamps | Biologia" (apostila A4 de 10 a 16 páginas; slides 16:9 de 1920×1080). Nomes no padrão `serie-tema-tipo` (ex.: `2ano-virus-apostila`).

- `fontes/modelos/<nome>.modelo.html`: texto editável, com `{{svg:nome}}` e `{{logo}}` no lugar das imagens
- `assets/img/<tema>/<tema>-<nome>.svg`: ilustrações do tema
- `python3 fontes/montar.py <tema> fontes/modelos/<nome>.modelo.html fontes/<apostilas|slides>/<nome>.html` gera o HTML final, com os SVG e a logo embutidos
- `node fontes/gerar-pdf.js <apostila|slides> fontes/<...>/<nome>.html materiais/<nome>.pdf "Título"` gera o PDF (a apostila sai com rodapé e número de página)

### Slides a partir de roteiro (PDF e PowerPoint editável)

Desde o 1º ano, os slides são escritos como roteiro JSON em `fontes/roteiros/<nome>.json` (tipos de slide: `capa`, `l1`, `cards`, `fluxo`, `tabela`, `grade`, `alerta`, `revisao`, `final`; `**negrito**` e `*itálico*`; `notas` vira nota do apresentador).

- `python3 fontes/slides.py html fontes/roteiros/<nome>.json` gera `fontes/modelos/<nome>.modelo.html`; depois use `montar.py` e `gerar-pdf.js` como acima
- `node fontes/svg-png.js <tema> <pasta>` converte os SVG do tema em PNG e `python3 fontes/slides.py pptx fontes/roteiros/<nome>.json <pasta> <saida>.pptx` gera o PowerPoint editável (abre no Google Slides)

Um tema do planejamento pode ter vários assuntos, cada um com seus próprios arquivos e ilustrações (ex.: o tema `origem-da-vida` do 1º ano tem `metodo-cientifico`, `origem-da-vida` e `seres-vivos`).

## Slides ocultos

Desde 18/12/2026 os slides não aparecem no site: `MOSTRAR_SLIDES = false` no início de `assets/js/site.js` tira a aba Slides, os slides das listas e do leitor, e os atalhos de flashcards e mapas passam a abrir a apostila do mesmo assunto (`slides.html` redireciona para as apostilas). Os slides continuam sendo feitos e vão, editáveis, para o Google Drive na pasta da série. Para mostrar de novo, troque para `true` e devolva o atalho de Slides em `index.html`.

## Estrutura

- `index.html`, `serie.html`, `apostilas.html`, `slides.html`, `material.html`: páginas (`materiais.html` só redireciona endereços antigos)
- As apostilas são o destaque do site (vitrine logo abaixo do topo da página inicial e primeiro item do menu); flashcards, mapas mentais, fichas interativas e slides ficam juntos em "Para estudar"
- `flashcards.html`: baralhos; `mapas.html` e `fichas.html`: em construção
- Em `data/materiais.json`, `tipo` é `Apostila` ou `Slides`
- `assets/css/site.css`: visual (cores e fontes da identidade Deschamps Biologia)
- `assets/js/site.js`: monta cabeçalho, rodapé e listas a partir de `data/materiais.json`

## Como adicionar um baralho de flashcards

Acrescente um item em `baralhos` de `data/flashcards.json`: `id`, `titulo`, `serie`, `tema`, `material` (id do PDF relacionado, opcional), `descricao` e `cartoes`, uma lista de `{ "f": "pergunta", "v": "resposta", "img": "tema/desenho.svg" }`. `capa` e `img` apontam para ilustrações SVG em `assets/img/flashcards/` (traço em `currentColor`, destaque em `var(--acento)`). O progresso de cada aluno fica salvo no navegador dele (localStorage), com revisão espaçada inspirada no Anki.

## iChamps

Quando o iChamps for liberado, preencha `ICHAMPS_URL` no início de `assets/js/site.js`.

## Cache dos navegadores

Os arquivos CSS e JS são chamados com `?v=AAAAMMDDhhmm` nos HTML. Sempre que mudar `site.css`, `site.js` ou `flashcards.js`, atualize esse número em todas as páginas para os celulares baixarem a versão nova.

## Como adicionar um mapa mental

Acrescente um item em `mapas` de `data/mapas.json`: `id`, `titulo`, `serie`, `tema`, `material` e `baralho` (opcionais, viram atalhos), `capa` (SVG), `descricao` e `ramos`. Cada ramo tem `t` (título), `img` (SVG) e `filhos`; cada filho tem `t`, `n` (nota curta, opcional) e pode ter `filhos` de novo.

## Fichas interativas

Cada ficha é uma página própria (ex.: `ficha-bacteriofago.html`) listada em `data/fichas.json`. O 3D usa three.js (`assets/vendor/three/`, carregado por import map). As atividades de revisão vêm do bloco `<script type="application/json" id="atividades">` da página e são montadas por `assets/js/fichas/atividades.js`.

As fichas novas usam o motor comum `assets/js/fichas/palco.js` (cena, câmera por passos, toque nas partes) e `assets/js/fichas/rotulos.js` (rótulos de texto, tubos e junções para árvores e cladogramas). Para criar uma ficha, copie uma página como `ficha-cladograma.html`, troque textos, atividades e o módulo, e escreva o módulo em `assets/js/fichas/<nome>.js` chamando `iniciarFicha`.
