import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { corrigir } from '../js/teste.js';

const q = (correta) => ({ pergunta: 'p', opcoes: ['a', 'b', 'c'], correta, explicacao: `porque ${correta}` });
const questoes = [q(0), q(2), q(1)];

test('todas certas pontua o total', () => {
  const r = corrigir(questoes, [0, 2, 1]);
  assert.deepEqual([r.completo, r.acertos, r.total], [true, 3, 3]);
  assert.ok(r.detalhes.every((d) => d.certa));
});

test('uma errada marca so ela como errada e traz a explicacao', () => {
  const r = corrigir(questoes, [0, 1, 1]);
  assert.equal(r.acertos, 2);
  assert.equal(r.detalhes[1].certa, false);
  assert.equal(r.detalhes[1].explicacao, 'porque 2');
});

test('questao em branco deixa incompleto e sem pontuar', () => {
  const r = corrigir(questoes, [0, null, 1]);
  assert.deepEqual([r.completo, r.acertos, r.total], [false, 0, 3]);
  assert.deepEqual(r.detalhes, []);
});

test('testes.json: cada questao tem 2+ opcoes e indice correto valido', () => {
  const testes = JSON.parse(readFileSync(new URL('../conteudo/testes.json', import.meta.url)));
  for (const [cap, lista] of Object.entries(testes)) {
    assert.ok(lista.length >= 3 && lista.length <= 5, cap);
    for (const x of lista) {
      assert.ok(x.opcoes.length >= 2 && x.correta >= 0 && x.correta < x.opcoes.length && x.explicacao, x.pergunta);
    }
  }
});
