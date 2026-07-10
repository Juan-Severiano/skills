/**
 * Template para captura de telas reais de um app WEB via Playwright.
 *
 * Antes de rodar:
 *   1. cd para um diretório de scratchpad (nunca dentro do repo do projeto que você
 *      está documentando — screenshots e node_modules não pertencem lá).
 *   2. npm init -y && npm i playwright   (uma vez só).
 *   3. Copie este arquivo, ajuste BASE/credenciais/targets, rode com `node captureN.mjs`.
 *
 * Por que `channel: 'chrome'` e não o Chromium empacotado do Playwright: reaproveita
 * o Chrome já instalado na máquina, sem baixar ~300MB de binário extra. Se o usuário
 * não tiver Chrome instalado, remova o `channel` e rode `npx playwright install
 * chromium` uma vez antes — o script funciona igual, só troca o motor.
 *
 * Pré-requisito: o app precisa estar rodando contra dados REAIS — veja o SKILL.md,
 * passo 2, sobre como achar (ou criar) esse estado antes de capturar qualquer coisa.
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, 'manual-assets'); // ajuste se necessário
const BASE = 'http://localhost:3000'; // ajuste para a porta real do app
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Faz login. SEMPRE desloga antes de logar de novo — em praticamente todo framework
 * de auth por sessão/cookie (Rails, Django, Grails, Laravel, NextAuth...), visitar a
 * tela de login já autenticado redireciona silenciosamente para longe dela. Sem esse
 * passo, trocar de identidade no meio do mesmo script (ex.: admin → um usuário comum,
 * ou uma conta de outro papel/perfil) trava esperando um campo de login que nunca
 * aparece — e a mensagem de erro não deixa óbvio o motivo.
 *
 * Ajuste os seletores (`#username`, `#password`, `text=Entrar`) e as URLs de
 * logout/login para o app real — os nomes aqui são só um ponto de partida comum.
 */
async function login(page, user, pass) {
  await page.goto(`${BASE}/logout`, { waitUntil: 'networkidle' }).catch(() => {});
  await sleep(300);
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
  await page.fill('#username', user);
  await page.fill('#password', pass);
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {}),
    page.click('button[type=submit]'),
  ]);
  await sleep(500); // Playwright já auto-espera por elementos, mas dashboards com
                     // gráficos/AJAX assíncrono se beneficiam de um respiro extra.
}

/**
 * Captura uma URL. `fullPage: true` por padrão — mas troque para `false` (viewport
 * apenas) em qualquer tela com lista extensa/paginada sem limite visível (um
 * histórico ou "arquivados" com centenas de linhas, por exemplo): uma captura
 * fullPage nesse caso produz uma imagem de dezenas de milhares de pixels de altura,
 * inútil dentro do manual.
 */
async function shoot(page, name, url, { fullPage = true } = {}) {
  console.log(`Capturando ${name} -> ${url}`);
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  } catch (e) {
    console.log(`  ! goto falhou: ${e.message}`);
  }
  await sleep(1500);
  try {
    await page.screenshot({ path: join(OUT, `${name}.png`), fullPage });
    console.log(`  ✓ ${name}.png (${page.url()})`);
  } catch (e) {
    console.log(`  ! screenshot falhou: ${e.message}`);
  }
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2, // capturas nítidas (retina); reduza pra 1 se o arquivo ficar pesado demais
  });
  const page = await context.newPage();

  // ---- SESSÃO 1: papel/usuário principal ----
  await login(page, 'usuario@exemplo.com', 'senha-de-teste');

  const targets = [
    // ['nome-do-arquivo', 'url completa'],
    // Prefira URLs com um id real de registro (veja SKILL.md passo 2) em vez de
    // listas/telas vazias — nomes, valores e números reais tornam o manual concreto
    // em vez de genérico.
  ];
  for (const [name, url] of targets) await shoot(page, name, url);

  // ---- SESSÃO 2 (opcional): outro papel/perspectiva ----
  // Se a tela que falta exige um login que não existe ainda, veja no SKILL.md a
  // seção sobre "chegar a um estado real" — prefira sempre um mecanismo de seed/
  // fixture do próprio projeto a mutar dados manualmente.
  // await login(page, 'outro@exemplo.com', 'senha-de-teste');
  // for (const [name, url] of outrosTargets) await shoot(page, name, url);

  await browser.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
