---
name: app-manual-docs
description: Build or extend the in-app user manual for TotalProd (an HTML "guia do usuário" with real screenshots, written for end users — not developer docs). Use this whenever the user asks to documentar, criar manual, gerar dicas/tutorial, or describe how a module/tela works for the end user, even if they don't say "manual" explicitly — phrases like "documenta isso", "explica essa tela pro cliente", "faz um guia de uso", or naming a module (Comercial, Financeiro, Estoque...) alongside "documentação" all qualify. Drives the whole pipeline: explore the domain/controllers/routes, run the real app against seeded test data, capture real Puppeteer screenshots (not mockups), write grounded copy in the project's established visual language, and ship both a real HTML file and a self-contained Artifact preview.
---

# TotalProd — Manual de Uso (documentação com capturas reais)

Este skill produz documentação de usuário final — não documentação técnica. A régua é:
"alguém que nunca viu o sistema, olhando essa página, entende o que a tela faz e como
usar". Isso só funciona com capturas de tela reais, de dados reais, não com descrições
abstratas ou telas em branco. Boa parte deste playbook existe para garantir isso.

Se já existe um manual no projeto (verifique se há um arquivo tipo
`manual-totalprod.html` recente no histórico da conversa ou pedido pelo usuário), a
tarefa é normalmente **estender** — adicionar seções novas sem tocar nas existentes,
não recomeçar do zero.

## Visão geral do pipeline

1. Explorar o código do módulo alvo
2. Subir o app de verdade, contra dados de verdade
3. Capturar telas reais com Puppeteer
4. Comprimir as capturas para reuso
5. Escrever o HTML na linguagem visual já estabelecida
6. Construir a versão "preview" segura para Artifact
7. Verificar (por DOM, não por pixel — leia o porquê abaixo)
8. Entregar os dois formatos
9. Limpar o que foi temporário

---

## 1. Explorar o código do módulo alvo

Antes de escrever qualquer frase, leia o domínio real: classes em `grails-app/domain/`,
controllers em `grails-app/controllers/`, e as rotas em
`grails-app/controllers/aoponto/UrlMappings.groovy`. Extraia campos e constraints reais
dos domain classes — nunca invente um campo que "provavelmente" existe. Se o módulo é
grande, vale usar um agente Explore para mapear tudo de uma vez antes de decidir o que
capturar.

Preste atenção especial a `static constraints` (o que é obrigatório, os valores
permitidos de um enum/`inList`) e a getters computados (ex. um `getStatus()` calculado
a partir de datas) — são exatamente o tipo de regra não óbvia que vale um `callout.info`
no manual.

## 2. Subir o app de verdade, com dados de verdade

Um manual escrito contra o banco de dev vazio (`aopontoneo`) vira um documento cheio de
"nenhum resultado encontrado". Sempre suba contra `totalprod_teste`, que já tem tenants
com dados reais semeados:

```bash
docker-compose up -d   # sobe o Postgres (container totalprod-postgres)
DB_URL_DEV="jdbc:postgresql://localhost:5432/totalprod_teste" ./gradlew bootRun
```

Rode em background e espere o log conter `Grails application running` antes de tentar
logar (`grep -q "Grails application running" bootrun.log`). Depois de terminar a rodada
de capturas, mate o processo (`pkill -f ":bootRun\|GrailsApp"`) — não deixe rodando
entre sessões.

**Escolha um tenant e fique nele até o fim do manual.** `totalprod_teste` tem várias
empresas semeadas com volumes de dados bem diferentes entre si — algumas quase vazias,
outras com centenas de registros. Antes de capturar qualquer coisa, compare alguns
candidatos pelas tabelas centrais do módulo que você vai documentar:

```bash
docker exec totalprod-postgres psql -U postgres -d totalprod_teste -tAc "
select tenant_id,
  (select count(*) from fichas_producao where tenant_id=t.tenant_id) fichas,
  (select count(*) from modelos_produtos where tenant_id=t.tenant_id) produtos,
  (select count(*) from comercial_pedidos_venda where tenant_id=t.tenant_id) pedidos
from (select distinct tenant_id from empresas) t order by 2 desc limit 10;"
```

Escolha o tenant mais rico e **reuse-o em todas as capturas do documento**, mesmo quando
for documentar módulos diferentes em sessões diferentes. É isso que permite citar a
mesma Fatura, o mesmo Pedido, o mesmo Planejamento em duas seções distintas quando eles
naturalmente se conectam (passo 5) — sem isso, cada seção vira uma ilha com dados que
não batem entre si, e o manual perde a sensação de ser um sistema de verdade.

