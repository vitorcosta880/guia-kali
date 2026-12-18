# Análise de tráfego

Capturar tráfego é ver os pacotes que passam pela placa de rede, um por um. Serve para entender como um protocolo funciona, depurar uma ferramenta e provar que um serviço manda senhas sem criptografia.

> **Atenção à lei.** Interceptar comunicações de terceiros sem autorização judicial é crime no Brasil (Lei 9.296/1996, art. 10). Capture só o tráfego do seu laboratório ou de redes em que você tem autorização por escrito.

## Onde capturar

Sua placa de rede só vê o tráfego que passa por ela:

- **Seu próprio tráfego**: sempre visível.
- **Rede do laboratório no VirtualBox**: o Kali vê o que ele troca com o alvo. Para ver a conversa entre **outras** VMs, ative o **modo promíscuo** da placa do Kali (Configurações da VM → Rede → Avançado → Modo Promíscuo: Permitir tudo).
- **Rede com switch** (a maioria das redes reais): cada máquina só recebe o próprio tráfego. Ver o dos outros exige técnicas de ataque que ficam fora deste capítulo.

Descubra o nome da interface do laboratório (algo como `eth0` ou `eth1`):

```bash
ip a
```

## tcpdump: captura no terminal

O tcpdump é leve, roda em qualquer servidor e é ótimo para capturas rápidas.

```bash
sudo tcpdump -D
sudo tcpdump -i eth1 -nn
```

- `-D` lista as interfaces disponíveis.
- `-i eth1` escolhe a interface.
- `-nn` mostra IPs e portas como números, sem tentar traduzir nomes. Fica mais rápido e mais claro.
- `Ctrl+C` para a captura.

### Opções úteis

| Opção | O que faz |
| --- | --- |
| `-c 20` | Para depois de 20 pacotes |
| `-A` | Mostra o conteúdo do pacote como texto |
| `-X` | Mostra o conteúdo em hexadecimal e texto |
| `-v` | Mais detalhes de cada pacote |
| `-w arquivo.pcap` | Salva a captura para abrir depois (inclusive no Wireshark) |
| `-r arquivo.pcap` | Lê uma captura salva |

### Filtros

Sem filtro, a tela enche rápido. Os filtros do tcpdump (sintaxe **BPF**) escolhem o que capturar:

| Filtro | Captura |
| --- | --- |
| `host 192.168.56.101` | Tudo de e para esse IP |
| `src host 192.168.56.101` | Só o que sai desse IP |
| `net 192.168.56.0/24` | Tudo da rede |
| `port 21` | Só a porta 21 |
| `tcp`, `udp`, `icmp` | Só esse protocolo |
| `host 192.168.56.101 and port 80` | Combinação com `and` |
| `not port 22` | Tudo menos a porta 22 |

Exemplo: salvar todo o tráfego web com o alvo.

```bash
sudo tcpdump -i eth1 -nn -w web.pcap host 192.168.56.101 and port 80
```

## Wireshark: captura com interface gráfica

O Wireshark mostra os mesmos pacotes, mas organizados em camadas, com cores e ferramentas de análise.

```bash
wireshark &
```

Se nenhuma interface aparecer, libere a captura para o seu usuário e entre de novo na sessão:

```bash
sudo dpkg-reconfigure wireshark-common
sudo usermod -aG wireshark $USER
```

Na primeira pergunta do `dpkg-reconfigure`, responda **Sim**. Evite abrir o Wireshark como root.

### As três áreas da tela

1. **Lista de pacotes**: um pacote por linha (tempo, origem, destino, protocolo, resumo).
2. **Detalhes**: o pacote aberto camada por camada (Ethernet, IP, TCP, HTTP).
3. **Bytes**: o conteúdo bruto, em hexadecimal.

### Dois tipos de filtro

- **Filtro de captura**: decide o que entra na captura. Usa a mesma sintaxe do tcpdump (`host 192.168.56.101`). Fica na tela inicial.
- **Filtro de exibição**: esconde o que já foi capturado, sem apagar. Tem sintaxe própria e fica na barra no topo.

| Filtro de exibição | Mostra |
| --- | --- |
| `ip.addr == 192.168.56.101` | Pacotes de e para esse IP |
| `tcp.port == 21` | Porta 21, nos dois sentidos |
| `http` | Só HTTP |
| `dns` | Só DNS |
| `http.request.method == "POST"` | Envios de formulário, como logins |
| `tcp.flags.syn == 1 && tcp.flags.ack == 0` | Inícios de conexão (útil para ver um scan do nmap) |
| `ftp \|\| telnet` | FTP ou Telnet |
| `!(arp \|\| dns)` | Tudo menos ARP e DNS |

A barra fica **verde** quando o filtro está certo e **vermelha** quando tem erro.

### Ferramentas que você vai usar muito

- **Seguir fluxo** (clique com o botão direito no pacote → Seguir → Fluxo TCP): mostra a conversa inteira como texto. É a forma mais rápida de ler um login em FTP ou HTTP.
- **Estatísticas → Conversas**: quem fala com quem e quanto.
- **Estatísticas → Hierarquia de protocolos**: quais protocolos aparecem na captura.
- **Arquivo → Exportar objetos → HTTP**: recupera arquivos baixados durante a captura.

## tshark: o Wireshark no terminal

O `tshark` vem junto com o Wireshark e aceita os filtros de exibição:

```bash
tshark -r web.pcap -Y 'http.request.method == "POST"'
```

## Prática no laboratório: senhas em texto puro

Com o Kali e o Metasploitable 2 na rede isolada:

1. Abra o Wireshark na interface do laboratório e comece a capturar.
2. Num terminal, entre no FTP do alvo com o usuário `msfadmin` e a senha `msfadmin` (o login padrão do Metasploitable 2):

```bash
ftp 192.168.56.101
```

3. No Wireshark, filtre por `ftp` e procure as linhas `USER` e `PASS`. A senha aparece em texto puro.
4. Clique com o botão direito num pacote FTP → Seguir → Fluxo TCP e leia a conversa inteira.
5. Agora faça o mesmo login por SSH (`ssh msfadmin@192.168.56.101`) e filtre por `ssh`. O conteúdo aparece **criptografado**: essa é a diferença na prática.
6. Rode um `nmap -sS` no alvo durante a captura e use o filtro de inícios de conexão. Veja o scan acontecendo pacote por pacote.

Guarde as capturas (`Arquivo → Salvar como`, em `~/lab/metasploitable/`). Elas servem de prova no relatório.

## Tarefas

- [ ] Listei as interfaces com `tcpdump -D`
- [ ] Capturei e salvei um arquivo `.pcap` com o tcpdump
- [ ] Abri a captura no Wireshark
- [ ] Usei um filtro de exibição e um filtro de captura
- [ ] Vi a senha do FTP em texto puro com "Seguir fluxo TCP"
- [ ] Comparei com o SSH, que aparece criptografado
- [ ] Vi um scan do nmap acontecendo no Wireshark
