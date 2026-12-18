# Guia Kali — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site estático offline para estudar Kali Linux: capítulos em Markdown, tarefas com progresso, cola de comandos pesquisável e minitestes.

**Architecture:** HTML/CSS/JS puro com módulos ES, sem build. Lógica pura (progresso, busca, tarefas, testes) em módulos testáveis com `node --test`; `js/app.js` faz roteamento por hash e renderização. Conteúdo em `conteudo/`.

**Tech Stack:** JavaScript (ES modules), `marked` vendorizado em `js/vendor/marked.esm.js`, service worker, Node ≥ 18 só para testes.

**Spec:** `docs/design.md`

## Global Constraints
- Sem dependências em tempo de execução fora do repositório (nada de CDN).
- Interface e conteúdo em português do Brasil; tema escuro.
- Rotas: `#/` (início), `#/capitulo/<id>`, `#/comandos`, `#/teste/<id>`.
- Progresso em `localStorage`, chave `guia-kali:progresso`; aviso de ética aceito em `guia-kali:aviso`.
- Deve rodar com Live Server do VS Code e no GitHub Pages (caminhos relativos).

## Review Focus
- `localStorage` com JSON corrompido → progresso volta a vazio, sem quebrar a página (teste em Task 1).
- Busca com acento/maiúscula ("SENHA", "senha", "sênha") encontra o mesmo comando (Task 2).
- Capítulo sem tarefas → progresso 0 de 0 mostrado como "sem tarefas", sem divisão por zero (Task 3).
- Rota para capítulo inexistente → mensagem "Capítulo não encontrado" com link para o início (Task 5).
- Teste respondido parcialmente → não pontua questões em branco como erradas sem aviso; exige todas respondidas (Task 4).

---

### Task 1: Progresso
**Files:** Create `js/progresso.js`, `tests/progresso.test.js`, `package.json` (`"type":"module"`, script `test: node --test tests/`)

**Interfaces — Produces:**
- `criarProgresso(storage = globalThis.localStorage) -> { marcado(cap, idx): boolean, alternar(cap, idx): boolean, contar(cap): number, limpar(): void }`

- [ ] Testes: alternar marca e desmarca; `contar` reflete marcados; persiste entre instâncias com o mesmo storage falso; storage com `"{lixo"` → `contar` = 0 sem lançar erro.
- [ ] Rodar `npm test` → FAIL.
- [ ] Implementar.
- [ ] `npm test` → PASS. Commit.

### Task 2: Busca de comandos
**Files:** Create `js/busca.js`, `tests/busca.test.js`, `conteudo/comandos.json`

**Interfaces — Produces:** `normalizar(texto) -> string` (minúsculo, sem acentos); `buscar(comandos, termo) -> comando[]` onde comando = `{comando, descricao, exemplo, categoria}`; termo vazio retorna todos; casa em qualquer campo; todas as palavras do termo precisam casar.

- [ ] Testes: "SENHA" e "sênha" acham `john`; "portas abertas" acha `ss -tulpn`; termo vazio → lista inteira.
- [ ] FAIL → implementar → PASS. `comandos.json` com os comandos do documento (terminal + ferramentas, ~30). Commit.

### Task 3: Tarefas no Markdown
**Files:** Create `js/tarefas.js`, `tests/tarefas.test.js`

**Interfaces — Produces:** `contarTarefas(markdown) -> number` (linhas `- [ ]`/`- [x]`); `textoProgresso(feitas, total) -> string` ("3 de 9 tarefas" ou "sem tarefas").

- [ ] Testes: conta 2 em texto com 2 tarefas e 1 bullet comum; ignora tarefas dentro de bloco ```; `textoProgresso(0,0)` = "sem tarefas".
- [ ] FAIL → implementar → PASS. Commit.

### Task 4: Minitestes
**Files:** Create `js/teste.js`, `tests/teste.test.js`, `conteudo/testes.json`

**Interfaces — Produces:** `corrigir(questoes, respostas) -> { completo: boolean, acertos: number, total: number, detalhes: {certa: boolean, explicacao: string}[] }`. Questão = `{pergunta, opcoes: string[], correta: number, explicacao}`. `respostas` = array de índices ou `null`; se houver `null`, `completo=false` e `acertos=0`.

- [ ] Testes: todas certas → acertos = total; uma errada; uma em branco → `completo:false`.
- [ ] FAIL → implementar → PASS. `testes.json` com 3–5 questões por capítulo, chave = id do capítulo. Commit.

### Task 5: Interface e conteúdo
**Files:** Create `index.html`, `css/estilo.css`, `js/app.js`, `js/vendor/marked.esm.js` (copiado de `node_modules/marked/lib/marked.esm.js`), `conteudo/capitulos.json` (`[{id, titulo, arquivo}]`), `conteudo/capitulos/*.md` (um por seção do documento: o-que-e, etica, instalar, vm, primeiros-passos, terminal, ferramentas, laboratorio, proximos).

- Início: cards dos capítulos com barra de progresso.
- Capítulo: Markdown renderizado; checkboxes `- [ ]` clicáveis ligados a `criarProgresso`; botão "copiar" em cada bloco de código; links anterior/próximo; botão "Fazer o teste" se houver questões.
- Comandos: campo de busca que filtra ao digitar.
- Aviso de ética em modal na primeira visita.
- Rota inválida → "Capítulo não encontrado".
- [ ] Verificar com Playwright num servidor local: cada rota renderiza sem erro no console; marcar tarefa persiste após recarregar; busca filtra; rota inválida mostra mensagem. Commit.

### Task 6: Offline e README
**Files:** Create `sw.js`, `README.md`; modify `index.html` (registrar SW).
- SW faz cache de todos os arquivos na instalação (lista fixa) e responde cache-first.
- README: abrir no VS Code, instalar Live Server, "Go Live"; rodar testes; publicar no GitHub Pages; como escrever capítulo novo.
- [ ] Verificar com Playwright: após primeira carga, modo offline ainda abre um capítulo. Commit.
