# Exercício 5 · Exploração até root

**Objetivo:** usar o Metasploit para obter acesso ao Metasploitable e, a partir daí, chegar a root.

**Precisa de:** Kali e Metasploitable. Teoria nos capítulos Exploração com Metasploit e Escalação de privilégios. Tire um snapshot do Metasploitable antes de começar.

> Exclusivamente no seu laboratório. Exploit pode derrubar o serviço.

## Parte A — entrar

- [ ] Abri o `msfconsole`
- [ ] Procurei um exploit do serviço achado no Exercício 1 (ex.: `search vsftpd`)
- [ ] Escolhi o módulo com `use ...`
- [ ] Preenchi `set RHOSTS <ip>` e conferi com `show options`
- [ ] Disparei com `run` e ganhei uma sessão
- [ ] Rodei `whoami` / `id` para ver com qual usuário entrei

## Parte B — virar root

- [ ] Enumerei caminhos: `sudo -l`, `uname -a`, `find / -perm -4000 -type f 2>/dev/null`
- [ ] Explorei um dos caminhos e virei root
- [ ] Confirmei com `id` mostrando `uid=0(root)`

## Pronto quando

Você percorreu o pentest inteiro num alvo só: recon → exploração → root. Restaure o snapshot ao terminar.

## Desafio extra

- [ ] Repeti a entrada por um serviço diferente (ex.: UnrealIRCd ou Samba)
