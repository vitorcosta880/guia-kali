# Como o Kali funciona por dentro

O Kali é um Debian com repositórios próprios cheios de ferramentas de segurança e alguns ajustes de fábrica. Entender isso ajuda a resolver problemas: quase toda solução que vale para o Debian vale também para o Kali.

## Base: Debian Testing

O Kali acompanha o ramo **Testing** do Debian, que recebe versões novas dos programas antes do ramo estável. A equipe do Kali junta esses pacotes aos seus, testa o conjunto e publica tudo nos repositórios do Kali.

## Rolling release

Não existe "Kali 2025" para reinstalar. O sistema recebe atualizações contínuas:

```bash
sudo apt update && sudo apt full-upgrade -y
```

As versões com número (como 2025.1, 2025.2) são **fotografias** do sistema, lançadas algumas vezes por ano para quem vai instalar do zero. Quem já instalou só precisa atualizar.

## Repositórios (ramos)

O arquivo `/etc/apt/sources.list` diz de onde o Kali baixa os pacotes:

```bash
cat /etc/apt/sources.list
```

| Ramo | Para quê | Recomendado? |
| --- | --- | --- |
| `kali-rolling` | O padrão, testado e atualizado continuamente | Sim |
| `kali-last-snapshot` | Só recebe as versões com número; muda menos | Para quem quer mais estabilidade |
| `kali-experimental` | Pacotes ainda em teste | Não, só para quem sabe o que faz |

Evite misturar repositórios do Debian ou do Ubuntu com os do Kali. É uma das formas mais comuns de quebrar o sistema.

## Metapacotes

Um metapacote é um pacote "vazio" que só serve para instalar um conjunto de outros. É assim que o Kali organiza as ferramentas:

```bash
apt-cache search kali-tools
```

Exemplos: `kali-linux-default` (o padrão), `kali-tools-web`, `kali-tools-wireless`, `kali-tools-passwords`.

## Ajustes de fábrica

- **Usuário comum** `kali`, com `sudo` para tarefas de administrador (desde 2020.1).
- **Serviços de rede desligados** por padrão, como o SSH, para não expor a máquina. Ligue só quando precisar:

```bash
sudo systemctl start ssh
```

- **Kernel com ajustes** para ferramentas que precisam de acesso especial à placa de rede, como os testes de Wi-Fi.
- **Ambiente Xfce** (leve) e **shell zsh**, com sugestões e cores no terminal.

## Código aberto

Todos os pacotes e as receitas de construção do Kali ficam públicos no GitLab do projeto ([gitlab.com/kalilinux](https://gitlab.com/kalilinux)). Qualquer um pode conferir como o sistema é montado ou gerar a própria imagem personalizada.

## Tarefas

- [ ] Abri o `/etc/apt/sources.list` e conferi que uso `kali-rolling`
- [ ] Listei os metapacotes com `apt-cache search kali-tools`
- [ ] Verifiquei que o SSH vem desligado com `systemctl status ssh`
