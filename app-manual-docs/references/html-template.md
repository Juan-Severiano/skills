# Template base do manual (HTML + CSS)

Este é o esqueleto de manual de usuário (capa, índice, seções, componentes) usado como
ponto de partida para qualquer produto. Copie a estrutura abaixo para começar um manual
novo, ou para adicionar uma seção nova a um manual existente — não reinvente o CSS a
cada vez.

**Antes de usar os tokens de cor abaixo tal como estão**: se o projeto já tem uma marca
definida (uma paleta em algum design system, um `tailwind.config`, uma skill de design
própria, ou simplesmente um logo com cores óbvias), **use as cores reais do produto**,
não as deste template. Os valores abaixo (`--brand-primary`, `--accent-a`...) são um
placeholder neutro e deliberadamente genérico — funcionam bem quando não há nada melhor
à mão, mas um manual com a cor errada do produto quebra a ilusão de que é a
documentação oficial daquele sistema.

## Skeleton completo

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Manual de Uso — [Nome do Produto]</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
:root{
  /* ---- Troque estes 5 tokens pela marca real do produto ---- */
  --brand-primary:#44559F;      /* cor institucional — badges numéricos, links, capa */
  --brand-primary-950:#1a1f3f;  /* variante escura da marca, se precisar */
  --accent-a:#00b7d3;           /* cor do 1º módulo/área do produto */
  --accent-b:rgb(240,168,60);   /* cor do 2º módulo/área */
  --accent-c:#2fa88f;           /* cor do 3º módulo/área */
  --accent-d:#6174C3;           /* cor do 4º módulo/área — adicione mais accent-e, -f... se precisar */

  --slate-50:#f8fafc;--slate-100:#f1f5f9;--slate-200:#e2e8f0;--slate-300:#cbd5e1;
  --slate-500:#64748b;--slate-600:#475569;--slate-700:#334155;--slate-900:#0f172a;
  --amber-50:#fffbeb;--amber-200:#fde68a;--amber-700:#92400e;
  --blue-50:#eff6ff;--blue-200:#bfdbfe;--blue-700:#1d4ed8;
}
*{box-sizing:border-box;}
body{
  font-family:'Inter',system-ui,sans-serif;
  font-size:14px;line-height:1.625;color:var(--slate-700);
  background:var(--slate-100);
  margin:0;
}
/* O manual é um documento no estilo impresso (capa, índice, seções com quebra de
   página) — fica proposital e literalmente branco-papel independente do tema, como
   um visualizador de PDF. Só o fundo ao redor do papel se adapta ao dark mode. */
