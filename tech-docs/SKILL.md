---
name: tech-docs
description: >
  Gera documentação técnica, relatórios e planejamentos profissionais para qualquer
  projeto de software (qualquer linguagem/framework). Cobre: docs de implementação
  (README.md + docs/ com arquitetura, managers/módulos, comunicação, UI, features),
  relatórios de projeto (status, progresso, features entregues), e planejamentos
  técnicos (tech spec, RFC, roadmap). Sempre produz um HTML estilizado com Tailwind CSS,
  Font Awesome e Google Fonts — pronto para exportar como PDF — além de arquivos
  Markdown correspondentes ao que foi pedido.
  
  Use este skill sempre que o usuário pedir: "documentar o projeto", "gerar docs",
  "criar README e docs detalhadas", "fazer relatório do projeto", "gerar um report",
  "criar um planejamento técnico", "escrever um tech spec", "fazer documentação para
  exportar como PDF", "documentar os managers / módulos", "criar um HTML de documentação",
  ou qualquer pedido de geração de documentação técnica, relatório ou planejamento
  estruturado — mesmo que não mencione HTML ou PDF explicitamente.
  A documentação e outputs devem ser escritos no idioma do pedido do usuário.
---

# Tech Docs: Gerador de Documentação Profissional

## Overview

Esta skill gera documentação técnica, relatórios e planejamentos de alta qualidade para qualquer projeto de software. Cada saída é produzida em dois formatos: **Markdown** (para versionamento em Git) e **HTML** (para visualização e exportação como PDF).

O design do HTML segue um padrão profissional, moderno e serious, baseado em:
- **Tailwind CSS** (CDN)
- **Font Awesome 6.5.0** (ícones)
- **Google Fonts** (Inter + JetBrains Mono)
- **Print-first** (otimizado para PDF)

---

## Workflow

### 1. Entender o pedido do usuário

Primeiro, **identifique o tipo de HTML** com base no que o usuário pediu:

| Tipo | Triggers | Output |
|---|---|---|
| **Documentação de Implementação** | "documentar", "gerar docs", "criar documentação", "doc profissional" | `[project].html` |
| **Relatório de Projeto** | "relatório", "report", "status", "progresso", "features" | `[project]-report.html` |
| **Planejamento Técnico** | "tech spec", "RFC", "planejamento", "proposta" | `[feature]-spec.html` |

Se o pedido for ambíguo, **pergunte ao usuário** antes de prosseguir.

O idioma da documentação segue o idioma da solicitação do usuário.

---

### 2. Explorar o projeto (antes de escrever)

**Nunca comece a escrever documentação sem primeiro entender o projeto.** Faça isto:

- **Mapear estrutura**: liste os principais diretórios, arquivos, e camadas
- **Identificar componentes**: managers, controllers, services, viewmodels, repositories
- **Entender fluxos**: como os módulos se comunicam, quais são as dependências
- **Identificar comunicação**: protocolos (HTTP, WebSocket, Serial, BLE, etc.), formatos de mensagem
- **Mapear UI**: telas, rotas, navegação, componentes principais
- **Notar stack tech**: linguagens, frameworks, bibliotecas principais

Leia os **arquivos principais** de cada área para entender bem, não apenas nomes de arquivo.

---

### 3. Gerar o HTML

Quando o usuário pedir documentação técnica do projeto, **gere um único arquivo HTML** que documenta tudo de forma profissional e bem estruturada.

**Output final**: `[project-name].html`

O HTML deve cobrir (conforme relevante):
- **Visão geral** — Overview, features principais, stack tech
- **Arquitetura** — Padrão arquitetural, camadas, fluxo de dados
- **Comunicação** — Protocolos, formatos de mensagem, exemplos
- **Managers/Módulos** — Um bloco por manager com API pública
- **UI/Telas** — Telas, navegação, fluxos de usuário
- **Stack Tecnológico** — Tecnologias, linguagens, bibliotecas

Siga a estrutura padrão do template em `references/html-template.md` e use os snippets prontos em `references/section-patterns.md`.

