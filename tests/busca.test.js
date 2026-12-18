import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizar, buscar } from '../js/busca.js';

const comandos = JSON.parse(readFileSync(new URL('../conteudo/comandos.json', import.meta.url)));
const nomes = (r) => r.map((c) => c.comando);

test('normalizar tira acentos e deixa minusculo', () => {
  assert.equal(normalizar('Sênha ÇÃO'), 'senha cao');
});

test('busca ignora maiusculas e acentos', () => {
  for (const termo of ['SENHA', 'senha', 'sênha']) {
    assert.ok(nomes(buscar(comandos, termo)).includes('john'), termo);
  }
});

test('todas as palavras do termo precisam casar', () => {
  const r = nomes(buscar(comandos, 'portas abertas'));
  assert.ok(r.includes('ss -tulpn'));
  assert.ok(!r.includes('ping'));
});

test('termo vazio ou so espacos devolve todos', () => {
  assert.equal(buscar(comandos, '').length, comandos.length);
  assert.equal(buscar(comandos, '   ').length, comandos.length);
});

test('cada comando tem os quatro campos preenchidos', () => {
  for (const c of comandos) {
    for (const campo of ['comando', 'descricao', 'exemplo', 'categoria']) {
      assert.ok(typeof c[campo] === 'string' && c[campo].length > 0, `${c.comando}.${campo}`);
    }
  }
});
