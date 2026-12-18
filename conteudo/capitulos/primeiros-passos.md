# Primeiros passos após instalar

Antes de usar qualquer ferramenta, atualize o sistema. Como o Kali é *rolling release*, uma imagem de poucos meses já tem centenas de pacotes desatualizados.

```bash
sudo apt update
sudo apt full-upgrade -y
sudo reboot
```

## Usuário e senha

- Desde a versão 2020.1 você entra como `kali`, não como `root`. Comandos administrativos usam `sudo`.
- Troque a senha padrão com `passwd`.

## Metapacotes: quantas ferramentas instalar

| Metapacote | O que traz |
| --- | --- |
| `kali-linux-headless` | Ferramentas de terminal, sem interface gráfica |
| `kali-linux-default` | O conjunto padrão da instalação |
| `kali-tools-top10` | As 10 ferramentas mais usadas |
| `kali-linux-large` | Conjunto ampliado |
| `kali-linux-everything` | Todas as ferramentas (dezenas de GB) |

```bash
sudo apt install -y kali-linux-large
```

Também há pacotes por área, como `kali-tools-web` e `kali-tools-wireless`.

## kali-tweaks

Rode `kali-tweaks` no terminal para ajustar o sistema por menus: metapacotes, repositórios, aparência do shell e configurações de virtualização.

## Na VM

As imagens pré-montadas já trazem os adicionais de convidado. Se instalou pela ISO, instale-os para ter tela redimensionável e área de transferência compartilhada:

```bash
sudo apt install -y virtualbox-guest-x11
```

## Tarefas

- [ ] Atualizei o sistema
- [ ] Escolhi e instalei um metapacote
- [ ] Abri o kali-tweaks e conheci as opções
