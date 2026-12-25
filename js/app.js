// Roteamento por hash e renderização das telas do guia.
import { marked } from './vendor/marked.esm.js';
import { criarProgresso, armazenamentoPadrao } from './progresso.js';
import { buscar } from './busca.js';
import { contarTarefas, textoProgresso } from './tarefas.js';
import { corrigir } from './teste.js';
import { agruparPorParte } from './partes.js';

const app = document.getElementById('app');
const progresso = criarProgresso();
const CHAVE_AVISO = 'guia-kali:aviso';
const cache = new Map();

async function carregar(caminho, tipo = 'json') {
  if (!cache.has(caminho)) {
    cache.set(caminho, fetch(caminho).then((r) => {
      if (!r.ok) throw new Error(`Não foi possível carregar ${caminho}`);
      return tipo === 'json' ? r.json() : r.text();
    }).catch((e) => { cache.delete(caminho); throw e; }));
  }
  return cache.get(caminho);
}
const capitulos = () => carregar('conteudo/capitulos.json');
const textoCapitulo = (c) => carregar(`conteudo/capitulos/${c.arquivo}`, 'text');

function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function barra(feitas, total) {
  const pct = total ? Math.round((feitas / total) * 100) : 0;
  return `<div class="linha-progresso"><div class="barra" aria-hidden="true"><span style="width:${pct}%"></span></div>
    <span class="progresso-texto">${textoProgresso(feitas, total)}</span></div>`;
}

function botaoCopiar(texto) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'botao pequeno botao-copiar';
  b.textContent = 'copiar';
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(texto);
      b.textContent = 'copiado!';
    } catch {
      b.textContent = 'erro ao copiar';
    }
    setTimeout(() => { b.textContent = 'copiar'; }, 1500);
  });
  return b;
}

function naoEncontrado(titulo) {
  app.innerHTML = `<h1>${escapar(titulo)}</h1><p>Confira o endereço ou escolha um capítulo na lista.</p>
    <p><a class="botao" href="#/">Voltar ao início</a></p>`;
}

async function telaInicio() {
  const lista = await capitulos();
  const textos = await Promise.all(lista.map(textoCapitulo));
  const textoDe = new Map(lista.map((c, i) => [c.id, textos[i]]));
  const cartao = (c) => {
    const total = contarTarefas(textoDe.get(c.id));
    const feitas = Math.min(progresso.contar(c.id), total);
    const fim = total > 0 && feitas === total ? ' concluido' : '';
    return `<li class="cartao-capitulo${fim}"><a href="#/capitulo/${c.id}">
      <span class="numero">${String(c.numero).padStart(2, '0')}</span>
      <h2>${escapar(c.titulo)}</h2>${barra(feitas, total)}</a></li>`;
  };
  const rotuloParte = (parte) => {
    const corte = parte.indexOf('·');
    if (corte < 0) return escapar(parte);
    const num = parte.slice(0, corte).trim();
    const nome = parte.slice(corte + 1).trim();
    return `<span class="parte-num">${escapar(num)}</span><span class="parte-nome">${escapar(nome)}</span>`;
  };
  const itens = agruparPorParte(lista).map((g) => `<section class="parte"><h2 class="titulo-parte">${rotuloParte(g.parte)}</h2>
    <ol class="lista-capitulos">${g.capitulos.map(cartao).join('')}</ol></section>`).join('');
  app.innerHTML = `<section class="hero">
      <div class="janela" role="img" aria-label="Terminal do Kali Linux com o guia iniciando">
        <div class="janela-barra"><span class="ponto"></span><span class="ponto"></span><span class="ponto"></span><span class="janela-titulo">kali@guia: ~</span></div>
        <div class="janela-corpo">
          <p class="linha-prompt"><span class="user">kali@guia</span>:<span class="caminho">~</span>$ <span class="cmd">./iniciar-guia.sh</span></p>
          <h1>Guia de Kali Linux</h1>
          <p class="saida">Do zero ao laboratório: o que é o Kali, como ele surgiu, como instalar, comandos essenciais e onde praticar com segurança.</p>
          <p class="saida">Marque as tarefas de cada capítulo e acompanhe seu progresso.</p>
          <p class="linha-prompt"><span class="user">kali@guia</span>:<span class="caminho">~</span>$ <span class="cursor" aria-hidden="true"></span></p>
        </div>
      </div>
    </section>
    ${itens}
    <div class="acoes-inicio" id="acoes-inicio"><button type="button" class="botao discreto" id="zerar">Zerar progresso</button></div>`;
  document.getElementById('zerar').addEventListener('click', () => {
    const caixa = document.getElementById('acoes-inicio');
    caixa.innerHTML = `<span class="progresso-texto">Apagar o progresso de todos os capítulos?</span>
      <button type="button" class="botao discreto" id="cancelar-zerar">Cancelar</button>
      <button type="button" class="botao principal" id="confirmar-zerar">Sim, apagar</button>`;
    document.getElementById('cancelar-zerar').addEventListener('click', telaInicio);
    document.getElementById('confirmar-zerar').addEventListener('click', () => { progresso.limpar(); telaInicio(); });
  });
}

