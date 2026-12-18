import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const sw = readFileSync(new URL('sw.js', raiz), 'utf8');
const lista = JSON.parse(sw.match(/const ARQUIVOS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"').replace(/,\s*\]/, ']'));

test('todo arquivo do cache offline existe', () => {
  for (const arq of lista) {
    if (arq === './') continue;
    assert.ok(existsSync(new URL(arq, raiz)), arq);
  }
});

test('todos os capitulos estao no cache offline', () => {
  for (const md of readdirSync(new URL('conteudo/capitulos/', raiz))) {
    assert.ok(lista.includes(`conteudo/capitulos/${md}`), md);
  }
});
