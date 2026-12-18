# Escrita de relatório

O relatório é a entrega do pentest. O cliente não viu o que você fez: ele lê o documento. Um teste técnico brilhante com relatório ruim vale pouco; um teste simples com relatório claro vale muito. Esta é a parte que diferencia um profissional.

## Para quem você escreve

Um mesmo relatório é lido por duas plateias diferentes:

- **Gestores**: querem saber o risco para o negócio e o que decidir. Leem o resumo executivo.
- **Técnicos**: vão corrigir as falhas. Leem os detalhes e o passo a passo.

Por isso o relatório tem duas camadas: uma de negócio e uma técnica.

## Anote durante, não no fim

Relatório bom nasce das anotações feitas na hora. Para cada achado, guarde enquanto trabalha:

- O comando exato e a saída.
- Prints com data e hora.
- O IP e a URL afetados.
- O horário de cada teste.

Use uma pasta por projeto (`~/lab/cliente/`) e ferramentas de anotação do Kali como **CherryTree** ou **Obsidian**. Sem anotação, você reconstrói de memória e erra.

## Estrutura do relatório

| Seção | O que contém |
| --- | --- |
| **Capa** | Cliente, tipo de teste, datas, autor, aviso de confidencialidade |
| **Resumo executivo** | 1 a 2 páginas, sem jargão, para gestores: o que foi testado, o risco geral, os principais achados |
| **Escopo** | O que entrou e o que ficou de fora (IPs, domínios, datas, horários permitidos) |
| **Metodologia** | Como você testou e qual padrão seguiu (ex.: OWASP, PTES) |
| **Achados** | O coração do relatório: uma ficha por vulnerabilidade |
| **Conclusão** | Visão geral da postura de segurança e recomendações de prazo |
| **Anexos** | Saídas completas, listas de portas, scripts |

## A ficha de cada achado

Cada vulnerabilidade vira uma ficha com estes campos:

- **Título**: claro e direto ("Injeção de SQL no login").
- **Severidade**: Crítica, Alta, Média, Baixa ou Informativa.
- **Descrição**: o que é a falha, em linguagem simples.
- **Impacto**: o que um atacante consegue com ela (roubar dados, virar admin).
- **Onde**: o IP, a URL, o parâmetro.
- **Prova (PoC)**: o passo a passo para reproduzir, com comandos e prints.
- **Recomendação**: como corrigir, de forma concreta.
- **Referências**: links (OWASP, CVE, CWE).

## Severidade: CVSS

Para dar a nota de severidade com um critério, use o **CVSS** (Common Vulnerability Scoring System). Ele gera uma nota de 0 a 10 a partir de fatores como facilidade de explorar e impacto.

| Nota CVSS | Severidade |
| --- | --- |
| 9.0 – 10.0 | Crítica |
| 7.0 – 8.9 | Alta |
| 4.0 – 6.9 | Média |
| 0.1 – 3.9 | Baixa |

Há calculadoras oficiais online. O importante é que a nota seja justificável, não um chute.

## Como escrever a recomendação

A recomendação é o que o cliente mais usa. Ela deve ser concreta:

- **Ruim**: "Corrigir a injeção de SQL."
- **Boa**: "Usar consultas parametrizadas (prepared statements) em todas as consultas que recebem dados do usuário, começando pelo parâmetro `id` da página de login."

Sempre que possível, cite o capítulo deste guia onde a defesa apareceu: cada falha foi mostrada com a sua correção.

## Tom e cuidados

- **Factual, sem drama.** Relate o que aconteceu, não "o sistema é um desastre".
- **Sem culpar pessoas.** O foco é o sistema, não quem o configurou.
- **Confidencial.** O relatório é um mapa de ataque: trate como documento sensível. Combine com o cliente como entregar (criptografado) e por quanto tempo guardar.
- **Priorize.** Comece pelos achados críticos. O cliente tem tempo e orçamento limitados.

## Ferramentas

- **Modelos prontos**: a OffSec e a SANS publicam templates de relatório de pentest.
- **Markdown → PDF**: escreva em Markdown e converta com o `pandoc`:

```bash
sudo apt install -y pandoc texlive-latex-base
pandoc relatorio.md -o relatorio.pdf
```

- **Faraday** e **Dradis**: organizam achados de vários testes e ajudam a gerar o relatório.

## Prática: relatório do laboratório

Monte um relatório de uma página do seu teste no Metasploitable:

1. Escolha **um** achado (ex.: vsftpd 2.3.4 com backdoor).
2. Preencha a ficha completa: título, severidade, descrição, impacto, onde, prova e recomendação.
3. Escreva um resumo executivo de um parágrafo, sem jargão.
4. Converta para PDF com o `pandoc`.

Esse exercício junta tudo o que você aprendeu: o achado veio da enumeração, a prova da exploração, e a recomendação da defesa de cada capítulo.

## Tarefas

- [ ] Anotei comandos, saídas e prints durante um teste
- [ ] Escrevi a ficha completa de um achado
- [ ] Dei a severidade usando o CVSS
- [ ] Escrevi um resumo executivo sem jargão
- [ ] Gerei o PDF com o pandoc
