# Formas de instalar

Para começar, use uma máquina virtual: é segura, não mexe no seu sistema principal e permite tirar *snapshots* antes de testar algo arriscado.

| Forma | Indicada para | Vantagem | Desvantagem |
| --- | --- | --- | --- |
| Máquina virtual (VirtualBox, VMware, Hyper-V) | Iniciantes e laboratório | Isolada, snapshots, fácil de recriar | Divide RAM e CPU com o host; Wi-Fi exige adaptador USB |
| Live USB (com ou sem persistência) | Usar em vários PCs | Não instala nada no disco | Mais lento; sem persistência perde tudo ao desligar |
| WSL no Windows (com Win-KeX) | Quem usa Windows e quer só o terminal | Leve, integrado ao Windows | Acesso limitado a rede e hardware |
| Instalação no disco (bare metal / dual boot) | Uso intenso e hardware dedicado | Desempenho total, acesso direto ao Wi-Fi | Risco de apagar dados no dual boot |
| Nuvem (AWS, Azure etc.) | Testes autorizados pela internet | Sempre ligado, IP público | Custo; atenção às regras do provedor |
| Kali NetHunter (Android) | Testes móveis | Portátil | Recursos completos exigem celular compatível |

**Requisitos mínimos:** 2 GB de RAM e 20 GB de disco. Para conforto, 4 GB de RAM ou mais e 40 GB de disco.

Baixe as imagens só do site oficial, [kali.org/get-kali](https://www.kali.org/get-kali/), e confira o hash SHA256.

## Tarefas

- [ ] Escolhi a forma de instalação
- [ ] Confirmei que meu PC tem RAM e disco suficientes
