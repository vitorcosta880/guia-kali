# Reconhecimento com nmap

O nmap descobre quais máquinas estão ligadas numa rede, quais portas estão abertas e quais programas respondem nelas. É quase sempre a primeira ferramenta de um pentest: tudo o que vem depois depende do que ele encontra.

> **Só escaneie o que você pode.** Use o seu laboratório ou o `scanme.nmap.org`, um servidor que o próprio projeto Nmap libera para testes leves. Escanear redes de terceiros sem autorização pode ser crime e costuma disparar alertas.

## O fluxo de trabalho

Não comece com o scan mais pesado. Vá do largo para o específico:

1. **Descobrir** quais máquinas estão ligadas.
2. **Varredura rápida** das portas mais comuns.
3. **Varredura completa** de todas as portas.
4. **Detalhar** só as portas abertas: versões e scripts.
5. **Salvar** tudo em arquivo.

## 1. Descobrir máquinas

```bash
sudo nmap -sn 192.168.56.0/24
```

O `-sn` só pergunta "quem está aí?", sem olhar portas. Na rede local ele usa ARP, que é rápido e confiável.

Se o alvo bloqueia ping, o nmap pode achar que ele está desligado. Para pular a descoberta e escanear mesmo assim:

```bash
nmap -Pn 192.168.56.101
```

## 2. Varredura rápida

```bash
sudo nmap 192.168.56.101
```

Sem opções, o nmap olha as **1.000 portas mais comuns**. Para ir mais rápido ainda, `-F` olha só as 100 mais comuns.

## 3. Varredura completa

```bash
sudo nmap -p- --min-rate 1000 192.168.56.101
```

- `-p-` olha **todas** as 65.535 portas. Serviços escondidos em portas altas só aparecem assim.
- `--min-rate 1000` manda pelo menos 1.000 pacotes por segundo. Use só no laboratório.

Outras formas de escolher portas: `-p 22,80,443`, `-p 1-1000`, `--top-ports 200`.

## 4. Detalhar as portas abertas

```bash
sudo nmap -sV -sC -p 21,22,80,445 192.168.56.101
```

- `-sV` descobre o **programa e a versão** em cada porta (ex.: `OpenSSH 4.7p1`). A versão é o que você vai pesquisar depois com o `searchsploit`.
- `-sC` roda os **scripts padrão** do nmap, que coletam informações extras de forma segura.
- `-O` tenta adivinhar o **sistema operacional**.
- `-A` liga `-sV`, `-sC`, `-O` e `traceroute` de uma vez. Prático, mas lento e barulhento.

## 5. Salvar o resultado

```bash
sudo nmap -sV -sC -p- -oA ~/lab/alvo/nmap-completo 192.168.56.101
```

O `-oA` salva em três formatos de uma vez: normal (`.nmap`), XML (`.xml`, que outras ferramentas leem) e "grepável" (`.gnmap`). Sempre salve: você vai precisar no relatório.

## Tipos de varredura

| Opção | Nome | Como funciona | Quando usar |
| --- | --- | --- | --- |
| `-sS` | SYN scan | Manda SYN e não termina o aperto de mão | Padrão com `sudo`. Rápido e discreto |
| `-sT` | Connect scan | Completa a conexão TCP | Padrão sem `sudo`. Mais lento e deixa log |
| `-sU` | UDP scan | Testa portas UDP | Para DNS (53), SNMP (161) e outros. Muito lento |
| `-sn` | Ping scan | Só descobre máquinas | Primeiro passo na rede |

Por isso vale rodar o nmap com `sudo`: o SYN scan precisa de permissão de administrador.

## Estados das portas

| Estado | O que significa |
| --- | --- |
| `open` | Tem um programa aceitando conexões. É o que interessa |
| `closed` | A máquina respondeu, mas não há nada ali |
| `filtered` | Nenhuma resposta: provavelmente um firewall bloqueou |
| `unfiltered` | A porta responde, mas o nmap não sabe se está aberta |
| `open\|filtered` | Não deu para distinguir (comum em UDP) |

## Lendo a saída

```text
PORT     STATE SERVICE     VERSION
21/tcp   open  ftp         vsftpd 2.3.4
22/tcp   open  ssh         OpenSSH 4.7p1 Debian 8ubuntu1 (protocol 2.0)
80/tcp   open  http        Apache httpd 2.2.8 ((Ubuntu) DAV/2)
445/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)
```

Leia linha por linha: **porta/protocolo**, **estado**, **serviço** e **versão**. Versões antigas, como as acima, são o ponto de partida para procurar falhas conhecidas.

## Scripts do nmap (NSE)

O nmap vem com centenas de scripts em `/usr/share/nmap/scripts/`. Eles são agrupados em categorias:

| Categoria | O que faz | Seguro? |
| --- | --- | --- |
| `default` | O que o `-sC` roda | Sim |
| `safe` | Só coleta informação | Sim |
| `discovery` | Descobre mais detalhes do serviço | Em geral sim |
| `vuln` | Procura falhas conhecidas | Pode derrubar serviços frágeis |
| `brute` | Testa senhas | Pode bloquear contas |
| `intrusive` | Pode afetar o alvo | Não |

```bash
ls /usr/share/nmap/scripts/ | grep smb
nmap --script-help smb-os-discovery
sudo nmap --script smb-os-discovery -p 445 192.168.56.101
```

## Velocidade

O `-T` ajusta a velocidade de `-T0` (muito lento) a `-T5` (muito rápido). O padrão é `-T3`.

- `-T4` é bom para o laboratório.
- `-T5` pode perder portas e sobrecarregar o alvo.
- Em trabalho real, siga o que o contrato permite.

## Prática no laboratório

Com o Kali e o Metasploitable 2 na rede isolada:

1. Crie a pasta: `mkdir -p ~/lab/metasploitable && cd ~/lab/metasploitable`.
2. Ache o alvo: `sudo nmap -sn 192.168.56.0/24`.
3. Varra todas as portas: `sudo nmap -p- -T4 -oA todas <ip-do-alvo>`.
4. Detalhe as abertas: `sudo nmap -sV -sC -p <portas-abertas> -oA detalhado <ip-do-alvo>`.
5. Anote cada serviço e versão numa tabela.
6. Pesquise uma das versões: `searchsploit vsftpd 2.3.4`.

O Metasploitable 2 tem dezenas de portas abertas de propósito. Tente explicar o que cada uma é antes de seguir para o próximo capítulo.

## Tarefas

- [ ] Descobri o alvo com `-sn`
- [ ] Fiz uma varredura com todas as portas (`-p-`)
- [ ] Identifiquei as versões com `-sV`
- [ ] Rodei um script NSE específico
- [ ] Salvei os resultados com `-oA`
- [ ] Montei uma tabela com os serviços do Metasploitable