async function telaCapitulo(id) {
  const lista = await capitulos();
  const i = lista.findIndex((c) => c.id === id);
  if (i < 0) return naoEncontrado('Capítulo não encontrado');
  const cap = lista[i];
  const [md, testes] = await Promise.all([textoCapitulo(cap), carregar('conteudo/testes.json')]);
  const total = contarTarefas(md);
  const anterior = lista[i - 1];
  const proximo = lista[i + 1];

  app.innerHTML = `<div class="cabecalho-capitulo"><span>Capítulo ${i + 1} de ${lista.length}</span>
      <span id="progresso-capitulo"></span></div>
    <article>${marked.parse(md)}</article>
    ${testes[id] ? `<p><a class="botao principal" href="#/teste/${id}">Fazer o teste do capítulo</a></p>` : ''}
    <nav class="navegacao-capitulos" aria-label="Capítulos">
      <span>${anterior ? `<a href="#/capitulo/${anterior.id}">← ${escapar(anterior.titulo)}</a>` : ''}</span>
      <span>${proximo ? `<a href="#/capitulo/${proximo.id}">${escapar(proximo.titulo)} →</a>` : ''}</span>
    </nav>`;

  const artigo = app.querySelector('article');
  const atualizar = () => {
    app.querySelector('#progresso-capitulo').innerHTML = barra(Math.min(progresso.contar(id), total), total);
  };
  artigo.querySelectorAll('input[type=checkbox]').forEach((caixa, idx) => {
    caixa.disabled = false;
    caixa.checked = progresso.marcado(id, idx);
    caixa.setAttribute('aria-label', caixa.parentElement.textContent.trim());
    caixa.addEventListener('change', () => { caixa.checked = progresso.alternar(id, idx); atualizar(); });
  });
  artigo.querySelectorAll('pre').forEach((pre) => {
    const codigo = pre.querySelector('code');
    pre.append(botaoCopiar((codigo || pre).textContent.replace(/\n$/, '')));
  });
  artigo.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
  atualizar();
}

async function telaComandos() {
  const comandos = await carregar('conteudo/comandos.json');
  app.innerHTML = `<h1>Comandos</h1>
    <p class="progresso-texto">Busque pelo nome, pela descrição ou pela categoria. Ex.: "senha", "portas", "web".</p>
    <input type="search" class="campo-busca" placeholder="buscar comando…" aria-label="Buscar comando" autocomplete="off">
    <ul class="lista-comandos"></ul>`;
  const campo = app.querySelector('.campo-busca');
  const ul = app.querySelector('.lista-comandos');
  const desenhar = () => {
    const achados = buscar(comandos, campo.value);
    ul.replaceChildren();
    if (achados.length === 0) {
      ul.innerHTML = '<li class="vazio">Nenhum comando encontrado.</li>';
      return;
    }
    for (const c of achados) {
      const li = document.createElement('li');
      li.className = 'item-comando';
      li.innerHTML = `<header><code class="nome">${escapar(c.comando)}</code><span class="categoria">${escapar(c.categoria)}</span></header>
        <p>${escapar(c.descricao)}</p><div class="exemplo"><code>${escapar(c.exemplo)}</code></div>`;
      li.querySelector('.exemplo').append(botaoCopiar(c.exemplo));
      ul.append(li);
    }
  };
  campo.addEventListener('input', desenhar);
  desenhar();
  campo.focus();
}

