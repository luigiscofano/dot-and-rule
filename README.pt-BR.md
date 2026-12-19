**[Jogar no celular](https://luigiscofano.github.io/dot-and-rule/)** · **[Jogar no computador](https://luigiscofano.github.io/dot-and-rule/)**

Jogue no navegador, sem precisar entrar em uma conta. No iPhone, abra no Safari; para instalar, toque em Compartilhar → Adicionar à Tela de Início.

<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>

[English](README.md) · [Português brasileiro](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md)

# Dot & Rule.

Coleção editorial de lógica visual, dedução e reconhecimento de padrões. **Luigi Scofano de Araujo.**

[![Tandem · Capturas reais](docs/galeria/jogos/28-desktop-light.webp)](docs/galeria/jogos/28-desktop-light.webp)

A referência aprovada contém 145 tabuleiros. A aplicação conecta 29 motores a dez tabuleiros de campanha por jogo e quatro faixas com semente (Fácil, Médio, Difícil e Muito difícil; [como a dificuldade é verificada](docs/engenharia/dificuldade-muito-dificil.md)). Um tabuleiro pode ser jogável e ainda estar em avaliação de dificuldade.

As novas partidas Muito difícil usam a fase 10 de cada jogo como referência de tamanho e de complexidade das pistas ou rotas.

A edição jogável está publicada no GitHub Pages.

[Jogue localmente](#play) · [Coleção de jogos](#games) · [Livros](#books) · [Guias e verificação](#verification)

<a id="play"></a>
## Jogue localmente

Execute o comando abaixo a partir de um clone e abra o endereço local. No Windows, use `py` em vez de `python3`. Não é preciso criar conta, configurar ou fornecer dados pessoais.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/)

<details>
<summary>Interface, idiomas, instalação e temas</summary>

O progresso fica no navegador. Em localhost ou HTTPS, use o comando de instalação onde disponível; no Safari para iPhone, Compartilhar → Adicionar à Tela de Início. É preciso concluir a primeira visita para jogar offline.

Inglês é o padrão; também há português brasileiro, espanhol e francês. A assinatura e os nomes dos jogos são invariáveis. Os temas claro e escuro têm paletas distintas. A navegação e os rótulos não dependem de um idioma ou de cor.

O app abre no menu, não em um tabuleiro. Escolha um estilo ou veja todos os jogos, depois selecione um título. O botão Menu volta ao catálogo sem perder o progresso. A abertura respeita a preferência por movimento reduzido. A marca completa fica visível por um instante antes de dar lugar ao menu.

O modo livre é o padrão. Ative Modo assistido dentro de qualquer jogo para bloquear uma jogada que torna o tabuleiro impossível de resolver, sem revelar a solução. Se a verificação não for conclusiva, o jogo informa isso. Dica, Desfazer e Refazer continuam separados.

[Modo offline](docs/engenharia/pwa.md)

Use Voltar ao menu para trocar de jogo. Fase aleatória fica ao lado do seletor da campanha. Ao concluir, uma animação discreta indica a vitória e aparecem as setas de fase anterior e próxima fase.

As fases da campanha ganham contorno contínuo quando concluídas sem usar o modo assistido, pontilhado quando houve assistência; vitórias antigas sem modo registrado exibem apenas o ✓. O estado de conclusão fica no botão da fase, sem uma legenda separada no jogo.

</details>

<a id="games"></a>
## Coleção de jogos

<details>
<summary>01 · Mirror Line</summary>

**Posição. Simetria perpendicular**

**Regras e objetivo:** Marque o reflexo de cada ponto impresso do outro lado do eixo vermelho.

**Símbolos e pistas:** Eixo vermelho: espelho; pontos escuros: fonte impressa; novos pontos: reflexo.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Toque para marcar. O ponto impresso e o reflexo devem ficar à mesma distância do eixo. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Trace uma perpendicular ao eixo. Conte a mesma distância do outro lado; não gire o padrão.

**Erro comum:** Não gire a figura inteira; só a distância perpendicular ao eixo muda de lado.

**Estratégia avançada:** Num eixo diagonal, um ponto refletido pode mudar tanto de linha quanto de coluna. Compare as distâncias perpendiculares e confira primeiro os pontos mais próximos do eixo.

**Progressão:** Passar de um eixo reto para um diagonal elimina o atalho de comparar só por coluna.

[![Diagrama independente de prática: Mirror Line](docs/edition/01-mirror-line/practice.png)](docs/edition/01-mirror-line/practice.png)

<a href="docs/galeria/jogos/01-desktop-light.webp"><img src="docs/galeria/jogos/01-desktop-light.webp" width="225" alt="Mirror Line · Capturas reais"></a>
<a href="docs/galeria/jogos/01-mobile-dark.webp"><img src="docs/galeria/jogos/01-mobile-dark.webp" width="225" alt="Mirror Line · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pontos originais | |
|---|---|---:|---|
| 01 | 4 × 4 | 3 | Referência |
| 02 | 4 × 4 | 4 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 5 × 5 | 7 | Referência |
| 06 | 6 × 6 | 9 | Tabuleiro semeado |
| 07 | 6 × 6 | 11 | Referência |
| 08 | 7 × 7 | 11 | Tabuleiro semeado |
| 09 | 7 × 7 | 15 | Referência |
| 10 | 8 × 8 | 16 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pontos originais | |
|---|---|---:|---|
| Fácil | 4 × 4 | 4 |  |
| Médio | 6 × 6 | 9 |  |
| Difícil | 8 × 8 | 16 |  |

[Manual PDF](docs/edition/01-mirror-line/manual.pdf) · [README](docs/edition/01-mirror-line/README.md) · [Código](src/logic/prints.mjs)

</details>

<details>
<summary>02 · Blackout</summary>

**Posição. Comparação e cancelamento**

**Regras e objetivo:** Marque as casas com ponto em apenas uma das duas impressões. Pontos coincidentes se anulam.

**Símbolos e pistas:** Folhas de cima: entradas; folha de baixo: casas em que as estampas diferem.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Compare as impressões linha a linha e toque nas casas que diferem, na grade inferior. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Compare a mesma posição nas duas folhas. Tinta nas duas se anula; só uma diferença deixa marca.

**Erro comum:** Um ponto nas duas folhas deixa a casa correspondente vazia.

**Estratégia avançada:** Se as estampas forem muito parecidas, confira uma faixa horizontal por vez. Conte as marcas da faixa só depois de cancelar as coincidências aos pares.

**Progressão:** Estampas maiores e mais coincidências dificultam enxergar as diferenças de um olhar.

[![Diagrama independente de prática: Blackout](docs/edition/02-blackout/practice.png)](docs/edition/02-blackout/practice.png)

<a href="docs/galeria/jogos/02-desktop-light.webp"><img src="docs/galeria/jogos/02-desktop-light.webp" width="225" alt="Blackout · Capturas reais"></a>
<a href="docs/galeria/jogos/02-mobile-dark.webp"><img src="docs/galeria/jogos/02-mobile-dark.webp" width="225" alt="Blackout · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | marcas coincidentes | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 2 | Tabuleiro semeado |
| 03 | 4 × 4 | 4 | Referência |
| 04 | 4 × 4 | 4 | Tabuleiro semeado |
| 05 | 5 × 5 | 7 | Referência |
| 06 | 6 × 6 | 9 | Tabuleiro semeado |
| 07 | 6 × 6 | 11 | Referência |
| 08 | 6 × 6 | 11 | Tabuleiro semeado |
| 09 | 7 × 7 | 14 | Referência |
| 10 | 8 × 8 | 23 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | marcas coincidentes | |
|---|---|---:|---|
| Fácil | 4 × 4 | 4 |  |
| Médio | 6 × 6 | 11 |  |
| Difícil | 8 × 8 | 25 |  |

[Manual PDF](docs/edition/02-blackout/manual.pdf) · [README](docs/edition/02-blackout/README.md) · [Código](src/logic/prints.mjs)

</details>

<details>
<summary>03 · Ripple</summary>

**Posição. Distância e exclusão**

**Regras e objetivo:** Encontre os pontos ocultos. Cada pista indica a distância ao ponto mais próximo; conte passos pelos lados, inclusive sobre pistas.

**Símbolos e pistas:** Números: distâncias ao ponto mais próximo; cruzes: casas impossíveis; contador: pontos encontrados.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Um ponto não pode ficar mais perto da pista que a distância indicada. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Conte a distância por linhas e colunas, não pelas diagonais. Compare as posições possíveis mais próximas de cada pista numérica.

**Erro comum:** Uma pista não é parede nem casa em que se pode marcar um ponto oculto.

**Estratégia avançada:** Uma pista alta exclui todas as casas mais próximas que seu número. Cruze essas zonas proibidas antes de buscar um ponto que atenda duas pistas de uma vez.

**Progressão:** Faixas de distância sobrepostas exigem combinar deduções de várias pistas.

[![Diagrama independente de prática: Ripple](docs/edition/03-ripple/practice.png)](docs/edition/03-ripple/practice.png)

<a href="docs/galeria/jogos/03-desktop-light.webp"><img src="docs/galeria/jogos/03-desktop-light.webp" width="225" alt="Ripple · Capturas reais"></a>
<a href="docs/galeria/jogos/03-mobile-dark.webp"><img src="docs/galeria/jogos/03-mobile-dark.webp" width="225" alt="Ripple · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pontos ocultos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 3 | Referência |
| 04 | 5 × 5 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 4 | Referência |
| 06 | 5 × 5 | 4 | Tabuleiro semeado |
| 07 | 6 × 6 | 4 | Referência |
| 08 | 6 × 6 | 4 | Tabuleiro semeado |
| 09 | 6 × 6 | 5 | Referência |
| 10 | 6 × 6 | 5 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pontos ocultos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Médio | 5 × 5 | 4 |  |
| Difícil | 6 × 6 | 6 |  |

[Manual PDF](docs/edition/03-ripple/manual.pdf) · [README](docs/edition/03-ripple/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>04 · Rigid Line</summary>

**Posição. Cruze restrições em dois sentidos**

**Regras e objetivo:** Marque um ponto por coluna. As pistas acima indicam o desnível entre colunas vizinhas. As pistas à esquerda contam pontos por linha. Evite as listras.

**Símbolos e pistas:** Acima: diferenças absolutas de altura; à esquerda: totais por linha; listras: casas proibidas.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Comece pelas colunas com menos casas livres. Os pontos em colunas vizinhas se ligam automaticamente. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Desnível zero coloca os pontos na mesma linha. Se não for zero, teste subir e descer antes de marcar.

**Erro comum:** Um desnível de dois permite subir ou descer duas linhas, não marcar dois pontos a mais.

**Estratégia avançada:** Quando várias colunas vizinhas têm a mesma altura, trate o grupo como uma decisão. O trecho inteiro precisa caber no total de uma linha, e uma única listra exclui essa altura do grupo inteiro.

**Progressão:** Tabuleiros mais largos deixam totais distantes influenciar escolhas iniciais.

[![Diagrama independente de prática: Rigid Line](docs/edition/04-rigid-line/practice.png)](docs/edition/04-rigid-line/practice.png)

<a href="docs/galeria/jogos/04-desktop-light.webp"><img src="docs/galeria/jogos/04-desktop-light.webp" width="225" alt="Rigid Line · Capturas reais"></a>
<a href="docs/galeria/jogos/04-mobile-dark.webp"><img src="docs/galeria/jogos/04-mobile-dark.webp" width="225" alt="Rigid Line · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | desníveis | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Referência |
| 02 | 5 × 3 | 4 | Tabuleiro semeado |
| 03 | 5 × 4 | 4 | Referência |
| 04 | 6 × 5 | 3 | Tabuleiro semeado |
| 05 | 6 × 5 | 5 | Referência |
| 06 | 7 × 5 | 5 | Tabuleiro semeado |
| 07 | 7 × 5 | 6 | Referência |
| 08 | 7 × 6 | 6 | Tabuleiro semeado |
| 09 | 7 × 6 | 6 | Referência |
| 10 | 8 × 6 | 6 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | desníveis | |
|---|---|---:|---|
| Fácil | 4 × 3 | 1 |  |
| Médio | 6 × 5 | 4 |  |
| Difícil | 8 × 6 | 7 |  |

[Manual PDF](docs/edition/04-rigid-line/manual.pdf) · [README](docs/edition/04-rigid-line/README.md) · [Código](src/logic/rigid-line.mjs)

</details>

<details>
<summary>05 · Beacon Run</summary>

**Linhas. Acompanhe rota e contatos laterais**

**Regras e objetivo:** Ligue o círculo ao quadrado por casas vizinhas pelos lados. Não repita casas nem passe pelos números. Cada número conta as suas vizinhas laterais na rota, inclusive as pontas.

**Símbolos e pistas:** Círculo: partida; quadrado: chegada; números: contatos ortogonais com a rota.

**Controles:** Toque na próxima casa ao lado da ponta. Pistas sublinhadas já têm vizinhas suficientes. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Conte os contatos da rota em cada pista enquanto avança. Deixe espaço para as pistas que ainda não alcançou.

**Erro comum:** Não entre na casa do farol e conte também as duas pontas da rota.

**Estratégia avançada:** Se um farol já tem contatos suficientes, um desvio não pode tocá-lo de novo. Antes de passar por uma saída estreita, confira quantos contatos disponíveis restam para um farol incompleto.

**Progressão:** Fases posteriores dão espaço a desvios que consomem um contato necessário a outro farol.

[![Diagrama independente de prática: Beacon Run](docs/edition/05-beacon-run/practice.png)](docs/edition/05-beacon-run/practice.png)

<a href="docs/galeria/jogos/05-desktop-light.webp"><img src="docs/galeria/jogos/05-desktop-light.webp" width="225" alt="Beacon Run · Capturas reais"></a>
<a href="docs/galeria/jogos/05-mobile-dark.webp"><img src="docs/galeria/jogos/05-mobile-dark.webp" width="225" alt="Beacon Run · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Referência |
| 02 | 4 × 4 | 8 | Tabuleiro semeado |
| 03 | 4 × 4 | 8 | Referência |
| 04 | 4 × 5 | 13 | Tabuleiro semeado |
| 05 | 5 × 5 | 16 | Referência |
| 06 | 5 × 5 | 18 | Tabuleiro semeado |
| 07 | 5 × 5 | 18 | Referência |
| 08 | 5 × 6 | 21 | Tabuleiro semeado |
| 09 | 6 × 6 | 22 | Referência |
| 10 | 6 × 6 | 22 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| Fácil | 4 × 4 | 8 |  |
| Médio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 22 |  |

[Manual PDF](docs/edition/05-beacon-run/manual.pdf) · [README](docs/edition/05-beacon-run/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>06 · Inflow</summary>

**Linhas. Acompanhe distâncias em grafo dirigido**

**Regras e objetivo:** Oriente todos os nós até o zero pelos canais. Um número indica quantas arestas separam aquele nó do zero.

**Símbolos e pistas:** Zero: único destino; canais: arestas permitidas; setas: sentido; números: distâncias exatas.

**Controles:** Toque em um nó para percorrer seus canais em sentido horário ou selecione dois nós vizinhos para ligá-los. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Resolva primeiro a rota dos nós próximos do zero. Se duas rotas se unem, elas compartilham todas as arestas restantes.

**Erro comum:** Chegar ao zero é necessário, mas não atende a pista quatro se a rota usar três ou cinco arestas.

**Estratégia avançada:** Numa junção, raciocine de trás para a frente, a partir do zero. Depois que duas rotas se unem, a distância restante é a mesma; uma direção que contradiga qualquer uma das pistas não serve.

**Progressão:** Mais junções fazem rotas aparentemente independentes compartilharem restrições.

[![Diagrama independente de prática: Inflow](docs/edition/06-inflow/practice.png)](docs/edition/06-inflow/practice.png)

<a href="docs/galeria/jogos/06-desktop-light.webp"><img src="docs/galeria/jogos/06-desktop-light.webp" width="225" alt="Inflow · Capturas reais"></a>
<a href="docs/galeria/jogos/06-mobile-dark.webp"><img src="docs/galeria/jogos/06-mobile-dark.webp" width="225" alt="Inflow · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | junções | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 3 × 3 | 4 | Tabuleiro semeado |
| 03 | 4 × 3 | 7 | Referência |
| 04 | 4 × 3 | 5 | Tabuleiro semeado |
| 05 | 4 × 3 | 4 | Referência |
| 06 | 4 × 4 | 6 | Tabuleiro semeado |
| 07 | 4 × 4 | 8 | Referência |
| 08 | 5 × 4 | 14 | Tabuleiro semeado |
| 09 | 5 × 5 | 14 | Referência |
| 10 | 6 × 5 | 17 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | junções | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Médio | 4 × 4 | 6 |  |
| Difícil | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/06-inflow/manual.pdf) · [README](docs/edition/06-inflow/README.md) · [Código](src/logic/inflow.mjs)

</details>

<details>
<summary>07 · Underpass</summary>

**Linhas. Conte pontas incidentes e propague limites**

**Regras e objetivo:** Preencha as casas vazias com traços horizontais ou verticais. Cada pista conta as pontas vizinhas voltadas para ela.

**Símbolos e pistas:** Números: totais de pontas; traços: orientação horizontal ou vertical.

**Controles:** Acione a mesma casa para alternar: horizontal, vertical e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Um traço pode alcançar duas pistas. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Teste quais posições vizinhas podem contribuir para a pista. Uma orientação que não a toca não conta.

**Erro comum:** Um traço vizinho só conta quando uma ponta de fato aponta à pista.

**Estratégia avançada:** Quando duas pistas dividem uma escolha, confira o efeito do traço nas duas pontas. Se uma pista está completa, nenhuma vizinha ainda livre pode apontar para ela.

**Progressão:** Mais vizinhos compartilhados fazem uma decisão iniciar uma cadeia de restrições.

[![Diagrama independente de prática: Underpass](docs/edition/07-underpass/practice.png)](docs/edition/07-underpass/practice.png)

<a href="docs/galeria/jogos/07-desktop-light.webp"><img src="docs/galeria/jogos/07-desktop-light.webp" width="225" alt="Underpass · Capturas reais"></a>
<a href="docs/galeria/jogos/07-mobile-dark.webp"><img src="docs/galeria/jogos/07-mobile-dark.webp" width="225" alt="Underpass · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | casas ligadas a várias pistas | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Referência |
| 02 | 3 × 3 | 5 | Tabuleiro semeado |
| 03 | 4 × 4 | 8 | Referência |
| 04 | 4 × 4 | 7 | Tabuleiro semeado |
| 05 | 5 × 5 | 12 | Referência |
| 06 | 5 × 5 | 11 | Tabuleiro semeado |
| 07 | 6 × 6 | 18 | Referência |
| 08 | 7 × 7 | 18 | Tabuleiro semeado |
| 09 | 7 × 7 | 24 | Referência |
| 10 | 8 × 8 | 29 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | casas ligadas a várias pistas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Médio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 13 |  |

[Manual PDF](docs/edition/07-underpass/manual.pdf) · [README](docs/edition/07-underpass/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>08 · Cascade</summary>

**Padrões. Deduza uma regra local nos dois sentidos**

**Regras e objetivo:** Cada símbolo de baixo vem dos dois acima. Se forem diferentes, use o que falta. Se forem iguais, avance no ciclo.

**Símbolos e pistas:** Ponto, triângulo e quadrado: ciclo; símbolos fixos: pistas; casas vazias: valores a escolher.

**Controles:** Acione a mesma casa para alternar: ponto, triângulo, quadrado e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Os símbolos impressos também dão pistas para cima. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Leia os dois pais e a peça abaixo deles. Pais iguais avançam para o próximo símbolo; diferentes produzem o símbolo que falta.

**Erro comum:** Entradas iguais não copiam o símbolo: use o próximo do ciclo.

**Estratégia avançada:** Quando um símbolo de baixo está fixo, liste os pares que o produzem. Cruze essa lista com os pares permitidos pelo vizinho antes de tentar um dos símbolos de cima.

**Progressão:** Linhas superiores pouco preenchidas pedem inferência a partir das pistas de baixo.

[![Diagrama independente de prática: Cascade](docs/edition/08-cascade/practice.png)](docs/edition/08-cascade/practice.png)

<a href="docs/galeria/jogos/08-desktop-light.webp"><img src="docs/galeria/jogos/08-desktop-light.webp" width="225" alt="Cascade · Capturas reais"></a>
<a href="docs/galeria/jogos/08-mobile-dark.webp"><img src="docs/galeria/jogos/08-mobile-dark.webp" width="225" alt="Cascade · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 linhas | 3 | Referência |
| 02 | 4 linhas | 5 | Tabuleiro semeado |
| 03 | 4 linhas | 6 | Referência |
| 04 | 4 linhas | 6 | Tabuleiro semeado |
| 05 | 5 linhas | 10 | Referência |
| 06 | 5 linhas | 10 | Tabuleiro semeado |
| 07 | 6 linhas | 14 | Referência |
| 08 | 7 linhas | 18 | Tabuleiro semeado |
| 09 | 7 linhas | 20 | Referência |
| 10 | 8 linhas | 28 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 4 linhas | 5 |  |
| Médio | 5 linhas | 9 |  |
| Difícil | 7 linhas | 20 |  |

[Manual PDF](docs/edition/08-cascade/manual.pdf) · [README](docs/edition/08-cascade/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>09 · Offset</summary>

**Posição. Cruze duas permutações**

**Regras e objetivo:** Marque um ponto por linha e coluna. À esquerda, a pista indica a diferença de colunas entre os pontos de duas linhas vizinhas. No alto, indica a diferença de linhas entre os pontos de duas colunas vizinhas.

**Símbolos e pistas:** Números à esquerda: diferença de colunas entre linhas; acima: diferença de linhas entre colunas; pontos fixos contam.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Os pontos fixos contam; compare os saltos indicados nos dois eixos. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Aplique as restrições de linha e coluna separadamente. Uma casa que cabe na linha ainda pode contrariar a coluna.

**Erro comum:** Uma distância horizontal à esquerda não diz qual dos dois pontos fica mais à direita.

**Estratégia avançada:** Um salto de N−1 usa as duas posições extremas do eixo. Confira qual orientação também cabe nas pistas do outro eixo; a distância sozinha não indica o sentido.

**Progressão:** Pistas ausentes e maior largura deixam mais opções para eliminar cruzando os eixos.

[![Diagrama independente de prática: Offset](docs/edition/09-offset/practice.png)](docs/edition/09-offset/practice.png)

<a href="docs/galeria/jogos/09-desktop-light.webp"><img src="docs/galeria/jogos/09-desktop-light.webp" width="225" alt="Offset · Capturas reais"></a>
<a href="docs/galeria/jogos/09-mobile-dark.webp"><img src="docs/galeria/jogos/09-mobile-dark.webp" width="225" alt="Offset · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | distâncias ocultas | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Referência |
| 02 | 4 × 4 | 0 | Tabuleiro semeado |
| 03 | 4 × 4 | 0 | Referência |
| 04 | 4 × 4 | 1 | Tabuleiro semeado |
| 05 | 5 × 5 | 0 | Referência |
| 06 | 5 × 5 | 2 | Tabuleiro semeado |
| 07 | 6 × 6 | 0 | Referência |
| 08 | 6 × 6 | 1 | Tabuleiro semeado |
| 09 | 7 × 7 | 0 | Referência |
| 10 | 7 × 7 | 3 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | distâncias ocultas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 1 |  |
| Médio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/09-offset/manual.pdf) · [README](docs/edition/09-offset/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>10 · Misprint</summary>

**Padrões. Identifique uma exceção após rotação**

**Regras e objetivo:** Cada cópia girada ganhou ou perdeu um ponto. Marque o erro em cada uma.

**Símbolos e pistas:** Quatro estampas giradas; rótulos de rotação distinguem as cópias; contorno marca um erro.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Alinhe as cópias ou amplie uma delas. Toque no ponto excedente ou na casa vazia. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Alinhe as quatro impressões antes de comparar as posições. Distinga o motivo comum de uma marca isolada de uma só impressão.

**Erro comum:** A posição divergente pode estar vazia; não procure apenas marcas impressas.

**Estratégia avançada:** Use o alinhamento antes de julgar um desenho quase simétrico. A marca que falta também é o erro: selecione sua casa vazia naquela cópia, não um ponto vizinho.

**Progressão:** Mais tinta e quase simetrias dificultam a comparação antes de alinhar posições correspondentes.

[![Diagrama independente de prática: Misprint](docs/edition/10-misprint/practice.png)](docs/edition/10-misprint/practice.png)

<a href="docs/galeria/jogos/10-desktop-light.webp"><img src="docs/galeria/jogos/10-desktop-light.webp" width="225" alt="Misprint · Capturas reais"></a>
<a href="docs/galeria/jogos/10-mobile-dark.webp"><img src="docs/galeria/jogos/10-mobile-dark.webp" width="225" alt="Misprint · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | marcas visíveis | |
|---|---|---:|---|
| 01 | 2 × 2 | 8 | Referência |
| 02 | 3 × 3 | 10 | Tabuleiro semeado |
| 03 | 3 × 3 | 16 | Referência |
| 04 | 3 × 3 | 20 | Tabuleiro semeado |
| 05 | 4 × 4 | 28 | Referência |
| 06 | 5 × 5 | 34 | Tabuleiro semeado |
| 07 | 5 × 5 | 52 | Referência |
| 08 | 6 × 6 | 54 | Tabuleiro semeado |
| 09 | 6 × 6 | 72 | Referência |
| 10 | 7 × 7 | 64 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | marcas visíveis | |
|---|---|---:|---|
| Fácil | 3 × 3 | 14 |  |
| Médio | 5 × 5 | 38 |  |
| Difícil | 7 × 7 | 68 |  |

[Manual PDF](docs/edition/10-misprint/manual.pdf) · [README](docs/edition/10-misprint/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>11 · Skip Turn</summary>

**Linhas. Planeje passos alternados de olho nas duas paradas.**

**Regras e objetivo:** Ligue o círculo vazio ao ponto cheio e pare nos dois losangos. Alterne passos de uma e duas casas, começando por uma. Vire 90° após cada passo e não reutilize pontos.

**Símbolos e pistas:** Círculo vazio: início; ponto cheio: chegada; losangos: pousos obrigatórios; contorno: ponta da rota.

**Controles:** Toque na casa de destino. Um passo de duas casas não pode cruzar a rota anterior nem saltar um losango ou a chegada. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Confira a casa intermediária a cada passo de duas casas. O passo longo não pode pular losango nem chegada.

**Erro comum:** Passar por um losango num passo de duas casas não conta como pouso; o salto não é permitido.

**Estratégia avançada:** Parta de cada losango nos dois comprimentos e compare qual chegada deixa espaço para a curva seguinte.

**Progressão:** Em rotas longas, fica mais difícil conciliar a ordem dos losangos com a alternância dos comprimentos.

[![Diagrama independente de prática: Skip Turn](docs/edition/11-skip-turn/practice.png)](docs/edition/11-skip-turn/practice.png)

<a href="docs/galeria/jogos/11-desktop-light.webp"><img src="docs/galeria/jogos/11-desktop-light.webp" width="225" alt="Skip Turn · Capturas reais"></a>
<a href="docs/galeria/jogos/11-mobile-dark.webp"><img src="docs/galeria/jogos/11-mobile-dark.webp" width="225" alt="Skip Turn · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referência |
| 02 | 4 × 4 | 5 | Tabuleiro semeado |
| 03 | 5 × 5 | 8 | Referência |
| 04 | 5 × 5 | 8 | Tabuleiro semeado |
| 05 | 5 × 5 | 8 | Referência |
| 06 | 6 × 6 | 12 | Tabuleiro semeado |
| 07 | 7 × 7 | 15 | Referência |
| 08 | 7 × 7 | 16 | Tabuleiro semeado |
| 09 | 7 × 7 | 19 | Referência |
| 10 | 8 × 8 | 23 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| Fácil | 5 × 5 | 5 |  |
| Médio | 6 × 6 | 10 |  |
| Difícil | 7 × 7 | 12 |  |

[Manual PDF](docs/edition/11-skip-turn/manual.pdf) · [README](docs/edition/11-skip-turn/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>12 · Pulse Ring</summary>

**Padrões. Deduza emissores a partir das restrições de envio e recebimento.**

**Regras e objetivo:** Ative quatro posições. Cada uma envia um pulso às duas seguintes no sentido horário e à posição oposta. Alcance as metas.

**Símbolos e pistas:** Posições acesas emitem pulsos; as frações mostram o recebido sobre a meta. Casas sem número não têm meta impressa.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Escolha até quatro emissores. A fração mostra os pulsos recebidos sobre a meta. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Uma meta zero elimina todos os interruptores que enviariam pulso a ela. Conte os sinais recebidos, não os interruptores vizinhos.

**Erro comum:** A meta não conta emissores vizinhos quaisquer; só as duas posições anteriores e a oposta podem enviar pulso.

**Estratégia avançada:** Cruze duas metas que compartilham um emissor e conte quantas das quatro ativações ainda faltam.

**Progressão:** A dificuldade muda pelas metas mostradas e pela sobreposição de fontes, não pelo tamanho do anel.

[![Diagrama independente de prática: Pulse Ring](docs/edition/12-pulse-ring/practice.png)](docs/edition/12-pulse-ring/practice.png)

<a href="docs/galeria/jogos/12-desktop-light.webp"><img src="docs/galeria/jogos/12-desktop-light.webp" width="225" alt="Pulse Ring · Capturas reais"></a>
<a href="docs/galeria/jogos/12-mobile-dark.webp"><img src="docs/galeria/jogos/12-mobile-dark.webp" width="225" alt="Pulse Ring · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | metas ocultas | |
|---|---|---:|---|
| 01 | 12 posições | 0 | Referência |
| 02 | 12 posições | 1 | Tabuleiro semeado |
| 03 | 12 posições | 3 | Referência |
| 04 | 12 posições | 4 | Tabuleiro semeado |
| 05 | 12 posições | 5 | Referência |
| 06 | 12 posições | 5 | Tabuleiro semeado |
| 07 | 12 posições | 6 | Referência |
| 08 | 12 posições | 6 | Tabuleiro semeado |
| 09 | 12 posições | 7 | Referência |
| 10 | 12 posições | 8 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | metas ocultas | |
|---|---|---:|---|
| Fácil | 12 posições | 2 |  |
| Médio | 12 posições | 5 |  |
| Difícil | 12 posições | 6 |  |

[Manual PDF](docs/edition/12-pulse-ring/manual.pdf) · [README](docs/edition/12-pulse-ring/README.md) · [Código](src/logic/rings.mjs)

</details>

<details>
<summary>13 · Seams</summary>

**Linhas. Forme pares vizinhos conciliando contagens locais sobrepostas.**

**Regras e objetivo:** Una cada ponto a um vizinho pelo lado. Cada pista conta pares inteiros nas quatro casas ao redor.

**Símbolos e pistas:** Pontos são pontas; a linha indica um par; cada número na interseção vale para as quatro casas ao redor.

**Controles:** Toque em dois vizinhos pelo lado para ligá-los. Toque de novo no primeiro para cancelar. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** A pista conta pares inteiros nas quatro casas, não pontas soltas. Confira se o par não tira espaço de outra emenda necessária.

**Erro comum:** Um par só conta quando as duas pontas estão dentro das quatro casas, não quando só uma está.

**Estratégia avançada:** Um par interno comum a janelas sobrepostas consome uma unidade em cada pista e ocupa as duas pontas.

**Progressão:** Com mais pontas e janelas sobrepostas, pares locais aparentemente válidos passam a disputar vizinhos.

[![Diagrama independente de prática: Seams](docs/edition/13-seams/practice.png)](docs/edition/13-seams/practice.png)

<a href="docs/galeria/jogos/13-desktop-light.webp"><img src="docs/galeria/jogos/13-desktop-light.webp" width="225" alt="Seams · Capturas reais"></a>
<a href="docs/galeria/jogos/13-mobile-dark.webp"><img src="docs/galeria/jogos/13-mobile-dark.webp" width="225" alt="Seams · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pistas nos cruzamentos | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Referência |
| 02 | 6 × 2 | 3 | Tabuleiro semeado |
| 03 | 4 × 3 | 3 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 4 × 4 | 4 | Referência |
| 06 | 6 × 4 | 8 | Tabuleiro semeado |
| 07 | 5 × 6 | 6 | Referência |
| 08 | 6 × 6 | 15 | Tabuleiro semeado |
| 09 | 6 × 6 | 8 | Referência |
| 10 | 6 × 6 | 10 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pistas nos cruzamentos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Médio | 6 × 4 | 7 |  |
| Difícil | 8 × 6 | 14 |  |

[Manual PDF](docs/edition/13-seams/manual.pdf) · [README](docs/edition/13-seams/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>14 · Quarter Turn</summary>

**Padrões. Transforme quatro peças e concilie restrições do mosaico inteiro.**

**Regras e objetivo:** Gire as peças. Use cada ângulo uma vez e respeite os totais das linhas e colunas inteiras.

**Símbolos e pistas:** Pontos giram com a peça, os botões mostram seu ângulo e totais sublinhados já conferem.

**Controles:** Toque na peça ou no ângulo para girar 90° à direita. Totais que batem ficam sublinhados. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Acompanhe as marcas quando a peça gira. Meia-volta são dois quartos de volta; girar não é espelhar.

**Erro comum:** Não conte cada peça isoladamente: uma linha ou coluna anotada atravessa duas peças.

**Estratégia avançada:** Se dois ângulos batem com uma contagem, cruze outra pista ou reserve o ângulo obrigatório de uma peça diferente.

**Progressão:** Menos totais impressos e peças maiores exigem combinar os totais com o uso de cada ângulo uma vez.

[![Diagrama independente de prática: Quarter Turn](docs/edition/14-quarter-turn/practice.png)](docs/edition/14-quarter-turn/practice.png)

<a href="docs/galeria/jogos/14-desktop-light.webp"><img src="docs/galeria/jogos/14-desktop-light.webp" width="225" alt="Quarter Turn · Capturas reais"></a>
<a href="docs/galeria/jogos/14-mobile-dark.webp"><img src="docs/galeria/jogos/14-mobile-dark.webp" width="225" alt="Quarter Turn · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | totais ocultos | |
|---|---|---:|---|
| 01 | 2 × 2 | 0 | Referência |
| 02 | 3 × 3 | 2 | Tabuleiro semeado |
| 03 | 3 × 3 | 4 | Referência |
| 04 | 3 × 3 | 6 | Tabuleiro semeado |
| 05 | 3 × 3 | 7 | Referência |
| 06 | 4 × 4 | 4 | Tabuleiro semeado |
| 07 | 4 × 4 | 12 | Referência |
| 08 | 5 × 5 | 9 | Tabuleiro semeado |
| 09 | 5 × 5 | 17 | Referência |
| 10 | 5 × 5 | 17 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | totais ocultos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Médio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/14-quarter-turn/manual.pdf) · [README](docs/edition/14-quarter-turn/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>15 · Overprint</summary>

**Padrões. Inverta uma união visual separando marcas obrigatórias e alternativas.**

**Regras e objetivo:** Recupere o original pelos totais. A impressão é a união do original com a cópia girada 90° à direita.

**Símbolos e pistas:** Círculos vazios na impressão pedem tinta, pontos cheios indicam alvos preenchidos e os totais pertencem ao original.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Toque na grade original; as duas marcas aparecem na impressão. Um círculo vazio ainda precisa de tinta. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Uma marca imprime na própria posição e na cópia girada. Duas impressões podem coincidir sem apagar a tinta.

**Erro comum:** Duas marcas na mesma casa impressa contam como um ponto, não dois.

**Estratégia avançada:** Rastreie um alvo da impressão até suas duas possíveis origens e desempate pelos totais da linha e da coluna.

**Progressão:** Impressões maiores escondem mais colisões: preencher todos os círculos não basta sem respeitar os totais do original.

[![Diagrama independente de prática: Overprint](docs/edition/15-overprint/practice.png)](docs/edition/15-overprint/practice.png)

<a href="docs/galeria/jogos/15-desktop-light.webp"><img src="docs/galeria/jogos/15-desktop-light.webp" width="225" alt="Overprint · Capturas reais"></a>
<a href="docs/galeria/jogos/15-mobile-dark.webp"><img src="docs/galeria/jogos/15-mobile-dark.webp" width="225" alt="Overprint · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | sobreposições possíveis | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referência |
| 02 | 3 × 3 | 4 | Tabuleiro semeado |
| 03 | 3 × 3 | 6 | Referência |
| 04 | 4 × 4 | 9 | Tabuleiro semeado |
| 05 | 4 × 4 | 10 | Referência |
| 06 | 5 × 5 | 13 | Tabuleiro semeado |
| 07 | 5 × 5 | 15 | Referência |
| 08 | 6 × 6 | 19 | Tabuleiro semeado |
| 09 | 6 × 6 | 24 | Referência |
| 10 | 6 × 6 | 27 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | sobreposições possíveis | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Médio | 5 × 5 | 16 |  |
| Difícil | 6 × 6 | 17 |  |

[Manual PDF](docs/edition/15-overprint/manual.pdf) · [README](docs/edition/15-overprint/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>16 · Fold</summary>

**Posição. Pense em distâncias espelhadas sem perder o limite de um ponto por linha e coluna em cada metade.**

**Regras e objetivo:** Marque um ponto por linha e coluna em cada metade. Dobre no eixo vermelho. A pista é a distância entre os pontos daquela linha depois da dobra.

**Símbolos e pistas:** Eixo vermelho: dobra; número da linha: distância após dobrar; anel duplo na projeção: pontos sobrepostos.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. A grade menor mostra as metades refletidas conforme você joga. Um anel duplo significa que dois pontos se sobrepõem. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Compare as posições correspondentes ao dobrar. Meça a distância depois da dobra, não na grade aberta.

**Erro comum:** Não meça pela grade aberta; conte colunas a partir da dobra em cada lado e tire a diferença.

**Estratégia avançada:** Mantenha os dois deslocamentos de uma pista não nula até as colunas já ocupadas eliminarem um deles.

**Progressão:** À medida que as metades crescem, uma distância admite mais faixas e linhas disputam as mesmas colunas.

[![Diagrama independente de prática: Fold](docs/edition/16-fold/practice.png)](docs/edition/16-fold/practice.png)

<a href="docs/galeria/jogos/16-desktop-light.webp"><img src="docs/galeria/jogos/16-desktop-light.webp" width="225" alt="Fold · Capturas reais"></a>
<a href="docs/galeria/jogos/16-mobile-dark.webp"><img src="docs/galeria/jogos/16-mobile-dark.webp" width="225" alt="Fold · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | distâncias distintas | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Referência |
| 02 | 6 × 3 | 2 | Tabuleiro semeado |
| 03 | 6 × 3 | 2 | Referência |
| 04 | 8 × 4 | 2 | Tabuleiro semeado |
| 05 | 8 × 4 | 3 | Referência |
| 06 | 8 × 4 | 3 | Tabuleiro semeado |
| 07 | 10 × 5 | 4 | Referência |
| 08 | 10 × 5 | 5 | Tabuleiro semeado |
| 09 | 12 × 6 | 3 | Referência |
| 10 | 12 × 6 | 5 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | distâncias distintas | |
|---|---|---:|---|
| Fácil | 8 × 4 | 2 |  |
| Médio | 10 × 5 | 4 |  |
| Difícil | 12 × 6 | 3 |  |

[Manual PDF](docs/edition/16-fold/manual.pdf) · [README](docs/edition/16-fold/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>17 · Margin</summary>

**Posição. Divida um total entre dois intervalos perpendiculares sem repetir pontos nas linhas ou colunas.**

**Regras e objetivo:** Marque um ponto por linha e coluna, sem cobrir pistas. Cada número soma as casas estritamente entre a pista e o ponto da linha e entre a pista e o ponto da coluna.

**Símbolos e pistas:** Casas numeradas são pistas e não recebem pontos; as vazias são jogáveis.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Não coloque um ponto sobre a pista, mas conte outras pistas que estiverem no meio de um intervalo. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Identifique o alcance de cada pista antes de contar. Um zero pode descartar várias casas de uma vez.

**Erro comum:** Exclua as pontas do intervalo, não as outras pistas que estejam entre elas.

**Estratégia avançada:** Considere as decomposições de uma pista positiva pequena e cruze as posições com linhas e colunas já ocupadas.

**Progressão:** Em grades mais largas, os totais têm mais decomposições concorrentes e se cruzam pela regra de um ponto.

[![Diagrama independente de prática: Margin](docs/edition/17-margin/practice.png)](docs/edition/17-margin/practice.png)

<a href="docs/galeria/jogos/17-desktop-light.webp"><img src="docs/galeria/jogos/17-desktop-light.webp" width="225" alt="Margin · Capturas reais"></a>
<a href="docs/galeria/jogos/17-mobile-dark.webp"><img src="docs/galeria/jogos/17-mobile-dark.webp" width="225" alt="Margin · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pistas numeradas | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 5 | Tabuleiro semeado |
| 03 | 4 × 4 | 2 | Referência |
| 04 | 5 × 5 | 6 | Tabuleiro semeado |
| 05 | 5 × 5 | 3 | Referência |
| 06 | 6 × 6 | 6 | Tabuleiro semeado |
| 07 | 6 × 6 | 3 | Referência |
| 08 | 7 × 7 | 10 | Tabuleiro semeado |
| 09 | 7 × 7 | 5 | Referência |
| 10 | 8 × 8 | 12 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pistas numeradas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 7 |  |
| Médio | 5 × 5 | 9 |  |
| Difícil | 7 × 7 | 13 |  |

[Manual PDF](docs/edition/17-margin/manual.pdf) · [README](docs/edition/17-margin/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>18 · Reverse</summary>

**Linhas. Antecipe retas obrigatórias e preserve curvas que abrem saídas úteis.**

**Regras e objetivo:** Vá do canto superior esquerdo ao inferior direito, uma casa pela lateral de cada vez. Se os dois últimos círculos forem iguais, siga reto; se forem diferentes, vire 90°. Não repita casas.

**Símbolos e pistas:** Compare o círculo vazio ou cheio com o anterior; a casa contornada marca a ponta da rota.

**Controles:** A casa contornada é a ponta. Compare seu círculo com o anterior antes de escolher uma direção. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Compare os dois últimos círculos, não o próximo. Iguais: siga reto; diferentes: vire em ângulo reto.

**Erro comum:** Círculos iguais obrigam a continuar no mesmo sentido, não retornar pelo mesmo eixo.

**Estratégia avançada:** Numa curva, siga mentalmente cada ramo pelas retas obrigatórias até outra escolha ou um beco sem saída.

**Progressão:** Caminhos mais longos fazem uma curva inicial afetar uma saída distante depois de várias retas obrigatórias.

[![Diagrama independente de prática: Reverse](docs/edition/18-reverse/practice.png)](docs/edition/18-reverse/practice.png)

<a href="docs/galeria/jogos/18-desktop-light.webp"><img src="docs/galeria/jogos/18-desktop-light.webp" width="225" alt="Reverse · Capturas reais"></a>
<a href="docs/galeria/jogos/18-mobile-dark.webp"><img src="docs/galeria/jogos/18-mobile-dark.webp" width="225" alt="Reverse · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | curvas da rota | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 5 × 5 | 6 | Tabuleiro semeado |
| 05 | 5 × 5 | 9 | Referência |
| 06 | 6 × 6 | 10 | Tabuleiro semeado |
| 07 | 6 × 6 | 10 | Referência |
| 08 | 6 × 6 | 12 | Tabuleiro semeado |
| 09 | 7 × 7 | 12 | Referência |
| 10 | 8 × 8 | 14 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | curvas da rota | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Médio | 5 × 5 | 5 |  |
| Difícil | 7 × 7 | 7 |  |

[Manual PDF](docs/edition/18-reverse/manual.pdf) · [README](docs/edition/18-reverse/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>19 · Core</summary>

**Padrões. Cruze a unicidade nas linhas com somas que ignoram valores repetidos.**

**Regras e objetivo:** Use cada número de 1 até a largura da grade uma vez por linha e coluna. Cada círculo soma apenas os números que aparecem uma vez nas quatro casas ao redor.

**Símbolos e pistas:** Números nas casas são entradas; números impressos são fixos; um círculo no cruzamento descreve as quatro casas vizinhas.

**Controles:** Acione a mesma casa para alternar: 1 até o maior número e depois vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Números iguais em diagonais se anulam; dois pares dão zero. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** No bloco de quatro casas da pista, exclua as duas cópias de um número repetido. Ainda confira repetições nas linhas e colunas completas.

**Erro comum:** Um número que aparece duas vezes contribui zero para a pista, não uma cópia de seu valor.

**Estratégia avançada:** Quando um candidato se repete na diagonal, tire ambos da soma e veja que valores as outras casas precisam contribuir.

**Progressão:** Mais números e blocos sobrepostos aumentam as possibilidades de cancelamento que a unicidade deverá resolver.

[![Diagrama independente de prática: Core](docs/edition/19-core/practice.png)](docs/edition/19-core/practice.png)

<a href="docs/galeria/jogos/19-desktop-light.webp"><img src="docs/galeria/jogos/19-desktop-light.webp" width="225" alt="Core · Capturas reais"></a>
<a href="docs/galeria/jogos/19-mobile-dark.webp"><img src="docs/galeria/jogos/19-mobile-dark.webp" width="225" alt="Core · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | somas dos blocos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 3 × 3 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 4 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 4 × 4 | 4 | Referência |
| 06 | 5 × 5 | 6 | Tabuleiro semeado |
| 07 | 5 × 5 | 7 | Referência |
| 08 | 5 × 5 | 7 | Tabuleiro semeado |
| 09 | 5 × 5 | 6 | Referência |
| 10 | 6 × 6 | 9 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | somas dos blocos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Médio | 4 × 4 | 5 |  |
| Difícil | 5 × 5 | 10 |  |

[Manual PDF](docs/edition/19-core/manual.pdf) · [README](docs/edition/19-core/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>20 · Dial</summary>

**Padrões. Combine pares aritméticos com a geometria de segmentos que não cruzam.**

**Regras e objetivo:** Una os números em pares para obter as somas da lista, sem cruzar linhas.

**Símbolos e pistas:** Números no círculo são pontas, segmentos são pares, e a lista separada traz as somas pedidas.

**Controles:** Toque em duas posições para ligá-las. Toque de novo na primeira para cancelar. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Subtraia o valor de uma ponta do alvo pendente para encontrar a outra. Confira se a corda cruzaria outra.

**Erro comum:** Uma soma correta não basta se o segmento cruza outro ou divide as pontas livres em grupos ímpares.

**Estratégia avançada:** Para cada segmento candidato, conte as pontas livres nos dois arcos: ambos precisam ser pares antes de checar as somas dentro deles.

**Progressão:** Com mais pontas, mais somas disputam um mesmo número ou criam segmentos concorrentes no mesmo arco.

[![Diagrama independente de prática: Dial](docs/edition/20-dial/practice.png)](docs/edition/20-dial/practice.png)

<a href="docs/galeria/jogos/20-desktop-light.webp"><img src="docs/galeria/jogos/20-desktop-light.webp" width="225" alt="Dial · Capturas reais"></a>
<a href="docs/galeria/jogos/20-mobile-dark.webp"><img src="docs/galeria/jogos/20-mobile-dark.webp" width="225" alt="Dial · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pares que atingem um total | |
|---|---|---:|---|
| 01 | 4 posições | 2 | Referência |
| 02 | 6 posições | 5 | Tabuleiro semeado |
| 03 | 6 posições | 7 | Referência |
| 04 | 6 posições | 7 | Tabuleiro semeado |
| 05 | 8 posições | 12 | Referência |
| 06 | 10 posições | 13 | Tabuleiro semeado |
| 07 | 10 posições | 21 | Referência |
| 08 | 12 posições | 26 | Tabuleiro semeado |
| 09 | 12 posições | 29 | Referência |
| 10 | 12 posições | 27 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pares que atingem um total | |
|---|---|---:|---|
| Fácil | 6 posições | 4 |  |
| Médio | 8 posições | 8 |  |
| Difícil | 12 posições | 21 |  |

[Manual PDF](docs/edition/20-dial/manual.pdf) · [README](docs/edition/20-dial/README.md) · [Código](src/logic/rings.mjs)

</details>

<details>
<summary>21 · Wave</summary>

**Padrões. Cruze mudanças de orientação em dois eixos.**

**Regras e objetivo:** Preencha com traços verticais e horizontais. Cada pista da borda conta as mudanças entre vizinhos na sua linha ou coluna.

**Símbolos e pistas:** Traços verticais e horizontais; os números da borda contam mudanças na linha ou coluna correspondente.

**Controles:** Acione a mesma casa para alternar: vertical, horizontal e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Conte as trocas, não os traços. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Conte as mudanças entre traços consecutivos, não os traços numa direção. Um zero obriga a linha inteira a ser uniforme.

**Erro comum:** Dois traços horizontais vizinhos não somam mudança; um horizontal ao lado de um vertical soma uma.

**Estratégia avançada:** Use a paridade nas pontas: uma pista par deixa o primeiro e o último traços com a mesma orientação; uma pista ímpar deixa os dois diferentes. Cruze essa informação com uma pista perpendicular. Num trecho longo de traços iguais, só as bordas do trecho contribuem mudanças.

**Progressão:** Passe de linhas uniformes a cruzamentos cujos totais admitem vários trechos. Acompanhe onde os trechos começam e terminam, não só quantas casas já foram preenchidas.

[![Diagrama independente de prática: Wave](docs/edition/21-wave/practice.png)](docs/edition/21-wave/practice.png)

<a href="docs/galeria/jogos/21-desktop-light.webp"><img src="docs/galeria/jogos/21-desktop-light.webp" width="225" alt="Wave · Capturas reais"></a>
<a href="docs/galeria/jogos/21-mobile-dark.webp"><img src="docs/galeria/jogos/21-mobile-dark.webp" width="225" alt="Wave · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 4 × 4 | 8 | Tabuleiro semeado |
| 03 | 4 × 4 | 11 | Referência |
| 04 | 5 × 5 | 14 | Tabuleiro semeado |
| 05 | 5 × 5 | 18 | Referência |
| 06 | 5 × 5 | 21 | Tabuleiro semeado |
| 07 | 6 × 6 | 27 | Referência |
| 08 | 7 × 7 | 32 | Tabuleiro semeado |
| 09 | 7 × 7 | 37 | Referência |
| 10 | 8 × 8 | 44 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Médio | 5 × 5 | 12 |  |
| Difícil | 7 × 7 | 23 |  |

[Manual PDF](docs/edition/21-wave/manual.pdf) · [README](docs/edition/21-wave/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>22 · Perforate</summary>

**Linhas. Cubra um espaço sem deixar lacunas.**

**Regras e objetivo:** Use um ponto cheio e um círculo vazio como cantos opostos. Cubra a grade com retângulos sem sobreposição nem marcas extras.

**Símbolos e pistas:** Ponto cheio e círculo vazio são cantos opostos; retângulos sombreados indicam casas ocupadas.

**Controles:** Toque nas marcas opostas em qualquer ordem. Um retângulo pode ter só uma casa de largura ou altura. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Leia cada par proposto como parte de um retângulo. Confira o espaço que ele reserva antes de escolher outro.

**Erro comum:** Uma tira de uma casa de largura é um retângulo válido. Cobrir todas as marcas não basta: cada casa deve ser coberta exatamente uma vez.

**Estratégia avançada:** Confira os cantos do tabuleiro e as faixas descobertas estreitas antes de preencher o miolo. Liste os pares de cantos opostos cujos retângulos alcançam cada área sem incluir outra marca. Se só um retângulo alcançar uma casa, confira o que sobraria ao redor antes de confirmar.

**Progressão:** Comece pelos cantos de par evidente; adiante, retângulos competem por faixas estreitas, e as consequências aparecem no espaço descoberto restante.

[![Diagrama independente de prática: Perforate](docs/edition/22-perforate/practice.png)](docs/edition/22-perforate/practice.png)

<a href="docs/galeria/jogos/22-desktop-light.webp"><img src="docs/galeria/jogos/22-desktop-light.webp" width="225" alt="Perforate · Capturas reais"></a>
<a href="docs/galeria/jogos/22-mobile-dark.webp"><img src="docs/galeria/jogos/22-mobile-dark.webp" width="225" alt="Perforate · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | retângulos | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referência |
| 02 | 4 × 4 | 5 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 5 × 5 | 5 | Tabuleiro semeado |
| 05 | 5 × 5 | 6 | Referência |
| 06 | 6 × 6 | 8 | Tabuleiro semeado |
| 07 | 6 × 6 | 8 | Referência |
| 08 | 7 × 7 | 10 | Tabuleiro semeado |
| 09 | 7 × 7 | 11 | Referência |
| 10 | 8 × 8 | 14 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | retângulos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Médio | 6 × 6 | 8 |  |
| Difícil | 8 × 8 | 10 |  |

[Manual PDF](docs/edition/22-perforate/manual.pdf) · [README](docs/edition/22-perforate/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>23 · Stride</summary>

**Linhas. Siga uma sequência ordenada enquanto antecipa saídas.**

**Regras e objetivo:** Comece no círculo vazio. Visite cada ponto uma vez seguindo as distâncias em ordem. Ande por linhas ou colunas sem pular nenhum ponto.

**Símbolos e pistas:** O círculo vazio é a partida; os pontos cheios são paradas; a lista impressa fixa a ordem das distâncias.

**Controles:** Toque no próximo ponto; conte intervalos entre os centros das casas. Pontos já visitados também bloqueiam a passagem. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Conte os intervalos de centro a centro, na ordem. Um ponto visitado ainda bloqueia o salto.

**Erro comum:** Conte a distância entre centros, não as casas vazias no meio. Pontos já visitados ainda obstruem um trecho.

**Estratégia avançada:** Compare duas distâncias seguidas antes de escolher entre destinos válidos. Considere também as últimas distâncias de trás para a frente: um ponto com poucos vizinhos desobstruídos pode precisar de visita cedo ou ficar reservado para o fim. É proibido saltar um ponto no caminho, mesmo que ele já tenha sido visitado.

**Progressão:** Rotas curtas ensinam distância e caminho livre. Listas maiores repetem distâncias e podem deixar destinos igualmente plausíveis até você conferir os próximos passos.

[![Diagrama independente de prática: Stride](docs/edition/23-stride/practice.png)](docs/edition/23-stride/practice.png)

<a href="docs/galeria/jogos/23-desktop-light.webp"><img src="docs/galeria/jogos/23-desktop-light.webp" width="225" alt="Stride · Capturas reais"></a>
<a href="docs/galeria/jogos/23-mobile-dark.webp"><img src="docs/galeria/jogos/23-mobile-dark.webp" width="225" alt="Stride · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | maior salto | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 2 | Referência |
| 04 | 4 × 4 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 2 | Referência |
| 06 | 6 × 6 | 4 | Tabuleiro semeado |
| 07 | 6 × 6 | 3 | Referência |
| 08 | 7 × 7 | 6 | Tabuleiro semeado |
| 09 | 7 × 7 | 4 | Referência |
| 10 | 8 × 8 | 7 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | maior salto | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Médio | 5 × 5 | 3 |  |
| Difícil | 7 × 7 | 6 |  |

[Manual PDF](docs/edition/23-stride/manual.pdf) · [README](docs/edition/23-stride/README.md) · [Código](src/logic/paired-routes.mjs)

</details>

<details>
<summary>24 · Halfway</summary>

**Posição. Associe pontas por simetria central exata.**

**Regras e objetivo:** Ligue cada ponto cheio a um círculo vazio. Cada ligação precisa de um losango no seu ponto médio exato. Use cada losango uma vez. Linhas podem cruzar.

**Símbolos e pistas:** Pontos cheios e círculos vazios são pontas; os losangos são pontos médios obrigatórios, não paradas.

**Controles:** Selecione uma ponta e depois uma do outro tipo. A ligação pode ter qualquer inclinação. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** O losango precisa estar no meio exato do segmento, não só sobre ele. A ligação pode ser diagonal.

**Erro comum:** Passar por um losango não vale se ele estiver fora do centro do segmento. Cruzar outro segmento não viola a regra.

**Estratégia avançada:** Para cada losango, imagine o reflexo de um ponto cheio em relação a ele e confira se a imagem é um círculo vazio ainda livre. Se dois segmentos disputam um losango ou uma ponta, veja se algum deles tem outra opção. As linhas podem cruzar; compartilhar pontas ou pontos médios, não.

**Progressão:** Comece refletindo pontas em torno de losangos isolados. Depois, vários pares podem disputar o mesmo ponto médio; preservar pontas e losangos ainda livres passa a decidir o jogo.

[![Diagrama independente de prática: Halfway](docs/edition/24-halfway/practice.png)](docs/edition/24-halfway/practice.png)

<a href="docs/galeria/jogos/24-desktop-light.webp"><img src="docs/galeria/jogos/24-desktop-light.webp" width="225" alt="Halfway · Capturas reais"></a>
<a href="docs/galeria/jogos/24-mobile-dark.webp"><img src="docs/galeria/jogos/24-mobile-dark.webp" width="225" alt="Halfway · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | pares | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 4 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 5 × 5 | 6 | Referência |
| 06 | 6 × 6 | 9 | Tabuleiro semeado |
| 07 | 6 × 6 | 8 | Referência |
| 08 | 6 × 6 | 10 | Tabuleiro semeado |
| 09 | 7 × 7 | 11 | Referência |
| 10 | 8 × 8 | 15 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | pares | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Médio | 6 × 6 | 6 |  |
| Difícil | 7 × 7 | 10 |  |

[Manual PDF](docs/edition/24-halfway/manual.pdf) · [README](docs/edition/24-halfway/README.md) · [Código](src/logic/paired-routes.mjs)

</details>

<details>
<summary>25 · Slantwise</summary>

**Linhas. Propague restrições por vértices compartilhados.**

**Regras e objetivo:** Trace uma diagonal por casa. O número de cada canto conta quantas pontas chegam ali.

**Símbolos e pistas:** As duas inclinações de traço são as opções da casa; os números dos vértices contam pontas que os tocam.

**Controles:** Acione a mesma casa para alternar: descendente, ascendente e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Um vértice com zero elimina toda diagonal que o tocaria. Confira as duas pontas de cada novo traço.

**Erro comum:** Uma diagonal toca dois vértices, não quatro. Não descarte um ciclo só por ser um ciclo: as regras exigem um traço por casa e o cumprimento das contagens numeradas.

**Estratégia avançada:** Num vértice numerado, subtraia da pista as pontas já desenhadas e conte as casas indecisas que ainda podem tocá-lo. Se os números coincidirem, todas elas precisam contribuir; se não faltar nenhuma ponta, todas as diagonais restantes devem se afastar. Depois, confira a outra ponta de cada traço forçado.

**Progressão:** Comece pelos cantos e bordas com poucas casas vizinhas. Depois, conecte deduções pelos vértices internos, onde várias casas indecisas ainda podem contribuir.

[![Diagrama independente de prática: Slantwise](docs/edition/25-slantwise/practice.png)](docs/edition/25-slantwise/practice.png)

<a href="docs/galeria/jogos/25-desktop-light.webp"><img src="docs/galeria/jogos/25-desktop-light.webp" width="225" alt="Slantwise · Capturas reais"></a>
<a href="docs/galeria/jogos/25-mobile-dark.webp"><img src="docs/galeria/jogos/25-mobile-dark.webp" width="225" alt="Slantwise · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | deduções do solucionador | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Referência |
| 02 | 3 × 3 | 9 | Tabuleiro semeado |
| 03 | 3 × 3 | 9 | Referência |
| 04 | 4 × 4 | 16 | Tabuleiro semeado |
| 05 | 4 × 4 | 16 | Referência |
| 06 | 5 × 5 | 25 | Tabuleiro semeado |
| 07 | 5 × 5 | 25 | Referência |
| 08 | 6 × 6 | 36 | Tabuleiro semeado |
| 09 | 6 × 6 | 36 | Referência |
| 10 | 7 × 7 | 49 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | deduções do solucionador | |
|---|---|---:|---|
| Fácil | 3 × 3 | 9 |  |
| Médio | 4 × 4 | 16 |  |
| Difícil | 5 × 5 | 25 |  |

[Manual PDF](docs/edition/25-slantwise/manual.pdf) · [README](docs/edition/25-slantwise/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>26 · Odd Tracks</summary>

**Padrões. Raciocine pela paridade em faixas que se cruzam.**

**Regras e objetivo:** Preencha todos os círculos. Cada seta inverte todos os círculos de sua faixa até a borda. Duas inversões no mesmo círculo se anulam.

**Símbolos e pistas:** Setas externas ligam as faixas; círculos ficam cheios ou vazios; um botão de seta preenchido está ativo.

**Controles:** Toque em qualquer seta. O botão preenchido indica uma faixa ativa; toque novamente para desligá-la. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Siga a seta até a borda. Faixas podem se sobrepor; duas inversões restauram o estado anterior do círculo.

**Erro comum:** A faixa inverte círculos em vez de preenchê-los permanentemente. Outra faixa ativa que cruza o mesmo círculo pode esvaziá-lo de novo.

**Estratégia avançada:** Um círculo alcançado por uma única faixa determina se essa faixa deve ser ativada. Nos cruzamentos, duas faixas ativas se anulam: analise a paridade das demais. Um círculo inicialmente vazio precisa de um número ímpar de inversões; um inicialmente cheio, de um número par.

**Progressão:** Leia primeiro as faixas isoladas. Em tabuleiros mais densos, mais interseções podem exigir que uma inversão útil seja compensada por outra em outro ponto.

[![Diagrama independente de prática: Odd Tracks](docs/edition/26-odd-tracks/practice.png)](docs/edition/26-odd-tracks/practice.png)

<a href="docs/galeria/jogos/26-desktop-light.webp"><img src="docs/galeria/jogos/26-desktop-light.webp" width="225" alt="Odd Tracks · Capturas reais"></a>
<a href="docs/galeria/jogos/26-mobile-dark.webp"><img src="docs/galeria/jogos/26-mobile-dark.webp" width="225" alt="Odd Tracks · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | cruzamentos | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Referência |
| 02 | 3 × 3 | 5 | Tabuleiro semeado |
| 03 | 3 × 3 | 6 | Referência |
| 04 | 4 × 4 | 10 | Tabuleiro semeado |
| 05 | 4 × 4 | 9 | Referência |
| 06 | 5 × 5 | 18 | Tabuleiro semeado |
| 07 | 5 × 5 | 20 | Referência |
| 08 | 6 × 6 | 26 | Tabuleiro semeado |
| 09 | 6 × 6 | 27 | Referência |
| 10 | 7 × 7 | 34 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | cruzamentos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Médio | 5 × 5 | 11 |  |
| Difícil | 7 × 7 | 29 |  |

[Manual PDF](docs/edition/26-odd-tracks/manual.pdf) · [README](docs/edition/26-odd-tracks/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>27 · Sight Line</summary>

**Posição. Combine linhas de visão que se cruzam.**

**Regras e objetivo:** Encontre os pontos ocultos. Cada seta conta os pontos na sua direção até a borda, mesmo através de outras pistas.

**Símbolos e pistas:** Setas indicam a direção e os números indicam a quantidade de pontos no raio; uma pista sublinhada já tem a contagem pedida.

**Controles:** Toque na mesma casa para alternar: marca → × (anotação) → vazio. Uma pista sublinhada já enxerga o número de pontos que pede. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Siga cada raio na direção da seta. Siga até a borda: outras pistas não bloqueiam o raio.

**Erro comum:** Outras pistas não param o raio, mas suas casas não guardam pontos ocultos. Um ponto pode atender mais de uma seta.

**Estratégia avançada:** Quando um raio já estiver satisfeito, suas outras casas não podem conter ponto. Retire essas casas das opções de todos os raios que cruzam o primeiro. Uma seta diagonal mantém a direção até a borda; outra seta no caminho não é obstáculo.

**Progressão:** Comece por raios cujas casas disponíveis são fáceis de contar. Arranjos mais complexos cruzam direções, de modo que excluir uma casa de um raio restringe outro à distância.

[![Diagrama independente de prática: Sight Line](docs/edition/27-sight-line/practice.png)](docs/edition/27-sight-line/practice.png)

<a href="docs/galeria/jogos/27-desktop-light.webp"><img src="docs/galeria/jogos/27-desktop-light.webp" width="225" alt="Sight Line · Capturas reais"></a>
<a href="docs/galeria/jogos/27-mobile-dark.webp"><img src="docs/galeria/jogos/27-mobile-dark.webp" width="225" alt="Sight Line · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | direções | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 3 × 3 | 2 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 4 × 4 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 6 | Referência |
| 06 | 5 × 5 | 6 | Tabuleiro semeado |
| 07 | 5 × 5 | 4 | Referência |
| 08 | 5 × 5 | 6 | Tabuleiro semeado |
| 09 | 6 × 6 | 3 | Referência |
| 10 | 6 × 6 | 4 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | direções | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Médio | 5 × 5 | 5 |  |
| Difícil | 6 × 6 | 5 |  |

[Manual PDF](docs/edition/27-sight-line/manual.pdf) · [README](docs/edition/27-sight-line/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>28 · Tandem</summary>

**Posição. Elimine duplas incompatíveis através das fronteiras entre regiões.**

**Regras e objetivo:** Forme uma dupla de pontos lado a lado em cada região de contorno grosso. Duplas de regiões diferentes só podem se tocar na diagonal.

**Símbolos e pistas:** Contornos grossos delimitam regiões; a linha liga os pontos vizinhos; o risco anota uma hipótese.

**Controles:** Acione a mesma casa para alternar: ponto, risco e vazio; o risco é só uma anotação. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Pontos fixos contam; a linha une uma dupla completa. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Considere os vizinhos como pares em cada região. Antes de marcar, confira se o ponto não bloqueia um par na região do outro lado da borda.

**Erro comum:** Entre regiões, tocar de canto é permitido e tocar de lado é proibido. Dentro da mesma região, os dois pontos precisam se tocar de lado, não de canto.

**Estratégia avançada:** Compare duplas inteiras, não pontos isolados. Se todas as duplas possíveis de uma região usam a mesma casa de fronteira, as casas que encostam nela pelo lado da região vizinha ficam excluídas. Um ponto fixo conta na dupla; riscar é uma anotação sua, não uma pista impressa.

**Progressão:** Comece pelos pontos fixos e regiões estreitas. Depois, as duplas concorrentes em várias fronteiras exigem testar as consequências nas regiões vizinhas antes de marcar.

[![Diagrama independente de prática: Tandem](docs/edition/28-tandem/practice.png)](docs/edition/28-tandem/practice.png)

<a href="docs/galeria/jogos/28-desktop-light.webp"><img src="docs/galeria/jogos/28-desktop-light.webp" width="225" alt="Tandem · Capturas reais"></a>
<a href="docs/galeria/jogos/28-mobile-dark.webp"><img src="docs/galeria/jogos/28-mobile-dark.webp" width="225" alt="Tandem · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | regiões em aberto | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referência |
| 02 | 4 × 4 | 2 | Tabuleiro semeado |
| 03 | 4 × 4 | 2 | Referência |
| 04 | 5 × 5 | 4 | Tabuleiro semeado |
| 05 | 5 × 5 | 5 | Referência |
| 06 | 7 × 7 | 5 | Tabuleiro semeado |
| 07 | 6 × 6 | 7 | Referência |
| 08 | 7 × 7 | 8 | Tabuleiro semeado |
| 09 | 7 × 7 | 10 | Referência |
| 10 | 8 × 8 | 11 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | regiões em aberto | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Médio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/28-tandem/manual.pdf) · [README](docs/edition/28-tandem/README.md) · [Código](src/logic/tandem.mjs)

</details>

<details>
<summary>29 · Split Vote</summary>

**Padrões. Compare totais em blocos sobrepostos de quatro casas.**

**Regras e objetivo:** Preencha com ● e △. Cada pista vale para as quatro casas ao redor: três do símbolo mostrado, ou dois de cada para =.

**Símbolos e pistas:** Preencha as casas com ● ou △; pista de círculo ou triângulo pede três do seu símbolo; = pede duas de cada.

**Controles:** Acione a mesma casa para alternar: ponto, triângulo e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

**Primeira abordagem:** Compare duas pistas que se sobrepõem. Desconte mentalmente as casas em comum para entender o que cada pista diz sobre as suas casas exclusivas.

**Erro comum:** O sinal de igual restringe o bloco inteiro de quatro casas; não exige diagonais iguais nem um arranjo específico.

**Estratégia avançada:** Converta cada pista em uma contagem de círculos cheios entre quatro casas: círculo vale três, triângulo vale um e o sinal de igual vale dois. Subtraia as metas de duas pistas adjacentes; as casas comuns se anulam. Uma diferença de dois força as duas casas exclusivas do bloco de maior contagem a serem círculos e as duas do outro a serem triângulos.

**Progressão:** Comece completando uma pista quase satisfeita. Depois, blocos sobrepostos deixam várias casas livres de uma vez; comparar suas metas pode forçar símbolos longe dos dados iniciais.

[![Diagrama independente de prática: Split Vote](docs/edition/29-split-vote/practice.png)](docs/edition/29-split-vote/practice.png)

<a href="docs/galeria/jogos/29-desktop-light.webp"><img src="docs/galeria/jogos/29-desktop-light.webp" width="225" alt="Split Vote · Capturas reais"></a>
<a href="docs/galeria/jogos/29-mobile-dark.webp"><img src="docs/galeria/jogos/29-mobile-dark.webp" width="225" alt="Split Vote · Capturas reais"></a>

**Dez posições da campanha**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 4 × 4 | 7 | Tabuleiro semeado |
| 03 | 4 × 4 | 10 | Referência |
| 04 | 4 × 4 | 11 | Tabuleiro semeado |
| 05 | 4 × 4 | 12 | Referência |
| 06 | 5 × 5 | 16 | Tabuleiro semeado |
| 07 | 5 × 5 | 20 | Referência |
| 08 | 6 × 6 | 26 | Tabuleiro semeado |
| 09 | 6 × 6 | 32 | Referência |
| 10 | 7 × 7 | 39 | Tabuleiro semeado |

**Amostra com semente 2026**

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Médio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

[Manual PDF](docs/edition/29-split-vote/manual.pdf) · [README](docs/edition/29-split-vote/README.md) · [Código](src/logic/split-vote.mjs)

</details>

<a id="books"></a>
## Livros

<a href="docs/edition/books/concept.pdf"><img src="docs/edition/books/concept-cover.png" width="100" alt="Conceito e curadoria"></a> [Conceito e curadoria](docs/edition/books/concept.pdf)

<a href="docs/edition/books/brand.pdf"><img src="docs/edition/books/brand-cover.png" width="100" alt="Manual de marca"></a> [Manual de marca](docs/edition/books/brand.pdf)

<a href="docs/edition/books/interface.pdf"><img src="docs/edition/books/interface-cover.png" width="100" alt="Interface e acessibilidade"></a> [Interface e acessibilidade](docs/edition/books/interface.pdf)

<a href="docs/edition/books/games.pdf"><img src="docs/edition/books/games-cover.png" width="100" alt="Companheiro de todos os jogos"></a> [Companheiro de todos os jogos](docs/edition/books/games.pdf)

<a href="docs/edition/books/levels.pdf"><img src="docs/edition/books/levels-cover.png" width="100" alt="Caderno de level design"></a> [Caderno de level design](docs/edition/books/levels.pdf)

<a href="docs/edition/books/generation.pdf"><img src="docs/edition/books/generation-cover.png" width="100" alt="Geração e dicas"></a> [Geração e dicas](docs/edition/books/generation.pdf)

<a id="verification"></a>
## Guias e verificação

<details>
<summary>Guias e verificação</summary>

Em `src/app` ficam renderização, rótulos acessíveis e progresso; `src/logic` reúne motores independentes; `tools` reproduz campanhas, documentos e ativos offline; `tests` verifica regras e fluxos no navegador; `docs/referencia` preserva a referência aprovada. Consulte os registros de engenharia para limites e evidências. Não presuma licenças ou direitos sobre ativos externos.

- [Documentação](docs/README.md)
- [Edição para jogadores](docs/edition/README.md)
- [Engenharia](docs/engenharia/README.md)
- [Matriz](docs/engenharia/matriz.csv)
- [Modo offline](docs/engenharia/pwa.md)
- [Revisão de dificuldade](docs/engenharia/dificuldade.md)
- [Tutoriais](docs/engenharia/tutoriais.md)
- [Dicas](docs/engenharia/dicas.md)
- [Pacote original](docs/referencia/Dot-and-Rule-Prompt.md)
- [Testes](tests/README.md)

```sh
node docs/referencia/testes/campanha.cjs
node docs/referencia/testes/inflow.cjs
node --test tests/*.test.mjs
node tools/build-campaign.mjs --check
node tools/build-tutorials.mjs --check
node tools/build-offline.mjs --check
node tools/generator-audit.mjs
python3 tools/check-edition.py
```

</details>
