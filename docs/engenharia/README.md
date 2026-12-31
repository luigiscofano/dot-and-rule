# Engenharia: validação da prévia e evolução dos motores

> As menções a jogos retirados documentam versões anteriores; consulte a matriz atual para o catálogo vigente.

[Início](../../README.md) · [Documentação](../README.md) · [Motores](../../src/logic/README.md)

## Estado da edição em revisão

[A calibração do quarto patamar: Muito difícil](dificuldade-muito-dificil.md).

A [matriz de aceitação atual](matriz.csv) reúne as 16 campanhas de cem níveis, as 64 combinações de jogo e dificuldade no modo aleatório, tutoriais, dicas, traduções, testes e evidências editoriais. Consulte também as [faixas medidas](faixas-aleatorias.md) e a [edição documentada](../edition/README.md).

As seções a seguir são registros cronológicos de etapas anteriores. Menções a jogos ainda não portados ou verificações que ainda não existiam descrevem aquelas etapas, não a edição atual.

## Dicas contextuais

A dica solicitada pode recuperar uma posição quando há pelo menos três decisões incompatíveis comprovadas (ou três conflitos disjuntos, cada qual exigindo correção). O solucionador verifica cada decisão contra as regras, não contra uma escolha arbitrária de gabarito, e percorre o histórico de trás para frente. Uma verificação desconhecida impede afirmar que uma posição mais antiga seja a última válida; nesse caso a dica habitual continua ativa. A recuperação é reversível pelo botão Desfazer, não reinicia a tentativa nem faz novas jogadas.

O botão Dica consulta o motor do jogo com as jogadas atuais, sem recorrer ao gabarito da campanha. No início oferece um primeiro movimento; depois mostra uma jogada que mantém pelo menos uma solução válida. Se houver contradição comprovada, marca uma peça, ligação ou passo para revisar, sem atribuir erro a uma jogada só por ela ser recente. Quando possível, informa também como corrigir. O limite de busca dos motores é preservado: resultado inconclusivo não é prova de erro. Anotações com × não restringem a busca.

A dica mostra apenas uma ação e uma explicação curta ligada à dedução ou à prova da posição. Ela não repete a regra inteira. Fora da recuperação descrita acima, a dica não muda a partida nem o histórico e desaparece ao modificar o tabuleiro. O conflito de um conjunto de marcas não implica que todas estejam incorretas. O azul dos realces e o fundo de papel independem da conclusão: traço interrompido para passo sugerido e traço duplo hachurado para revisão, inclusive de uma única marca. Coordenadas visíveis são abreviadas, com os nomes completos na descrição acessível; no celular, texto e alvo são revelados juntos quando há espaço, e o cartão pode subir para junto de uma grade alta. Há mensagens, símbolos com nomes acessíveis e realces nos quatro idiomas. Em jogos com mais de uma solução, a orientação respeita as jogadas válidas já feitas sem exigir o caminho de um gabarito fixo.

Cada próxima jogada vem com um motivo curto. O motor procura primeiro uma dedução local ligada à casa sugerida, como uma coluna do Backbeat que já atingiu sua cota. Em Slantwise, o número de pontas colocadas e de casas incidentes livres determina orientações obrigatórias: zero ou cota cumprida exclui pontas; cota restante igual às casas livres exige todas as pontas. A dica prioriza zero e saturação geométrica (1 no canto, 2 na borda e 4 no interior), marca apenas a diagonal escolhida e seu vértice, sem alterar a partida ou as regras. Sem uma dedução local, mostra a regra relevante e só chama a jogada de necessária quando verifica que não há outra conclusão possível. Com alternativas ou busca não exaustiva, chama o movimento confirmado de opção.

Depois de pedir uma dica, o botão fica indisponível por 5 s na mesma partida. A máscara cinza revela o fundo do botão da direita para a esquerda; com movimento reduzido, fica estática até liberar. O prazo usa um relógio monotônico, não entra no progresso salvo e continua contando ao redesenhar ou trocar de tela. A liberação não redesenha nem apaga a dica.

## Linha de base: primeira rodada de motores

