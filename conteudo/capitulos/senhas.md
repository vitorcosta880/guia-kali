# Ataques a senhas

Senha fraca é uma das formas mais comuns de invasão. Este capítulo mostra como testar a força das senhas de duas maneiras: contra um serviço de login (online) e contra hashes que você já capturou (offline). Sempre no laboratório.

> **Só com autorização.** Testar senhas de contas de terceiros, inclusive "só para ver se a senha é fraca", é acesso não autorizado e crime. Use o seu laboratório ou contas que são suas.

## Dois tipos de ataque

| Tipo | Contra o quê | Ferramentas | Barulho |
| --- | --- | --- | --- |
| **Online** | Um serviço de login que está no ar (SSH, FTP, formulário web) | hydra | Alto: cada tentativa vai pela rede e fica no log |
| **Offline** | Hashes de senha que você já tem (de um arquivo, de um dump) | John the Ripper, hashcat | Nenhum: roda na sua máquina |

O ataque offline é muito mais rápido e silencioso, mas exige que você já tenha os hashes. Por isso ele vem depois de enumerar e explorar.

## O que é um hash

Um hash é o resultado de uma função que transforma a senha num texto fixo e, na prática, não se desfaz. O sistema guarda o hash, não a senha.

- Para conferir o login, ele faz o hash do que você digitou e compara.
- Para "quebrar", a ferramenta testa milhões de senhas, faz o hash de cada uma e vê qual bate.

Por isso não se "descriptografa" um hash: você **adivinha** a senha certa.

## Wordlists

Um ataque de dicionário testa uma lista de senhas prováveis. A lista mais famosa já vem no Kali:

```bash
ls -lh /usr/share/wordlists/
sudo gunzip /usr/share/wordlists/rockyou.txt.gz   # a primeira vez, para descompactar
wc -l /usr/share/wordlists/rockyou.txt
```

A `rockyou.txt` tem mais de 14 milhões de senhas reais, que vazaram de um site em 2009. É o ponto de partida de quase todo ataque.

Para criar listas sob medida, há o **crunch** (gera combinações) e o **cewl** (monta uma lista a partir das palavras de um site).

## Ataque online com hydra

O hydra testa usuário e senha contra um serviço no ar. Use contra o Metasploitable.

**SSH:**

```bash
hydra -l msfadmin -P /usr/share/wordlists/rockyou.txt ssh://192.168.56.101 -t 4
```

- `-l` um usuário; `-L lista.txt` para vários.
- `-P` a lista de senhas; `-p senha` para uma só.
- `-t 4` quantas tentativas ao mesmo tempo. Baixo para não travar o serviço.

**FTP:**

```bash
hydra -l msfadmin -P senhas.txt ftp://192.168.56.101
```

**Formulário web** (o alvo responde com uma mensagem quando a senha está errada; passe essa mensagem para o hydra saber a diferença):

```bash
hydra -l admin -P senhas.txt 192.168.56.101 http-post-form \
  "/dvwa/login.php:username=^USER^&password=^PASS^:Login failed"
```

> Cuidado: em serviços reais, muitas tentativas **bloqueiam a conta** ou derrubam o serviço. No laboratório é seguro; em trabalho real, siga o contrato.

## Ataque offline com John the Ripper

O **John** quebra hashes na sua máquina. Para treinar, crie um usuário no próprio Kali e junte os arquivos de senha num formato que ele entende:

```bash
sudo useradd -m teste
echo "teste:senha123" | sudo chpasswd
sudo unshadow /etc/passwd /etc/shadow > hashes.txt
john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt
john --show hashes.txt
```

- `unshadow` junta `/etc/passwd` e `/etc/shadow` no formato do John.
- `--show` mostra as senhas já quebradas.
- Sem `--wordlist`, o John tenta sozinho um modo que mistura palavras e variações.

Apague o usuário de teste depois: `sudo userdel -r teste`.

## Ataque offline com hashcat

O **hashcat** faz o mesmo, mas usa a **placa de vídeo** (GPU), o que é muito mais rápido. Numa VM sem GPU ele roda na CPU, mais devagar, mas serve para aprender.

Primeiro você precisa saber o **tipo** do hash (o número do modo). O hashcat tem uma referência e também há o `hashid`:

```bash
hashid '$1$xyz$abc...'
hashcat -m 0 hashes.txt /usr/share/wordlists/rockyou.txt      # 0 = MD5
hashcat -m 1800 hashes.txt /usr/share/wordlists/rockyou.txt   # 1800 = senhas do Linux (sha512crypt)
hashcat --show -m 1800 hashes.txt
```

Modos comuns: `0` (MD5), `100` (SHA1), `1800` (sha512crypt do Linux), `1000` (NTLM do Windows).

## Regras

Em vez de só testar a lista como está, as **regras** criam variações: `senha` vira `Senha`, `senha1`, `s3nha`, `senha!`. É como as pessoas escolhem senhas de verdade.

```bash
john --wordlist=/usr/share/wordlists/rockyou.txt --rules hashes.txt
hashcat -m 1800 hashes.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule
```

## Como se defender (para o relatório)

- Senhas longas, de preferência frases.
- Bloquear a conta após algumas tentativas (contra ataque online).
- Usar segundo fator (2FA).
- Guardar senhas com hashes fortes e lentos (bcrypt, Argon2), nunca MD5.

## Prática no laboratório

1. Rode o hydra contra o SSH do Metasploitable com a `rockyou.txt` e ache a senha do `msfadmin`.
2. No Kali, crie o usuário de teste acima e quebre o hash dele com o John.
3. Gere um hash MD5 de uma palavra simples e quebre com o hashcat no modo 0:

```bash
echo -n senha123 | md5sum
```

4. Repita o ataque do John com `--rules` e veja quebrar senhas que antes resistiam.
5. Apague o usuário de teste.

## Tarefas

- [ ] Descompactei e contei a `rockyou.txt`
- [ ] Achei a senha do SSH com o hydra
- [ ] Quebrei um hash do Linux com o John
- [ ] Quebrei um hash MD5 com o hashcat
- [ ] Testei o John com `--rules`
- [ ] Apaguei o usuário de teste