---

### 4. Modo: Relatório de Projeto

Quando o usuário pedir um relatório do status/progresso do projeto.

**Output final**: `[project-name]-report.html`

O HTML deve cobrir:
- **Resumo executivo** — Status geral, marcos alcançados
- **Features implementadas** — Com checkmarks
- **Features em progresso** — Com % de completude
- **Features planejadas** — Próximas a fazer
- **Métricas** — KPIs relevantes (cobertura de testes, bugs, performance)
- **Riscos** — Riscos identificados e mitigação
- **Próximas prioridades** — Roadmap

Use os snippets de relatório em `references/section-patterns.md`.

---

### 5. Modo: Planejamento Técnico / Tech Spec

Quando o usuário pedir um tech spec, RFC ou roadmap de feature.

**Output final**: `[feature-name]-spec.html`

O HTML deve cobrir:
- **Problema / Motivação** — Por que fazer
- **Proposta de solução** — O que fazer
- **Casos de uso** — Cenários de uso
- **Alternativas** — Outras abordagens consideradas
- **Plano de implementação** — Fases, tarefas, estimativas
- **Critérios de aceitação** — Definição de pronto
- **Riscos e mitigação** — Gestão de risco
- **Dependências** — O que bloqueia/é bloqueado

Use os snippets de tech spec em `references/section-patterns.md`.

---

## Design do HTML

### Arquitetura

Cada HTML segue esta estrutura:

```html
<!DOCTYPE html>
<html>
<head>
  <!-- Meta tags, Tailwind, Font Awesome, Google Fonts -->
</head>
<body>
  <!-- Cover page (full-viewport) -->
  <div class="cover-page">...</div>
  
  <!-- Table of Contents -->
  <div id="toc" class="toc-section">...</div>
  
  <!-- Seção 1 -->
  <div id="section-1" class="page-break section">...</div>
  
  <!-- Seção 2 -->
  <div id="section-2" class="page-break section">...</div>
  
  <!-- ... mais seções ... -->
</body>
</html>
```

Cada seção é envolvida em `<div class="page-break">` para imprimir corretamente (quebra de página antes da seção).

### Paleta de Cores

Use Tailwind utilities. Cores principais:

