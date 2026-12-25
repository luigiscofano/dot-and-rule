# Silk Mill — motor e certificação

## Regras e dados

As regras reproduzem a seção **Silk Mill** do *Caderno de invenções*, p. 17
e p. 37 (solução e primeira dedução), e o protótipo HTML offline original.
Cada fio tem um dos três símbolos: círculo (1), triângulo (2), quadrado (3).
Cada célula recebe os fios de cima e da esquerda, nessa ordem:

- Diferentes: peça 1 (cruz) preserva os trilhos; peça 2 (curvas) troca-os.
- Iguais: peça 3 (losango), obrigatória, avança ambos no ciclo
  círculo → triângulo → quadrado → círculo.
- Peça 0 representa uma célula ainda vazia, nunca uma solução.
- As pistas dadas são fixas. Os fios que saem devem coincidir exatamente
  com os símbolos impressos na base e na margem direita.

O formato `{w,h,inp,out,givens,solution,kind}` guarda as dimensões,
entradas (topo, esquerda), saídas (base, direita), peças fixas indexadas a
partir de zero e solução certificada. As posições seguem a ordem por linhas.

## Solver e dicas

O solver aplica consistência de arcos à relação finita das 15 transições
válidas, incluindo os quatro fios e a peça de cada célula. Isso permite
propagar a partir das entradas ou saídas, sem privilegiar apenas o início
do tear. Depois, se necessário, divide o domínio de uma peça com menor
número de alternativas. Limites de busca nunca equivalem a uma prova de
inexistência ou unicidade.

Uma dica local expõe o encontro de símbolos iguais, a origem de saídas
iguais ou a restrição acumulada de fios conhecidos. Quando não há
dedução local, testa cada alternativa de uma peça contra as restrições
completas antes de afirmar que a peça é obrigatória. A simulação parcial
não inventa fios desconhecidos e aponta incompatibilidades de peças e saídas.

## Campanha e dificuldade

100 tabuleiros: 10 fáceis (3×3), 15 médios (4×3), 25 difíceis (4×4),
25 muito difíceis (5×4) e 25 extremos (5×5). A geração cria um tear válido,
obtém as saídas pelas regras, acrescenta pistas até eliminar alternativas
reais e seleciona uma amostra distribuída em ordem estritamente crescente
da pontuação: área, deduções globais necessárias, casas livres, ramificação
e passagens de propagação. Não é uma medição empírica do tempo humano.

| Faixa | Casas livres | Deduções globais | Nós pesquisados | Passagens |
|---|---:|---:|---:|---:|
| Fácil | 5–8 | 0–1 | 1–3 | 3–10 |
| Médio | 7–12 | 0–2 | 1–7 | 3–13 |
| Difícil | 10–16 | 0–3 | 1–11 | 3–18 |
| Muito difícil | 13–20 | 0–5 | 1–25 | 2–42 |
| Extremo | 15–24 | 0–6 | 1–21 | 7–34 |

A reserva tem 60 desafios certificados. O calendário público começa em 25/12/2026, usa a mesma data final de reposição dos demais jogos e programa as cinco dificuldades em blocos de cinco dias. Campanha e
diários não repetem tabuleiro (considerando rotação cíclica dos rótulos e
transposição) nem arranjo de solução (considerando transposição). A
geração por semente é determinística. Após o período certificado, o sistema
de diários deve continuar conferindo unicidade e exclusão de repetições.

## Reproduzir e testar

```sh
node tools/build-silkmill.mjs
node --test tests/silkmill.test.mjs
```

O teste valida a primeira fase original e as 15 transições. Um oráculo
independente baseado no avanço linha a linha conta soluções reais de cada
uma das 100 fases e dos 60 diários. Cada alternativa excluída em cada
dica da campanha também é testada individualmente pelo oráculo. Verifica
certificação, determinismo, distribuição das faixas, pontuação crescente,
assinaturas distintas, conflitos, e vitória pela simulação concreta.
