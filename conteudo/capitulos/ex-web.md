# Exercício 3 · Falha em aplicação web

**Objetivo:** encontrar e explorar uma injeção de SQL num alvo de treino, e escrever a defesa correspondente.

**Precisa de:** DVWA (no Metasploitable, em `http://<ip>/dvwa`) ou OWASP Juice Shop. Teoria no capítulo Testes web.

> Alvos de treino apenas. Testar site de terceiros sem autorização por escrito é crime.

## Passos

- [ ] Abri o alvo no navegador e localizei um campo de entrada (ex.: busca ou login)
- [ ] No DVWA, coloquei o nível de segurança em "low"
- [ ] Testei o campo com `'` e vi se dá erro de SQL
- [ ] Consegui listar dados com uma injeção manual (ex.: `' OR '1'='1`)
- [ ] Rodei o sqlmap no mesmo ponto: `sqlmap -u "http://<ip>/dvwa/vulnerabilities/sqli/?id=1" --cookie="..." --batch`
- [ ] O sqlmap confirmou a falha e listou os bancos com `--dbs`
- [ ] Escrevi, em uma frase, a defesa: consultas parametrizadas (prepared statements)

## Pronto quando

Você provou a injeção, extraiu algum dado e já tem a recomendação pronta para um relatório.

## Desafio extra

- [ ] Encontrei um XSS refletido no mesmo alvo e anotei a defesa (escapar a saída)
