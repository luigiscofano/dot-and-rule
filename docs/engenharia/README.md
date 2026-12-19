# Engenharia: primeira rodada de validação

[Início](../../README.md) · [Documentação](../README.md) · [Motores](../../src/logic/README.md)

## O que existe

- Inflow, Tandem e Split Vote têm regras independentes do DOM e do gabarito usado pela prévia.
- As três campanhas candidatas contêm 10 tabuleiros cada: cinco originais nas posições ímpares e cinco gerados, sem resposta distribuída junto. Todos os 30 foram resolvidos pelo código; a ordem de dificuldade ainda exige calibração.
- Para Tandem e Split Vote, o teste separado confirmou solução única nos 20 tabuleiros candidatos. Inflow não exige solução única; o verificador está coberto por um caso com duas rotas válidas.
- Dicas desses motores retornam identificadores de raciocínio ou conflito. Ainda não há interface ligando esses identificadores a textos traduzidos ou realces.
- A regressão do protótipo abrange os 29 jogos, mas os demais 26 ainda precisam de lógica independente e não devem ser marcados como concluídos.
- O navegador gráfico não foi validado: o executável local não estava disponível e o servidor local não abriu no navegador remoto. A checagem da prévia foi executada em Node.

## Reprodução

```sh
node --test tests/logic.test.mjs
node tools/build-campaign.mjs --check
node tools/generator-audit.mjs
```

A tabela é de uma execução local de 100 sementes por combinação. “Distintos” compara os dados dos tabuleiros serializados; não prova que tabuleiros não sejam isomorfos. Tempos são de Node.js nesta máquina, não de celulares. Faixas usam tamanho, pistas e parâmetros do problema; não constituem validação empírica de dificuldade humana.

| Motor | Faixa | Tabuleiros distintos / 100 | Falhas | P95 (ms) | Máx. (ms) |
|---|---|---:|---:|---:|---:|
| Inflow | easy | 98 | 0 | 0.56 | 1.98 |
| Inflow | medium | 100 | 0 | 0.29 | 0.37 |
| Inflow | hard | 100 | 0 | 4.01 | 14.50 |
| Tandem | easy | 100 | 0 | 0.54 | 1.33 |
| Tandem | medium | 100 | 0 | 2.95 | 4.13 |
| Tandem | hard | 100 | 0 | 25.48 | 33.05 |
| Split Vote | easy | 100 | 0 | 0.11 | 0.77 |
| Split Vote | medium | 100 | 0 | 0.17 | 0.96 |
| Split Vote | hard | 100 | 0 | 0.22 | 0.64 |

<details>
<summary>Integração inicial dos três jogos</summary>

A interface em `index.html` conecta os motores de Inflow, Tandem e Split Vote.
A [documentação da aplicação](../../src/app/README.md) distingue o que é
jogável nesta etapa das exigências ainda abertas. A matriz mantém as 29
linhas separadas. Os 30 mapas desta etapa continuam candidatos, não
certificados pela revisão de dificuldade.

</details>

<details>
<summary>Tabuleiros de reflexão e sobreposição</summary>

Mirror Line calcula a condição de vitória por reflexão no eixo, e Blackout por
diferença simétrica das impressões. Os testes reproduzem os gabaritos das
dez âncoras sem ler o gabarito no motor, conferem os vinte tabuleiros das
duas campanhas e verificam seiscentas gerações nos três níveis. No teste de
diversidade, cada combinação deve produzir pelo menos 95 tabuleiros
distintos em 100 sementes; sementes distintas podem produzir um desenho igual.
A progressão usa tamanho, orientação e sobreposições, ainda sem calibração humana.

</details>
