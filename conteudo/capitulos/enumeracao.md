# Enumeração de serviços

O nmap diz **quais** portas estão abertas. A enumeração descobre **o que há dentro** de cada serviço: usuários, pastas compartilhadas, arquivos, configurações erradas e versões. É a fase em que a maioria das falhas aparece.

> Como no capítulo anterior: só no seu laboratório ou com autorização por escrito.

## Como trabalhar

1. Pegue a lista de portas abertas do nmap.
2. Enumere **um serviço por vez**, começando pelos mais simples (FTP, HTTP, SMB).
3. Anote tudo numa tabela: porta, serviço, versão, o que achou, ideia de próximo passo.
4. Procure falhas conhecidas para cada versão com `searchsploit`.

| Porta | Serviço | Versão | Achado | Próximo passo |
| --- | --- | --- | --- | --- |
| 21 | FTP | vsftpd 2.3.4 | Login anônimo liberado | Baixar arquivos; pesquisar a versão |
| 445 | SMB | Samba 3.0.20 | Compartilhamento `tmp` aberto | Listar arquivos; pesquisar a versão |

Se uma ferramenta deste capítulo não estiver instalada, instale pelo nome: `sudo apt install <nome>`.

## Primeiro contato: o banner

Muitos serviços se apresentam assim que você conecta. Isso se chama **banner**.

```bash
nc -nv 192.168.56.101 21
```

O `nc` (netcat) abre uma conexão simples. Saia com `Ctrl+C`.

## FTP (porta 21)

O que procurar: **login anônimo**, arquivos sensíveis e permissão de escrita.

```bash
sudo nmap --script ftp-anon,ftp-syst -p 21 192.168.56.101
ftp 192.168.56.101
```

No `ftp`, tente o usuário `anonymous` com qualquer senha. Dentro dele: `ls`, `cd`, `get arquivo` para baixar e `bye` para sair.

## SSH (porta 22)

O SSH costuma ser seguro, mas a enumeração mostra a versão e quais formas de login ele aceita.

```bash
sudo nmap --script ssh2-enum-algos,ssh-auth-methods -p 22 192.168.56.101
```

Versões muito antigas e login por senha liberado são pontos de atenção. Anote e siga em frente: ataques de senha ficam para um capítulo futuro.

## SMTP (porta 25)

Alguns servidores de e-mail confirmam se um usuário existe com o comando `VRFY`.

```bash
nc -nv 192.168.56.101 25
VRFY root
```

Para testar uma lista de nomes de uma vez:

```bash
smtp-user-enum -M VRFY -U /usr/share/wordlists/metasploit/unix_users.txt -t 192.168.56.101
```

Usuários confirmados viram alvos para os próximos passos.

## DNS (porta 53)

Um servidor DNS mal configurado pode entregar **todos** os nomes de um domínio de uma vez. Isso se chama **transferência de zona**.

```bash
dig axfr @192.168.56.101 dominio.local
dnsrecon -d dominio.local -n 192.168.56.101 -t axfr
```

Troque `dominio.local` pelo domínio do laboratório. Se a transferência for recusada, está configurado certo.

## HTTP e HTTPS (portas 80, 443, 8080)

Sites costumam ter a maior quantidade de achados.

```bash
whatweb http://192.168.56.101
curl -I http://192.168.56.101
curl http://192.168.56.101/robots.txt
```

- `whatweb` identifica tecnologias: servidor, linguagem, CMS.
- `robots.txt` às vezes lista pastas que o dono queria esconder.
- Abra o site no navegador e veja o **código-fonte** (`Ctrl+U`): comentários esquecidos são comuns.

Procure pastas e arquivos que não aparecem nos links:

```bash
gobuster dir -u http://192.168.56.101 -w /usr/share/wordlists/dirb/common.txt
```

E rode uma checagem de problemas conhecidos:

```bash
nikto -h http://192.168.56.101
```

O `nikto` é barulhento: gera muitas linhas no log do servidor. Só no laboratório.

## SMB (portas 139 e 445)

O SMB é o compartilhamento de arquivos do Windows (e do Samba, no Linux). Muitas vezes deixa listar pastas e usuários sem senha.

```bash
smbclient -L //192.168.56.101 -N
smbmap -H 192.168.56.101
```

- `-L` lista os compartilhamentos; `-N` tenta sem senha.
- `smbmap` mostra a permissão de cada um (leitura, escrita).

Entre num compartilhamento aberto:

```bash
smbclient //192.168.56.101/tmp -N
```

Para uma enumeração completa (usuários, grupos, política de senha, compartilhamentos):

```bash
enum4linux -a 192.168.56.101
```

## NFS (porta 2049)

O NFS compartilha pastas entre máquinas Linux. Veja o que está exportado:

```bash
showmount -e 192.168.56.101
```

Uma linha como `/ *` significa que a raiz do sistema está aberta para qualquer um. Isso é grave.

## SNMP (porta 161, UDP)

O SNMP serve para monitorar equipamentos. Com a senha padrão (`public`), ele entrega muita informação: processos, programas instalados, interfaces e usuários.

```bash
sudo nmap -sU -p 161 192.168.56.101
snmpwalk -v2c -c public 192.168.56.101
```

## Bancos de dados (MySQL 3306, PostgreSQL 5432)

Teste se o banco aceita conexões de fora e com usuário padrão sem senha:

```bash
mysql -h 192.168.56.101 -u root
psql -h 192.168.56.101 -U postgres
```

Se entrar, liste os bancos (`SHOW DATABASES;` no MySQL, `\l` no PostgreSQL) e saia. Não altere nada.

## Prática no Metasploitable 2

Use a tabela do capítulo de nmap e enumere cada serviço. O Metasploitable 2 costuma mostrar:

- FTP com **login anônimo** liberado.
- SMB com o compartilhamento **`tmp`** aberto e lista de **usuários** no `enum4linux`.
- HTTP com várias aplicações (como **DVWA**, **Mutillidae** e **phpMyAdmin**) e pastas achadas pelo `gobuster`.
- NFS exportando a **raiz** do sistema.
- MySQL aceitando **root sem senha**.

Complete a tabela de achados. Ela é a base do relatório e dos próximos capítulos.

## Tarefas

- [ ] Peguei o banner de um serviço com `nc`
- [ ] Entrei no FTP como `anonymous`
- [ ] Listei os compartilhamentos SMB com `smbclient -L`
- [ ] Rodei o `enum4linux -a` e anotei os usuários
- [ ] Achei pastas escondidas com o `gobuster`
- [ ] Verifiquei o NFS com `showmount -e`
- [ ] Completei a tabela de achados do Metasploitable
