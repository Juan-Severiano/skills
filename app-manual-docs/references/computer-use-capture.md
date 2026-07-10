# Capturando um app nativo/mobile via Computer Use

Use este caminho quando **não existe uma URL de navegador** para automatizar — um app
de desktop nativo (Mac/Windows), um app iOS rodando no Simulator, um app Android
rodando num emulador, ou qualquer outra interface que só existe como pixels na tela.
Se o app abre num navegador, use `capture-playwright.mjs` em vez disto — é
significativamente mais rápido e mais fácil de automatizar em lote.

## O que muda em relação à captura web

Não existe DOM para consultar, não existe seletor CSS, não existe "esperar a rede
ficar ociosa". Tudo é coordenada de pixel na última screenshot tirada. Isso muda a
mecânica de três formas:

1. **Toda ação de clique/scroll/arraste é relativa à screenshot mais recente** — não
   à tela atual "de verdade". Se você tirar uma screenshot, ela mudar de estado por
   conta própria (uma animação, um toast que aparece), e você clicar num ponto que
   fazia sentido na screenshot antiga, o clique erra o alvo. Tire uma screenshot nova
   sempre que suspeitar que algo mudou fora do seu controle.
2. **Não existe "verificação por DOM"** como no caminho web (ver SKILL.md, seção de
   verificação). A screenshot **é** a fonte da verdade — mas ela pode estar
   sub-amostrada e esconder texto pequeno. Use `zoom` liberalmente antes de decidir
   que uma captura está boa o bastante para descrever no manual: texto de botão,
   valores numéricos pequenos, badges de status — tudo isso vale a pena conferir de
   perto antes de escrever sobre ele com confiança.
3. **A janela/app precisa estar em primeiro plano e na tela certa** antes de cada
   captura. Numa configuração com múltiplos monitores, confira qual monitor a
   screenshot está mostrando (a própria ferramenta informa) e troque com
   `switch_display` se o app estiver em outro.

## Passo a passo

### 1. Pedir acesso

Antes de qualquer outra coisa, chame `request_access` com a lista de apps envolvidos
(o app que você vai documentar, e o Simulator/Android Studio se for o caso) e uma
razão de uma frase. O usuário aprova o conjunto todo de uma vez — se descobrir no meio
da tarefa que precisa de mais um app, chame de novo só para o que falta.

### 2. Chegar num estado com dados reais

Mesmo princípio do caminho web (SKILL.md, passo 2): um manual capturado contra um app
recém-instalado, sem dados, vira um documento cheio de telas vazias. Se o projeto tem
uma conta de demonstração, um dataset de seed, ou um jeito conhecido de popular dados
de teste, use-o antes de capturar qualquer coisa.

### 3. Abrir o simulador/emulador certo

- **iOS**: "Simulator" já é um app instalável e reconhecível por nome —
  `open_application("Simulator")` o traz à frente (ou o abre, se ainda não estiver
  rodando). Rodar o app a partir do Xcode ("▶ Run") também abre o Simulator sozinho
  e instala/inicia o app de teste automaticamente.
- **Android**: normalmente é mais fácil abrir o emulador a partir do Android Studio
  (`open_application("Android Studio")`, depois usar o AVD Manager pela própria
  interface) do que via linha de comando, já que o Computer Use não tem como rodar
  `emulator -avd <nome>` diretamente — isso é um comando de shell, não uma ação de
  tela. Se precisar desse passo, rode-o via Bash primeiro e só entre com Computer Use
  depois que a janela do emulador já estiver visível.
- **App nativo de desktop**: `open_application("Nome do App")` já resolve.

### 4. Capturar

Padrão básico para uma tela:

```
screenshot({ save_to_disk: true })   // âncora de coordenadas + salva o arquivo
```

Para fluxos previsíveis (clicar num campo, digitar, apertar Enter, tirar a screenshot
final), agrupe tudo num único `computer_batch` — cada ação individual custa uma
ida-e-volta de round-trip, e ações previsíveis não precisam de uma REPL passo a passo:

```json
[
  {"action": "left_click", "coordinate": [400, 220]},
  {"action": "type", "text": "exemplo@dominio.com"},
  {"action": "key", "text": "Tab"},
  {"action": "type", "text": "senha-de-teste"},
  {"action": "key", "text": "Return"},
  {"action": "screenshot"}
]
```

Lembre-se: **todas as coordenadas dentro do mesmo batch, incluindo as de um `zoom`,
se referem à screenshot de antes do batch começar** — nunca a uma screenshot ou zoom
que aconteceu no meio do próprio batch. Se uma ação no meio do batch muda o layout de
forma imprevisível, quebre em batches menores.

Só marque `save_to_disk: true` nas screenshots que você realmente pretende usar no
manual — screenshots tiradas só para conferir "o que está na tela agora" antes de
decidir o próximo clique não precisam poluir a pasta de capturas com arquivo
duplicado.

### 5. Conferir de perto antes de escrever

Depois de capturar, use `zoom` na região de qualquer texto pequeno, valor numérico ou
badge de status antes de transcrever esse conteúdo no manual — a screenshot de tela
cheia costuma vir sub-amostrada demais para ler com confiança números de 3-4 dígitos
ou labels pequenos.

### 6. Organizar os arquivos

As screenshots salvas por `save_to_disk` vão para o caminho retornado pela própria
ferramenta (normalmente algo dentro de um diretório temporário do sistema) — copie-as
para `manual-assets/` no seu scratchpad com o padrão de nome usado no restante do
projeto (`NN-descricao-curta.png`), do mesmo jeito que as capturas do caminho web.
A partir daqui, o resto do pipeline (compressão, HTML, preview) é idêntico ao
descrito no `SKILL.md` — a única diferença real está em como as imagens chegaram até
`manual-assets/`.