| Token | Uso |
|---|---|
| `text-brand-600` / `bg-brand-600` | Badges de seção (#2563eb), links |
| `text-brand-700` | Nomes de empresa, texto de código inline |
| `bg-brand-50` | Fundo de código inline |
| `text-slate-800` / `text-slate-900` | Texto principal, headings |
| `text-slate-600` | Corpo de texto |
| `bg-slate-50` / `bg-slate-100` | Fundos, headers de tabela |
| `border-slate-200` | Borders |
| `bg-amber-50` / `border-amber-200` | Callout warnings |
| `bg-blue-50` / `border-blue-200` | Callout info |

Tailwind brand colors não são o padrão — adicione no `<style>` inline:

```html
<style>
  :root {
    --brand-600: #2563eb;
    --brand-700: #1d4ed8;
    /* ... */
  }
  
  .text-brand-600 { color: var(--brand-600); }
  .bg-brand-600 { background-color: var(--brand-600); }
  /* ... */
</style>
```

Ou use Tailwind inline e configure cores customizadas via `tailwindConfig`:

```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          brand: {
            50: '#eff6ff',
            100: '#dbeafe',
            600: '#2563eb',
            700: '#1d4ed8',
          }
        }
      }
    }
  }
</script>
```

### Tipografia

| Elemento | Font | Peso | Tamanho |
|---|---|---|---|
| Body | Inter 400 | 14px, line-height: 1.625 |
| H1 (Cover) | Inter 700 | 48px |
| H2 (Seções) | Inter 700 | 24px |
| H3 (Sub-seções) | Inter 600 | 16px |
| Code/Pre | JetBrains Mono 400-500 | 12px |
| Table headers | Inter 600 | 12px uppercase |

**Google Fonts import**:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  body { font-family: 'Inter', sans-serif; }
  code, pre { font-family: 'JetBrains Mono', monospace; }
</style>
```

### Componentes

#### Badge de Seção
```html
<div class="flex items-center gap-4 mb-8">
  <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">1</div>
  <h2 class="text-2xl font-bold text-slate-900">Seção</h2>
</div>
```

#### Tabela de API
```html
<table class="w-full border border-slate-200 rounded-xl overflow-hidden">
  <thead class="bg-slate-50 border-b border-slate-200">
    <tr>
      <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Método</th>
      <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Assinatura</th>
      <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Descrição</th>
    </tr>
  </thead>
  <tbody class="divide-y divide-slate-100">
    <tr>
      <td class="px-4 py-2.5 font-mono text-xs text-brand-700">methodName</td>
      <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun methodName(...)</td>
      <td class="px-4 py-2.5 text-sm text-slate-600">Descrição...</td>
    </tr>
  </tbody>
</table>
```

#### Código (Dark Block)
```html
<pre class="bg-slate-900 text-green-300 text-xs rounded-xl p-5 overflow-x-auto">
<code>
<span class="text-slate-400"># comentário</span>
output = <span class="text-yellow-300">função</span>()
</code>
</pre>
```

#### Código Inline
```html
<code class="text-xs bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded">method()</code>
<!-- ou neutro: -->
<code class="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">parameter</code>
```

#### Callout (Warning)
```html
<div class="rounded-xl border border-amber-200 bg-amber-50 p-4 flex gap-3">
  <i class="fa-solid fa-triangle-exclamation text-amber-700 mt-0.5 flex-shrink-0"></i>
  <div class="text-sm text-slate-700">
    <strong class="text-amber-800">Warning:</strong> [mensagem]
  </div>
</div>
```

#### Callout (Info)
```html
<div class="rounded-xl border border-blue-200 bg-blue-50 p-4 flex gap-3">
  <i class="fa-solid fa-circle-info text-blue-700 mt-0.5 flex-shrink-0"></i>
  <div class="text-sm text-slate-700">
    <strong class="text-blue-800">Info:</strong> [mensagem]
  </div>
</div>
```

#### Card de Feature
```html
<div class="rounded-xl border border-slate-200 overflow-hidden">
  <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
    <i class="fa-solid fa-[icon-name] text-brand-600"></i>
    <h3 class="text-base font-semibold text-slate-900">Card Title</h3>
    <span class="ml-auto text-xs bg-brand-100 text-brand-700 px-2 py-1 rounded">Badge</span>
  </div>
  <div class="p-4">
    <p class="text-sm text-slate-600">Conteúdo...</p>
  </div>
</div>
```

#### File Path Badge (inline com title)
```html
<h3 class="flex items-center gap-2 text-base font-semibold text-slate-900">
  <i class="fa-solid fa-file text-orange-500"></i>
  Manager Name
  <code class="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono ml-auto">src/managers/ManagerName.kt</code>
</h3>
```

### Cover Page

Estrutura do cover (primeira página):

```html
<div class="min-h-screen flex flex-col justify-between px-16 py-12 bg-white">
  <!-- Header -->
  <div>
    <div class="text-2xl font-bold text-brand-700 mb-12">Company / Team Name</div>
  </div>
  
  <!-- Título e metadata -->
  <div class="flex-1 flex flex-col justify-center">
    <h1 class="text-5xl font-bold text-slate-900 mb-6">Documentação de [Projeto]</h1>
    <p class="text-lg text-slate-600 mb-16 max-w-2xl">
      Descrição breve do conteúdo da documentação
    </p>
    
    <!-- Metadata grid (4 colunas) -->
    <div class="grid grid-cols-4 gap-8 max-w-2xl">
      <div>
        <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Version</div>
        <div class="text-sm font-semibold text-slate-900">1.0.0</div>
      </div>
      <div>
        <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Date</div>
        <div class="text-sm font-semibold text-slate-900">Apr 14, 2026</div>
      </div>
      <div>
        <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Author</div>
        <div class="text-sm font-semibold text-slate-900">[User/Team]</div>
      </div>
      <div>
        <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Status</div>
        <div class="text-sm font-semibold text-slate-900">Final</div>
      </div>
    </div>
  </div>
  
  <!-- Footer -->
  <div class="text-xs text-slate-500">
    [Company] © 2026
  </div>
</div>
```

### Table of Contents

```html
<div id="toc" class="page-break px-16 py-12">
  <h2 class="text-2xl font-bold text-slate-900 mb-8">Índice</h2>
  <nav class="space-y-3">
    <a href="#section-1" class="flex justify-between items-center hover:text-brand-600 transition">
      <span class="text-slate-600">1. Section Title</span>
      <span class="text-slate-400 text-sm">1</span>
    </a>
    <a href="#section-2" class="flex justify-between items-center hover:text-brand-600 transition">
      <span class="text-slate-600">2. Section Title</span>
      <span class="text-slate-400 text-sm">3</span>
    </a>
    <!-- ... mais itens ... -->
  </nav>
</div>
```

### Print CSS

Adicione no `<style>`:

```css
@media print {
  .page-break { page-break-before: always; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
}
```

---

## Ícones (Font Awesome 6.5.0)

Nunca use emojis. Apenas Font Awesome para ancoragem visual.

Ícones comuns por seção:

| Seção | Ícone |
|---|---|
| Architecture | `fa-layer-group`, `fa-sitemap` |
| Communication | `fa-message`, `fa-network-wired` |
| Managers | `fa-cube`, `fa-boxes` |
| UI / Screens | `fa-mobile`, `fa-window` |
| File/Folder | `fa-file`, `fa-folder` |
| Code | `fa-code` |
| Warning | `fa-triangle-exclamation` |
| Info | `fa-circle-info` |

---

## Gerando o HTML

**Não use conversores genéricos de markdown para HTML.** Manualmente estruture o HTML para seguir os padrões de componente desta skill.

Processo:
1. Use `references/html-template.md` como base
2. Copie snippets de `references/section-patterns.md` conforme necessário
3. Customize o conteúdo mantendo a estrutura de componentes
4. Garanta que headings tenham badges de seção (`.w-8 h-8 rounded-lg bg-brand-600`)
5. Use tabelas estilizadas (`.rounded-xl border border-slate-200`)
6. Use code blocks escuros (`.bg-slate-900 text-green-300`)
7. Use callouts amarelos ou azuis conforme o tipo (aviso vs info)

---

## Exemplos de Invocação

### Exemplo 1: Documentação de Implementação
User: *"Documenta o projeto aqui, gera um HTML profissional para exportar como PDF"*

Output: `[project-name].html` com arquitetura, comunicação, managers, UI, features

### Exemplo 2: Relatório
User: *"Faz um relatório do projeto mostrando o que foi implementado e o que falta"*

Output: `[project-name]-report.html` com status, features, riscos, próximas prioridades

### Exemplo 3: Tech Spec
User: *"Escreve um tech spec para a feature de autenticação com JWT"*

Output: `authentication-spec.html` com problema, solução, alternativas, plano, critérios de aceitação

---

## Referências

Esta skill usa três arquivos de referência (leia conforme necessário):
- `references/html-template.md` — Template HTML base completo
- `references/design-system.md` — Paleta, tipografia, especificações detalhadas
- `references/section-patterns.md` — Snippets prontos para cada tipo de seção

Consulte estes arquivos se precisar de exemplos específicos ou detalhes sobre componentes.

---

## Resumo do Processo

1. **Entenda o pedido** → identifique o tipo de HTML (implementação, relatório, ou planejamento)
2. **Explore o projeto** → mapeie a estrutura, componentes, fluxos, comunicação
3. **Gere o HTML** → use `references/html-template.md` + snippets de `references/section-patterns.md`
4. **Valide** → abra no browser, verifique design, teste export como PDF
5. **Entregue** → salve o `.html` no diretório do projeto e confirme ao usuário
