# Próximos capítulos

Fundamentos de redes já está pronto. A sugestão é seguir a ordem de um pentest real:

1. Reconhecimento com nmap
2. Enumeração de serviços (SMB, FTP, SSH, HTTP)
3. Análise de tráfego com Wireshark e tcpdump
4. Testes web com Burp Suite, gobuster e sqlmap
5. Ataques a senhas com John the Ripper, hashcat e hydra
6. Exploração com Metasploit e searchsploit
7. Escalação de privilégios em Linux e Windows
8. Escrita de relatório

## Como adicionar um capítulo

1. Crie um arquivo `.md` em `conteudo/capitulos/`.
2. Adicione uma linha em `conteudo/capitulos.json` com `id`, `titulo` e `arquivo`.
3. (Opcional) Adicione perguntas em `conteudo/testes.json` usando o mesmo `id`.
4. Adicione o arquivo à lista de `sw.js` para funcionar offline.
