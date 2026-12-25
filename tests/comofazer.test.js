import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pb = JSON.parse(readFileSync(new URL('../conteudo/comofazer.json', import.meta.url)));

test('comofazer.json: estrutura valida e ids unicos', () => {
  assert.ok(pb.length >= 6, `poucos playbooks: ${pb.length}`);
  const ids = new Set();
  for (const p of pb) {
    for (const campo of ['id', 'titulo', 'objetivo']) {
      assert.ok(typeof p[campo] === 'string' && p[campo].trim(), `${p.id}: ${campo} vazio`);
    }
    assert.ok(!ids.has(p.id), `id repetido: ${p.id}`);
    ids.add(p.id);
    assert.ok(Array.isArray(p.passos) && p.passos.length >= 2, `${p.id}: poucos passos`);
    for (const passo of p.passos) {
      for (const campo of ['ferramenta', 'titulo', 'comando']) {
        assert.ok(typeof passo[campo] === 'string' && passo[campo].trim(), `${p.id}: passo sem ${campo}`);
      }
    }
  }
});
