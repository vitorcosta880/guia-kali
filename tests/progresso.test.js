import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarProgresso } from '../js/progresso.js';

function storageFalso(inicial = {}) {
  const dados = { ...inicial };
  return {
    getItem: (k) => (k in dados ? dados[k] : null),
    setItem: (k, v) => { dados[k] = String(v); },
    removeItem: (k) => { delete dados[k]; },
  };
}

test('alternar marca e depois desmarca uma tarefa', () => {
  const p = criarProgresso(storageFalso());
  assert.equal(p.alternar('vm', 0), true);
  assert.equal(p.marcado('vm', 0), true);
  assert.equal(p.alternar('vm', 0), false);
  assert.equal(p.marcado('vm', 0), false);
});

test('contar reflete as tarefas marcadas do capitulo', () => {
  const p = criarProgresso(storageFalso());
  p.alternar('vm', 0); p.alternar('vm', 3); p.alternar('etica', 1);
  assert.equal(p.contar('vm'), 2);
  assert.equal(p.contar('etica'), 1);
  assert.equal(p.contar('outro'), 0);
});

test('progresso persiste entre instancias com o mesmo storage', () => {
  const s = storageFalso();
  criarProgresso(s).alternar('vm', 2);
  assert.equal(criarProgresso(s).marcado('vm', 2), true);
});

test('storage com JSON corrompido volta a vazio sem erro', () => {
  const p = criarProgresso(storageFalso({ 'guia-kali:progresso': '{lixo' }));
  assert.equal(p.contar('vm'), 0);
  assert.equal(p.alternar('vm', 0), true);
});

test('limpar apaga todo o progresso', () => {
  const s = storageFalso();
  const p = criarProgresso(s);
  p.alternar('vm', 0);
  p.limpar();
  assert.equal(criarProgresso(s).contar('vm'), 0);
});

test('storage que lanca erro: progresso continua funcionando em memoria', () => {
  const quebrado = {
    getItem() { throw new Error('bloqueado'); },
    setItem() { throw new Error('bloqueado'); },
    removeItem() { throw new Error('bloqueado'); },
  };
  const p = criarProgresso(quebrado);
  assert.equal(p.alternar('vm', 0), true);
  assert.equal(p.marcado('vm', 0), true);
  assert.equal(p.contar('vm'), 1);
  p.limpar();
  assert.equal(p.contar('vm'), 0);
});

test('sem storage nenhum (null) usa memoria', () => {
  const p = criarProgresso(null);
  p.alternar('vm', 1);
  assert.equal(p.contar('vm'), 1);
});
