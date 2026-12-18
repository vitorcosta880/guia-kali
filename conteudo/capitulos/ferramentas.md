# Categorias de ferramentas

O menu do Kali agrupa as ferramentas pelas fases de um pentest. Conhecer uma ou duas de cada categoria já basta para começar.

| Categoria do menu | Para que serve | Ferramentas para começar |
| --- | --- | --- |
| Information Gathering | Descobrir hosts, portas, serviços e domínios | nmap, whois, dnsenum, theHarvester |
| Vulnerability Analysis | Encontrar falhas conhecidas | nikto, nmap (scripts NSE) |
| Web Application Analysis | Testar sites e APIs | Burp Suite, gobuster, sqlmap, ffuf |
| Database Assessment | Testar bancos de dados | sqlmap |
| Password Attacks | Testar força de senhas | John the Ripper, hashcat, hydra |
| Wireless Attacks | Auditar redes Wi-Fi | aircrack-ng (exige adaptador compatível) |
| Reverse Engineering | Analisar binários | Ghidra, radare2 |
| Exploitation Tools | Explorar falhas | Metasploit Framework, searchsploit |
| Sniffing & Spoofing | Capturar e analisar tráfego | Wireshark, tcpdump |
| Post Exploitation | Ações após o acesso | ferramentas do Metasploit, netcat |
| Forensics | Perícia digital | Autopsy, binwalk |
| Reporting Tools | Organizar anotações e relatório | CherryTree, Faraday |
| Social Engineering Tools | Simulações de phishing autorizadas | SET (Social-Engineer Toolkit) |

Os nomes e a numeração do menu podem mudar entre versões. Confira na sua instalação e na lista oficial em [kali.org/tools](https://www.kali.org/tools/).

## Tarefas

- [ ] Abri o menu de aplicações e achei cada categoria
- [ ] Rodei `man nmap` e li a seção de exemplos