- Inflow, Tandem e Split Vote têm regras independentes do DOM e do gabarito usado pela prévia.
- As três campanhas candidatas contêm 10 tabuleiros cada: cinco originais nas posições ímpares e cinco gerados, sem resposta distribuída junto. Todos os 30 foram resolvidos pelo código; a ordem de dificuldade ainda exige calibração.
- Para Tandem e Split Vote, o teste separado confirmou solução única nos 20 tabuleiros candidatos. Inflow não exige solução única; o verificador está coberto por um caso com duas rotas válidas.
- Dicas desses motores retornam identificadores de raciocínio ou conflito. Ainda não há interface ligando esses identificadores a textos traduzidos ou realces.
- A regressão do protótipo abrange os 29 jogos, mas os demais 26 ainda precisam de lógica independente e não devem ser marcados como concluídos.
- O navegador gráfico não foi validado: o executável local não estava disponível e o servidor local não abriu no navegador remoto. A checagem da prévia foi executada em Node.

A [calibração de Ripple, Cascade, Slantwise e Sight Line](progressao-deducao.md) documenta as métricas locais e a sequência completa.

## Reprodução

```sh
node --test tests/*.test.mjs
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

[Campanha de 100 fases por jogo](campanha-50.md) · progressão, preservação de partidas e auditoria dos tabuleiros.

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

<details>
<summary>Tabuleiros de dedução por distância, símbolos, pontas e linhas de visão</summary>

Ripple, Cascade, Slantwise e Sight Line somam 40 candidatos resolvidos e
com unicidade comprovada, incluindo as 20 âncoras da prévia aprovada.
O teste detém a busca ao encontrar uma segunda solução e distingue
limite computacional de prova. Em 1.200 gerações determinísticas
(100 sementes por jogo e dificuldade), o teste não registrou falhas de
solução e exige pelo menos 95 tabuleiros distintos por faixa. A escolha
de pistas e as dimensões mudam com a dificuldade; a experiência de
aprendizado e o tempo humano de resolução ainda não foram medidos.

Reprodução: `node --test tests/deductions.test.mjs`. A campanha completa
desta branch soma 90 candidatos, sem que isso implique aprovação editorial.

</details>

<details>
<summary>Tabuleiros de posicionamento e projeção</summary>

Offset, Fold e Margin acrescentam 30 candidatos com solução única, dos quais
15 preservam as pistas e marcas impressas da prévia. Os geradores foram
verificados em 900 instâncias, 100 por jogo e faixa. Nenhuma das sementes
testadas falhou; o teste exige pelo menos 95 representações distintas por faixa.
O jogo calcula a vitória pelas regras, inclusive em um exemplo ambíguo do Fold
usado unicamente nos testes. A grade projetada no Fold mostra somente as
marcas atuais e as pistas impressas; não revela o tabuleiro resolvido.

Reprodução: `node --test tests/placement.test.mjs`. A campanha cumulativa
soma 120 candidatos, ainda sem calibração de dificuldade humana.

</details>

<details>
<summary>Core, Wave e Odd Tracks: pistas e paridade</summary>

Os três jogos acrescentam 30 fases candidatas de solução única (15 são as
âncoras da prévia) e três novas faixas de geração por jogo. A matriz distingue
checagem formal de dificuldade medida por jogadores. Em Core e Wave, as
regras combinam os valores dados pela linha, pela coluna e pelas pistas; em
Odd Tracks, cada interseção conserva apenas a paridade das inversões. A dica
chama atenção para a regra que pode ser aplicada, sem selecionar a casa nem
marcar uma seta em nome do jogador. A auditoria automatizada de sementes
verifica 100 tabuleiros em cada uma das nove combinações de jogo e faixa.

</details>

<details>
<summary>Rigid Line, Stride e Halfway: percurso e emparelhamento</summary>

As fases mantêm pistas, posições impressas e início das cinco âncoras por
jogo; o motor não recebe o percurso ou o pareamento de referência.
O gerador semeado e o verificador independente formam mais 15 tabuleiros,
totalizando 30 candidatos desta etapa. A dificuldade usa tamanho e número
de passos ou pares como parâmetros iniciais; a matriz não os trata como
prova de dificuldade percebida.

</details>

<details>
<summary>Beacon Run, Skip Turn e Reverse: decisões ao longo de uma rota</summary>

As cinco âncoras por jogo mantêm o mapa e os marcadores. O gerador de Beacon
Run produz o trajeto e reconstrói quantas vizinhas laterais passam pelas
pistas. Para variar Skip Turn sem mexer nas regras, o mapa novo pode ter
círculo e chegada em outras casas; os dois losangos continuam obrigatórios,
com passos alternados e viradas de 90°. Reverse usa a sequência de curvas
para montar as pistas de círculos. O solucionador valida as trinta fases e
900 amostras dos geradores; os mapas só serão oficiais após calibração.

</details>

<details>
<summary>Misprint, Quarter Turn e Overprint: giros e impressão</summary>

Misprint preserva as quatro cópias, inclusive os erros por ausência, e não
embute a figura original nem a lista de erros no pacote jogável. O motor
compara as cópias na mesma orientação e só aceita a posição minoritária.
Quarter Turn testa as 24 atribuições de ângulos e valida pistas de linhas
e colunas inteiras. Overprint combina propagação de totais com a condição
de que toda marca impressa precisa de pelo menos uma das duas origens.

As quinze âncoras e as quinze fases novas têm solução única pelo motor.
A suíte também verifica 900 tabuleiros gerados por semente, estabilidade
do estado ao desfazer/refazer e conflitos demonstráveis. A calibração de
dificuldade continua separada desses testes. Execute
`node --test tests/rotation-prints.test.mjs`.

</details>

<details>
<summary>Underpass, Seams e Perforate: pontas, pares e cobertura</summary>

Underpass aplica cardinalidade a cada vizinhança; cada variável vale um
traço e pode contar em pistas de ambos os lados. Seams busca uma cobertura
por pares adjacentes, descartando blocos com quantidade impossível de
pares inteiros. Perforate escolhe retângulos que cobrem cada casa uma vez e
têm somente o ponto e o círculo selecionados. A campanha mantém as 15 âncoras
e acrescenta 15 fases únicas. `node --test tests/covers.test.mjs`
confere as fases, as jogadas, as contradições e 900 sementes.

</details>

<details>
<summary>Pulse Ring e Dial: dedução circular</summary>

Pulse Ring filtra as 495 escolhas de quatro emissores segundo os pulsos
visíveis, com remoção de pistas preservando unicidade. Dial procura pares
não cruzados dentro da lista de somas; a busca registra o número de vezes
que cada soma ainda precisa aparecer. O gerador cria emparelhamentos
não cruzados, atribui números e rejeita instâncias ambíguas. Dez âncoras
preservadas e dez fases novas, com unicidade verificada por
`node --test tests/rings.test.mjs`, além de 600 sementes.

</details>

## Aplicação instalável

Veja o [guia de instalação e cache](pwa.md) para reproduzir a versão offline
e distinguir um teste de navegador de uma instalação em aparelho físico.

## Ensino dentro do jogo

O [guia de tutoriais](tutoriais.md) documenta a reprodução de exemplos
independentes, o teste contra as fases oficiais candidatas e o isolamento
do progresso.

## Linha de base de dificuldade

O [relatório de dificuldade](dificuldade.md) atualiza a auditoria para
as 87 combinações e identifica quedas em sinais específicos nas
290 fases candidatas, sem proclamar calibração concluída.

- [Dicas por estado em rotas e pontos médios](dicas.md): provas e limites.
- [Dicas por estado em contagens, trios e regiões](dicas-deducao.md).

## Modos de jogo

O [guia de assistência](modo-assistido.md) descreve os estados de prova,
o comportamento do modo livre e os limites das buscas.

## Qualidade do código

[Convenções, formatação e verificações de equivalência antes de publicar](qualidade-codigo.md).

- [Arquitetura da aplicação e prova de equivalência da segunda revisão](arquitetura-app.md).

- [Inventário por arquivo, relatório por função e auditoria dos motores na terceira revisão](auditoria-codigo.md).

- [Quarta revisão: fluxos de apresentação e desenhos didáticos](fluxos-e-desenhos.md).