**Login**: prefira uma conta de teste que o usuário já tenha (por exemplo, uma chamada
`dicas`) a criar uma nova. Se a tela que falta exige um papel/perspectiva que não tem
login ainda — o caso mais comum é o **Portal do Cliente**, que exige logar como um
`Cliente` de verdade, não como admin — procure no banco um registro já vinculado a um
usuário real:

```sql
select u.id, u.username from "user" u join clientes c on c.user_id=u.id where c.tenant_id='<tenant>';
```

Se nenhum tiver senha conhecida, gere um hash bcrypt descartável e atualize direto no
banco de teste:

```bash
npm i bcryptjs@2
node -e "const bcrypt=require('bcryptjs'); console.log(bcrypt.hashSync('12345678', 10));"
```

```sql
update "user" set password='<hash gerado>' where id=<id>;
```

Isso é uma mutação real num banco compartilhado (`totalprod_teste`) — sempre avise o
usuário no resumo final que uma senha temporária foi definida em qual conta, para que
ele saiba que aquele acesso existe.

## 3. Capturar telas reais com Puppeteer

Use `scripts/capture-template.mjs` como ponto de partida (copie para o diretório de
scratchpad da sessão, nunca dentro do repo). Ele já traz dois padrões que vieram de
tentativa e erro real:

- **`login()` sempre passa por `/logout` antes de `/login/auth`.** Se a sessão do
  browser já estiver autenticada, o Spring Security redireciona para longe da tela de
  login silenciosamente — sem esse passo, trocar de usuário no meio do mesmo script
  (ex. admin → cliente do portal) trava em timeout esperando um `#username` que nunca
  aparece, e a mensagem de erro não deixa óbvio o motivo.
- **`fullPage: true` por padrão, `false` para listas sem paginação visível.** Uma tela
  de "arquivados" ou histórico com centenas de linhas, capturada com `fullPage: true`,
  produz uma imagem de dezenas de milhares de pixels — inútil no documento. Prefira
  `fullPage: false` (só o viewport) nesses casos.

Para os `targets`, prefira URLs com um **id real** de registro em vez de listas/telas
vazias — um número de fatura, um nome de produto, um valor em R$ tornam o manual
concreto em vez de genérico. Ache esses ids com uma consulta direta:

```bash
docker exec totalprod-postgres psql -U postgres -d totalprod_teste -tAc \
  "select id, nome from modelos_produtos where tenant_id='<tenant>' limit 5;"
```

Empty states ainda são aceitáveis para funcionalidades pouco usadas — só documente isso
honestamente na legenda ("neste exemplo, nenhum pendente") em vez de fingir que é dado
real.

Instale só `puppeteer-core` no scratchpad (não precisa do Puppeteer completo) e aponte
`executablePath` para o Chrome do sistema
(`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`).

## 4. Comprimir as capturas para reuso

Guarde os PNGs originais em `manual-assets/` — são a fonte da verdade, e vão para o
`.zip` final. Gere também uma versão JPEG comprimida e redimensionada em
`preview-assets/`, usada só na versão "preview" (passo 6):

```bash
sips -Z 1440 -s format jpeg -s formatOptions 78 manual-assets/foo.png --out preview-assets/foo.jpg
```

## 5. Escrever o HTML

Use `references/html-template.md` como esqueleto — ele já funde a estrutura da skill
`tech-docs` (capa, índice com âncoras, badges numerados) com as cores e tokens da skill
`totalprod-design` deste projeto (azul primário, cor por módulo). Não remonte esse CSS
do zero a cada manual.

Princípios de escrita, na ordem de importância:

- **Toda captura tem uma legenda de uma linha, honesta.** Cite o número/nome real
  quando ele aparece na tela ("Fatura #4108, R$ 240,32"), e diga abertamente quando uma
  tela usa um visual mais antigo/legado ou mostra um estado vazio de exemplo — não
  esconda isso.
- **Cruze entidades reais entre seções quando elas naturalmente se conectam.** Se um
  Pedido de Venda vira uma Fatura que já foi documentada em outra seção, cite o mesmo
  número dos dois lados. É isso que faz o manual parecer um sistema de verdade e não um
  documento genérico gerado por partes.
- **Nunca descreva um campo que você não confirmou no domain class ou na tela capturada.**
- Cada seção que representa um módulo real do sistema ganha um badge com ícone (não
  número) e uma classe `.mod-<módulo>` no `<section>`, herdando a cor daquele módulo —
  isso significa que **seções de módulo podem ser inseridas em qualquer ordem, sem
  renumerar nada**. Só as seções "estruturais" (Visão Geral, Sidebar, Módulos, Painel)
  usam números sequenciais simples — veja a convenção completa no template de
  referência.

