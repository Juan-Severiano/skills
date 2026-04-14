# Section Patterns & Snippets

Snippets prontos para usar ao gerar diferentes tipos de seções no HTML.

---

## 1. Seção de Arquitetura

```html
<div id="architecture" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">1</div>
    <h2 class="text-2xl font-bold text-slate-900">Arquitetura</h2>
  </div>
  
  <!-- Padrão Arquitetural -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-3 flex items-center gap-2">
      <i class="fa-solid fa-sitemap text-brand-600"></i>
      Padrão Arquitetural
    </h3>
    <p class="text-slate-600 mb-4">
      [Descrição do padrão arquitetural usado, e.g., MVVM, MVC, Clean Architecture]
    </p>
    
    <!-- ASCII diagram or layer representation -->
    <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 overflow-x-auto">
      <pre class="text-xs font-mono text-slate-600"><code>[ASCII Diagram]
┌─────────────────────────────────────┐
│      Presentation Layer             │
├─────────────────────────────────────┤
│      Domain Layer (Business Logic)   │
├─────────────────────────────────────┤
│      Data Layer (Repositories)       │
└─────────────────────────────────────┘</code></pre>
    </div>
  </div>
  
  <!-- Camadas -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-layer-group text-brand-600"></i>
      Camadas
    </h3>
    
    <div class="space-y-4">
      <!-- Layer 1 -->
      <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
        <h4 class="font-semibold text-slate-900 mb-2">Presentation Layer</h4>
        <p class="text-sm text-slate-600">
          Responsible for: UI rendering, user interactions, view models, navigation
        </p>
      </div>
      
      <!-- Layer 2 -->
      <div class="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
        <h4 class="font-semibold text-slate-900 mb-2">Domain Layer</h4>
        <p class="text-sm text-slate-600">
          Responsible for: business logic, use cases, entities, business rules
        </p>
      </div>
      
      <!-- Layer 3 -->
      <div class="rounded-xl border border-purple-200 bg-purple-50 p-4">
        <h4 class="font-semibold text-slate-900 mb-2">Data Layer</h4>
        <p class="text-sm text-slate-600">
          Responsible for: API calls, database access, repositories, data persistence
        </p>
      </div>
    </div>
  </div>
  
  <!-- Fluxo de Dados -->
  <div>
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-arrow-right-arrow-left text-brand-600"></i>
      Fluxo de Dados
    </h3>
    <p class="text-slate-600 mb-4">
      [Descreva como os dados fluem pela aplicação em um caso de uso típico]
    </p>
    
    <!-- Example flow -->
    <div class="bg-slate-50 rounded-xl p-4 border border-slate-200">
      <div class="flex items-center gap-2 text-sm font-mono text-slate-600 flex-wrap">
        <span class="bg-white px-3 py-2 rounded border border-slate-200">User Action</span>
        <i class="fa-solid fa-arrow-right text-slate-400"></i>
        <span class="bg-white px-3 py-2 rounded border border-slate-200">ViewModel</span>
        <i class="fa-solid fa-arrow-right text-slate-400"></i>
        <span class="bg-white px-3 py-2 rounded border border-slate-200">UseCase</span>
        <i class="fa-solid fa-arrow-right text-slate-400"></i>
        <span class="bg-white px-3 py-2 rounded border border-slate-200">Repository</span>
        <i class="fa-solid fa-arrow-right text-slate-400"></i>
        <span class="bg-white px-3 py-2 rounded border border-slate-200">API/DB</span>
      </div>
    </div>
  </div>
</div>
```

---

## 2. Seção de Comunicação

