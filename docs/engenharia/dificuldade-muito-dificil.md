# Muito difícil: medida de raciocínio e prova de partida

A partida aleatória oferece **Fácil, Médio, Difícil e Muito difícil** nos 29
jogos. Escolha a faixa e gere uma partida. Se a busca não encontrar uma fase
válida dentro do limite, tente novamente; o jogo não diminui a dificuldade por
conta própria. As 290 fases da campanha permanecem inalteradas.

## O que foi medido

As três faixas originais conservam seus cortes de carga editorial. Para as duas
faixas superiores, uma segunda medida compara decisões do jogador **dentro da
mesma mecânica**. Difícil fica no corte ou abaixo; Muito difícil precisa ficar
estritamente acima. Para obter candidatos, os dois usam a mesma geometria
do respectivo gerador Difícil; não se aumenta o tabuleiro para cumprir o corte.

| Tipo de jogo | Evidência usada |
|---|---|
| Rotas | A partir do caminho único, conta alternativas erradas que ainda passam pelas regras imediatas após até três passos simulados, com peso maior para alternativas mais persistentes. |
| Grade de pistas | Ondas de propagação, decisões em aberto, cruzamento de restrições e alternativas ainda compatíveis. |
| Pares e regiões | Ligações concorrentes, intersecções, uso disputado de pontos médios ou fronteiras entre regiões. |
| Anéis, rotações e sobreposição | Alvos contestados, ligações que competem e diferentes peças capazes de contribuir para a mesma indicação. |
| Impressões e espelho | Interferência visual, vizinhança de tinta coincidente e divergente, posições em relação ao eixo e dispersão. Regras locais independentes não viram busca profunda por decreto. |

O [perfil executável](../../src/logic/expert-profile.mjs) define os pesos por
jogo e os [cortes](../../src/logic/expert-cuts.mjs) registram a calibração. Os
valores não comparam jogos entre si e não representam minutos, percentis de
jogadores ou dificuldade humana medida.

## Unicidade e compatibilidade

Quando as tentativas regulares falham, o gerador verifica uma pequena reserva
de sementes da **mesma faixa**, sem resposta incluída.

O filtro revalida a fase e procura uma segunda solução. Se a prova for
inconclusiva, é descartada. Para tarefas de resultado direto, como Blackout,
o resultado único é determinado pelas próprias regras; em Odd Tracks, a
contagem é dada pelo modelo de paridades. Nenhum desses cálculos altera a
partida nem entrega a resposta na interface.

Em Inflow, partidas novas guardam `v2-` no identificador da semente. O gerador
começa por uma árvore, insere canais enganosos e tenta esconder pistas apenas
quando pode provar que ainda existe uma só orientação. O verificador distingue
duas setas alternativas mesmo quando as duas orientações têm as mesmas
distâncias. Partidas antigas com semente numérica não migram e podem continuar
aceitando soluções equivalentes válidas. Os geradores e estados das outras
sementes antigas continuam reproduzíveis, sem alterar seu histórico.

## Reproduzir

```sh
node --test tests/random-bands.test.mjs tests/expert.test.mjs
node tools/build-random-reserve.mjs --check
node tools/random-calibration-audit.mjs --seeds=24
node tests/expert-browser.mjs
```

A auditoria usa dois lotes determinísticos diferentes das sementes utilizadas
para escolher os cortes. Ela verifica partida não resolvida no início,
unicidade, faixa eleita e reabertura exata. O browser usa um servidor local e
testa os quatro rótulos e a retomada de uma partida em desktop e celular.

### Resultado da série independente

Dois lotes de 24 pedidos por combinação: **5.568 partidas**, nenhuma falha
e máximo de 29 tentativas. Todos os jogos tiveram de 23 a 24 tabuleiros
Muito difícil distintos por lote. Foram usadas quatro sementes da reserva
(0,29% dos 1.392 pedidos Muito difícil), todas em Inflow. O percentil 90 do
Difícil ficou abaixo do percentil 10 do Muito difícil em todos os jogos nos
dois lotes. Essas são contagens dos lotes, não uma garantia estatística sobre
todas as sementes nem um estudo realizado com jogadores.
