---
name: app-manual-docs
description: >
  Build or extend a real, screenshot-grounded user manual for any app — web, native
  desktop, or mobile-in-simulator — in any project, any stack. Produces an HTML "guia
  do usuário" written for end users (not developer/API docs — for that, use the
  sibling skill `tech-docs`). Use this whenever the user asks to documentar o app,
  criar um manual do usuário, gerar um guia de uso, fazer tutorial/dicas para o
  cliente, or describe how a screen/module/feature works for someone who isn't a
  developer — even if they don't say "manual" explicitly. Phrases like "documenta essa
  tela", "explica isso pro cliente", "faz um guia de uso", "tira print e documenta", or
  naming a feature alongside "documentação"/"manual" all qualify. Drives the whole
  pipeline: get the app into a state with real data, capture real screenshots (via
  Playwright for anything with a URL, via Computer Use for native/mobile/simulator
  apps — never mockups, never invented UI), write grounded end-user copy, and ship
  both a real HTML file and a self-contained Artifact preview.
---

# Manual de Uso — documentação com capturas reais

Este skill produz documentação de **usuário final** — não documentação técnica (para
arquitetura, API, managers, ver a skill irmã `tech-docs`). A régua é: "alguém que
nunca viu o app, olhando essa página, entende o que a tela faz e como usar". Isso só
funciona com capturas de tela **reais**, de dados **reais** — nunca com descrições
abstratas, mockups desenhados à mão, ou telas vazias fingindo ser reais.

Se já existe um manual no projeto (procure um HTML recente parecido com
"manual-de-uso" ou pergunte ao usuário), a tarefa normalmente é **estender** —
adicionar seções novas sem tocar nas existentes, não recomeçar do zero.

## Visão geral do pipeline

1. Explorar o produto (código, se acessível; a própria UI, se não)
2. Chegar a um estado com dados reais
3. **Escolher o caminho de captura**: Playwright (web) ou Computer Use (nativo/simulador)
4. Comprimir as capturas para reuso
5. Escrever o HTML na linguagem visual do template
6. Construir a versão "preview" segura para Artifact
7. Verificar (por DOM quando for web; visualmente quando for nativo)
8. Entregar os dois formatos
9. Limpar o que foi temporário

---

## 1. Explorar o produto

Se o código está acessível, leia-o antes de escrever qualquer frase: os modelos de
dados/domínio, os controllers/rotas/handlers, e qualquer arquivo de rotas central.
Extraia campos e regras reais — **nunca invente um campo que "provavelmente" existe**.
Preste atenção a validações (o que é obrigatório, valores permitidos de um enum) e a
valores computados (um status calculado a partir de datas, por exemplo) — são
exatamente o tipo de regra não óbvia que vale um callout no manual.

Se o código não está acessível (você só tem a UI na sua frente), navegue o app
inteiro uma vez antes de decidir o que capturar, com atenção a: o que cada botão faz
de verdade (clique e veja, não assuma pelo nome), o que cada campo aceita, e o que
muda de estado quando você faz uma ação.

## 2. Chegar a um estado com dados reais

Um manual escrito contra um app recém-instalado ou um banco vazio vira um documento
cheio de "nenhum resultado encontrado". Antes de capturar qualquer coisa, procure o
mecanismo que o **próprio projeto** já tem para isso — geralmente documentado no
README, CONTRIBUTING, ou num arquivo de instruções do projeto:

- Um script de seed/fixture (`db:seed`, `make seed`, um comando de CLI do projeto)
- Um `docker-compose` com um banco de teste já populado
- Uma conta de demonstração/staging já conhecida
- Um ambiente de sandbox da própria aplicação (comum em SaaS)

Use o que existir. Só mute dados manualmente (inserir direto no banco, por exemplo)
como último recurso, e **nunca** num ambiente que pareça de produção.

**Escolha um dataset/conta e fique nele até o fim do manual.** Ambientes de teste
costumam ter vários registros/contas com volumes de dados bem diferentes entre si —
alguns quase vazios, outros ricos. Escolha o mais rico e **reuse-o em todas as
capturas do documento**, mesmo em sessões diferentes de trabalho. É isso que permite
citar a mesma entidade (o mesmo pedido, o mesmo registro, o mesmo usuário) em duas
seções distintas quando elas naturalmente se conectam (ver seção 5) — sem isso, cada
seção vira uma ilha com dados que não batem entre si, e o manual perde a sensação de
ser a documentação de um sistema de verdade.

**Login**: prefira uma conta de teste que o usuário já tenha a criar uma nova. Se uma
tela exige um papel/perspectiva sem login ainda (o caso mais comum: um portal de
cliente/self-service que exige logar como um usuário final, não como admin), procure
no armazenamento de dados um registro já vinculado a uma conta real antes de criar
uma do zero. Se precisar mesmo criar uma senha de teste diretamente no banco (por
exemplo, gerando um hash bcrypt e fazendo um `UPDATE` direto), isso é uma mutação real
num ambiente compartilhado — **sempre avise o usuário no resumo final** qual conta
recebeu essa senha temporária, para que ele saiba que aquele acesso existe.

