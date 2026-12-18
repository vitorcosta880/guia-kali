// Conta as tarefas "- [ ]" de um capítulo em Markdown.
export function contarTarefas(markdown) {
  let dentroDeCodigo = false;
  let total = 0;
  for (const linha of String(markdown).split('\n')) {
    if (/^\s*(```|~~~)/.test(linha)) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (!dentroDeCodigo && /^\s*[-*+]\s+\[[ xX]\]\s/.test(linha)) total++;
  }
  return total;
}

export function textoProgresso(feitas, total) {
  if (!total) return 'sem tarefas';
  return `${feitas} de ${total} ${total === 1 ? 'tarefa' : 'tarefas'}`;
}
