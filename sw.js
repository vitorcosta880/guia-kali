// Service worker: guarda os arquivos para o guia funcionar sem internet.
// Estratégia: tenta a rede primeiro (assim edições aparecem na hora) e usa o cache se estiver offline.
const VERSAO = 'guia-kali-v16';
const ARQUIVOS = [
  './',
  'index.html',
  'icone.svg',
  'css/estilo.css',
  'js/app.js',
  'js/progresso.js',
  'js/busca.js',
  'js/tarefas.js',
  'js/teste.js',
  'js/partes.js',
  'js/vendor/marked.esm.js',
  'conteudo/capitulos.json',
  'conteudo/comandos.json',
  'conteudo/aplicacoes.json',
  'conteudo/comofazer.json',
  'conteudo/testes.json',
  'conteudo/capitulos/o-que-e.md',
  'conteudo/capitulos/historia.md',
  'conteudo/capitulos/por-dentro.md',
  'conteudo/capitulos/edicoes.md',
  'conteudo/capitulos/etica.md',
  'conteudo/capitulos/instalar.md',
  'conteudo/capitulos/vm.md',
  'conteudo/capitulos/primeiros-passos.md',
  'conteudo/capitulos/terminal.md',
  'conteudo/capitulos/ferramentas.md',
  'conteudo/capitulos/laboratorio.md',
  'conteudo/capitulos/redes.md',
  'conteudo/capitulos/nmap.md',
  'conteudo/capitulos/enumeracao.md',
  'conteudo/capitulos/trafego.md',
  'conteudo/capitulos/web.md',
  'conteudo/capitulos/senhas.md',
  'conteudo/capitulos/metasploit.md',
  'conteudo/capitulos/escalacao.md',
  'conteudo/capitulos/relatorio.md',
  'conteudo/capitulos/receituario.md',
  'conteudo/capitulos/ex-recon.md',
  'conteudo/capitulos/ex-trafego.md',
  'conteudo/capitulos/ex-web.md',
  'conteudo/capitulos/ex-senhas.md',
  'conteudo/capitulos/ex-exploracao.md',
  'conteudo/capitulos/proximos.md',
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  ev.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(VERSAO).then((c) => c.put(req, copia));
        }
        return resp;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })),
  );
});