```html
<div id="communication" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">2</div>
    <h2 class="text-2xl font-bold text-slate-900">Comunicação</h2>
  </div>
  
  <!-- Protocolos -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-network-wired text-brand-600"></i>
      Protocolos Suportados
    </h3>
    
    <div class="grid grid-cols-2 gap-4">
      <div class="rounded-xl border border-slate-200 p-4 bg-slate-50">
        <h4 class="font-semibold text-slate-900 text-sm mb-2">Protocol 1</h4>
        <p class="text-xs text-slate-600">[Description]</p>
      </div>
      <div class="rounded-xl border border-slate-200 p-4 bg-slate-50">
        <h4 class="font-semibold text-slate-900 text-sm mb-2">Protocol 2</h4>
        <p class="text-xs text-slate-600">[Description]</p>
      </div>
    </div>
  </div>
  
  <!-- Formato de Mensagens -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-envelope text-brand-600"></i>
      Formato de Mensagens
    </h3>
    
    <p class="text-slate-600 mb-4">[Descrição do formato]</p>
    
    <!-- JSON Example -->
    <pre class="bg-slate-900 text-green-300 text-xs rounded-xl p-5 overflow-x-auto mb-6">
<code><span class="text-slate-400">// Exemplo de payload</span>
{
  <span class="text-yellow-300">"type"</span>: <span class="text-green-300">"command"</span>,
  <span class="text-yellow-300">"action"</span>: <span class="text-green-300">"initialize"</span>,
  <span class="text-yellow-300">"params"</span>: {
    <span class="text-yellow-300">"baudRate"</span>: 115200,
    <span class="text-yellow-300">"timeout"</span>: 5000
  }
}</code></pre>
    
    <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
      <i class="fa-solid fa-circle-info text-blue-700 mt-0.5 flex-shrink-0"></i>
      <div>
        <strong class="text-blue-800 text-sm">Campos Obrigatórios:</strong>
        <p class="text-sm text-slate-700 mt-1">type, action. Params são opcionais.</p>
      </div>
    </div>
  </div>
  
  <!-- Comandos Disponíveis -->
  <div>
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-command text-brand-600"></i>
      Comandos Disponíveis
    </h3>
    
    <div class="overflow-x-auto rounded-xl border border-slate-200">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Comando</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Descrição</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Exemplo</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">INIT</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Initialize connection</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-500">{"action": "init"}</td>
          </tr>
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">SEND</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Send data</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-500">{"action": "send", "data": "..."}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

---

## 3. Seção de Managers/Módulos

```html
<div id="managers" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">3</div>
    <h2 class="text-2xl font-bold text-slate-900">Managers / Módulos</h2>
  </div>
  
  <!-- Manager 1 -->
  <div class="mb-12 pb-8 border-b border-slate-200">
    <h3 class="flex items-center gap-2 text-base font-semibold text-slate-900 mb-1">
      <i class="fa-solid fa-cube text-brand-600"></i>
      BoardManager
      <code class="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono ml-auto">
        src/managers/BoardManager.kt
      </code>
    </h3>
    
    <p class="text-sm text-slate-600 mb-4">
      Gerencia a comunicação com a placa embarcada, incluindo conexão, envio de comandos
      e recebimento de dados do hardware.
    </p>
    
    <!-- API Pública -->
    <h4 class="text-sm font-semibold text-slate-900 mb-3 mt-4">API Pública</h4>
    <div class="overflow-x-auto rounded-xl border border-slate-200">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Método</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Assinatura</th>
            <th class="px-4 py-2.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Descrição</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">connect</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun connect(port: String): Boolean</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Estabelece conexão com a placa</td>
          </tr>
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">sendCommand</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun sendCommand(cmd: String): String</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Envia um comando e retorna a resposta</td>
          </tr>
          <tr>
            <td class="px-4 py-2.5 font-mono text-xs text-brand-700">disconnect</td>
            <td class="px-4 py-2.5 font-mono text-xs text-slate-600">fun disconnect(): Unit</td>
            <td class="px-4 py-2.5 text-sm text-slate-600">Fecha a conexão com a placa</td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Exemplo de Uso -->
    <h4 class="text-sm font-semibold text-slate-900 mb-3 mt-4">Exemplo de Uso</h4>
    <pre class="bg-slate-900 text-green-300 text-xs rounded-xl p-5 overflow-x-auto">
