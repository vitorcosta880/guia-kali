import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buscar } from '../js/busca.js';

const apps = JSON.parse(readFileSync(new URL('../conteudo/aplicacoes.json', import.meta.url)));

test('aplicacoes.json: campos preenchidos e nomes unicos', () => {
  assert.ok(apps.length >= 60, `poucas aplicacoes: ${apps.length}`);
  const nomes = new Set();
  for (const a of apps) {
    for (const campo of ['nome', 'categoria', 'descricao', 'uso']) {
      assert.ok(typeof a[campo] === 'string' && a[campo].trim(), `${a.nome}: ${campo} vazio`);
    }
    assert.ok(!nomes.has(a.nome), `nome repetido: ${a.nome}`);
    nomes.add(a.nome);
  }
});

test('busca funciona no formato mapeado (comando/exemplo)', () => {
  const mapeados = apps.map((a) => ({ comando: a.nome, categoria: a.categoria, descricao: a.descricao, exemplo: a.uso }));
  assert.ok(buscar(mapeados, 'nmap').some((c) => c.comando === 'nmap'));
  assert.ok(buscar(mapeados, 'senha').length >= 3);
  assert.equal(buscar(mapeados, 'xyzinexistente').length, 0);
});
