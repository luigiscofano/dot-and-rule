# Progressão editorial: Ripple, Cascade, Slantwise e Sight Line

[Índice de engenharia](README.md) · [Metodologia geral](dificuldade.md)

As cinco fases aprovadas de cada jogo permanecem nas posições 1, 3, 5, 7
e 9 com as mesmas pistas. As posições pares recebem sementes fixas e
parâmetros exclusivos da campanha. A geração aleatória por semente não
usa esses parâmetros. Cada fase foi validada com o solucionador e com as
mesmas ações e critérios de vitória da interface.

## Conclusões simultâneas, não ordem de varredura

Uma rodada de dedução lê os candidatos do início dela. A consequência
de uma pista só afeta as demais pistas na rodada seguinte. Isso mede
a profundidade das dependências sem depender da ordem em que as pistas
ficam no arquivo. O perfil separa rodadas que reduzem opções, posições
resolvidas na primeira rodada e posições ainda abertas no ponto fixo.

| Jogo | Composição do perfil | Níveis 1–10 |
|---|---|---|
| Ripple | Área + 4 × pontos ocultos + 2 × rodadas + 3 × posições residuais | 21 · 32 · 42 · 51 · 61 · 73 · 84 · 84 · 85 · 88 |
| Cascade | 2 × lacunas + rodadas + posições residuais | 8 · 12 · 15 · 19 · 24 · 27 · 31 · 46 · 59 · 68 |
| Slantwise | Casas a preencher + 2 × rodadas | 12 · 17 · 21 · 28 · 36 · 43 · 49 · 54 · 62 · 77 |
| Sight Line | 4 × área + 4 × rodadas + posições residuais | 44 · 52 · 78 · 88 · 118 · 119 · 120 · 132 · 164 · 179 |

- **Ripple** combina distância ortogonal e exclusões por proximidade. Na
  fase 2 as duas ondas locais bastam; na fase 6 restam dez candidatas
  para cruzar. As fases 7 e 8 ocupam o mesmo patamar sem repetir mapa.
  Para a fase 10, a grade continua 6×6 e o ponto fixo deixa mais casas
  por examinar do que na fase 9.
- **Cascade** alterna inferência a partir do símbolo de baixo e dedução
  pelo par de cima. A fase 6 estende a dependência para sete rodadas,
  a fase 8 chega a dez e a fase 10 exige doze. A fase 9 é um desafio de
  comparação residual, diferente da cadeia longa da fase 10.
- **Slantwise** combina vértices satisfeitos e vértices que precisam de
  todos os vizinhos restantes. A fase 10 passa a 7×7 e exige quatorze
  rodadas, contra treze na nona. Todas as fases se resolvem por deduções
  locais encadeadas sem depender de busca de alternativas.
- **Sight Line** alterna raios diretos que propagam consequências e raios
  concorrentes que deixam candidatas indefinidas. As fases 5–7 são um
  patamar próximo de prática em 5×5. A fase 10 conserva a grade 6×6 da
  fase 9 e passa de zero a quinze casas residuais após a propagação.

As curvas representam critérios de curadoria, não tempos medidos com
pessoas. Dimensão, profundidade e ambiguidade residual são sinais
distintos; não se trata de uma comparação entre jogos, nem de evidência
sobre os cortes de dificuldade do modo aleatório. O teste verifica
unicidade, igualdade das âncoras, vitória pelas ações reais, estabilidade
amostral das sementes aleatórias e distinção mesmo sob as simetrias de
cada tabuleiro.

```sh
node --test tests/deduction-campaign.test.mjs
node tools/build-campaign.mjs --check
```
