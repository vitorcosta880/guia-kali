// Corrige um miniteste. Exige todas as questões respondidas.
export function corrigir(questoes, respostas) {
  const total = questoes.length;
  const completo = questoes.every((_, i) => Number.isInteger(respostas[i]));
  if (!completo) return { completo: false, acertos: 0, total, detalhes: [] };
  const detalhes = questoes.map((q, i) => ({ certa: respostas[i] === q.correta, explicacao: q.explicacao }));
  return { completo: true, acertos: detalhes.filter((d) => d.certa).length, total, detalhes };
}