async function telaAplicacoes() {
  const brutos = await carregar('conteudo/aplicacoes.json');
  const apps = brutos.map((a) => ({ comando: a.nome, categoria: a.categoria, descricao: a.descricao, exemplo: a.uso }));
  app.innerHTML = `<h1>Aplicações do Kali</h1>
    <p class="progresso-texto">As principais ferramentas por categoria, com um exemplo de uso. Busque pelo nome, pela categoria ou pelo que ela faz. Ex.: "wireless", "senha", "forense".</p>
    <input type="search" class="campo-busca" placeholder="buscar aplicação…" aria-label="Buscar aplicação" autocomplete="off">
    <p class="contagem-apps" aria-live="polite"></p>
    <div class="grupos-apps"></div>`;
  const campo = app.querySelector('.campo-busca');
  const area = app.querySelector('.grupos-apps');
  const contagem = app.querySelector('.contagem-apps');
  const ordemCategorias = [...new Set(apps.map((a) => a.categoria))];
  const cartao = (c) => {
    const li = document.createElement('li');
    li.className = 'item-comando';
    li.innerHTML = `<header><code class="nome">${escapar(c.comando)}</code></header>
      <p>${escapar(c.descricao)}</p><div class="exemplo"><code>${escapar(c.exemplo)}</code></div>`;
    li.querySelector('.exemplo').append(botaoCopiar(c.exemplo));
    return li;
  };
  const desenhar = () => {
    const achados = buscar(apps, campo.value);
    area.replaceChildren();
    contagem.textContent = `${achados.length} de ${apps.length} aplicações`;
    if (achados.length === 0) {
      area.innerHTML = '<p class="vazio">Nenhuma aplicação encontrada.</p>';
      return;
    }
    for (const cat of ordemCategorias) {
      const doGrupo = achados.filter((c) => c.categoria === cat);
      if (doGrupo.length === 0) continue;
      const sec = document.createElement('section');
      sec.className = 'grupo-apps';
      sec.innerHTML = `<h2 class="titulo-grupo">${escapar(cat)} <span class="conta-grupo">${doGrupo.length}</span></h2>`;
      const ul = document.createElement('ul');
      ul.className = 'lista-comandos';
      for (const c of doGrupo) ul.append(cartao(c));
      sec.append(ul);
      area.append(sec);
    }
  };
  campo.addEventListener('input', desenhar);
  desenhar();
  campo.focus();
}

async function telaComoFazer() {
  const playbooks = await carregar('conteudo/comofazer.json');
  app.innerHTML = `<h1>Como fazer</h1>
    <p class="progresso-texto">Objetivos práticos em passos, dizendo qual ferramenta usar em cada etapa. Clique em um para abrir.</p>
    <div class="lista-playbooks"></div>`;
  const area = app.querySelector('.lista-playbooks');
  for (const pb of playbooks) {
    const det = document.createElement('details');
    det.className = 'playbook';
    const passos = pb.passos.map((p) => `<li class="passo">
        <div class="passo-topo"><span class="passo-titulo">${escapar(p.titulo)}</span><span class="categoria">${escapar(p.ferramenta)}</span></div>
        <div class="exemplo"><code>${escapar(p.comando)}</code></div>
        ${p.nota ? `<p class="passo-nota">${escapar(p.nota)}</p>` : ''}
      </li>`).join('');
    det.innerHTML = `<summary><span class="pb-titulo">${escapar(pb.titulo)}</span><span class="pb-objetivo">${escapar(pb.objetivo)}</span></summary>
      ${pb.aviso ? `<p class="pb-aviso">⚠️ ${escapar(pb.aviso)}</p>` : ''}
      <ol class="passos">${passos}</ol>`;
    det.querySelectorAll('.passo .exemplo').forEach((div, i) => div.append(botaoCopiar(pb.passos[i].comando)));
    area.append(det);
  }
}

