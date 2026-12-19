# Exercício 2 · Senha em texto puro

**Objetivo:** capturar o tráfego de um login FTP e ler a senha em texto puro. Depois comparar com o SSH, onde isso não aparece.

**Precisa de:** Kali e Metasploitable. Teoria no capítulo Análise de tráfego.

> Capturar tráfego de terceiros é crime (Lei 9.296/1996). Faça só na sua rede de laboratório.

## Passos

- [ ] Abri o Wireshark e comecei a capturar na interface da rede interna
- [ ] Em outro terminal, conectei no FTP: `ftp <ip>` e digitei usuário e senha
- [ ] Parei a captura
- [ ] Filtrei por `ftp` no Wireshark
- [ ] Achei as linhas `USER` e `PASS` e li a senha
- [ ] Repeti capturando, mas agora conectando por `ssh msfadmin@<ip>`
- [ ] Filtrei por `ssh` e confirmei que a senha NÃO aparece (está cifrada)

## Pronto quando

Você viu a senha do FTP em texto puro e entendeu, na prática, por que protocolos sem criptografia são perigosos.

## Desafio extra

- [ ] Fiz o mesmo com `tcpdump -i eth0 -A port 21` em vez do Wireshark
