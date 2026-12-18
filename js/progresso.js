// Guarda quais tarefas de cada capítulo foram marcadas.
// Se o navegador bloquear o armazenamento, o progresso fica só em memória.
const CHAVE = 'guia-kali:progresso';

export function armazenamentoPadrao() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function criarProgresso(storage = armazenamentoPadrao()) {
  let memoria = {};

  function ler() {
    try {
      const bruto = storage?.getItem(CHAVE);
      if (bruto == null) return memoria;
      const dados = JSON.parse(bruto);
      return dados && typeof dados === 'object' && !Array.isArray(dados) ? dados : {};
    } catch {
      return memoria;
    }
  }

  function salvar(dados) {
    memoria = dados;
    try { storage?.setItem(CHAVE, JSON.stringify(dados)); } catch { /* fica em memória */ }
  }

  function lista(dados, cap) {
    return Array.isArray(dados[cap]) ? dados[cap] : [];
  }

  return {
    marcado(cap, idx) {
      return lista(ler(), cap).includes(idx);
    },
    alternar(cap, idx) {
      const dados = { ...ler() };
      const atual = lista(dados, cap);
      const ligado = !atual.includes(idx);
      dados[cap] = ligado ? [...atual, idx] : atual.filter((i) => i !== idx);
      salvar(dados);
      return ligado;
    },
    contar(cap) {
      return lista(ler(), cap).length;
    },
    limpar() {
      memoria = {};
      try { storage?.removeItem(CHAVE); } catch { /* nada a apagar */ }
    },
  };
}
