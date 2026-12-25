# Crownwake — motor e certificação

**Categoria:** Posição. **Identificador estável:** `31`.

O tabuleiro é uma mesa circular, com os assentos numerados internamente a partir do topo, no sentido horário. O jogador coloca exatamente a quantidade indicada de coroas. Cada pista mede a distância em passos até a **primeira** coroa, sem contar o próprio assento: um assento coroado lê no sentido horário; um assento vazio lê no sentido anti-horário. Pistas não proíbem uma coroa no próprio assento. O ciclo de marcação é vazio → coroa → × → vazio. Basta satisfazer as pistas com a quantidade correta de coroas; os × são opcionais e não precisam ocupar todos os demais assentos. No tabuleiro interativo, o × é dimensionado proporcionalmente e centralizado no assento.

A mecânica e os quatro protótipos de referência foram conferidos no *Caderno de Invenções*, página 3, e no *Dot-and-Rule-Offline.html*, catálogo `crown`. O nível 1 preserva o tabuleiro original de oito assentos e três coroas. A coleção restante é inédita dentro deste conjunto; isso não é uma afirmação de novidade mundial.

## Formato dos dados

```js
{
  type: 'crownwake',
  size: 8, w: 8, h: 1,
  crowns: 3,
  clues: [
    {seat: 2, value: 1}, {seat: 3, value: 2},
    {seat: 4, value: 2}, {seat: 6, value: 3}
  ]
}
```

O estado de cada assento é `0` (indefinido), `1` (coroa) ou `2` (×). O motor aceita arrays ou `board.shapes` na verificação da partida e nas dicas. A lista de soluções é sempre calculada a partir das pistas e quantidade; o campo opcional `solution` não é consultado para validar uma jogada.

## Resolvedor

Cada pista dá duas possibilidades:

- Assento coroado: todos os assentos intermediários no sentido horário ficam vazios, e o assento no número de passos indicado recebe uma coroa.
- Assento vazio: a mesma condição aparece no sentido anti-horário.

Representamos cada imposição por dois conjuntos disjuntos de bits (coroas, vazios). Descartamos uma direção se chocar com o estado parcial ou exceder a quantidade total de coroas/vazios. Se restar apenas uma direção, propagamos suas consequências. Se ambas restarem, propagamos o que ambas exigem. A contagem exata permite preencher todos os assentos restantes quando a quantidade de coroas ou vazios é atingida.

A busca exaustiva repete essa propagação antes de dividir o problema em duas hipóteses sobre um assento. São consideradas todas as possibilidades relevantes, sem escolher rumos com base no gabarito. A busca pode parar cedo quando já encontrou o limite solicitado de soluções; `limit: 2` é suficiente para verificar unicidade. A certificação independente dos tabuleiros enumera diretamente as combinações de coroas e calcula as distâncias circulares, sem usar a propagação.

## Dicas dedutivas

Primeiro, procure consequências comuns das duas direções, uma direção que ficou obrigatória, ou uma quantidade já satisfeita. Se a propagação parar, teste cada marcação hipotética de um assento: uma contradição derivada por propagação prova que a direção oposta é obrigatória. A dica retorna apenas um assento e a justificativa lógica.

Se uma jogada incorreta impossibilitar a solução, o mecanismo encontra um subconjunto mínimo por inclusão das marcas incompatíveis. Não afirma que uma marca qualquer está errada isoladamente. Todas as fases da campanha e todos os diários preparados admitem deduções até a conclusão usando apenas as regras e contradições de uma hipótese por vez.

## Campanha: 100 fases

A seleção usa o número de assentos, a densidade das pistas e o esforço medido pelo resolvedor dedutivo. O escore de ordenação é:

```
100 × assentos + 12 × contradições + testes de hipótese
+ rodadas de propagação + arredondamento(10 × (1 − densidade))
```

É uma estimativa de complexidade lógica, não uma medição de tempo humano. Todos os escores crescem estritamente de uma fase para a seguinte. As faixas reservadas respeitam a divisão uniforme do catálogo.

| Dificuldade | Fases | Assentos | Densidade média | Escore |
|---|---:|---:|---:|---:|
| Fácil | 10 | 8–9 | 74,7% | 853–936 |
| Médio | 15 | 10–11 | 67,5% | 1005–1183 |
| Difícil | 25 | 12–14 | 56,8% | 1207–1469 |
| Muito difícil | 25 | 15–17 | 47,6% | 1522–1838 |
| Extremamente difícil | 25 | 18–20 | 42,6% | 1841–2081 |

O gerador começa com uma disposição aleatória determinística de coroas, calcula as pistas e tenta removê-las, aceitando somente níveis com solução única e prova dedutiva. As assinaturas do tabuleiro e da solução são normalizadas por rotação, eliminando duplicatas circulares mesmo que o ponto inicial seja diferente.

## Diários

A reserva certificada contém 60 tabuleiros, nas cinco dificuldades. O calendário público começa em 25/12/2026; o acervo diário usa o mesmo horizonte de reposição dos demais jogos e distribui uma dificuldade por dia em cada bloco de cinco. Nenhum tabuleiro ou solução circular coincide com uma fase da campanha nem com outro diário da reserva. O motor aceita uma semente e conjuntos de exclusão explícitos para gerar novos níveis com o mesmo critério. O arquivo de reserva é determinístico.

## Reprodução e testes

```sh
node tools/generate-crownwake.mjs
node --test tests/crownwake.test.mjs
```

Os testes cobrem a regra dos quatro protótipos, as 160 soluções por dois métodos independentes, 160 chaves e soluções normalizadas distintas, o crescimento de dificuldade, a validade de cada dica durante partidas completas, conflitos, marcação opcional de vazios e determinismo nas cinco faixas.