<code>
<span class="text-slate-400">// Inicializar e conectar</span>
<span class="text-yellow-300">val</span> manager = BoardManager()
<span class="text-yellow-300">if</span> (manager.connect(<span class="text-green-300">"/dev/ttyUSB0"</span>)) {
  <span class="text-slate-400">// Enviar comando</span>
  <span class="text-yellow-300">val</span> response = manager.sendCommand(<span class="text-green-300">"GET_STATUS"</span>)
  println(response)
  
  <span class="text-slate-400">// Desconectar</span>
  manager.disconnect()
}</code></pre>
    
    <!-- Dependências -->
    <div class="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
      <p class="text-xs font-semibold text-slate-600 uppercase mb-2">Dependências Internas</p>
      <ul class="text-sm text-slate-600 space-y-1">
        <li>• <code class="bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded text-xs">SerialManager</code></li>
        <li>• <code class="bg-brand-50 text-brand-700 px-1.5 py-0.5 rounded text-xs">CommandParser</code></li>
      </ul>
    </div>
  </div>
  
  <!-- Manager 2 -->
  <div class="mb-12 pb-8 border-b border-slate-200">
    <h3 class="flex items-center gap-2 text-base font-semibold text-slate-900 mb-1">
      <i class="fa-solid fa-cube text-brand-600"></i>
      UIManager
      <code class="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono ml-auto">
        src/managers/UIManager.kt
      </code>
    </h3>
    
    <p class="text-sm text-slate-600 mb-4">
      [Descrição do UIManager]
    </p>
    
    <!-- ... similar structure ... -->
  </div>
</div>
```

---

## 4. Seção de UI/Screens

```html
<div id="ui" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">4</div>
    <h2 class="text-2xl font-bold text-slate-900">Interface de Usuário</h2>
  </div>
  
  <!-- Telas -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-mobile text-brand-600"></i>
      Telas
    </h3>
    
    <div class="space-y-6">
      <!-- Screen 1 -->
      <div class="rounded-xl border border-slate-200 overflow-hidden">
        <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
          <i class="fa-solid fa-house text-brand-600"></i>
          <h4 class="text-base font-semibold text-slate-900">Home Screen</h4>
          <span class="ml-auto text-xs bg-brand-100 text-brand-700 px-2 py-1 rounded font-mono">
            /home
          </span>
        </div>
        <div class="p-4">
          <p class="text-sm text-slate-600 mb-3">
            Tela principal da aplicação. Exibe status da conexão, últimos comandos enviados
            e opções para navegar para as demais funcionalidades.
          </p>
          
          <h5 class="text-xs font-semibold text-slate-600 uppercase mb-2">Componentes</h5>
          <ul class="text-sm text-slate-600 space-y-1 mb-3">
            <li>• <strong>Connection Status Badge:</strong> Indica se conectado ou desconectado</li>
            <li>• <strong>Command History:</strong> Lista dos últimos 10 comandos</li>
            <li>• <strong>Navigation Buttons:</strong> Botões para acessar outras telas</li>
          </ul>
          
          <h5 class="text-xs font-semibold text-slate-600 uppercase mb-2">Fluxo</h5>
          <ol class="text-sm text-slate-600 space-y-1">
            <li>1. Usuário abre a app → vê status de conexão</li>
            <li>2. Conecta à placa (se não estiver já conectado)</li>
            <li>3. Navega para outras telas via botões</li>
          </ol>
        </div>
      </div>
      
      <!-- Screen 2 -->
      <div class="rounded-xl border border-slate-200 overflow-hidden">
        <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
          <i class="fa-solid fa-terminal text-brand-600"></i>
          <h4 class="text-base font-semibold text-slate-900">REPL Screen</h4>
          <span class="ml-auto text-xs bg-brand-100 text-brand-700 px-2 py-1 rounded font-mono">
            /repl
          </span>
        </div>
        <div class="p-4">
          <p class="text-sm text-slate-600 mb-3">
            Tela de terminal REPL para interação avançada com a placa.
          </p>
          
          <h5 class="text-xs font-semibold text-slate-600 uppercase mb-2">Componentes</h5>
          <ul class="text-sm text-slate-600 space-y-1">
            <li>• <strong>Output Pane:</strong> Exibe respostas da placa</li>
            <li>• <strong>Input Field:</strong> Campo para digitar comandos</li>
            <li>• <strong>Send Button:</strong> Botão para enviar comando</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Navegação -->
  <div>
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-arrow-right text-brand-600"></i>
      Navegação
    </h3>
    
    <p class="text-slate-600 mb-4">
      A navegação entre telas segue este fluxo:
    </p>
    
    <div class="bg-slate-50 rounded-xl p-4 border border-slate-200 overflow-x-auto">
      <pre class="text-xs font-mono text-slate-600"><code>Home
  ├─ REPL Screen
  ├─ File Explorer
  ├─ Camera Screen
  └─ Settings
      └─ About</code></pre>
    </div>
  </div>
