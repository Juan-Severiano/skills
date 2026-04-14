# Tech Docs Skill

Gera documentação técnica, relatórios e planejamentos profissionais para qualquer projeto de software.

## Overview

Esta skill é um **motor de geração de documentação profissional** que produz:

- **Markdown files** — para versionamento em Git
- **HTML estilizado** — para visualização e export como PDF
- **Design consistente** — Tailwind CSS + Font Awesome + Google Fonts

Suporta **3 modos**:

1. **Documentação de Implementação** → README.md + docs/ + HTML
2. **Relatório de Projeto** → report.md + report.html
3. **Planejamento Técnico / Tech Spec** → spec.md + spec.html

## Arquivos

### SKILL.md (principal)
Contém as instruções completas para Claude usar a skill:
- Workflow: 5 passos (entender, explorar, gerar, converter, entregar)
- Especificações de cada modo de operação
- Design system detalhado (cores, tipografia, componentes)
- Exemplos de invocação

**Tamanho:** 20.7 KB | **Leitura estimada:** 30 min

### references/

#### design-system.md
Referência de design: paleta de cores, tipografia, 10 componentes prontos, spacing scale, print styles.

**Tamanho:** 13.7 KB | **Use quando:** Precisa entender ou customizar cores/tipografia

#### section-patterns.md
7 snippets HTML prontos para copiar-colar:
- Seção de Arquitetura
- Seção de Comunicação
- Seção de Managers/Módulos
- Seção de UI/Screens
- Stack Tecnológico
- Relatório (Report)
- Tech Spec

**Tamanho:** 24.9 KB | **Use quando:** Está gerando HTML e precisa de snippets específicos

#### html-template.md
Template HTML completo e minimal (<!DOCTYPE html> até </html>), pronto para copiar-colar como base.

**Tamanho:** 14.4 KB | **Use quando:** Está criando um novo HTML do zero

## Como Funciona

### Quando a skill é triggerada:

```
User: "Documenta o projeto aqui, gera README, docs e HTML"
                            ↓
         SKILL IDENTIFICAMODE (implementação, relatório, ou spec)
                            ↓
         EXPLORA projeto (estrutura, componentes, fluxos)
                            ↓
         GERA Markdown (.md files)
                            ↓
         GERA HTML (usando design-system.md + section-patterns.md)
                            ↓
         VALIDA (abre no browser, testa export para PDF)
                            ↓
         ENTREGA (arquivos prontos no diretório do projeto)
```

## Características

✅ **Profissional** — Design sério, moderno, sem emojis soltos  
✅ **Bilíngue** — Português ou English, conforme o pedido do usuário  
✅ **Flexível** — Funciona com QUALQUER linguagem/framework  
✅ **Print-first** — Otimizado para export como PDF  
✅ **Responsivo** — Adapta automaticamente para mobile  
✅ **Acessível** — Sem dependências externas além de CDNs públicas  
✅ **Componentes prontos** — 10+ componentes HTML + 7 snippets de seção  

## Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `brand-600` | `#2563eb` | Badges, links, CTAs |
| `brand-700` | `#1d4ed8` | Company name, code |
| `slate-900` | `#0f172a` | Headings, main text |
| `slate-600` | `#475569` | Body text |
| `amber-50/200` | amber | Warning callouts |
| `blue-50/200` | blue | Info callouts |

## Tipografia

| Elemento | Font | Tamanho | Peso |
|---|---|---|---|
| H1 (Cover) | Inter | 48px | 700 |
| H2 (Seção) | Inter | 24px | 700 |
| H3 | Inter | 16px | 600 |
| Body | Inter | 14px | 400 |
| Code | JetBrains Mono | 12px | 400-500 |

## Componentes Disponíveis

1. **Cover Page** — Full-viewport com company name, title, metadata grid
2. **Section Badge** — Numeração visual (1, 2, 3, etc.)
3. **Table of Contents** — Âncoras internas + dotted leader
4. **Tables** — API methods, métricas, comparações
5. **Code Blocks** — Dark (bg-slate-900, text-green-300) com syntax highlighting
6. **Code Inline** — 2 variantes: brand e neutral
7. **Callouts** — Warning (amber) e Info (blue)
8. **File Path Badges** — Inline com titles
9. **Feature Cards** — Header + content com ícones
10. **Grids** — 2, 3, 4 colunas

## Snippets de Seção

Prontos para copiar-colar (em section-patterns.md):

- Arquitetura (camadas, padrão, fluxo)
- Comunicação (protocolos, mensagens, comandos)
- Managers/Módulos (API pública, dependências)
- UI/Screens (telas, navegação)
- Stack Tecnológico (tech cards)
- Relatório (features, status, riscos)
- Tech Spec (proposta, alternativas, plano)

## Exemplo de Uso

### Documentação de Implementação

```
Input:
  User: "Documenta o projeto BitDogLab, gera README, docs/ e HTML profissional"

Output:
  README.md
  docs/
  ├── architecture.md
  ├── communication.md
  ├── managers.md
  ├── ui.md
  └── bitdoglab.html
```

### Relatório

```
Input:
  User: "Faz um relatório do projeto mostrando o que foi implementado e o que falta"

Output:
  bitdoglab-report.md
  bitdoglab-report.html
```

### Tech Spec

```
Input:
  User: "Escreve um tech spec para a feature de autenticação com JWT"

Output:
  authentication-spec.md
  authentication-spec.html
```

## Export para PDF

1. Abra o HTML gerado no Chrome/Safari
2. Pressione `Cmd+P` (Mac) ou `Ctrl+P` (Windows)
3. Escolha "Save as PDF"
4. Ative "Background graphics" para cores/ícones aparecerem
5. Clique "Save"

O PDF resultará com:
- Cores e ícones preservados
- Fonts corretas (Inter + JetBrains Mono)
- Page breaks entre seções
- Links internos funcionais

## Checklist antes de usar

- [ ] Font Awesome CDN presente (6.5.0)
- [ ] Google Fonts import (Inter + JetBrains Mono)
- [ ] Tailwind CDN ou config presente
- [ ] Cores brand customizadas no Tailwind
- [ ] Print styles definidas (`.page-break`, `-webkit-print-color-adjust: exact`)
- [ ] Nenhum emoji no conteúdo (apenas FA icons)
- [ ] Todos os links têm `href="#section-id"` corretos
- [ ] Metadata `<meta charset="UTF-8">` presente

## Troubleshooting

**Cores não aparecem no PDF?**
- Ative "Background graphics" ao imprimir

**Fonts aparecem diferentes?**
- Confirme que Google Fonts import está ANTES do Tailwind CDN no `<head>`

**Ícones não aparecem?**
- Verifique o link do Font Awesome CDN (deve ser https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css)

**Tailwind classes não funcionam?**
- O `<script src="https://cdn.tailwindcss.com"></script>` deve estar ANTES do `<style>` customizado

## Referências

- **Tailwind CSS:** https://tailwindcss.com/
- **Font Awesome:** https://fontawesome.com/
- **Google Fonts:** https://fonts.google.com/

## Versionamento

**Skill:** tech-docs v1.0.0  
**Última atualização:** Apr 14, 2026  
**Status:** Production-ready

---

**Pronto para usar!** A skill está integrada e aparecerá automaticamente quando o usuário pedir documentação.