async function telaTeste(id) {
  const [lista, testes] = await Promise.all([capitulos(), carregar('conteudo/testes.json')]);
  const cap = lista.find((c) => c.id === id);
  const questoes = testes[id];
  if (!cap || !questoes) return naoEncontrado('Teste não encontrado');

  app.innerHTML = `<p class="progresso-texto"><a href="#/capitulo/${id}">← ${escapar(cap.titulo)}</a></p>
    <h1>Teste: ${escapar(cap.titulo)}</h1>
    <form novalidate>${questoes.map((q, qi) => `<fieldset class="questao"><legend>${qi + 1}. ${escapar(q.pergunta)}</legend>
      ${q.opcoes.map((o, oi) => `<label><input type="radio" name="q${qi}" value="${oi}"> <span>${escapar(o)}</span></label>`).join('')}
      <p class="explicacao" hidden></p></fieldset>`).join('')}
      <button type="submit" class="botao principal">Corrigir</button>
      <p class="aviso-form" role="alert" hidden></p>
      <p class="resultado" role="status" hidden></p></form>`;

  const form = app.querySelector('form');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const respostas = questoes.map((_, qi) => {
      const marcada = form.querySelector(`input[name=q${qi}]:checked`);
      return marcada ? Number(marcada.value) : null;
    });
    const r = corrigir(questoes, respostas);
    const aviso = form.querySelector('.aviso-form');
    const resultado = form.querySelector('.resultado');
    const fieldsets = form.querySelectorAll('.questao');
    if (!r.completo) {
      const faltam = [];
      respostas.forEach((resp, qi) => {
        const falta = resp === null;
        fieldsets[qi].classList.toggle('falta', falta);
        if (falta) faltam.push(qi + 1);
      });
      aviso.textContent = faltam.length === 1
        ? `Falta responder a pergunta ${faltam[0]}.`
        : `Faltam responder as perguntas ${faltam.join(', ')}.`;
      aviso.hidden = false;
      fieldsets[faltam[0] - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    fieldsets.forEach((fs) => fs.classList.remove('falta'));
    aviso.hidden = true;
    form.querySelectorAll('.questao').forEach((fs, qi) => {
      const d = r.detalhes[qi];
      fs.classList.toggle('certa', d.certa);
      fs.classList.toggle('errada', !d.certa);
      const ex = fs.querySelector('.explicacao');
      ex.textContent = `${d.certa ? 'Certo.' : `Errado. Resposta: ${questoes[qi].opcoes[questoes[qi].correta]}.`} ${d.explicacao}`;
      ex.hidden = false;
    });
    resultado.textContent = `Você acertou ${r.acertos} de ${r.total}.`;
    resultado.hidden = false;
  });
}

const armazenamento = armazenamentoPadrao();
function lerAviso() {
  try { return armazenamento?.getItem(CHAVE_AVISO); } catch { return null; }
}
function gravarAviso() {
  try { armazenamento?.setItem(CHAVE_AVISO, 'aceito'); } catch { /* aparece de novo na próxima visita */ }
}

function mostrarAviso() {
  if (lerAviso() === 'aceito') return;
  const fundo = document.createElement('div');
  fundo.className = 'fundo-modal';
  fundo.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="titulo-aviso">
    <h2 id="titulo-aviso">Antes de começar</h2>
    <p>As ferramentas deste guia só podem ser usadas em sistemas seus ou com autorização por escrito do dono.</p>
    <ul><li>Invadir dispositivo alheio é crime no Brasil (Código Penal, art. 154-A).</li>
      <li>Pratique em laboratório próprio ou em plataformas feitas para isso.</li></ul>
    <button type="button" class="botao principal">Entendi e concordo</button></div>`;
  document.body.append(fundo);
  const botao = fundo.querySelector('button');
  botao.focus();
  botao.addEventListener('click', () => { gravarAviso(); fundo.remove(); });
}

async function rotear() {
  const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [rota, id] = partes;
  document.querySelectorAll('.topo nav a').forEach((a) => {
    a.classList.toggle('ativo', a.dataset.rota === (['comandos', 'aplicacoes', 'como-fazer'].includes(rota) ? rota : 'inicio'));
  });
  try {
    if (!rota) await telaInicio();
    else if (rota === 'capitulo') await telaCapitulo(id);
    else if (rota === 'comandos') await telaComandos();
    else if (rota === 'aplicacoes') await telaAplicacoes();
    else if (rota === 'como-fazer') await telaComoFazer();
    else if (rota === 'teste') await telaTeste(id);
    else naoEncontrado('Página não encontrada');
    const titulo = app.querySelector('h1');
    document.title = titulo && rota ? `${titulo.textContent} · Guia Kali Linux` : 'Guia Kali Linux';
  } catch (e) {
    app.innerHTML = `<h1>Algo deu errado</h1><p>${escapar(e.message)}</p>
      <p>Se você abriu o arquivo direto (file://), use a extensão Live Server do VS Code. Veja o README.</p>`;
  }
  window.scrollTo(0, 0);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

window.addEventListener('hashchange', rotear);
mostrarAviso();
rotear();
