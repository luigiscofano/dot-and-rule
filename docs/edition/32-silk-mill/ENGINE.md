# Silk Mill — motor e certificação (revisão 2)

## Regras

Cada célula contém dois fios independentes. O jogador precisa completar a
grade e conectar todas as pontas da borda a pontas com símbolos iguais.
Um fio pode ligar duas pontas de qualquer lado da grade, inclusive do
mesmo lado: não há direção, entrada obrigatória ou transformação de figuras.
Uma cruz permite cruzar dois fios sem misturá-los. É proibido fechar um
ciclo interno, mesmo que as pistas externas do restante do tabuleiro
coincidam.

| Peça | Primeiro fio | Segundo fio |
|---|---|---|
| 1 · Cruz | Norte–Sul | Oeste–Leste |
| 2 · Curvas | Norte–Leste | Oeste–Sul |
| 3 · Curvas espelhadas | Norte–Oeste | Sul–Leste |

A casa vazia não faz parte da solução; peças fixas não podem ser alteradas.
Nos níveis fáceis, somente as duas primeiras peças são oferecidas. A
terceira entra gradualmente nos médios e, a partir dos difíceis, é
comprovadamente necessária. A partida não exige um total artificial de
curvas de cada tipo: são as pistas que determinam a peça.

O formato `{w,h,inp,out,givens,tiles,solution,kind}` mantém as dimensões,
os símbolos das margens (`inp`: topo e esquerda; `out`: baixo e direita),
as peças fixas indexadas por linha a partir de zero e as peças oferecidas.
Os nomes históricos `inp`/`out` não impõem direção. Os valores dos símbolos
são círculo (1), triângulo (2) e quadrado (3). A solução armazenada é usada
na certificação, não na jogabilidade nem nas dicas.

O exemplo fixo **SM-EX-01**, aprovado no 25/12/2026, tem três peças
impressas nos índices 0, 4, 5. As margens são:
- topo: quadrado, quadrado, círculo;
- esquerda: quadrado, círculo, triângulo;
- baixo: quadrado, triângulo, triângulo;
- direita: triângulo, círculo, círculo.

O solucionador e o oráculo independente certificam uma única solução para
essas margens e peças fixas. O exemplo ensina as três peças sem revelar
uma fase oficial.

## Solver e dicas

Cada aresta interna é um vértice compartilhado pelas duas células vizinhas.
As margens têm grau um e guardam um símbolo fixo. A aplicação de uma peça
une dois pares de arestas, sem unir os fios entre si. Uma estrutura de união
reversível mantém:

- componentes e rótulos dos caminhos parciais;
- quantidade de pontas da borda já conectadas;
- rejeição de união entre símbolos diferentes, fechamento de ciclo ou
  mais de duas pontas;
- restauração exata do estado ao testar uma alternativa.

O solver propaga peças com apenas uma conexão legal; quando necessário
divide a menor escolha restante. Respeita o limite de busca: um limite
atingido nunca prova impossibilidade ou unicidade. Uma dica local exclui
as conexões que já contradizem um fio conhecido. Se ainda houver
alternativas, prova que nenhuma completa a grade antes de afirmar uma peça
obrigatória. As duas pontas só recebem destaque de pista atendida quando
estão realmente conectadas, independentemente de suas margens.

## Campanha e dificuldade

São 100 fases únicas com dificuldade ordenada por área, quantidade de
espelhadas na solução, deduções globais, casas abertas e ramificações.
A geração rejeita ciclos, distribui os três símbolos entre os fios e
adiciona apenas pistas necessárias à unicidade (podendo manter algumas
extras nas fáceis). Curvas espelhadas em casas editáveis tornam-se
obrigatórias naturalmente pela solução única.

| Faixa | Fases | Grade | Casas livres | Espelhadas editáveis | Média de espelhadas abertas | Deduções globais |
|---|---:|---|---:|---:|---:|---:|
| Fácil | 10 | 3×3 | 4–8 | 0 | 0,0 | 0–1 |
| Médio | 15 | 4×3 | 6–10 | 1–3 | 1,9 | 0–6 |
| Difícil | 25 | 4×4 | 8–11 | 2–5 | 3,8 | 1–6 |
| Muito difícil | 25 | 5×4 | 10–13 | 4–7 | 5,3 | 2–7 |
| Extremo | 25 | 5×5 | 12–14 | 5–9 | 6,5 | 3–8 |

A dificuldade usa evidência lógica e estrutural; não é uma medida empírica
do tempo humano.

Os 60 diários certificados seguem os blocos das cinco dificuldades,
sem repetir a campanha nem os arranjos de solução (considerando as oito
simetrias da grade, a troca das curvas em uma reflexão e a renomeação dos
símbolos). O estoque público mantém as datas e as faixas existentes. A migração idempotente converte também o acervo remoto da revisão antiga na exportação ou reposição, sem alterar outros jogos.
O gerador aleatório usa as mesmas regras e passa pela validação de
unicidade e faixa, rejeitando tabuleiros já publicados.

A revisão 2 altera regras, mapas e peças, portanto não reaproveita
rascunhos da revisão 1 em campanha, diário ou aleatório. As conclusões e
créditos históricos permanecem associados às chaves estáveis.

## Reprodução e testes

```sh
node tools/build-silkmill.mjs
node tools/daily-ledger.mjs export data/daily-bootstrap.json src/app/daily-stock.mjs
node tools/build-silkmill.mjs --check
node --test tests/silkmill.test.mjs
node tests/silkmill-browser.mjs
```

O teste usa um segundo algoritmo, que enumera as peças e percorre componentes
de portas, sem utilizar a estrutura reversível do solver. Certifica as 100
fases, os 60 diários, as alternativas de cada dica, a ausência de repetições,
a proibição de ciclos, as conexões nas mesmas margens e o uso obrigatório
de espelhadas em células livres a partir do Médio (inclusive todas as
fases a partir de 26). A auditoria do navegador testa ciclos de cliques,
a legenda por dificuldade, a aparência das peças fixas e das margens,
dicas, undo, vitória e os quatro idiomas.
