# Laboratório seguro para praticar

Monte um alvo vulnerável de propósito ao lado do Kali, numa rede isolada. Assim você pratica sem risco legal e sem expor máquinas vulneráveis na internet.

## Laboratório local (gratuito)

1. Crie uma **Rede Interna** ou **Host-only** no VirtualBox.
2. Conecte o Kali e a máquina-alvo nessa rede.
3. Use alvos feitos para treino:
    - **Metasploitable 2**: Linux cheio de serviços vulneráveis, ótimo para nmap e Metasploit.
    - **DVWA** e **OWASP Juice Shop**: aplicações web vulneráveis para treinar Burp Suite e sqlmap.
    - **VulnHub**: centenas de VMs no estilo CTF para baixar.
4. Nunca deixe essas máquinas em modo Bridge nem expostas à internet.
5. Descubra o IP do alvo:

```bash
ip a
sudo nmap -sn 192.168.56.0/24
```

## Plataformas online

| Plataforma | Perfil |
| --- | --- |
| [TryHackMe](https://tryhackme.com/) | Trilhas guiadas para iniciantes |
| [Hack The Box](https://www.hackthebox.com/) | Máquinas mais desafiadoras; a Academy tem cursos estruturados |
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) | Gratuita, focada em segurança web |
| [OverTheWire](https://overthewire.org/wargames/) | Jogos de terminal; o Bandit é ótimo para treinar Linux |

Comece pelo Bandit e pelas salas introdutórias do TryHackMe. Depois passe para o Metasploitable no seu laboratório.

## Tarefas

- [ ] Criei a rede isolada no VirtualBox
- [ ] Importei o Metasploitable 2
- [ ] Achei o IP do alvo com nmap -sn
- [ ] Completei o nível 0 do Bandit
