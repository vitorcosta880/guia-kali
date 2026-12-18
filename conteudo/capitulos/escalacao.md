# Escalação de privilégios

Muitas vezes a exploração te dá acesso como um usuário comum, não como administrador. A escalação de privilégios é a fase em que você vira **root** (no Linux) ou **Administrator/SYSTEM** (no Windows), ganhando controle total da máquina.

> **Só no laboratório.** Essas técnicas são para máquinas suas (Metasploitable, VMs de treino) ou com autorização por escrito. Elevar privilégio num sistema de terceiros é invasão.

## Dois tipos

- **Horizontal**: você vira outro usuário no mesmo nível (acessa os dados dele).
- **Vertical**: você sobe de usuário comum para administrador. É o foco deste capítulo.

## O primeiro passo: enumerar

Escalar é 90% enumeração. Antes de tentar qualquer coisa, colete informação sobre o sistema por onde você entrou. Comece à mão e depois use um script.

## Escalação no Linux

### Checagens manuais

```bash
id                      # seus grupos e privilégios
sudo -l                 # o que você pode rodar como root sem senha
uname -a                # versão do kernel (pode ter falha conhecida)
cat /etc/os-release
find / -perm -4000 -type f 2>/dev/null   # programas com SUID
crontab -l; cat /etc/crontab             # tarefas agendadas
```

### Os caminhos mais comuns

| Caminho | O que procurar | Como explorar |
| --- | --- | --- |
| **sudo mal configurado** | `sudo -l` mostra programas liberados | Alguns programas, rodando como root, deixam sair para um shell |
| **Binários SUID** | Programa que roda com o dono (root) | Abusar do programa para rodar comando como root |
| **Cron como root** | Tarefa agendada que roda um script que você pode editar | Colocar seu comando no script |
| **Kernel antigo** | `uname -a` mostra versão vulnerável | Exploit de kernel (último recurso: pode travar a máquina) |
| **Senhas em arquivos** | Config, histórico, backups | Reusar a senha encontrada |
| **Permissões erradas** | Arquivos de sistema que você pode escrever | Editar `/etc/passwd`, por exemplo |

### GTFOBins

O site **[GTFOBins](https://gtfobins.github.io/)** lista, para cada programa comum, como abusar dele quando está com SUID ou liberado no `sudo`. É a referência da fase. Exemplo clássico: se o `find` aparece no `sudo -l`, ele pode abrir um shell de root.

```bash
sudo find . -exec /bin/sh \; -quit
```

### Scripts que automatizam a enumeração

Em vez de checar tudo à mão, rode um script que faz as centenas de verificações de uma vez e marca o que chama atenção:

- **LinPEAS**: o mais completo, colore os achados.
- **linux-smart-enumeration (lse.sh)**: mais enxuto.
- **linenum.sh**: clássico.

Envie o script para o alvo (pelo Meterpreter com `upload`, ou por um servidor web) e rode:

```bash
chmod +x linpeas.sh
./linpeas.sh | tee linpeas.txt
```

## Escalação no Windows

### Checagens manuais

```text
whoami /priv            # seus privilégios
systeminfo              # versão e atualizações faltando
net user                # usuários locais
whoami /groups
```

### Caminhos comuns

| Caminho | Ideia |
| --- | --- |
| **Privilégios perigosos** | `SeImpersonatePrivilege` permite técnicas da família "Potato" para virar SYSTEM |
| **Serviços mal configurados** | Serviço que roda como SYSTEM e que você pode alterar |
| **Caminho sem aspas** | Serviço com espaço no caminho e sem aspas pode executar o seu programa |
| **Atualizações faltando** | `systeminfo` revela correções ausentes com exploit conhecido |
| **Senhas guardadas** | No registro, em arquivos de instalação automática |

### Script

O **WinPEAS** é o equivalente do LinPEAS para Windows e faz a mesma varredura.

## Escalação pelo Metasploit

Se você entrou com um Meterpreter, há atalhos:

```text
getuid                     # com qual usuário você está
run post/multi/recon/local_exploit_suggester   # sugere exploits de escalação
getsystem                  # tenta virar SYSTEM (Windows)
```

O `local_exploit_suggester` olha o sistema e lista exploits de escalação que podem funcionar. Depois é só usar o módulo sugerido.

## O fluxo da fase

1. Confirme com `id` (Linux) ou `whoami` (Windows) que você não é admin.
2. Enumere à mão o essencial (`sudo -l`, SUID, kernel).
3. Rode o LinPEAS ou WinPEAS e leia o que ele destacou.
4. Escolha **um** caminho e pesquise (GTFOBins, searchsploit).
5. Explore, com cuidado: exploit de kernel pode travar a máquina.
6. Confirme: `id` deve mostrar `uid=0(root)`.
7. Anote: como estava, o que encontrou, como escalou, prova.

## Boas práticas

- Comece pelos caminhos sem risco (`sudo -l`, SUID, senhas em arquivos). Deixe exploit de kernel por último.
- No laboratório, tire um **snapshot** antes de um exploit de kernel. Se travar, você volta.
- Entenda cada passo. Escalar "no chute" trava a máquina e não ensina nada.

## Prática no laboratório

O Metasploitable 2 tem vários caminhos fáceis. Depois de abrir uma sessão (capítulo anterior):

1. Rode `id` e confirme que não é root.
2. Rode `sudo -l` e veja o que está liberado.
3. Procure binários SUID com o comando `find` acima.
4. Suba o LinPEAS e leia os destaques.
5. Escolha um caminho e vire root.
6. Confirme com `id`.

Para um treino focado em escalação, há VMs do **VulnHub** e salas do **TryHackMe** feitas só para isso.

## Tarefas

- [ ] Rodei `id` e `sudo -l` na sessão
- [ ] Listei os binários SUID
- [ ] Consultei o GTFOBins para um programa
- [ ] Rodei o LinPEAS e li os destaques
- [ ] Virei root no Metasploitable
- [ ] Confirmei com `id` mostrando uid=0