## 3. Escolher o caminho de captura

```
O app tem uma URL que dá pra abrir num navegador?
├── SIM  → Playwright (scripts/capture-playwright.mjs)
└── NÃO  → é um app nativo de desktop, um app rodando num simulador/emulador
           (iOS Simulator, Android emulator), ou qualquer UI que só existe como
           pixels na tela → Computer Use (references/computer-use-capture.md)
```

A maioria dos produtos web (incluindo SPAs, admin panels, apps server-rendered)
cai no primeiro caso. O segundo caso é para apps mobile/desktop nativos que não têm
um DOM navegável por fora.

### 3A. Caminho web — Playwright

Use `scripts/capture-playwright.mjs` como ponto de partida (copie para um diretório
de scratchpad, nunca dentro do repo do projeto que você está documentando). Ele já
traz os padrões que vieram de tentativa e erro real:

- **`channel: 'chrome'`** reaproveita o Chrome já instalado na máquina em vez de
  baixar um Chromium separado (~300MB) — mais rápido pra configurar. Se o usuário não
  tiver Chrome, remova essa opção e rode `npx playwright install chromium` uma vez.
- **`login()` sempre desloga antes de logar de novo.** Em praticamente todo framework
  de auth por sessão/cookie, visitar a tela de login já autenticado redireciona
  silenciosamente para longe dela. Sem esse passo, trocar de identidade no meio do
  mesmo script (ex. admin → um usuário comum) trava esperando um campo de login que
  nunca aparece — e a mensagem de erro não deixa óbvio o motivo.
- **`fullPage: true` por padrão, `false` para listas sem paginação visível.** Uma
  tela de histórico/arquivados com centenas de linhas, capturada com `fullPage: true`,
  produz uma imagem de dezenas de milhares de pixels — inútil no documento.

Para os `targets`, prefira URLs com um **id real** de registro em vez de listas/telas
vazias — um número de pedido, um nome de produto, um valor monetário tornam o manual
concreto em vez de genérico. Ache esses ids consultando diretamente o armazenamento
de dados do projeto (SQL, um endpoint de admin, o que for real ali). Empty states
ainda são aceitáveis para funcionalidades pouco usadas — documente isso honestamente
na legenda ("neste exemplo, nenhum pendente") em vez de fingir que é dado real.

### 3B. Caminho nativo/mobile — Computer Use

Leia `references/computer-use-capture.md` antes de começar — cobre como pedir acesso,
abrir um simulador/emulador, capturar em lote com `computer_batch`, e a diferença
crítica de que não existe DOM para verificar depois (a screenshot é a própria fonte
da verdade, então vale a pena usar `zoom` para conferir texto pequeno antes de
escrever sobre ele com confiança).

## 4. Comprimir as capturas para reuso

Guarde os PNGs/screenshots originais em `manual-assets/` — são a fonte da verdade, e
vão para o `.zip` final. Gere também uma versão comprimida e redimensionada em
`preview-assets/`, usada só na versão "preview" (passo 6):

```bash
sips -Z 1440 -s format jpeg -s formatOptions 78 manual-assets/foo.png --out preview-assets/foo.jpg
```

(`sips` é macOS; em Linux/Windows, `magick foo.png -resize 1440x -quality 78 foo.jpg`
do ImageMagick faz o mesmo.)

## 5. Escrever o HTML

Use `references/html-template.md` como esqueleto — já traz capa, índice com âncoras,
badges numerados, callouts, cards e tabelas prontos, com tokens de cor pensados para
serem trocados pela marca real do produto (ver a própria nota no topo do arquivo). Se
o projeto já tem uma skill/documento próprio de design system, use as cores de lá em
vez dos tokens de exemplo do template — o template é o piso, não o teto.

Princípios de escrita, na ordem de importância:

- **Toda captura tem uma legenda de uma linha, honesta.** Cite o número/nome/valor
  real quando ele aparece na tela, e diga abertamente quando uma tela usa um visual
  mais antigo/legado ou mostra um estado vazio de exemplo — não esconda isso.
- **Cruze entidades reais entre seções quando elas naturalmente se conectam.** Se uma
  ação numa tela gera um registro que já foi documentado em outra seção, cite o mesmo
  id/número dos dois lados. É isso que faz o manual parecer a documentação de um
  sistema de verdade, e não um documento genérico montado em partes desconectadas.
- **Nunca descreva um campo que você não confirmou** no código ou na tela capturada.
- Cada seção que representa um módulo/área real do produto ganha um badge com ícone
  (não número) e uma classe `.mod-<slug>` no `<section>`, herdando a cor daquele
  módulo — isso significa que **seções de módulo podem ser inseridas em qualquer
  ordem, sem renumerar nada**. Só as seções "estruturais" (Visão Geral, Navegação,
  Painel) usam números sequenciais simples — a convenção completa está no template.