</div>
```

---

## 5. Stack Tecnológico (Feature Cards)

```html
<div id="stack" class="page-break px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-xs font-bold">5</div>
    <h2 class="text-2xl font-bold text-slate-900">Stack Tecnológico</h2>
  </div>
  
  <div class="grid grid-cols-3 gap-6 mb-12">
    <!-- Tech Card 1 -->
    <div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
        <i class="fa-brands fa-android text-orange-500"></i>
        <h3 class="text-base font-semibold text-slate-900">Frontend</h3>
      </div>
      <div class="p-4 space-y-2">
        <p class="text-sm text-slate-600">
          <strong>Framework:</strong> Android / Kotlin
        </p>
        <p class="text-sm text-slate-600">
          <strong>UI:</strong> Jetpack Compose
        </p>
        <p class="text-sm text-slate-600">
          <strong>Navigation:</strong> Compose Navigation
        </p>
      </div>
    </div>
    
    <!-- Tech Card 2 -->
    <div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
        <i class="fa-solid fa-microchip text-purple-600"></i>
        <h3 class="text-base font-semibold text-slate-900">Hardware</h3>
      </div>
      <div class="p-4 space-y-2">
        <p class="text-sm text-slate-600">
          <strong>Protocol:</strong> Serial (USB)
        </p>
        <p class="text-sm text-slate-600">
          <strong>Baud Rate:</strong> 115200 bps
        </p>
        <p class="text-sm text-slate-600">
          <strong>Format:</strong> JSON
        </p>
      </div>
    </div>
    
    <!-- Tech Card 3 -->
    <div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
        <i class="fa-solid fa-code text-indigo-600"></i>
        <h3 class="text-base font-semibold text-slate-900">Libs & Tools</h3>
      </div>
      <div class="p-4 space-y-2">
        <p class="text-sm text-slate-600">
          <strong>Networking:</strong> OkHttp, Retrofit
        </p>
        <p class="text-sm text-slate-600">
          <strong>Serialization:</strong> Moshi / Gson
        </p>
        <p class="text-sm text-slate-600">
          <strong>Testing:</strong> JUnit, Mockk
        </p>
      </div>
    </div>
  </div>
</div>
```

---

## 6. Relatório (Report) Structure

Para **relatórios de progresso**, use esta estrutura:

```html
<div id="report-status" class="px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <h2 class="text-2xl font-bold text-slate-900">Resumo Executivo</h2>
  </div>
  
  <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
    <p class="text-sm text-slate-700">
      O projeto está em fase de [status]. [X]% das features planejadas foram implementadas.
      Próximos passos: [próximas ações].
    </p>
  </div>
  
  <!-- Implemented Features -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-check text-green-600"></i>
      Features Implementadas
    </h3>
    
    <div class="space-y-2">
      <div class="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
        <span class="text-green-600 font-bold">✓</span>
        <div>
          <p class="text-sm font-semibold text-slate-900">Feature 1</p>
          <p class="text-xs text-slate-600">Brief description</p>
        </div>
      </div>
      
      <div class="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
        <span class="text-green-600 font-bold">✓</span>
        <div>
          <p class="text-sm font-semibold text-slate-900">Feature 2</p>
          <p class="text-xs text-slate-600">Brief description</p>
        </div>
      </div>
    </div>
  </div>
  
  <!-- In Progress Features -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-hammer text-amber-600"></i>
      Features em Progresso
    </h3>
    
    <div class="space-y-3">
      <div class="p-3 bg-slate-50 rounded-lg border-l-4 border-amber-500">
        <div class="flex justify-between items-start mb-1">
          <p class="text-sm font-semibold text-slate-900">Feature A</p>
          <span class="text-xs text-amber-700 font-semibold">65% Complete</span>
        </div>
        <p class="text-xs text-slate-600">Gargalo: [blocker description]</p>
      </div>
    </div>
  </div>
  
  <!-- Planned Features -->
  <div>
    <h3 class="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
      <i class="fa-solid fa-list text-slate-600"></i>
      Features Planejadas
    </h3>
    
    <div class="space-y-2">
      <div class="flex items-start gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
        <span class="text-slate-400 font-bold text-lg">□</span>
        <div class="flex-1">
          <p class="text-sm font-semibold text-slate-900">Feature X</p>
          <p class="text-xs text-slate-600">Prioridade: Alta | Estimativa: 2 semanas</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 7. Tech Spec Structure

