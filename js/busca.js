// Busca na cola de comandos, sem diferenciar maiúsculas nem acentos.
export function normalizar(texto) {
  return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function buscar(comandos, termo) {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return comandos;
  return comandos.filter((c) => {
    const texto = normalizar([c.comando, c.descricao, c.exemplo, c.categoria].join(' '));
    return palavras.every((p) => texto.includes(p));
  });
}