## 6. Construir a versão "preview" (Artifact-safe)

Artifacts bloqueiam CDNs externos (sem Google Fonts, sem Font Awesome) e não
conseguem ler arquivos de imagem locais — então o HTML real (com `<link>` de CDN e
`<img src="manual-assets/x.png">`) não pode ser publicado como Artifact diretamente.
Rode o script bundlado para gerar uma cópia autocontida:

```bash
node scripts/build-preview.mjs manual-de-uso.html
```

Ele remove os `<link>` de CDN, troca cada `<i class="fas fa-X">` por um `<svg><use>`
contra um sprite de ícones já embutido no script, e injeta cada captura como base64 a
partir de `preview-assets/`. Ele avisa no terminal se algum `fa-` usado no HTML não
tiver ícone correspondente no sprite, ou se algum `manual-assets/x.png` referenciado
não tiver o `.jpg` correspondente em `preview-assets/` — resolva os dois antes de
publicar. Se precisar de um ícone novo, desenhe um SVG simples de traço (24×24,
`stroke="currentColor"`, 2px, cantos arredondados) e some ao mapa `ICONS` no topo do
script — não precisa ser fiel ao glifo exato do Font Awesome, só reconhecível. Esse
mapa de ícones cresce com o tempo — deixe os novos lá para o próximo projeto reusar.

Publique o resultado com a ferramenta `Artifact`. Se já existe uma URL publicada de
uma versão anterior deste manual, reaplique nela (parâmetro `url`) em vez de criar
uma nova — o link deve continuar válido entre revisões.

## 7. Verificar

### Se foi capturado via web (Playwright)

Documentos muito altos (uma página HTML única de dezenas de milhares de pixels, o que
acontece rápido com um manual de vários módulos) podem esbarrar numa limitação real
de ferramentas de preview baseadas em screenshot: um salto grande de scroll pode
rasterizar como tela sólida/em branco mesmo com o DOM 100% correto — e isso persiste
em capturas repetidas. Antes de suspeitar de um bug no seu HTML, descarte essa causa:

1. **Sempre redimensione o viewport da ferramenta de preview logo depois de
   iniciá-la, antes de qualquer outra coisa.** Uma sessão nova pode começar com
   viewport 0×0, o que colapsa toda a largura do layout para 0 e faz o texto quebrar
   linha a linha — inflando a altura da página de forma enganosa e tornando qualquer
   diagnóstico posterior sem sentido.
2. Confirme via avaliação de JS na página: as dimensões do viewport são sãs, o
   container principal do documento tem largura/altura coerentes, nenhuma imagem
   está quebrada ou incompleta, e não há requisições de rede falhas.
3. Se tudo isso vier limpo mas o screenshot em si ainda aparecer em branco/sólido
   numa posição de scroll profunda, **confie na verificação por DOM**
   (checar se `textContent` de cada seção nova contém o texto que você escreveu) em
   vez dos pixels — é uma limitação conhecida de ferramentas assim em páginas muito
   altas, não um defeito de conteúdo.

Depois de qualquer rodada de edição, rode estas duas checagens rápidas antes de
reconstruir a versão preview:

```bash
grep -oE 'manual-assets/[a-zA-Z0-9_-]+\.png' manual-de-uso.html | sort -u | while read img; do
  [ -f "$img" ] || echo "MISSING: $img"
done
grep -oE 'fa-[a-z0-9-]+' manual-de-uso.html | sort -u   # confira contra o ICONS do build-preview.mjs
```

### Se foi capturado via Computer Use

Não existe DOM para consultar — a verificação é visual. Use `zoom` nas regiões de
texto pequeno antes de transcrever qualquer valor no manual (ver
`references/computer-use-capture.md`), e revise o HTML final normalmente num
navegador de verdade antes de publicar.

## 8. Entregar

- O HTML real (o que referencia CDN + `manual-assets/*.png`) + um `.zip` de
  `manual-assets/` inteiro — o arquivo para abrir num navegador de verdade ou,
  futuramente, virar uma página real dentro do próprio produto.
- A versão preview autocontida, publicada como Artifact (redeployada na mesma URL,
  não uma nova, quando já existe uma versão anterior) — para visualização rápida
  dentro da conversa.

## 9. Limpeza

- Reverta qualquer configuração temporária de servidor/preview que você tenha
  adicionado só para esta tarefa (um caminho de scratchpad específico da sessão fica
  quebrado em sessões futuras se deixado).
- Encerre qualquer processo de servidor de desenvolvimento que você tenha iniciado
  só para a captura.
- Se você criou uma senha de teste ou qualquer outro dado real no ambiente do
  usuário (passo 2), confirme que isso já foi comunicado no resumo final.