Para **planejamentos técnicos**, use:

```html
<div id="spec-proposal" class="px-16 py-12">
  <div class="flex items-center gap-4 mb-8">
    <h2 class="text-2xl font-bold text-slate-900">Proposta de Solução</h2>
  </div>
  
  <p class="text-slate-600 mb-6">
    [Descrição clara e detalhada da solução proposta]
  </p>
  
  <!-- Casos de Uso -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4">Casos de Uso</h3>
    <ol class="space-y-2">
      <li class="flex gap-3">
        <span class="text-brand-600 font-bold flex-shrink-0">1.</span>
        <span class="text-sm text-slate-600">[Caso de uso 1]</span>
      </li>
      <li class="flex gap-3">
        <span class="text-brand-600 font-bold flex-shrink-0">2.</span>
        <span class="text-sm text-slate-600">[Caso de uso 2]</span>
      </li>
    </ol>
  </div>
  
  <!-- Alternativas -->
  <div class="mb-10">
    <h3 class="text-base font-semibold text-slate-900 mb-4">Alternativas Consideradas</h3>
    
    <div class="space-y-3">
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50">
        <h4 class="font-semibold text-slate-900 text-sm mb-2">Alternativa A</h4>
        <p class="text-xs text-slate-600 mb-2">
          [Descrição da alternativa]
        </p>
        <div class="flex gap-4 text-xs">
          <span class="text-green-700"><strong>Pros:</strong> [pontos positivos]</span>
          <span class="text-red-700"><strong>Cons:</strong> [pontos negativos]</span>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Plano de Implementação -->
  <div>
    <h3 class="text-base font-semibold text-slate-900 mb-4">Plano de Implementação</h3>
    
    <div class="space-y-4">
      <div class="p-4 rounded-xl border border-slate-200 bg-indigo-50">
        <h4 class="font-semibold text-slate-900 text-sm mb-3">Fase 1: Setup</h4>
        <ul class="space-y-1 text-xs text-slate-700">
          <li>• Task 1.1: [descrição, 1 dia]</li>
          <li>• Task 1.2: [descrição, 2 dias]</li>
        </ul>
      </div>
      
      <div class="p-4 rounded-xl border border-slate-200 bg-purple-50">
        <h4 class="font-semibold text-slate-900 text-sm mb-3">Fase 2: Implementation</h4>
        <ul class="space-y-1 text-xs text-slate-700">
          <li>• Task 2.1: [descrição, 5 dias]</li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

---

## Quick Reference: Icon Mapping

| Seção | Ícone FA |
|---|---|
| Architecture | `fa-sitemap`, `fa-layer-group` |
| Layers | `fa-layer-group` |
| Data Flow | `fa-arrow-right-arrow-left` |
| Communication | `fa-network-wired` |
| Protocols | `fa-network-wired`, `fa-message` |
| Managers | `fa-cube`, `fa-boxes` |
| UI/Screens | `fa-mobile`, `fa-window` |
| Home Screen | `fa-house` |
| REPL/Terminal | `fa-terminal` |
| File/Code | `fa-file`, `fa-code`, `fa-file-code` |
| Settings | `fa-gear` |
| Check/Done | `fa-check` |
| In Progress | `fa-hammer`, `fa-hourglass` |
| Planned | `fa-list`, `fa-square` |
| Warning | `fa-triangle-exclamation` |
| Info | `fa-circle-info` |
| Arrow | `fa-arrow-right` |
