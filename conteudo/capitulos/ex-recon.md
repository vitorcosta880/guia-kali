# Exercício 1 · Recon e enumeração

**Objetivo:** descobrir o Metasploitable na sua rede, mapear as portas abertas e identificar pelo menos três serviços com versão.

**Precisa de:** Kali e Metasploitable 2 na mesma rede interna (veja o capítulo Laboratório seguro). Teoria nos capítulos de redes, nmap e enumeração.

> Só no seu laboratório. Escanear máquina de terceiros sem autorização é crime.

## Passos

- [ ] Descobri o IP do meu Kali com `ip addr`
- [ ] Listei as máquinas ligadas com `nmap -sn 10.0.2.0/24`
- [ ] Achei o IP do Metasploitable
- [ ] Rodei `nmap -sV <ip>` e anotei as portas abertas
- [ ] Identifiquei a versão de pelo menos 3 serviços (ex.: vsftpd, Apache, Samba)
- [ ] Salvei o resultado com `nmap -A -oA recon-ex1 <ip>`
- [ ] Listei os compartilhamentos SMB com `smbclient -L //<ip> -N`
- [ ] Testei o login anônimo no FTP

## Pronto quando

Você tem uma lista de portas, serviços e versões — a base para escolher um ataque. Guarde o arquivo `recon-ex1.nmap`; os próximos exercícios usam esses dados.

## Desafio extra

- [ ] Rodei `nmap -sC <ip>` e li o que os scripts descobriram sozinhos