@media (prefers-color-scheme: dark){ body{background:#12141c;} }
:root[data-theme="dark"] body{background:#12141c;}
:root[data-theme="light"] body{background:var(--slate-100);}
.doc{max-width:960px;margin:0 auto;background:#fff;box-shadow:0 0 40px rgba(0,0,0,.08);}
img{max-width:100%;display:block;}
code, .mono{font-family:'JetBrains Mono',monospace;}

/* ---------- Capa ---------- */
.cover{
  min-height:100vh;
  display:flex;flex-direction:column;justify-content:space-between;
  padding:3rem 3.5rem;
  background:
    radial-gradient(circle at 15% 15%, color-mix(in srgb, var(--accent-a) 10%, transparent), transparent 45%),
    radial-gradient(circle at 85% 85%, color-mix(in srgb, var(--brand-primary) 12%, transparent), transparent 50%),
    #fff;
}
.cover-brand{font-size:1.5rem;font-weight:800;color:var(--brand-primary);}
.cover-brand span{color:var(--accent-a);}
.cover-mid{text-align:center;margin:auto 0;padding:4rem 0;}
.cover-eyebrow{
  display:inline-flex;align-items:center;gap:.4rem;
  font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--accent-a); background:color-mix(in srgb, var(--accent-a) 10%, transparent);
  padding:.35rem .9rem;border-radius:20px;margin-bottom:1.5rem;
}
.cover-title{font-size:3rem;font-weight:800;color:var(--slate-900);margin:0 0 .75rem;letter-spacing:-0.02em;}
.cover-sub{font-size:1.1rem;color:var(--slate-500);max-width:36rem;margin:0 auto;}
.cover-meta{
  display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;
  border-top:1px solid var(--slate-200);padding-top:1.5rem;
}
.cover-meta div span{display:block;}
.cover-meta .label{font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--slate-500);margin-bottom:.25rem;}
.cover-meta .value{font-size:.95rem;font-weight:600;color:var(--slate-900);}
.cover-footer{text-align:center;font-size:.75rem;color:var(--slate-300);margin-top:2rem;}

/* ---------- Índice ---------- */
.toc{padding:3rem 3.5rem;}
.toc h2{font-size:1.5rem;font-weight:700;color:var(--slate-900);margin:0 0 1.5rem;}
.toc ol{list-style:none;margin:0;padding:0;counter-reset:toc;}
.toc li{counter-increment:toc;}
.toc a{
  display:flex;align-items:center;gap:.75rem;
  padding:.65rem 0;border-bottom:1px dashed var(--slate-200);
  text-decoration:none;color:var(--slate-700);font-weight:500;
  transition:color .15s;
}
.toc a:hover{color:var(--brand-primary);}
.toc a::before{
  content:counter(toc);
  width:1.6rem;height:1.6rem;border-radius:6px;flex-shrink:0;
  background:var(--slate-100);color:var(--slate-500);
  display:flex;align-items:center;justify-content:center;
  font-size:.75rem;font-weight:700;
}
.toc .sub{padding-left:2.35rem;font-size:.9rem;color:var(--slate-500);}
.toc .sub::before{display:none;}
.toc .sub{border-bottom:1px dashed var(--slate-100);}

/* ---------- Seções ---------- */
section{padding:3rem 3.5rem;}
.page-break{page-break-before:always;}
h2.section-title{
  display:flex;align-items:center;gap:.9rem;
  font-size:1.5rem;font-weight:700;color:var(--slate-900);
  margin:0 0 1.5rem;
}
h2.section-title .badge{
  width:2.1rem;height:2.1rem;border-radius:8px;flex-shrink:0;
  background:var(--brand-primary);color:#fff;
  display:flex;align-items:center;justify-content:center;
  font-size:.95rem;font-weight:700;
}
/* Um .mod-<slug> por seção aplica a cor daquele módulo/área ao badge, aos ícones dos
   h3 e aos ícones de card-head. Duplique este bloco de 3 linhas — um por módulo real
   do produto que você está documentando, cada um com sua própria variável --accent-*. */
.mod-exemplo h2.section-title .badge{background:var(--accent-a);}
.mod-exemplo h3.sub-title i{color:var(--accent-a);}
.mod-exemplo .card-head i{color:var(--accent-a);}

h3.sub-title{
  display:flex;align-items:center;gap:.6rem;
  font-size:1.05rem;font-weight:700;color:var(--slate-900);
  margin:2.5rem 0 .9rem;
}
h3.sub-title i{color:var(--brand-primary);font-size:.95rem;width:1.1rem;text-align:center;}

p{margin:0 0 1rem;}
strong{color:var(--slate-900);}

/* selo de caminho/rota inline, ex.: Configurações → Integrações */
.path{
  display:inline-flex;align-items:center;gap:.35rem;
  font-family:'JetBrains Mono',monospace;font-size:.72rem;
  background:var(--slate-100);color:var(--slate-600);
  padding:.15rem .55rem;border-radius:5px;
}

/* moldura de captura de tela */
.shot{
  border:1px solid var(--slate-200);border-radius:10px;overflow:hidden;
  box-shadow:0 1px 3px rgba(0,0,0,.06);margin:1rem 0 .5rem;
}
.shot img{width:100%;}
.shot-cap{
  font-size:.78rem;color:var(--slate-500);text-align:center;
  margin:0 0 1.5rem;font-style:italic;
}
.shot-sidebar{max-width:260px;margin-left:auto;margin-right:auto;}
.shot-half{max-width:520px;margin-left:auto;margin-right:auto;}

.cols-2{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;align-items:start;}

/* callouts */
.callout{
  display:flex;gap:.75rem;border-radius:10px;padding:.9rem 1.1rem;
  margin:1rem 0 1.5rem;font-size:.87rem;border:1px solid;
}
.callout i{margin-top:.15rem;flex-shrink:0;}
.callout.warn{background:var(--amber-50);border-color:var(--amber-200);color:var(--amber-700);}
.callout.info{background:var(--blue-50);border-color:var(--blue-200);color:var(--blue-700);}
.callout b{display:block;margin-bottom:.15rem;}

/* card de destaque */
.card{
  border:1px solid var(--slate-200);border-radius:10px;overflow:hidden;margin-bottom:1.25rem;
}
.card-head{
  display:flex;align-items:center;gap:.6rem;
  background:var(--slate-50);padding:.7rem 1rem;
  border-bottom:1px solid var(--slate-200);font-weight:700;color:var(--slate-900);font-size:.88rem;
}
.card-head i{color:var(--brand-primary);}
.card-body{padding:1rem 1.1rem;}
.card-body p:last-child{margin-bottom:0;}

/* grid de módulos (seção "Os Módulos do Sistema") */
.mod-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.mod-card{border-radius:10px;padding:1.1rem 1.2rem;color:#fff;position:relative;overflow:hidden;}
.mod-card .bg-icon{position:absolute;right:-.6rem;bottom:-1rem;font-size:4.2rem;opacity:.18;}
.mod-card h4{margin:0 0 .35rem;font-size:1rem;font-weight:700;display:flex;align-items:center;gap:.5rem;}
.mod-card p{margin:0;font-size:.82rem;opacity:.92;position:relative;z-index:1;}
/* Um .c-<slug> por módulo, cada um com um gradiente próprio — reaproveite as mesmas
   --accent-* usadas acima nas seções, para que a cor do card e a cor da seção batam. */
.mod-card.c-exemplo{background:linear-gradient(135deg,var(--accent-a),var(--brand-primary));}

/* tabela de dados */
table.data{width:100%;border-collapse:collapse;font-size:.83rem;margin:.5rem 0 1.5rem;
  border:1px solid var(--slate-200);border-radius:10px;overflow:hidden;}
table.data th{
  background:var(--slate-50);text-transform:uppercase;font-size:.68rem;letter-spacing:.06em;
  font-weight:700;color:var(--slate-600);text-align:left;padding:.55rem .8rem;border-bottom:1px solid var(--slate-200);
}
table.data td{padding:.55rem .8rem;border-bottom:1px solid var(--slate-100);}
table.data tr:last-child td{border-bottom:none;}
table.data td.num{text-align:right;font-family:'JetBrains Mono',monospace;}

/* mini-KPIs em linha (ex.: explicar cards de um dashboard) */
.kpi-mini-row{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem;margin:1rem 0 1.5rem;}
.kpi-mini{border:1px solid var(--slate-200);border-radius:8px;padding:.7rem .85rem;}
.kpi-mini .lbl{font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--slate-500);}
.kpi-mini .val{font-family:'JetBrains Mono',monospace;font-size:1.1rem;font-weight:700;color:var(--slate-900);margin:.15rem 0;}
.kpi-mini .sub{font-size:.72rem;color:var(--slate-500);}

/* legenda de status coloridos (ex.: pipeline com etapas) */
.legend{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;font-size:.8rem;margin:.5rem 0 1.5rem;}
.legend span{display:inline-flex;align-items:center;gap:.4rem;}
.legend i{font-size:.6rem;}

footer.doc-footer{
  padding:2.5rem 3.5rem;text-align:center;font-size:.78rem;color:var(--slate-500);
  border-top:1px solid var(--slate-200);
}

@media (max-width:700px){
  .cover{padding:2rem 1.3rem;}
  .cover-title{font-size:2rem;}
  .cover-meta{grid-template-columns:repeat(2,1fr);}
  .toc, section, footer.doc-footer{padding:2rem 1.3rem;}
  .cols-2, .mod-grid, .kpi-mini-row{grid-template-columns:1fr;}
}

@media print{
  body{background:#fff;}
  .doc{box-shadow:none;max-width:none;}
  .page-break{page-break-before:always;}
  * {-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  a{color:inherit;text-decoration:none;}
}
</style>
</head>
<body>
<div class="doc">

<!-- ===================== CAPA ===================== -->
<div class="cover">
  <div class="cover-brand">Nome<span>Produto</span></div>
  <div class="cover-mid">
    <div class="cover-eyebrow"><i class="fas fa-book"></i> Guia do Usuário</div>
    <h1 class="cover-title">Manual de Uso do [Nome do Produto]</h1>
    <p class="cover-sub">Descrição de uma frase do que este documento cobre.</p>
  </div>
  <div>
    <div class="cover-meta">
      <div><span class="label">Versão</span><span class="value">1.0</span></div>
      <div><span class="label">Data</span><span class="value">Mês de AAAA</span></div>
      <div><span class="label">Foco desta versão</span><span class="value">Módulo X · Módulo Y</span></div>
      <div><span class="label">Status</span><span class="value">Em elaboração</span></div>
    </div>
    <div class="cover-footer">[Nome do Produto] — [uma frase sobre o que o produto faz]</div>
  </div>
</div>

<!-- ===================== ÍNDICE ===================== -->
<div class="toc">
  <h2>Índice</h2>
  <ol>
    <li><a href="#secao-um">Título da Seção 1</a></li>
    <li class="sub"><a href="#subsecao-1-1">1.1 Subseção</a></li>
  </ol>
</div>

<!-- ===================== 1. EXEMPLO DE SEÇÃO ===================== -->
<section class="page-break mod-exemplo" id="secao-um">
  <h2 class="section-title"><span class="badge">1</span> Título da Seção</h2>
  <p>Parágrafo de abertura explicando o que este módulo/tela faz, em linguagem direta.</p>

  <div class="shot"><img src="manual-assets/00-exemplo.png" alt="Descrição da tela"></div>
  <p class="shot-cap">Legenda curta e honesta — cite números/nomes reais da captura.</p>

  <table class="data">
    <thead><tr><th>Campo</th><th>O que significa</th></tr></thead>
    <tbody>
      <tr><td><strong>Campo X</strong></td><td>Explicação.</td></tr>
    </tbody>
  </table>

  <div class="callout info">
    <i class="fas fa-circle-info"></i>
    <div><b>Título curto do aviso</b>Texto explicando uma regra não óbvia.</div>
  </div>
</section>

<footer class="doc-footer">
  Manual de Uso do [Nome do Produto] — v1.0 · Mês de AAAA
</footer>

</div>
</body>
</html>
```

## Componentes disponíveis e quando usar cada um

| Componente | Quando usar |
|---|---|
| `<span class="badge">N</span>` no `h2.section-title` | Seções de nível superior "genéricas" (Visão Geral, Navegação, Painel) — numeração simples em sequência. |
| `<span class="badge"><i class="fas fa-X"></i></span>` | Seções que representam um módulo/área real do produto — usa o ícone do módulo em vez de número, e ganha a cor via `.mod-<slug>` no `<section>`. |
| `.shot` / `.shot-half` / `.shot-sidebar` | Toda captura de tela. Full-width por padrão; `.shot-half` para telas estreitas (formulários curtos, cards, modais); `.shot-sidebar` para uma barra lateral ou menu vertical. |
| `.cols-2` | Duas capturas ou dois blocos lado a lado (ex.: a mesma entidade vista de dois papéis/perspectivas diferentes). |
| `table.data` | Explicar campo a campo o que cada coluna/input significa. |
| `.callout.info` | Uma regra de negócio não óbvia, uma dica. |
| `.callout.warn` | Um aviso real de limitação, bloqueio ou tela com acabamento visual mais simples/antigo — sempre com honestidade, nunca escondendo a limitação. |
| `.card` / `.card-head` / `.card-body` | Resumir um fluxo em texto corrido (ex.: "Como funciona o fluxo" com passos 1/2/3), sem ser uma tabela de campos. |
| `.legend` | Lista de status coloridos de um workflow (ex.: um pipeline com várias etapas). |
| `.kpi-mini-row` | Explicar rapidamente os números de um dashboard sem precisar de uma captura nova. |
| `.mod-grid` / `.mod-card` | Grid de cards de apresentação de módulos (útil numa seção tipo "Visão Geral dos Módulos"). |

## Convenção de numeração das seções

Seções "estruturais" (Visão Geral, Navegação/Menu, Painel Principal) usam badge
numérico sequencial simples (`1`, `2`, `3`...). Seções que são um módulo/área de
verdade do produto usam badge com ícone do módulo — **não precisam** manter uma
numeração global sequencial entre si, o que significa que dá para inserir uma seção
nova de módulo no meio do documento sem ter que renumerar nada. Subseções dentro de um
módulo grande (ex. `5.1`, `5.2`...) são texto livre no `h3.sub-title`, então ao inserir
uma nova subseção no fim de um módulo já existente, sim, você escreve o próximo número
da sequência daquele módulo (ex. depois de `5.7`, `5.8`) — mas isso não afeta as
seções vizinhas.
