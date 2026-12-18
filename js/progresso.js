// Guarda quais tarefas de cada capítulo foram marcadas.
const CHAVE = 'guia-kali:progresso';

export function criarProgresso(storage = globalThis.localStorage) {
  function ler() {
    try {
      const dados = JSON.parse(storage.getItem(CHAVE) || '{}');
      return dados && typeof dados === 'object' && !Array.isArray(dados) ? dados : {};
    } catch {
      return {};
    }
  }

  function salvar(dados) {
    storage.setItem(CHAVE, JSON.stringify(dados));
  }

  function lista(dados, cap) {
    return Array.isArray(dados[cap]) ? dados[cap] : [];
  }

  return {
    marcado(cap, idx) {
      return lista(ler(), cap).includes(idx);
    },
    alternar(cap, idx) {
      const dados = ler();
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
      storage.removeItem(CHAVE);
    },
  };
}
