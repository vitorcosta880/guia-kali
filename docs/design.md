# Guia Kali Linux — design (2026-12-18)

## Intenção
Um programa para estudar Kali Linux, primeiro para uso próprio e depois para publicar.
O conteúdo inicial vem do capítulo já escrito no documento "Guia de Kali Linux".

## Objetivos
- Ler capítulos com comandos copiáveis.
- Marcar tarefas por capítulo e ver o progresso (salvo no navegador).
- Buscar comandos numa cola pesquisável.
- Fazer minitestes de 3 a 5 perguntas com explicação.
- Funcionar offline e ser publicável no GitHub Pages.
- Conteúdo em arquivos separados, editável sem mexer no código.
- Aviso de ética na primeira abertura.

## Fora do escopo
- Terminal real dentro do programa.
- Contas de usuário, servidor, banco de dados.

## Abordagens
1. **Site estático em HTML/CSS/JS puro, sem etapa de build** (escolhida): abre no VS Code com a extensão Live Server, publica direto no GitHub Pages, fácil de entender para quem está aprendendo.
2. Framework (React/Vite): mais estrutura, mas exige Node e build; peso desnecessário para o tamanho do projeto.
3. App de terminal (Python): roda no próprio Kali, mas é pior para ler textos longos e para publicar.

## Decisões (minhas, a confirmar)
- Capítulos em Markdown (`conteudo/capitulos/*.md`), convertidos no navegador com a biblioteca `marked` incluída no repositório (sem CDN, para funcionar offline).
- Tarefas escritas no próprio Markdown como `- [ ]`; o programa as torna clicáveis.
- Comandos da cola em `conteudo/comandos.json`; testes em `conteudo/testes.json`; lista de capítulos em `conteudo/capitulos.json`.
- Progresso em `localStorage`.
- Offline via service worker.
- Navegação por hash (`#/capitulo/instalacao`), sem servidor.
- Interface em português, tema escuro.
