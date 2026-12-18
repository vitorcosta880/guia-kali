# Terminal e comandos essenciais

Quase tudo no Kali se faz pelo terminal. Estes comandos cobrem o básico do dia a dia. A lista completa e pesquisável está na página **Comandos**.

| Comando | Para que serve | Exemplo |
| --- | --- | --- |
| `pwd` | Mostra a pasta atual | `pwd` |
| `ls -la` | Lista arquivos, inclusive ocultos | `ls -la /etc` |
| `cd` | Muda de pasta | `cd ~/Downloads` |
| `mkdir` | Cria pasta | `mkdir -p ~/lab/scans` |
| `cp` / `mv` / `rm` | Copia, move, apaga | `cp a.txt b.txt` |
| `cat` / `less` | Lê arquivos | `less /etc/passwd` |
| `nano` | Edita texto no terminal | `nano notas.txt` |
| `grep` | Procura texto | `grep -i senha log.txt` |
| `find` | Procura arquivos | `find / -name "*.conf" 2>/dev/null` |
| `chmod` / `chown` | Permissões e dono | `chmod +x script.sh` |
| `sudo` | Executa como administrador | `sudo apt update` |
| `ip a` | Mostra interfaces e IPs | `ip a` |
| `ping` | Testa conectividade | `ping -c 4 8.8.8.8` |
| `ss -tulpn` | Portas abertas na sua máquina | `sudo ss -tulpn` |
| `man` | Manual de um comando | `man nmap` |

## Atalhos que economizam tempo

- `Tab` completa nomes de comandos e arquivos.
- `Ctrl+C` interrompe o comando atual; `Ctrl+R` busca no histórico.
- `comando > arquivo.txt` salva a saída; `comando | tee arquivo.txt` salva e mostra na tela.

Hábito importante: anote tudo em uma pasta por projeto.

```bash
mkdir -p ~/lab/meu-alvo
cd ~/lab/meu-alvo
```

## Tarefas

- [ ] Criei minha pasta ~/lab
- [ ] Usei Tab e Ctrl+R no terminal
- [ ] Salvei a saída de um comando com tee
