# Edições, versões e plataformas

Existe um Kali para quase todo tipo de equipamento. Todos usam os mesmos pacotes; o que muda é a forma de instalar e rodar.

## Como ler o número da versão

As versões seguem o formato **ano.número**: `2025.1` é a primeira imagem de 2025, `2025.2` a segunda, e assim por diante. Normalmente saem quatro por ano, uma por trimestre.

## Imagens para baixar

| Imagem | O que é | Quando usar |
| --- | --- | --- |
| **Installer** | Instalador completo | Instalar no disco ou numa VM do zero |
| **NetInstaller** | Instalador pequeno que baixa o resto pela internet | Internet boa e download inicial menor |
| **Live** | Roda direto do pendrive, sem instalar | Usar em vários PCs ou testar antes |
| **Máquinas virtuais** | Prontas para VirtualBox, VMware, QEMU e Hyper-V | O jeito mais rápido de começar |
| **ARM** | Para placas como o Raspberry Pi | Projetos com hardware pequeno e barato |
| **Nuvem** | Imagens para provedores como AWS e Azure | Testes autorizados a partir da internet |
| **Contêineres** | Imagens para Docker e semelhantes | Rodar ferramentas isoladas, sem interface |
| **WSL** | Kali dentro do Windows (com Win-KeX para interface gráfica) | Quem usa Windows e quer o terminal do Kali |

Todas ficam em [kali.org/get-kali](https://www.kali.org/get-kali/).

## Kali NetHunter

Versão para celulares Android. Tem três níveis:

- **NetHunter Rootless**: funciona em qualquer Android, sem modificar o aparelho, mas com recursos limitados.
- **NetHunter Lite**: para aparelhos com root, mais recursos.
- **NetHunter completo**: exige um kernel próprio para o aparelho e libera ataques de Wi-Fi e USB.

## Kali Purple

Lançado em 2023 como prévia técnica, é a edição voltada à **defesa** (blue team e purple team): monitoramento, detecção de ataques e resposta a incidentes. O Kali tradicional é voltado ao ataque autorizado (red team).

## Ambientes gráficos

O padrão é o **Xfce**, leve e rápido. Também há imagens e pacotes para **GNOME** e **KDE Plasma**, para quem prefere outro visual.

## Modo Undercover

O comando `kali-undercover` deixa a área de trabalho parecida com a do Windows. Serve para usar o Kali em lugares públicos sem chamar atenção. Rode de novo para voltar ao normal.

## Tarefas

- [ ] Sei qual imagem baixar para o meu caso
- [ ] Sei a diferença entre o Kali tradicional e o Kali Purple
- [ ] Testei o `kali-undercover` (e voltei ao normal)
