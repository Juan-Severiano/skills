# Design System para HTML de Documentação

## Paleta de Cores

### Brand Colors
```css
--brand-50:  #eff6ff;
--brand-100: #dbeafe;
--brand-600: #2563eb;
--brand-700: #1d4ed8;
--brand-800: #1e40af;
```

### Slate (Neutro)
```css
--slate-50:  #f8fafc;
--slate-100: #f1f5f9;
--slate-200: #e2e8f0;
--slate-400: #94a3b8;
--slate-500: #64748b;
--slate-600: #475569;
--slate-700: #334155;
--slate-800: #1e293b;
--slate-900: #0f172a;
```

### Semantic
- **Sucesso**: `#86efac` (green-300)
- **Aviso**: amber scale (`#fef3c7`, `#fcd34d`, `#f59e0b`, `#dc2626`)
- **Info**: blue scale (`#dbeafe`, `#93c5fd`, `#3b82f6`, `#1e40af`)
- **Erro**: `#dc2626` (red-600)

### Accent Colors (para ícones e destaques)
- Orange: `#f97316` (file icons)
- Purple: `#a855f7` (architecture layers)
- Indigo: `#6366f1` (additional layers)
- Pink: `#ec4899` (camera/media)

---

## Tipografia

### Família de Fontes
```
Body: 'Inter', sans-serif
Code/Pre: 'JetBrains Mono', monospace

Google Fonts Import:
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Escala de Tamanho
| Uso | Tamanho | Peso | Line Height |
|---|---|---|---|
| H1 (Cover) | 48px (3rem) | 700 bold | 1.2 |
| H2 (Seção) | 24px (1.5rem) | 700 bold | 1.3 |
| H3 (Sub-seção) | 16px (1rem) | 600 semibold | 1.5 |
| Body | 14px (0.875rem) | 400 regular | 1.625 (relaxed) |
| Small (metadata) | 12px (0.75rem) | 400 regular | 1.5 |
| Code | 12px (0.75rem) | 400/500 | 1.5 |
| Table header | 12px (0.75rem) | 600 semibold | 1.5 |

### Cores por Elemento
| Elemento | Cor |
|---|---|
| H1 | `text-slate-900` |
| H2 | `text-slate-900` |
| H3 | `text-slate-900` |
| Body text | `text-slate-600` |
| Secondary text | `text-slate-500` |
| Code inline (brand) | `text-brand-700` bg-brand-50 |
| Code inline (neutral) | `text-slate-600` bg-slate-100 |
| Code block (dark) | `text-green-300` bg-slate-900 |
| Links | `text-brand-600` |
| Links hover | `text-brand-700` |

---

## Componentes

### 1. Cover Page

**Estrutura HTML**:
```html
<div class="min-h-screen flex flex-col justify-between px-16 py-12 bg-white">
  <!-- Company/Team header (top) -->
  <div>
    <div class="text-2xl font-bold text-brand-700">Company Name</div>
  </div>
  
  <!-- Main content (center) -->
  <div class="flex-1 flex flex-col justify-center">
    <h1 class="text-5xl font-bold text-slate-900 mb-6">
      Documentação de [Project]
    </h1>
    <p class="text-lg text-slate-600 mb-16 max-w-2xl">
      Brief description of documentation scope
    </p>
    
    <!-- Metadata grid -->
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
        <div class="text-sm font-semibold text-slate-900">[Name]</div>
      </div>
      <div>
        <div class="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Status</div>
        <div class="text-sm font-semibold text-slate-900">Final</div>
      </div>
    </div>
  </div>
  
  <!-- Footer (bottom) -->
  <div class="text-xs text-slate-500">
    © 2026 Company Name
  </div>
</div>
```

**Classes Tailwind key**:
- `.min-h-screen`: Full viewport height
- `.flex flex-col justify-between`: Vertical centering with space distribution
- `.px-16 py-12`: 64px horizontal, 48px vertical padding
- `.text-5xl` (H1), `.text-2xl` (company), `.text-xs` (metadata)

---

### 2. Section Header com Badge Numerado

**HTML**:
```html
<div class="flex items-center gap-4 mb-8">
  <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">
    1
  </div>
  <h2 class="text-2xl font-bold text-slate-900">Section Title</h2>
