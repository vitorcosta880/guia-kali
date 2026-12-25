// Verificação da interface no navegador. Uso: node tests/e2e/verificar.mjs
// Sobe um servidor estático na pasta do projeto e testa as rotas principais.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const raiz = fileURLToPath(new URL('../../', import.meta.url));
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.md': 'text/markdown', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const servidor = createServer(async (req, res) => {
  const caminho = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const dados = await readFile(join(raiz, caminho.endsWith('/') ? caminho + 'index.html' : caminho));
    res.writeHead(200, { 'content-type': tipos[extname(caminho)] || 'text/html' });
    res.end(dados);
  } catch { res.writeHead(404); res.end('404'); }
}).listen(0);
const base = `http://localhost:${servidor.address().port}/`;

const browser = await chromium.launch();
const ctx = await browser.newContext();
const page = await ctx.newPage();
const erros = [];
page.on('pageerror', (e) => erros.push(e.message));
page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));

async function etapa(nome, fn) {
  await fn();
  console.log('ok -', nome);
}

try {
  await etapa('aviso de ética aparece na primeira visita e some ao aceitar', async () => {
    await page.goto(base);
    await page.getByRole('button', { name: /entendi/i }).click();
    await page.reload();
    assert.equal(await page.getByRole('button', { name: /entendi/i }).count(), 0);
  });

  await etapa('início lista os 27 capítulos em 6 partes', async () => {
    await page.waitForSelector('.cartao-capitulo');
    assert.equal(await page.locator('.cartao-capitulo').count(), 27);
    assert.equal(await page.locator('.titulo-parte').count(), 6);
  });

  await etapa('capítulo renderiza markdown e tarefa marcada persiste', async () => {
    await page.goto(base + '#/capitulo/vm');
    await page.waitForSelector('article h1');
    const caixas = page.locator('article input[type=checkbox]');
    assert.equal(await caixas.count(), 5);
    await caixas.nth(1).check();
    await page.reload();
    await page.waitForSelector('article h1');
    assert.equal(await page.locator('article input[type=checkbox]').nth(1).isChecked(), true);
    assert.match(await page.locator('.progresso-texto').first().innerText(), /1 de 5 tarefas/);
  });

  await etapa('blocos de código têm botão copiar', async () => {
    assert.ok(await page.locator('article pre .botao-copiar').count() >= 1);
  });

  await etapa('início mostra o progresso do capítulo', async () => {
    await page.goto(base + '#/');
    await page.waitForSelector('.cartao-capitulo');
    assert.match(await page.locator('.cartao-capitulo', { hasText: 'máquina virtual' }).innerText(), /1 de 5 tarefas/);
  });

  await etapa('zerar progresso pede confirmação na própria página', async () => {
    await page.getByRole('button', { name: 'Zerar progresso' }).click();
    await page.getByRole('button', { name: /sim, apagar/i }).click();
    await page.waitForSelector('.cartao-capitulo');
    assert.match(await page.locator('.cartao-capitulo', { hasText: 'máquina virtual' }).innerText(), /0 de 5 tarefas/);
  });

  await etapa('busca de comandos filtra ao digitar', async () => {
    await page.goto(base + '#/comandos');
    await page.waitForSelector('.item-comando');
    const total = await page.locator('.item-comando').count();
    await page.getByRole('searchbox').fill('SENHA');
    const filtrado = await page.locator('.item-comando').count();
    assert.ok(filtrado > 0 && filtrado < total, `${filtrado} de ${total}`);
    await page.getByRole('searchbox').fill('xyzxyz');
    await page.getByText('Nenhum comando encontrado').waitFor();
  });

  await etapa('aba Aplicações lista e filtra ao digitar', async () => {
    await page.goto(base + '#/aplicacoes');
    await page.waitForSelector('.item-comando');
    const total = await page.locator('.item-comando').count();
    assert.ok(total >= 60, `poucas aplicações: ${total}`);
    await page.getByRole('searchbox').fill('wireless');
    const filtrado = await page.locator('.item-comando').count();
    assert.ok(filtrado > 0 && filtrado < total, `${filtrado} de ${total}`);
    await page.getByRole('searchbox').fill('xyzxyz');
    await page.getByText('Nenhuma aplicação encontrada').waitFor();
  });

  await etapa('aba Como fazer abre um playbook e mostra os passos', async () => {
    await page.goto(base + '#/como-fazer');
    await page.waitForSelector('.playbook');
    const total = await page.locator('.playbook').count();
    assert.ok(total >= 6, `poucos playbooks: ${total}`);
    const primeiro = page.locator('.playbook').first();
    assert.ok(await primeiro.locator('.passo').count() >= 2);
    assert.equal(await primeiro.locator('.passo').first().isVisible(), false);
    await primeiro.locator('summary').click();
    assert.equal(await primeiro.locator('.passo').first().isVisible(), true);
    assert.ok(await primeiro.locator('.passo .botao-copiar').count() >= 2);
  });

  await etapa('teste exige todas as respostas e depois mostra a nota', async () => {
    await page.goto(base + '#/teste/vm');
    await page.waitForSelector('.questao');
    await page.getByRole('button', { name: /corrigir/i }).click();
    await page.getByText(/faltam? responder/i).waitFor();
    const questoes = page.locator('.questao');
    for (let i = 0; i < await questoes.count(); i++) await questoes.nth(i).locator('input[type=radio]').first().check();
    await page.getByRole('button', { name: /corrigir/i }).click();
    await page.getByText(/acertou \d+ de 3/i).waitFor();
  });

  await etapa('rota inválida mostra capítulo não encontrado', async () => {
    await page.goto(base + '#/capitulo/nao-existe');
    await page.getByText('Capítulo não encontrado').waitFor();
    await page.getByRole('link', { name: /voltar ao início/i }).waitFor();
  });

  if (process.argv.includes('--offline')) {
    await etapa('funciona offline depois da primeira visita', async () => {
      await page.goto(base);
      await page.evaluate(() => Promise.race([navigator.serviceWorker.ready, new Promise((_, n) => setTimeout(() => n(new Error('service worker não registrado')), 5000))]));
      await page.reload();
      await ctx.setOffline(true);
      await page.goto(base + '#/capitulo/terminal');
      await page.waitForSelector('article h1');
      await ctx.setOffline(false);
    });
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(base + '#/');
  await page.waitForSelector('.cartao-capitulo');
  if (process.env.PRINT) await page.screenshot({ path: process.env.PRINT });

  assert.deepEqual(erros.filter((e) => !/Failed to load resource/.test(e) || !e.includes('404')), []);
  console.log('TUDO OK');
} catch (e) {
  console.error('FALHOU:', e.message, erros);
  process.exitCode = 1;
} finally {
  await browser.close();
  servidor.close();
}
