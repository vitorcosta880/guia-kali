# Instalação em máquina virtual (VirtualBox)

O caminho mais rápido é a imagem pré-montada para VirtualBox: você importa e já liga, sem passar pelo instalador.

1. Instale o [VirtualBox](https://www.virtualbox.org/) no seu computador.
2. Em [kali.org/get-kali](https://www.kali.org/get-kali/), escolha **Virtual Machines → VirtualBox** e baixe o arquivo `.7z`.
3. Confira o hash do arquivo e compare com o do site.
4. Extraia o `.7z` (7-Zip no Windows, `7z x` no Linux).
5. No VirtualBox, clique em **Adicionar** e selecione o arquivo `.vbox` extraído.
6. Ajuste a VM: pelo menos 4 GB de RAM e 2 CPUs, se o seu PC permitir.
7. Rede: deixe em **NAT** para ter internet. Para o laboratório, adicione uma segunda placa em **Rede Interna** ou **Host-only**.
8. Ligue a VM e entre com usuário `kali` e senha `kali`.
9. Troque a senha na hora com `passwd`.
10. Desligue a VM e tire um **snapshot** chamado "instalação limpa".

Conferir o hash:

```bash
# Linux / macOS
sha256sum arquivo.7z
```

```powershell
# Windows (PowerShell)
Get-FileHash arquivo.7z
```

Prefere instalar do zero? Baixe a imagem **Installer** (ISO), crie uma VM "Debian 64-bit" e siga o instalador gráfico. A opção padrão de particionamento ("usar o disco inteiro") é segura dentro de uma VM.

## Tarefas

- [ ] Instalei o VirtualBox
- [ ] Baixei a imagem e conferi o hash
- [ ] Importei e liguei a VM
- [ ] Troquei a senha padrão
- [ ] Tirei o snapshot "instalação limpa"
