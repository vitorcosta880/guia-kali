# Testes web

Aplicações web são o alvo mais comum em pentest: todo mundo tem um site, e eles juntam código, banco de dados e login num só lugar. Este capítulo mostra as classes de falha mais conhecidas e as ferramentas do Kali para encontrá-las, sempre no laboratório.

> **Só em alvos de treino.** Use DVWA, OWASP Juice Shop, Mutillidae ou o site do Metasploitable. Testar um site de terceiros sem autorização por escrito é crime. "Só para ver" vale como ataque.

## Montando o alvo de treino

O jeito mais simples é o **Juice Shop**, um site cheio de falhas de propósito, mantido pela OWASP para estudo:

```bash
sudo docker run --rm -p 3000:3000 bkimminich/juice-shop
```

Abra `http://localhost:3000` no navegador do Kali. O DVWA e o Mutillidae já vêm no Metasploitable 2, na porta 80.

## Como trabalhar

1. **Mapear**: que páginas, formulários e parâmetros existem.
2. **Entender**: o que cada campo faz e para onde os dados vão.
3. **Testar** uma classe de falha por vez.
4. **Anotar** cada achado: página, parâmetro, o que aconteceu, prova.

## O OWASP Top 10

A OWASP publica a lista das falhas web mais comuns. Vale conhecer os nomes; eles organizam o estudo:

| Falha | Em uma frase |
| --- | --- |
| Quebra de controle de acesso | Usuário comum acessa o que era só do admin |
| Falhas de criptografia | Dados sensíveis trafegam ou ficam guardados sem proteção |
| Injeção (SQL, comandos) | Entrada do usuário vira parte de uma consulta ou comando |
| Design inseguro | A falha está na ideia, não só no código |
| Configuração errada | Senha padrão, página de erro que vaza detalhes |
| Componentes vulneráveis | Biblioteca ou CMS antigo com falha conhecida |
| Falhas de autenticação | Login fraco, senha sem limite de tentativas |
| Falhas de integridade | Atualização ou dado aceito sem verificação |
| Falhas de registro | Ataques não ficam gravados em log |
| SSRF | O servidor é levado a acessar endereços internos |

## Ferramentas de mapeamento

Antes de testar, descubra o que o site tem.

```bash
whatweb http://localhost:3000
gobuster dir -u http://localhost:3000 -w /usr/share/wordlists/dirb/common.txt
```

- `whatweb`: tecnologias (servidor, linguagem, framework).
- `gobuster`: pastas e arquivos que não aparecem nos links. Troque a wordlist por `/usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt` para uma busca mais profunda.

Sempre olhe à mão também:

- `robots.txt` e `sitemap.xml`.
- O código-fonte da página (`Ctrl+U`): comentários e caminhos esquecidos.
- As ferramentas de desenvolvedor do navegador (`F12`), aba Rede, para ver os pedidos.

## Burp Suite: o proxy

O Burp fica **entre** o navegador e o site e mostra cada pedido. É a ferramenta central do teste web. O Kali traz a versão Community, de graça.

```bash
burpsuite &
```

Configuração em 3 passos:

1. No Burp, aba **Proxy → Intercept**, deixe em "Intercept is off" por enquanto.
2. Use o navegador embutido do Burp (**Proxy → Open browser**): ele já aponta para o Burp, sem mexer em rede.
3. Navegue pelo site de treino. A aba **Target → Site map** vai se preenchendo com tudo o que você visitou.

O que mais se usa:

- **Intercept**: pausa um pedido para você editar antes de enviar.
- **Botão direito → Send to Repeater**: reenvia o mesmo pedido quantas vezes quiser, mudando um valor de cada vez. É aqui que a maior parte do teste manual acontece.
- **Send to Intruder**: repete um pedido trocando um campo por uma lista (na versão Community é limitado, mas serve para aprender).

## Injeção de SQL

Acontece quando o que você digita entra direto numa consulta ao banco. Um campo de busca vira uma porta para o banco inteiro.

**O teste mais básico:** num campo ou parâmetro, coloque uma aspa `'`. Se o site responder com erro de banco de dados, ele provavelmente não trata a entrada.

Automatize com o **sqlmap**, sempre contra o laboratório:

```bash
sqlmap -u "http://192.168.56.101/vulnerabilities/sqli/?id=1&Submit=Submit" --batch
```

- `--batch` aceita as perguntas com a resposta padrão.
- Para páginas que exigem login, passe o cookie: `--cookie "PHPSESSID=...; security=low"`.
- Achou injeção? `--dbs` lista os bancos, `--tables -D nome` as tabelas, `--dump -T usuarios` o conteúdo.

**Defesa**, para citar no relatório: usar *prepared statements* (consultas parametrizadas), que separam o comando dos dados.

## Cross-Site Scripting (XSS)

Acontece quando o site mostra de volta o que você digitou, sem tratar, e o navegador executa isso como código. Serve para rodar scripts na sessão de outra pessoa.

**Teste de laboratório:** num campo que repete o texto na tela (um comentário, uma busca), envie:

```text
<script>alert(1)</script>
```

Se aparecer a janelinha, o campo está vulnerável. Três tipos: **refletido** (volta na mesma resposta), **armazenado** (fica salvo e atinge outros) e **DOM** (acontece no próprio JavaScript da página).

**Defesa:** escapar a saída e usar uma Content-Security-Policy. É o mesmo cuidado que o guia usa ao mostrar os capítulos.

## Outras falhas para treinar no DVWA

- **Command Injection**: um campo de "ping" que executa o que você digita no servidor. Teste com `127.0.0.1; id`.
- **File Upload**: enviar um arquivo que não deveria ser aceito.
- **Controle de acesso**: trocar um `id=1` por `id=2` na URL e ver dados de outro usuário (IDOR).
- **CSRF**: fazer o navegador da vítima enviar uma ação sem ela querer.

O DVWA tem um seletor de dificuldade (low, medium, high). Comece no low, entenda a falha, depois suba o nível para ver a defesa aparecer.

## Nikto: varredura rápida

O `nikto` procura problemas conhecidos de configuração e arquivos perigosos:

```bash
nikto -h http://192.168.56.101
```

Ele é barulhento e enche o log do servidor. Só no laboratório.

## Prática no laboratório

1. Suba o Juice Shop (comando docker acima) ou use o DVWA no Metasploitable.
2. Mapeie com `whatweb` e `gobuster`.
3. Configure o Burp e navegue com o navegador dele; veja o Site map encher.
4. No DVWA em nível low, prove uma injeção de SQL com `'` e depois com o sqlmap.
5. Prove um XSS refletido com `<script>alert(1)</script>`.
6. Suba o DVWA para "high" e veja o que mudou no comportamento.
7. Anote cada achado: URL, parâmetro, o que você enviou, o que aconteceu, print.

## Tarefas

- [ ] Subi um alvo de treino (Juice Shop ou DVWA)
- [ ] Mapeei o site com `whatweb` e `gobuster`
- [ ] Configurei o Burp e enchi o Site map
- [ ] Reenviei um pedido pelo Repeater mudando um valor
- [ ] Provei uma injeção de SQL no DVWA
- [ ] Provei um XSS refletido
- [ ] Anotei os achados com prints
