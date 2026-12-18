# Próximos capítulos

Fundamentos de redes e Reconhecimento com nmap já estão prontos. A sugestão é seguir a ordem de um pentest real:

1. Enumeração de serviços (SMB, FTP, SSH, HTTP)
2. Análise de tráfego com Wireshark e tcpdump
3. Testes web com Burp Suite, gobuster e sqlmap
4. Ataques a senhas com John the Ripper, hashcat e hydra
5. Exploração com Metasploit e searchsploit
6. Escalação de privilégios em Linux e Windows
7. Escrita de relatório

## Como adicionar um capítulo

1. Crie um arquivo `.md` em `conteudo/capitulos/`.
2. Adicione uma linha em `conteudo/capitulos.json` com `id`, `titulo` e `arquivo`.
3. (Opcional) Adicione perguntas em `conteudo/testes.json` usando o mesmo `id`.
4. Adicione o arquivo à lista de `sw.js` para funcionar offline.
