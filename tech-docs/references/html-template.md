# HTML Template Base

Um template HTML completo e pronto para usar ao gerar documentação em HTML.

---

## Template Minimal

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Project Name] - Documentação</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Font Awesome 6.5.0 -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  
  <!-- Tailwind Custom Config -->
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
              800: '#1e40af',
            }
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    }
  </script>
  
  <!-- Custom Styles -->
  <style>
    body {
      font-family: 'Inter', sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    code, pre {
      font-family: 'JetBrains Mono', monospace;
    }
    
    @media print {
      .page-break {
        page-break-before: always;
      }
      
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      a {
        color: inherit;
        text-decoration: none;
      }
      
      img {
        page-break-inside: avoid;
      }
      
      table {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body class="bg-white text-slate-900">
  <!-- COVER PAGE -->
  <div class="min-h-screen flex flex-col justify-between px-16 py-12 bg-white">
    <div>
      <div class="text-2xl font-bold text-brand-700">Company Name</div>
    </div>
    
    <div class="flex-1 flex flex-col justify-center">
      <h1 class="text-5xl font-bold text-slate-900 mb-6">
        Documentação de [Project Name]
      </h1>
      <p class="text-lg text-slate-600 mb-16 max-w-2xl">
        [Brief description of documentation scope]
      </p>
      
      <div class="grid grid-cols-4 gap-8 max-w-2xl">
        <div>
          <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Version</div>
          <div class="text-sm font-semibold text-slate-900">1.0.0</div>
        </div>
        <div>
          <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Date</div>
          <div class="text-sm font-semibold text-slate-900">[Date]</div>
        </div>
        <div>
          <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Author</div>
          <div class="text-sm font-semibold text-slate-900">[Author]</div>
        </div>
        <div>
          <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Status</div>
          <div class="text-sm font-semibold text-slate-900">Final</div>
        </div>
      </div>
    </div>
    
    <div class="text-xs text-slate-500">
      © 2026 Company Name
    </div>
  </div>
  
  <!-- TABLE OF CONTENTS -->
  <div id="toc" class="page-break px-16 py-12">
    <div class="flex items-center gap-4 mb-8">
      <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">TOC</div>
      <h2 class="text-2xl font-bold text-slate-900">Índice</h2>
    </div>
    
    <nav class="space-y-3">
      <a href="#section-1" class="flex justify-between items-center hover:text-brand-600 transition">
        <span class="text-slate-600">1. Section Title</span>
        <span class="text-slate-400 text-sm">1</span>
      </a>
      <a href="#section-2" class="flex justify-between items-center hover:text-brand-600 transition">
        <span class="text-slate-600">2. Section Title</span>
        <span class="text-slate-400 text-sm">3</span>
      </a>
      <a href="#section-3" class="flex justify-between items-center hover:text-brand-600 transition">
        <span class="text-slate-600">3. Section Title</span>
        <span class="text-slate-400 text-sm">5</span>
      </a>
    </nav>
  </div>
  
  <!-- SECTION 1 -->
  <div id="section-1" class="page-break px-16 py-12">
    <div class="flex items-center gap-4 mb-8">
      <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">1</div>
      <h2 class="text-2xl font-bold text-slate-900">Section Title</h2>
    </div>
    
    <p class="text-slate-600 leading-relaxed mb-6">
      [Content paragraph 1]
    </p>
    
    <p class="text-slate-600 leading-relaxed mb-8">
      [Content paragraph 2]
    </p>
    
    <!-- Subsection -->
    <h3 class="text-base font-semibold text-slate-900 mb-3 flex items-center gap-2">
      <i class="fa-solid fa-cube text-brand-600"></i>
      Subsection Title
    </h3>
    
    <p class="text-slate-600 leading-relaxed mb-6">
      [Content for subsection]
    </p>
  </div>
  
  <!-- SECTION 2 -->
  <div id="section-2" class="page-break px-16 py-12">
    <div class="flex items-center gap-4 mb-8">
      <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">2</div>
      <h2 class="text-2xl font-bold text-slate-900">Section Title</h2>
    </div>
    
    <!-- Table Example -->
    <h3 class="text-base font-semibold text-slate-900 mb-4">API Methods</h3>
    
    <div class="overflow-x-auto rounded-xl border border-slate-200 mb-8">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Method</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Signature</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">methodName</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun methodName(...): Type</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Description of method</td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Code Block Example -->
    <h3 class="text-base font-semibold text-slate-900 mb-4">Code Example</h3>
    
    <pre class="bg-slate-900 text-green-300 text-xs rounded-xl p-5 overflow-x-auto mb-8">
<code>
<span class="text-slate-400">// comentário</span>
<span class="text-yellow-300">val</span> result = method()
println(result)</code></pre>
    
    <!-- Callout Warning -->
    <div class="rounded-xl border border-amber-200 bg-amber-50 p-4 flex gap-3 mb-8">
      <i class="fa-solid fa-triangle-exclamation text-amber-700 mt-0.5 flex-shrink-0"></i>
      <div class="text-sm text-slate-700">
        <strong class="text-amber-800">Warning:</strong> Important notice about the feature
      </div>
    </div>
    
    <!-- Callout Info -->
    <div class="rounded-xl border border-blue-200 bg-blue-50 p-4 flex gap-3">
      <i class="fa-solid fa-circle-info text-blue-700 mt-0.5 flex-shrink-0"></i>
      <div class="text-sm text-slate-700">
        <strong class="text-blue-800">Note:</strong> Some important information
      </div>
    </div>
  </div>
  
  <!-- SECTION 3 -->
  <div id="section-3" class="page-break px-16 py-12">
    <div class="flex items-center gap-4 mb-8">
      <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">3</div>
      <h2 class="text-2xl font-bold text-slate-900">Section Title</h2>
    </div>
    
    <!-- Grid of Cards -->
    <div class="grid grid-cols-2 gap-6 mb-12">
      <div class="rounded-xl border border-slate-200 overflow-hidden">
        <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
          <i class="fa-solid fa-code text-brand-600"></i>
          <h4 class="text-base font-semibold text-slate-900">Feature 1</h4>
        </div>
        <div class="p-4">
          <p class="text-sm text-slate-600">
            Description of feature 1
          </p>
        </div>
      </div>
      
      <div class="rounded-xl border border-slate-200 overflow-hidden">
        <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
          <i class="fa-solid fa-terminal text-brand-600"></i>
          <h4 class="text-base font-semibold text-slate-900">Feature 2</h4>
        </div>
        <div class="p-4">
          <p class="text-sm text-slate-600">
            Description of feature 2
          </p>
        </div>
      </div>
    </div>
  </div>
  
</body>
</html>
```

---

## Placeholders to Replace

Quando você gera um HTML a partir deste template, substitua:

| Placeholder | Substituir com |
|---|---|
| `[Project Name]` | Nome do projeto |
| `[Brief description...]` | Descrição breve do escopo |
| `Company Name` | Nome da empresa/time |
| `[Date]` | Data atual (e.g., "Apr 14, 2026") |
| `[Author]` | Nome do autor/time |
| `Section Title` | Título real da seção |
| `Content paragraph X` | Conteúdo real |
| `Subsection Title` | Título real da subsection |
| `methodName` | Nomes reais dos métodos/propriedades |
| `Description of method` | Descrição real |

---

## Checklist de Completude

Ao gerar o HTML final, verifique:

- [ ] Tailwind CDN link está presente e funcional
- [ ] Font Awesome CDN link está correto (6.5.0)
- [ ] Google Fonts import inclui Inter e JetBrains Mono
- [ ] Tailwind custom config define cores brand corretamente
- [ ] Cover page tem layout completo (company name, title, metadata grid, footer)
- [ ] TOC tem links internos para todas as seções (usando `#section-id`)
- [ ] Cada seção tem um badge numerado (`.w-8 h-8 rounded-lg bg-brand-600`)
- [ ] Nenhuma seção tem emojis no conteúdo (apenas Font Awesome icons)
- [ ] Tabelas usam `.rounded-xl border border-slate-200` e headers em `.bg-slate-50`
- [ ] Code blocks são `.bg-slate-900 text-green-300` com syntax highlighting via `<span>`
- [ ] Callout boxes usam cores amber/blue conforme tipo
- [ ] Todos os `<a>` links têm `href="#section-id"` ou URLs válidas
- [ ] Print styles estão definidas no `<style>` (`.page-break`, `-webkit-print-color-adjust: exact`)
- [ ] Nenhuma fonte external importada além de Google Fonts
- [ ] Título da página está correto no `<title>`
- [ ] Metadata `<meta charset="UTF-8">` e `<meta name="viewport">` estão presentes

---

## Estrutura de Seções Recomendada

Para documentação completa de implementação, use esta ordem:

1. **Cover Page** — Título, company, metadata, data de criação
2. **TOC** — Índice com links internos
3. **Visão Geral / Overview** — Feature principais, stack tech
4. **Arquitetura** — Padrão arquitetural, camadas, fluxo de dados
5. **Comunicação** — Protocolos, formatos de mensagem, exemplos
6. **Managers / Módulos** — Um bloco por manager com API pública
7. **UI / Telas** — Telas, navegação, fluxos de usuário
8. **Stack Tecnológico** — Tecnologias, linguagens, bibliotecas

Para relatórios, use:

1. **Cover Page** — Projeto, data, autor
2. **Resumo Executivo** — Status geral
3. **Features Implementadas** — Checkmarks
4. **Features em Progresso** — Percentuais de completude
5. **Features Planejadas** — Itens não iniciados
6. **Métricas** — Tabela de KPIs
7. **Riscos** — Riscos e mitigação
8. **Próximas Prioridades** — Roadmap

Para tech specs, use:

1. **Cover Page** — Feature name
2. **Problema / Motivação** — Por que fazer
3. **Proposta de Solução** — O que fazer
4. **Alternativas Consideradas** — Comparação de abordagens
5. **Plano de Implementação** — Fases, tarefas, estimativas
6. **Critérios de Aceitação** — Definição de pronto
7. **Riscos e Mitigação** — Gestão de risco
8. **Dependências** — O que bloqueia/é bloqueado

---

## Responsive / Mobile

O template usa classes Tailwind que adaptam automaticamente:

- `.grid grid-cols-2 gap-6` → 2 colunas em desktop, 1 em celular
- `.px-16 py-12` → padding reduz automaticamente em telas pequenas
- `.text-5xl` (headings) → escala automaticamente

Se quiser controlar explicitamente, adicione breakpoints:

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Responsivo: 1 col mobile, 2 col tablet, 3 col desktop -->
</div>
```

---

## Debugging / Troubleshooting

**Problema:** Cores não aparecem quando imprime/exporta como PDF
- **Solução:** Verifique se `-webkit-print-color-adjust: exact;` está no `<style>` do body

**Problema:** Fontes aparecem diferentes
- **Solução:** Confirme que `<link href="https://fonts.googleapis.com/...">` está no `<head>` ANTES do Tailwind CDN

**Problema:** Ícones Font Awesome não aparecem
- **Solução:** Verifique se `<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">` está correto

**Problema:** Tailwind classes não funcionam
- **Solução:** Confirme que `<script src="https://cdn.tailwindcss.com"></script>` está antes do `<style>` customizado

**Problema:** Page breaks não funcionam ao imprimir
- **Solução:** Adicione `.page-break` class às divs que deseja quebrar, e confirme que `page-break-before: always;` está no CSS

---

## Tips para Exportar como PDF

1. Abra o HTML no Chrome/Safari
2. Pressione `Cmd+P` (Mac) ou `Ctrl+P` (Windows/Linux)
3. Escolha "Save as PDF"
4. Certifique-se de que:
   - "Background graphics" está ativado (para cores e ícones aparecerem)
   - Margins estão pequenas (ou custom)
   - Scale está em 100% (não "Fit to page")
5. Clique "Save"

O PDF resultante deve ter:
- Cores e ícones preservados
- Fonts corretas (Inter + JetBrains Mono)
- Page breaks entre seções
- Links internos funcionais (ou não, dependendo do leitor PDF)