## 6. Construir a versão "preview" (Artifact-safe)

Artifacts bloqueiam CDNs externos (sem Google Fonts, sem Font Awesome) e não conseguem
ler arquivos de imagem locais — então o HTML real (com `<link>` de CDN e
`<img src="manual-assets/x.png">`) não pode ser publicado como Artifact diretamente.
Rode o script bundlado para gerar uma cópia autocontida:

```bash
node scripts/build-preview.mjs manual-totalprod.html
```

Ele remove os `<link>` de CDN, troca cada `<i class="fas fa-X">` por um `<svg><use>`
contra um sprite de ícones já embutido no script, e injeta cada captura como base64 a
partir de `preview-assets/`. Ele também **avisa no terminal** se algum `fa-` usado no
HTML não tiver um ícone correspondente no sprite, ou se algum `manual-assets/x.png`
referenciado não tiver o `.jpg` correspondente em `preview-assets/` — resolva os dois
antes de publicar. Se precisar de um ícone novo, desenhe um SVG simples de traço (24×24,
`stroke="currentColor"`, 2px, cantos arredondados) e some ao mapa `ICONS` no topo do
script — não precisa ser fiel ao glifo exato do Font Awesome, só reconhecível.

Publique o resultado com a ferramenta `Artifact`. Se já existe uma URL publicada de uma
versão anterior deste manual, reaplique nela (parâmetro `url`) em vez de criar uma nova
— o link deve continuar válido entre revisões.

## 7. Verificar — por DOM, não por pixel

Documentos muito altos (uma página HTML única de dezenas de milhares de pixels, o que
acontece rápido com um manual de vários módulos) esbarram numa limitação real da
ferramenta de preview: um salto grande de scroll pode rasterizar como tela sólida/em
branco mesmo com o DOM 100% correto — e isso persiste em capturas repetidas. Antes de
suspeitar de um bug no seu HTML, descarte essa causa:

1. **Sempre chame `preview_resize` logo após `preview_start`, antes de qualquer outra
   coisa.** Uma sessão nova pode começar com viewport 0×0, o que colapsa toda a largura
   do layout para 0 e faz o texto quebrar linha a linha — inflando o `scrollHeight` de
   forma enganosa e tornando qualquer diagnóstico posterior sem sentido.
2. Confirme via `preview_eval`: `window.innerWidth/innerHeight` são sãos,
   `document.querySelector('.doc').getBoundingClientRect()` tem largura/altura
   coerentes, `document.images` não tem nenhum `naturalWidth === 0` ou `!complete`, e
   não há requisições de rede falhas.
3. Se tudo isso vier limpo mas o screenshot em si ainda aparecer em branco/sólido numa
   posição de scroll profunda, **confie na verificação por DOM**
   (`section.textContent.includes('algum texto que você escreveu')` para cada seção
   nova) em vez dos pixels — é uma limitação conhecida da ferramenta em páginas muito
   altas, não um defeito de conteúdo.

Depois de qualquer rodada de edição, rode estas duas checagens rápidas antes de
reconstruir a versão preview:

```bash
grep -oE 'manual-assets/[a-zA-Z0-9_-]+\.png' manual-totalprod.html | sort -u | while read img; do
  [ -f "$img" ] || echo "MISSING: $img"
done
grep -oE 'fa-[a-z0-9-]+' manual-totalprod.html | sort -u   # confira contra o ICONS do build-preview.mjs
```

## 8. Entregar

- O HTML real (o que referencia CDN + `manual-assets/*.png`) + um `.zip` de
  `manual-assets/` inteiro, via `SendUserFile` — esse é o arquivo para abrir num
  navegador de verdade ou, futuramente, virar uma página real dentro do próprio
  TotalProd.
- A versão preview autocontida, publicada via `Artifact` (redeployada na mesma URL, não
  uma nova, quando já existe uma versão anterior) — para visualização rápida dentro da
  conversa.

## 9. Limpeza

- Se você adicionou uma entrada temporária em `.claude/launch.json` só para servir o
  diretório de scratchpad (ex. um `http.server` python na porta 8090) para o preview do
  `Claude_Preview`, **reverta-a** depois — é um caminho específico da sessão, e fica
  quebrada em sessões futuras se deixada.
- Mate qualquer processo `bootRun` em background que você iniciou para a captura.
