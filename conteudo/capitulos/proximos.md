# Próximos capítulos

Este guia cobre o Kali em si. A sugestão é seguir a ordem de um pentest real:

1. Fundamentos de redes: TCP/IP, portas, DNS, HTTP
2. Reconhecimento com nmap
3. Enumeração de serviços (SMB, FTP, SSH, HTTP)
4. Análise de tráfego com Wireshark e tcpdump
5. Testes web com Burp Suite, gobuster e sqlmap
6. Ataques a senhas com John the Ripper, hashcat e hydra
7. Exploração com Metasploit e searchsploit
8. Escalação de privilégios em Linux e Windows
9. Escrita de relatório

## Como adicionar um capítulo

1. Crie um arquivo `.md` em `conteudo/capitulos/`.
2. Adicione uma linha em `conteudo/capitulos.json` com `id`, `titulo` e `arquivo`.
3. (Opcional) Adicione perguntas em `conteudo/testes.json` usando o mesmo `id`.
4. Adicione o arquivo à lista de `sw.js` para funcionar offline.