</div>
```

**Classes key**:
- `.w-8 h-8`: 32x32px badge
- `.rounded-lg`: Medium border radius
- `.bg-brand-600`: Brand blue background
- `.flex items-center justify-center`: Center badge number

---

### 3. Table of Contents com Dotted Leader

**HTML**:
```html
<div id="toc" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">
      TOC
    </div>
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
  </nav>
</div>
```

**Classes key**:
- `.flex justify-between`: Spread title and page number
- `.hover:text-brand-600`: Link hover effect
- `.transition`: Smooth color transition
- `.space-y-3`: 12px gap between items

---

### 4. Tabela Estilizada (API Methods)

**HTML**:
```html
<div class="overflow-x-auto rounded-xl border border-slate-200">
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
        <td class="px-4 py-2.5 text-sm text-slate-600">Description of what it does</td>
      </tr>
      <tr>
        <td class="px-4 py-2.5 font-mono text-xs text-brand-700">methodName2</td>
        <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun methodName2(): Unit</td>
        <td class="px-4 py-2.5 text-sm text-slate-600">Another description</td>
      </tr>
    </tbody>
  </table>
</div>
```

**Classes key**:
- `.overflow-x-auto`: Horizontal scroll on small screens
- `.rounded-xl border border-slate-200`: Border and radius
- `.bg-slate-50`: Light background for headers
- `.divide-y divide-slate-100`: Row dividers
- `.font-mono text-brand-700`: Code-style method names

---

### 5. Code Block (Dark)

**HTML**:
```html
<pre class="bg-slate-900 text-green-300 text-xs rounded-xl p-5 overflow-x-auto">
<code>
<span class="text-slate-400"># comentário</span>
result = <span class="text-yellow-300">function</span>()
<span class="text-red-400">error</span>: Something failed
</code>
</pre>
```

**CSS (in style tag)**:
```css
pre {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  line-height: 1.5;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
```

**Classes key**:
- `.bg-slate-900`: Very dark background
- `.text-green-300`: Main text color
- `.text-yellow-300`: Syntax highlight (function names)
- `.text-red-400`: Syntax highlight (errors)
- `.text-slate-400`: Comments

---

### 6. Código Inline

**HTML (brand-colored)**:
```html
<code class="text-xs bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded">methodName()</code>
```

**HTML (neutral)**:
```html
<code class="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">parameter</code>
```

**Classes key**:
- `.text-xs`: 12px
- `.px-1.5 py-0.5`: 6px horizontal, 2px vertical padding
- `.rounded`: Small border radius

---

### 7. Callout Box (Warning)

**HTML**:
```html
<div class="rounded-xl border border-amber-200 bg-amber-50 p-4 flex gap-3">
  <i class="fa-solid fa-triangle-exclamation text-amber-700 mt-0.5 flex-shrink-0"></i>
  <div class="text-sm text-slate-700">
    <strong class="text-amber-800">Warning:</strong> Description of the warning
  </div>
</div>
```

**Classes key**:
- `.border-amber-200`: Amber border
- `.bg-amber-50`: Very light amber background
- `.flex gap-3`: Icon + text with 12px gap
- `.flex-shrink-0`: Keep icon size fixed
- `.mt-0.5`: Slight top margin for icon alignment

---

### 8. Callout Box (Info)

**HTML**:
```html
<div class="rounded-xl border border-blue-200 bg-blue-50 p-4 flex gap-3">
  <i class="fa-solid fa-circle-info text-blue-700 mt-0.5 flex-shrink-0"></i>
  <div class="text-sm text-slate-700">
    <strong class="text-blue-800">Note:</strong> Some important information
  </div>
</div>
```

---

### 9. File Path Badge (inline com title)

**HTML**:
```html
<h3 class="flex items-center gap-2 text-base font-semibold text-slate-900 mb-4">
  <i class="fa-solid fa-file-code text-orange-500"></i>
  Manager/Module Name
  <code class="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono ml-auto">
    src/managers/ManagerName.kt
  </code>
</h3>
```

**Classes key**:
- `.ml-auto`: Push file path badge to the right
- `.text-orange-500`: Orange icon for file
- `.bg-slate-100 text-slate-500`: Neutral code styling

---

### 10. Feature/Screen Card

**HTML**:
```html
<div class="rounded-xl border border-slate-200 overflow-hidden">
  <!-- Header -->
  <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
    <i class="fa-solid fa-mobile text-brand-600"></i>
    <h3 class="text-base font-semibold text-slate-900">Screen Name</h3>
    <span class="ml-auto text-xs bg-brand-100 text-brand-700 px-2 py-1 rounded">
      /route/path
    </span>
  </div>
  
  <!-- Content -->
  <div class="p-4">
    <p class="text-sm text-slate-600 mb-3">
      Description of the screen or feature
    </p>
    <div class="flex gap-2 text-xs">
      <span class="bg-slate-100 text-slate-600 px-2.5 py-1 rounded">Tag 1</span>
      <span class="bg-slate-100 text-slate-600 px-2.5 py-1 rounded">Tag 2</span>
    </div>
  </div>
</div>
```

**Classes key**:
- `.bg-slate-50 border-b`: Separated header
- `.ml-auto`: Push route badge to right
- `.bg-brand-100`: Light brand background for badge

---

### 11. Grid Layouts

**2-column grid**:
```html
<div class="grid grid-cols-2 gap-6">
  <!-- Items here, e.g., 2 cards side by side -->
</div>
```

**3-column grid**:
```html
<div class="grid grid-cols-3 gap-6">
  <!-- 3 items -->
</div>
```

**4-column grid** (for metadata):
```html
<div class="grid grid-cols-4 gap-8">
  <!-- 4 items -->
</div>
```

---

## Print Styles

Add to `<style>` in `<head>`:

```css
@media print {
  /* Page break before each major section */
  .page-break {
    page-break-before: always;
  }
  
  /* Preserve exact colors in print */
  body {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  /* Remove link styling in print */
  a {
    color: inherit;
    text-decoration: none;
  }
  
  /* Ensure images don't break across pages */
  img {
    page-break-inside: avoid;
  }
  
  /* Ensure tables don't break in odd places */
  table {
    page-break-inside: avoid;
  }
  
  /* Remove scroll behavior */
  html {
    scroll-behavior: auto !important;
  }
}
```

---

## Spacing Scale (Tailwind)

Use estas classes para manter consistência:

| Espaçamento | Valor | Uso |
|---|---|---|
| `gap-2` | 8px | Small inline gaps |
| `gap-3` | 12px | Normal icon + text gaps |
| `gap-4` | 16px | Section internal spacing |
| `gap-6` | 24px | Card/item spacing in grids |
| `gap-8` | 32px | Major section spacing |
| `mb-4` | 16px | Bottom margin after headings |
| `mb-6` | 24px | Bottom margin of section header |
| `mb-8` | 32px | Bottom margin of major sections |
| `px-4` | 16px | Horizontal padding in cells |
| `px-16` | 64px | Main section horizontal padding |
| `py-3` | 12px | Card header padding |
| `py-12` | 48px | Main section vertical padding |

---

## Tailwind Custom Config (inline)

Se precisar configurar cores customizadas via JavaScript:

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
```

---

## Accessibility

- Use semantic HTML: `<h1>`, `<h2>`, etc. para headings
- Alt text em imagens: `<img alt="descriptive text">`
- ARIA labels para ícones sem texto: `<i class="fa-..." aria-label="label"></i>`
- Contrast ratio: sempre >= 4.5:1 para body text
- Links deve ter `:hover` state visual claro

---

## Resumo Checklist

- [ ] Tailwind CDN loaded in `<head>`
- [ ] Font Awesome 6.5.0 loaded
- [ ] Google Fonts imported (Inter + JetBrains Mono)
- [ ] Print styles defined
- [ ] Cover page estruturada com metadata grid
- [ ] Section badges numerados com `.w-8 h-8 rounded-lg bg-brand-600`
- [ ] Tabelas com `.rounded-xl border border-slate-200` e headers em `.bg-slate-50`
- [ ] Code blocks em `.bg-slate-900 text-green-300`
- [ ] Callouts em amber/blue conforme tipo
- [ ] Sem emojis no conteúdo (apenas FA icons)
- [ ] Page breaks via `.page-break` classes
- [ ] Responsive: grids adaptam com `grid-cols-2`, `grid-cols-3`, etc.
