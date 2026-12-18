# Fundamentos de redes

Quase toda ferramenta do Kali conversa pela rede. Antes de usar nmap, Wireshark ou Burp Suite, você precisa saber o que é um IP, uma porta e um protocolo. Este capítulo cobre o mínimo para entender o que as ferramentas mostram.

## Modelo TCP/IP: as camadas

Uma mensagem na rede passa por camadas. Cada uma resolve um problema e entrega o resultado para a de baixo.

| Camada | O que resolve | Exemplos | Ferramenta para ver |
| --- | --- | --- | --- |
| Aplicação | O que o programa quer dizer | HTTP, DNS, SSH, FTP | `curl`, Burp Suite |
| Transporte | Em qual programa a mensagem entra (porta) | TCP, UDP | `ss`, nmap |
| Internet | Para qual máquina ela vai (IP) | IPv4, IPv6, ICMP | `ping`, `traceroute` |
| Enlace | Como ela anda no cabo ou no Wi-Fi local (MAC) | Ethernet, Wi-Fi, ARP | `ip neigh`, Wireshark |

Existe também o **modelo OSI**, com 7 camadas. Ele é mais usado em provas e livros; o TCP/IP é o que a internet usa de fato.

## Endereço IP

O IP identifica uma máquina na rede. Um IPv4 tem quatro números de 0 a 255: `192.168.56.101`.

### Público e privado

Alguns intervalos são reservados para redes internas e não aparecem na internet:

| Intervalo | Onde aparece |
| --- | --- |
| `10.0.0.0/8` | Empresas e nuvem |
| `172.16.0.0/12` | Empresas e Docker |
| `192.168.0.0/16` | Casas e VirtualBox (ex.: `192.168.56.x` na rede Host-only) |
| `127.0.0.1` | A própria máquina (localhost) |

O roteador da sua casa troca o IP privado pelo IP público na saída para a internet. Isso se chama **NAT**.

### Máscara e CIDR

O `/24` depois do IP diz quantos bits são da **rede**; o resto identifica as **máquinas**.

- `192.168.56.0/24`: rede `192.168.56`, máquinas de `.1` a `.254`.
- `/16` é uma rede maior; `/30` é bem pequena.

Por isso o comando de descoberta do laboratório usa `/24`: ele varre as 254 máquinas da rede.

```bash
sudo nmap -sn 192.168.56.0/24
```

### Gateway

É a "porta de saída" da rede, normalmente o roteador. Veja qual é o seu:

```bash
ip route
```

A linha que começa com `default via` mostra o gateway.

## Endereço MAC e ARP

O **MAC** é o endereço da placa de rede, gravado de fábrica (ex.: `08:00:27:3a:1b:9c`). Ele só vale dentro da rede local.

Para mandar algo a um IP da mesma rede, a máquina pergunta "quem tem este IP?". Esse protocolo é o **ARP**. Veja quem sua máquina já conhece:

```bash
ip neigh
```

## Portas, TCP e UDP

O IP leva a mensagem até a máquina. A **porta** diz qual programa recebe. São números de 0 a 65535.

- **TCP**: confirma a entrega e mantém a ordem. Usado em sites, SSH e e-mail.
- **UDP**: manda sem confirmar. Mais rápido. Usado em DNS, vídeo e jogos.

### Portas que você vai ver o tempo todo

| Porta | Protocolo | Serviço |
| --- | --- | --- |
| 21 | TCP | FTP (transferência de arquivos) |
| 22 | TCP | SSH (acesso remoto seguro) |
| 23 | TCP | Telnet (acesso remoto sem criptografia) |
| 25 | TCP | SMTP (envio de e-mail) |
| 53 | UDP/TCP | DNS (nomes para IPs) |
| 80 | TCP | HTTP (sites sem criptografia) |
| 110 | TCP | POP3 (e-mail) |
| 139 e 445 | TCP | SMB (compartilhamento de arquivos do Windows) |
| 443 | TCP | HTTPS (sites com criptografia) |
| 3306 | TCP | MySQL |
| 3389 | TCP | RDP (área de trabalho remota do Windows) |
| 8080 | TCP | HTTP alternativo, painéis e proxies |

A lista completa fica no próprio Kali:

```bash
less /etc/services
```

### O aperto de mão do TCP

Toda conexão TCP começa com três mensagens:

1. **SYN**: o cliente pede para conectar.
2. **SYN-ACK**: o servidor aceita.
3. **ACK**: o cliente confirma. A conexão está aberta.

O nmap usa isso para saber se uma porta está aberta: se volta SYN-ACK, tem um serviço ali. Se volta **RST** (recusa), a porta está fechada. Se nada volta, provavelmente um firewall está filtrando.

## DNS: nomes viram IPs

Você digita `kali.org`, mas a rede só entende IPs. O **DNS** faz a tradução.

```bash
dig kali.org
nslookup kali.org
```

Tipos de registro comuns: **A** (IPv4), **AAAA** (IPv6), **MX** (servidor de e-mail), **NS** (servidor de DNS do domínio), **TXT** (textos de verificação).

```bash
dig kali.org MX
```

## HTTP e HTTPS

O **HTTP** é a conversa entre o navegador e o site. Cada pedido tem um **método** (`GET` para ler, `POST` para enviar) e cada resposta tem um **código**:

| Código | Significado |
| --- | --- |
| 200 | Deu certo |
| 301 / 302 | Redirecionou para outro endereço |
| 403 | Proibido |
| 404 | Não encontrado |
| 500 | Erro no servidor |

Veja só o cabeçalho da resposta de um site:

```bash
curl -I https://www.kali.org
```

O **HTTPS** é o mesmo HTTP dentro de um túnel criptografado (TLS). Quem está no meio vê com qual servidor você fala, mas não o conteúdo.

## Prática no laboratório

Use a rede isolada do capítulo de laboratório, com o Kali e o Metasploitable ligados.

1. Descubra seu IP e sua rede com `ip a`.
2. Ache o alvo com `sudo nmap -sn 192.168.56.0/24`.
3. Teste se ele responde: `ping -c 4 <ip-do-alvo>`.
4. Veja o MAC dele com `ip neigh`.
5. Abra um segundo terminal e capture o aperto de mão:

```bash
sudo tcpdump -i eth1 -n host <ip-do-alvo> and port 80
```

6. No primeiro terminal, faça um pedido ao site do alvo e veja os SYN, SYN-ACK e ACK aparecerem:

```bash
curl -I http://<ip-do-alvo>
```

Troque `eth1` pela interface que está na rede do laboratório (veja em `ip a`).

## Tarefas

- [ ] Sei dizer em qual camada ficam IP, porta e MAC
- [ ] Achei meu IP, minha máscara e meu gateway
- [ ] Decorei as portas 22, 53, 80, 443 e 445
- [ ] Consultei um domínio com `dig`
- [ ] Vi o aperto de mão TCP no tcpdump
