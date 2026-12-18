# Como o Kali surgiu

O Kali Linux foi lançado em 13 de março de 2013 pela Offensive Security (hoje OffSec). Ele substituiu o BackTrack, a distribuição de pentest mais usada até então, e foi reconstruído do zero sobre o Debian.

## Linha do tempo

| Ano | Marco |
| --- | --- |
| 2004 | **Whoppix**: sistema de segurança em live CD, baseado no Knoppix |
| 2005 | **WHAX**, sucessor do Whoppix, agora baseado no Slax. No mesmo ano surge o concorrente **Auditor Security Collection**, também baseado no Knoppix |
| 2006 | WHAX e Auditor se unem e nasce o **BackTrack** (primeira versão em 26 de maio de 2006) |
| 2007 | Mati Aharoni e Devon Kearns fundam a **Offensive Security**, que passa a cuidar do BackTrack |
| 2013 | **Kali Linux 1.0** (13 de março): o BackTrack é reescrito do zero sobre o Debian |
| 2014 | **Kali NetHunter** 1.0 (setembro): o Kali chega a celulares Android, começando pelos aparelhos Nexus |
| 2015 | **Kali 2.0** (11 de agosto), com visual novo e base no Debian Jessie |
| 2016 | **Kali Rolling** (janeiro): o Kali passa a seguir o Debian Testing e a se atualizar continuamente |
| 2019 | Kali 2019.4: o **Xfce** vira o ambiente gráfico padrão |
| 2020 | Kali 2020.1: o usuário padrão deixa de ser o **root**. Kali 2020.4: o **zsh** vira o shell padrão |
| 2023 | Kali 2023.1, nos 10 anos do projeto: chega o **Kali Purple**, voltado à defesa |

## Por que trocar o BackTrack pelo Kali?

O BackTrack era baseado no Ubuntu e tinha muitas ferramentas compiladas à mão. Isso dificultava atualizar o sistema e manter tudo funcionando junto.

Com o Kali, a equipe passou a empacotar cada ferramenta no padrão Debian, em repositórios próprios. Na prática:

- dá para atualizar tudo com `apt`, como em qualquer Debian;
- cada ferramenta vira um pacote que pode ser instalado ou removido sozinho;
- o sistema segue as regras de organização de pastas do Linux (o padrão FHS).

## De onde vem o nome?

Muita gente diz que "Kali" vem da deusa hindu Kali. A equipe do projeto, porém, disse em entrevista que só queria um nome novo, que soasse bem, pudesse ser registrado e não se confundisse com muitos resultados nas buscas. Não há confirmação oficial da ligação com a deusa.

O nome **BackTrack** veio de uma gíria interna da equipe para depuração: "back tracking through the logs", algo como "voltar pelos logs".

## Quem mantém o Kali hoje

A OffSec, empresa de treinamento e certificação em segurança (dona da certificação OSCP), financia e mantém o Kali. O sistema é gratuito, de código aberto, e qualquer pessoa pode baixar, estudar e modificar.

## Fontes

- [Kali Linux — 10 anos e a história do projeto (kali.org)](https://www.kali.org/blog/10-years/)
- [Histórico de versões do Kali (kali.org)](https://www.kali.org/releases/)
- [História do Kali NetHunter (kali.org)](https://www.kali.org/docs/introduction/kali-nethunter-history/)
- [Kali laid bare (TechRadar), com a entrevista sobre o nome](https://www.techradar.com/pro/kali-laid-bare-the-most-famous-linux-hacking-distro-of-all-time)
- [Kali Linux (Wikipédia)](https://pt.wikipedia.org/wiki/Kali_Linux)

## Tarefas

- [ ] Sei explicar de onde o Kali veio (Whoppix → WHAX/Auditor → BackTrack → Kali)
- [ ] Sei por que o Kali foi reconstruído sobre o Debian
