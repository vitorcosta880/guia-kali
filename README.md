# Guia Kali Linux

**Acesse online:** https://vitorcosta880.github.io/guia-kali/

Guia de estudo de Kali Linux em português, que roda no navegador e funciona offline.

- Capítulos em Markdown com tarefas que você marca (o progresso fica salvo no navegador)
- Cola de comandos com busca e botão de copiar
- Minitestes no fim de cada capítulo
- Aviso de ética na primeira visita

> Use as ferramentas apenas em sistemas seus ou com autorização por escrito do dono.

## Abrir no VS Code

1. Abra a pasta do projeto no VS Code (**Arquivo → Abrir Pasta**).
2. Instale a extensão **Live Server** (autor: Ritwick Dey).
3. Abra o `index.html` e clique em **Go Live**, no canto inferior direito.
4. O guia abre no navegador e recarrega sozinho quando você salva um arquivo.

Abrir o `index.html` com dois cliques (endereço `file://`) não funciona: o navegador bloqueia a leitura dos capítulos. Use o Live Server.

## Escrever um capítulo novo

1. Crie `conteudo/capitulos/meu-capitulo.md`. Comece com `# Título` e use `- [ ] tarefa` para as tarefas.
2. Adicione uma linha em `conteudo/capitulos.json`:
   ```json
   {"id": "meu-capitulo", "titulo": "Meu capítulo", "arquivo": "meu-capitulo.md"}
   ```
3. (Opcional) Adicione de 3 a 5 perguntas em `conteudo/testes.json`, usando o mesmo `id`.
4. Adicione `conteudo/capitulos/meu-capitulo.md` à lista `ARQUIVOS` em `sw.js`.
5. Rode os testes (abaixo). Eles avisam se algo ficou faltando.

Comandos da cola ficam em `conteudo/comandos.json`.

## Testes

Precisa do [Node.js](https://nodejs.org/) 18 ou mais recente.

```bash
npm test
```

O teste no navegador usa o Playwright (`npm install --save-dev playwright` e `npx playwright install chromium`):

```bash
npm run test:navegador
```

## Publicar no GitHub Pages

1. Envie o projeto para um repositório no GitHub.
2. No repositório: **Settings → Pages → Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o guia fica em `https://<seu-usuario>.github.io/<repositorio>/`.

Depois de mudar arquivos, aumente a `VERSAO` em `sw.js` (ex.: `guia-kali-v2`) para os leitores receberem a versão nova.

## Estrutura

```
index.html            página única
css/estilo.css        visual (tema escuro)
js/app.js             telas e navegação
js/progresso.js       tarefas marcadas (localStorage)
js/busca.js           busca de comandos
js/tarefas.js         contagem de tarefas
js/teste.js           correção dos minitestes
js/vendor/            biblioteca marked (Markdown → HTML), licença MIT
conteudo/             capítulos, comandos e perguntas
sw.js                 modo offline
tests/                testes
```
