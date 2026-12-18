import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contarTarefas, textoProgresso } from '../js/tarefas.js';

test('conta tarefas marcadas e desmarcadas, ignora bullets comuns', () => {
  const md = '# T\n\n- [ ] instalar\n- comum\n- [x] trocar senha\n';
  assert.equal(contarTarefas(md), 2);
});

test('ignora tarefas dentro de bloco de codigo', () => {
  const md = '- [ ] real\n\n```markdown\n- [ ] exemplo\n```\n';
  assert.equal(contarTarefas(md), 1);
});

test('conta tarefas indentadas e com asterisco', () => {
  assert.equal(contarTarefas('  - [ ] a\n* [ ] b\n'), 2);
});

test('texto de progresso', () => {
  assert.equal(textoProgresso(3, 9), '3 de 9 tarefas');
  assert.equal(textoProgresso(1, 1), '1 de 1 tarefa');
  assert.equal(textoProgresso(0, 0), 'sem tarefas');
});
