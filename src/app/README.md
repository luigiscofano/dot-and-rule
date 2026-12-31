# Aplicação web e estado da partida

[Voltar à raiz](../../README.md) · [Matriz dos 18 jogos](../../docs/engenharia/matriz.csv) · [Testes](../../tests/README.md)

<details>
<summary>Como executar e o que esta etapa cobre</summary>

Na raiz, execute `python3 -m http.server 8765 --bind 127.0.0.1` e abra
`http://127.0.0.1:8765/`. O navegador carrega módulos ES sem dependências de produção.
Os jogos retirados não aparecem na interface. Veja as fichas no [acervo de jogos legados](../../docs/legacy/README.md).
jogos disponíveis e preserva a numeração original; o arquivo de referência não é
carregado por essa aplicação. A fonte continua no formato de módulos ES para reutilizar
os motores deste repositório sem empacotar ou importar as funções de revelação da prévia.

</details>

<details>
<summary>Estado local, eventos e renderização</summary>

O menu é a rota inicial. `entrance.mjs` monta o catálogo por estilo e a abertura de 3,5 s: as duas palavras aparecem primeiro, dois traços contínuos se alongam e se cruzam até formar o & cursivo, sem troca de símbolo, há uma pausa de quase meio segundo, e o ponto cai; a marca completa permanece visível por 750 ms antes da transição para o catálogo; qualquer interação ou foco dispensa a animação, que não é iniciada com movimento reduzido. A rota `#game-NN` restaura o jogo em uma recarga; o botão **Menu**, à esquerda do título na área de jogo, retorna ao catálogo, sem alterar os dados salvos. A seleção de fases abre seu próprio painel; o botão ⋯ fica na mesma linha do Menu e abre um diálogo com fundo escurecido. Clique fora ou use Esc para fechar sem alterar o jogo. Ali ficam a geração aleatória e o modo assistido; o idioma, o tema e a grade ficam na página Configurações, acessível pelo hub. Reiniciar tem um ícone próprio na barra de ações. O quadro de vitória aparece abaixo do tabuleiro e oferece fase anterior e próxima fase no mesmo jogo. A Estante de Jogos mostra todos os jogos agrupados em Posição, Linhas e Padrões. A categoria Linhas segue a ordem Slantwise, Underpass, Inflow, Seams e Wave; Perforate é o terceiro em Padrões. As listas de No Papel e a ordem padrão de Progresso reutilizam a ordem editorial sem modificar os cadernos, edições temáticas ou ordens personalizadas; Halfway é o terceiro na categoria Posição, e Dial encerra a categoria Padrões. A ordem editorial de `entrance.mjs` não altera IDs, links nem progresso. Os selos dos cartões usam vermelho #A52F1B para Posição, azul #346BAC para Linhas e amarelo #EBBD43 para Padrões, com os mesmos desenhos nos dois temas. No cabeçalho do jogo, o indicador mostra a fase ou a dificuldade da fase aleatória; a semente permanece interna. O seletor de tema usa SVGs de traço monocromático: lua para ativar o escuro e sol para ativar o claro. Em `editorial.css`, o pop do cartão é aplicado ao contêiner, não aos botões: as tintas são preservadas durante hover e toque prolongado (`button-motion.mjs`), e não há deslocamento quando o sistema pede movimento reduzido.

- O catálogo começa logo abaixo da marca, sem introdução nem filtros visíveis. As categorias são seções da lista; o título continua disponível para leitores de tela. A opção de grade compacta permanece em Configurações.
- O Desafio do dia usa um catálogo validado de tabuleiros inéditos por jogo e data, com cinco faixas e virada à meia-noite de Brasília. `daily-menu.mjs` seleciona o tabuleiro e `session.mjs` o carrega sem depender de gerar novamente a mesma semente. O calendário v2 e suas partidas salvas continuam recuperáveis. As cinco faixas se aplicam ao desafio diário e à campanha; a geração aleatória mantém as quatro faixas disponíveis. O botão **Fases** fica abaixo do cabeçalho, separado do botão ⋯, e abre a grade de progresso das 100 fases em cinco faixas.
- A seção Sobre o projeto aparece só em Configurações, ao lado do cartão de Preferências em telas largas e abaixo dele no celular, com a proposta dos passatempos de lápis e papel; o rodapé de créditos encerra a lista do catálogo logo após o último jogo, também está presente dentro dos jogos e acompanha o idioma da interface.
- A estante é a vista inicial para novas instalações: duas colunas no celular e quatro em telas largas. A Grade compacta usa uma única borda por cartão, com duas colunas no celular, três em larguras intermediárias e quatro em telas largas. Nos celulares estreitos, calendário e fases ocupam uma segunda linha para liberar espaço para o nome; nas demais larguras, ficam ao lado. Os alvos permanecem independentes e com pelo menos 44 px. A aba inativa não recebe contorno; o foco pelo teclado é indicado por sublinhado. Preferências salvas de grade continuam válidas. Os ícones de calendário e fases reutilizam `catalog-controls.mjs` com geometria original e degradê de traço por categoria. Os 20 px do desenho, alvos táteis, contraste de tema e selos de conclusão/Brasa permanecem independentes.
- Os símbolos editoriais são independentes das regras e usam a mesma geometria nas grades compacta e regular. Inflow usa uma torneira; Underpass, um sinal de passagem; Tandem, cerejas; Halfway, um laço; Wave, uma sanfona; e Odd Tracks, uma gangorra.
- A página `#settings` do hub substitui a engrenagem separada no catálogo e nos jogos. `menu-settings.mjs` reúne os controles de aparência (sol e lua com texto), idioma e grade em um cartão próprio, mantém o foco na opção alterada e salva essas preferências no mesmo armazenamento local. No celular, o gesto horizontal pode começar fora do conteúdo, no espaço vazio acima da barra.
- `session.mjs` liga as ações ao modelo e ao validador de cada jogo. O histórico e o rascunho de cada posição são isolados por jogo/fase; no aleatório, dificuldade e semente fazem parte do identificador.
- `boards.mjs` exibe células, nós, conexões e pistas dos motores. Cascade usa a pirâmide e ciclo de três figuras; Slantwise usa números nas interseções. Sua dica local marca de azul neutro uma casa e o vértice que impõe ou exclui a diagonal, com nome acessível e instrução concisa nos quatro idiomas; o cartão continua sem preenchimento automático. Ripple e Sight Line mantêm suas pistas e contadores no tabuleiro. As pistas estáticas são identificadas; as setas ficam sobre as arestas. O ciclo peça → × → vazio está disponível onde a posição é opcional: Mirror Line, Blackout, Ripple, Rigid Line, Misprint, Pulse Ring, Margin, Sight Line e Tandem. Riscar é só uma anotação que fica no histórico; o solucionador, a assistência, os contadores e as pistas não usam o ×. Os percursos, os pares e as casas que exigem um valor mantêm os controles próprios.
- Pistas atendidas recebem aro contínuo, fundo suave e contraste de texto na cor da categoria (Posição: vermelho, Linhas: azul, Padrões: amarelo), sem depender de sublinhado. A marca se atualiza com a partida e conserva o estado acessível nos quatro idiomas. Os cálculos usam só relações locais já verificáveis: a rota de Inflow deve chegar a zero no número de passos indicado; Wave e Split Vote exigem preencher toda a linha/bloco; Crownwake exige a direção e os assentos intermediários definidos ou o total de coroas já colocado; Silk Mill confere só saídas de fios determinados. O realce não consulta o gabarito, não registra assistência e não substitui os traços e hachuras da Dica.
- `strings.mjs` mantém os quatro textos de cada chave. Nome, semente, tabuleiro e fase não mudam com o idioma.
- `tutorial-detail.mjs` reúne 23 explicações em quatro idiomas, e `tutorial-dialog.mjs` mostra o antes e o depois da primeira jogada em figuras estáticas, sem reprodução no final.
- `quick-rules.mjs`, `quick-rule-data.mjs` e `quick-rule-plates.mjs` montam cartões concisos para os 18 jogos, com objetivo, exemplos resolvido e incorreto legendados, e um lembrete da regra principal traduzidos nos quatro idiomas. Os SVGs têm dimensões independentes do tabuleiro da partida, adaptam-se aos temas e reservam espaço para pistas externas. Em Seams, a pista 1 é comparada com um e dois pares internos; Perforate mostra a cobertura completa e uma lacuna; Ripple usa um exemplo com apenas um ponto necessário. Cascade, Dial e Inflow preservam os contrastes aprovados. No computador, o tabuleiro fica à esquerda das ações e do cartão; no celular, as ações, o tutorial completo e o cartão ficam abaixo do tabuleiro.
- Títulos focados ao trocar de tela não ganham contorno; controles acessados por teclado mantêm um contorno neutro, contrastante no claro e no escuro.
- `main.mjs` orquestra foco, menus, mensagens, regras, seletores de fases e tema. O formato de armazenamento tem versão 1 e usa uma chave exclusiva; não é um formato de exportação ou sincronização.
- Os controles de interface têm transições discretas no hover do mouse. No toque, o realce só entra após 360 ms e termina ao soltar ou arrastar. Isso não muda a ativação, não anima as casas do tabuleiro e respeita a preferência por movimento reduzido.
- `style.css` usa as cores do prompt mestre e ajusta a área do tabuleiro à largura útil, sem carregar código da prévia.
- `board-hint-copy.mjs` transforma a orientação do motor em uma ação localizada com coordenadas e um realce no tabuleiro; o cartão reutiliza a figura da peça e mantém o nome para leitores de tela. O texto tem uma ação e, quando verificável, uma única frase de causa; não repete o manual. A prova de conflito do conjunto não culpa cada marca isoladamente. O painel usa fundo de papel e azul calmo nos dois temas; realces tracejados orientam o próximo passo e contorno duplo hachurado orienta a revisão, inclusive sem cor. O painel só aparece por solicitação. No celular, pedir a dica revela o texto e a casa alvo sem outro botão. Se estiverem distantes, o próprio cartão pode subir para antes da grade, em fluxo normal e sem sobreposição; grades excepcionais priorizam a casa alvo. Coordenadas visíveis usam L/C (ou equivalentes), por extenso no anúncio acessível. A hachura leve vale até para um único erro comprovado, atrás da peça e sem esconder a cor de fundo. O botão mantém o foco durante o intervalo de 5 s; a cobertura cinza recua da direita para a esquerda para revelar o fundo do botão. Com movimento reduzido, a cobertura fica estática até liberar.
- Slantwise, Sight Line e Tandem oferecem uma folha imprimível nas fases da campanha. O desenho vetorial em preto e branco usa o tabuleiro inicial, não a partida em curso; a solução vem do motor e ocupa uma segunda página. A impressão não altera a sessão.
- A recuperação de Dica só ocorre após solicitação explícita e três decisões incompatíveis comprovadas (inclusive grupos disjuntos). O motor percorre o histórico em ordem inversa e restaura a última posição ainda solucionável, sem pular uma prova desconhecida. A ação é reversível por Desfazer, preserva o cronômetro e os créditos anteriores, conta como ajuda e não acrescenta peças da solução.
- Nenhuma dica lê um gabarito e mudar de tela não modifica o tabuleiro. Reiniciar abre uma confirmação no próprio jogo. Ao abrir, o título recebe o foco sem destacar “Continuar jogando”; o primeiro Tab leva a esse botão e mostra o contorno neutro do foco de teclado. Cancelar ou pressionar Escape preserva a partida; confirmar limpa somente a partida aberta, sem apagar conclusões anteriores. O contorno de uma fase é contínuo sem ajuda, pontilhado se houve dica, jogada ou bloqueio assistido; uma vitória antiga sem modo registrado mostra apenas o ✓. Uma vitória registrada sem ajuda prevalece mesmo se a fase for repetida com ajuda. Ao concluir todas as fases oficiais, o cartão do jogo ganha um selo no canto superior direito: a coroa distingue 100 conclusões registradas sem ajuda; o check azul com moldura prateada distingue conclusões com ajuda ou modo antigo desconhecido. A contagem ignora diários e níveis aleatórios e não modifica o progresso anterior. O botão anuncia a condição nos quatro idiomas. Todos os cartões exibem o contador real de fases concluídas, mesmo com zero, e mantêm respiro entre o título, o contador e as bordas nos dois modos de grade.

</details>

<details>
<summary>Limites e evidência</summary>

As 100 fases por jogo passaram pela calibração automatizada, que não substitui testes com jogadores. A interface, as dicas e os 18 tutoriais estão presentes nos quatro idiomas. Consulte as [fichas e os manuais](../../docs/edition/README.md), a [matriz de aceitação](../../docs/engenharia/matriz.csv) e os [testes](../../tests/README.md) para distinguir verificações automatizadas de validação manual.

</details>

Em Misprint, a grade responsiva de até 15 rem exibe o original e os giros de 90°, 180° e 270°, com legendas abaixo. Só o tutorial usa alinhamento, para ilustrar a comparação entre as casas correspondentes. Inflow percorre os canais válidos e volta à ausência de seta.

Underpass, Cascade, Wave, Slantwise, Tandem e Split Vote avançam por um estado a cada clique, toque, Enter ou Espaço na mesma casa, até voltar ao vazio. A seleção é feita diretamente no tabuleiro, sem paleta. No Inflow, o gesto é o mesmo sobre o nó: percorre as setas válidas até apagá-las. No modo assistido, a jogada recusada não entra no tabuleiro nem no histórico; repetir na mesma casa tenta a próxima opção. Em Seams e Perforate, o primeiro toque seleciona uma ponta, o segundo confirma o par e repetir a primeira ponta cancela.

Dial usa controles de seleção de pares num tabuleiro circular.

A instalação é oferecida pelo navegador. O módulo `install.mjs` integra o atualizador
offline; o [aviso de atualização](../../docs/engenharia/pwa.md) é independente
da partida e não reseta sessões nem altera o tabuleiro.

[Auxílio animado e exemplos independentes](../../docs/engenharia/tutoriais.md).

As revisões nos tabuleiros de desenvolvimento invalidam somente o
rascunho incompatível da fase revisada; as demais fases continuam
retomáveis. A revisão está nos metadados da campanha, não na lógica
das regras nem no identificador de uma partida aleatória.

Stride e Halfway verificam restrições do
estado atual ao pedir dica. O [guia de engenharia](../../docs/engenharia/dicas.md)
explica quais contradições são comprovadas e por que nenhum destino é marcado.
No Halfway, o contorno do losango aumenta quando um ponto médio coincide com uma extremidade, sem cobri-la nem bloquear o toque; o traço descontínuo indica ponto médio usado.

Ripple, Cascade, Slantwise, Sight Line, Tandem e Split Vote também dispõem
de [dicas baseadas no estado](../../docs/engenharia/dicas-deducao.md).
Em Tandem, riscar casas representa hipótese, não regra obrigatória de vitória.

A abertura e o cabeçalho usam apenas o contorno do **&** da capa original de *Dot-and-Rule-01.pdf*, composto em [Fraunces Italic](https://github.com/undercasetype/Fraunces) ([SIL OFL 1.1](https://github.com/undercasetype/Fraunces/blob/master/OFL.txt)). As outras letras, a cor de acento e o ponto final permanecem como estavam.

O modo livre é o padrão. A jogada provisória do modo assistido passa pelo motor de dedução antes de entrar no histórico; veja [o funcionamento e os limites](../../docs/engenharia/modo-assistido.md).

Os botões compartilhados de tutorial e assistência exibem ícones SVG decorativos e um contorno visual de 32 px, sem reduzir o alvo de 44 px. O quadro abaixo do tabuleiro no celular (ao lado no computador) só aparece quando há dica ou aviso da partida. A dica usa o mesmo quadro editorial, com ícone de lâmpada e anúncio para leitores de tela.

A [orientação vertical da versão instalada](../../docs/engenharia/pwa.md#orientação-da-tela) é declarada no manifesto, sem alterar o layout de computador.

A [cor do aplicativo na abertura](../../docs/engenharia/pwa.md#cor-do-aplicativo-na-abertura) usa o mesmo papel do manual da marca desde a primeira pintura, com fallback nos navegadores sem `light-dark()`.

O botão de geração oferece Fácil, Médio, Difícil e Muito difícil. Novas partidas Muito difícil usam sementes V3 e o nível 10 original como referência; chaves antigas reabrem sem migração. Consulte [a prova de calibração e compatibilidade das sementes](../../docs/engenharia/dificuldade-muito-dificil.md).

A legenda textual de alternância não é exibida sob os tabuleiros. O ciclo de cliques, as marcações com ×, os nomes acessíveis das células e as dicas acionáveis permanecem.

Na vitória, o selo ganha um traço de tinta: primeiro o círculo, depois o check e um único brilho que se dissipa. O efeito não bloqueia os controles, não se repete ao recarregar e é omitido com movimento reduzido.

Em [Backbeat](../../docs/edition/30-backbeat/README.md), cada toque percorre batida → × (vazia confirmada) → indecisa. A fase só termina quando todas as casas estão decididas e as cotas conferem. O contador à direita de cada linha inclui os pontos fixos e não conta os ×.

A vitória recém-concluída desenha o selo e depois o check, sem bloquear os botões
ou repetir na recarga. Ao usar os botões de Jogos, Progresso, No Papel e Configurações,
`hub-navigation.mjs` anima a saída e a entrada sem mover a barra de navegação.
No celular, a página acompanha levemente o arrasto; ao soltar, só a nova página
faz um deslize curto e opaco, sem sobrepor a anterior. Se o gesto for curto ou
cancelado, a página atual volta ao lugar. Movimento reduzido mantém a navegação
por gestos, sem animação.

### Páginas Progresso e No Papel

`hub-extras.mjs` lê conclusões da campanha, sem contar desafios diários ou fases aleatórias; registros antigos não são tratados como vitórias sem ajuda. A página No Papel salva cadernos por dispositivo em `paper-booklets.mjs`; a biblioteca permite selecionar, criar e excluir cadernos com confirmação visual, preservando os demais cadernos e o progresso. A biblioteca vazia é persistida sem recriar o exemplo. A prévia e a impressão usam o mesmo agrupamento (1, 2 ou 4 tabuleiros por página A4), com filtro por jogo sem alterar o conteúdo salvo e gabaritos em folhas separadas via `print-phase.mjs`.

A [campanha ampliada](../../docs/engenharia/campanha-50.md) separa a posição de exibição, usada pelos botões e pelo avanço, da chave que guarda o tabuleiro e o progresso no navegador. A ordem está em `campaign-expansion.mjs`; `campaign-order.mjs` resolve as duas representações sem migrar conteúdos antigos.

A navegação tem quatro páginas: Jogos, Progresso, No Papel e Configurações. A antiga rota `#collections` retorna ao catálogo, sem alterar o progresso salvo.

Os títulos de Progresso e No Papel têm respiro próprio abaixo da marca, sem alterar o topo compacto do catálogo.
O subtítulo tipográfico `Pencil Puzzles` aparece apenas no catálogo, separado da marca e da abertura animada.

No Papel inclui todos os 18 jogos ativos, com as 100 fases oficiais de cada jogo. Os módulos `print-grids.mjs`, `print-patterns.mjs` e `print-routes.mjs` adaptam pistas e gabaritos para SVG em escala de cinza; a solução usa o motor do mesmo tabuleiro, sem alterar as regras no site. Jogos arquivados não aparecem no seletor.

Blackout, Misprint e Stride foram arquivados em 22/12/2026. As 50 chaves de fase por jogo e registros históricos de diário continuam arquivados; os cadernos mantêm referências a fases retiradas, mas a interface e a exportação mostram apenas jogos ativos.

### Jogadas reversíveis pelo tabuleiro

Em Seams, Dial, Perforate e Halfway, tocar novamente na primeira ponta cancela a seleção; tocar em qualquer ponta de uma ligação já feita remove apenas aquela ligação. A remoção também é possível em modo assistido, pois elimina uma restrição em vez de introduzir outra. Os demais jogos preservam os ciclos de marcas, canais e interruptores e as pistas fixas continuam intocáveis. Uma fase concluída mantém o bloqueio de vitória e pode ser retomada pelo botão Desfazer.

A recalibração de Halfway está em `campaign-halfway-calibration.mjs`: conserva chaves e os dez níveis introdutórios, reduz a carga dos demais e usa revisão de tabuleiro para descartar rascunhos incompatíveis sem apagar créditos de conclusão. O acervo original e o diário histórico não são reescritos.

A recalibração de Tandem em `campaign-tandem-calibration.mjs` segue a mesma revisão de campanha; as dez primeiras fases não mudam, as 90 seguintes ficam mais complexas e o mapa extremo usa 16 × 16 casas.


### Polimento da partida

`play-polish.mjs` concentra tradução da partida, escala adaptativa, reconhecimento de primeira sessão de campanha, atalhos diretos e compartilhamento explícito. O motor `playMove` continua validando todas as entradas. O cartão compartilhado contém apenas título, fase, modo e link do site. Nenhum dado privado do armazenamento é exportado pelo cartão.

## Revistas prontas em No Papel

**Revistas prontas:** cada jogo ativo tem uma edição com 40 fases oficiais (10 fáceis, 10 médias, 10 difíceis e 10 muito difíceis), capa editorial e páginas numeradas. Selecione 1, 2 ou 4 jogos por folha A4; os 40 gabaritos compactos ficam separados no final, quatro por folha. Para grades grandes, prefira 1–2 jogos por folha. Cadernos personalizados continuam separados e permitem reorganizar, adicionar e excluir fases salvas.

A função `magazineKeys` deriva as chaves oficiais de `campaignLevels` sem editar cadernos nem partidas. `printableMagazine` e `printableBooklet` compartilham `print-edition.mjs`: capa branca com marca oficial, duas páginas A4 com oito regras e contrastes monocromáticos cada, desafios numerados sem parágrafos repetidos e gabaritos compactos (quatro por folha). Ripple e Sight Line mantêm o total de pontos como pista específica; a impressão individual conserva a sua explicação. Os testes `print-phase.test.mjs` e `print-browser.mjs` cobrem o fluxo.

### Legibilidade dos tabuleiros

Os símbolos e as pistas das grades se adaptam ao tamanho da casa, mantendo a área de interação original. Em Inflow, a seta usa somente o espaço livre entre os nós; duas setas em sentidos opostos ficam lado a lado. Sight Line destaca somente o raio geométrico da pista em foco, sem descobrir a solução; Odd Tracks destaca o trajeto público do interruptor em foco. Em Tandem, o contorno distingue pontos ainda sem par, e a marcação lateral de Backbeat realça linhas completas. As alterações são de apresentação, não de regras.

### Regras completas e dica de revisão

O botão Como jogar distingue explicitamente jogadas permitidas e proibidas, incluindo casos-limite, nos quatro idiomas. O cartão de regras rápidas complementa os exemplos ilustrados com os totais e restrições essenciais. Quando a posição é comprovadamente impossível, a dica destaca em conjunto as marcas incompatíveis e as pontas ou regiões implicadas; explica a impossibilidade e indica como revisar, sem penalizar uma posição não verificada. A dica não modifica o estado nem o histórico.

### Progresso, preferências e cópias locais

`settings-data.mjs` calcula o histórico diário usando as chaves do calendário, valida cópias versionadas e mescla conclusões e cadernos sem substituir registros melhores nem partidas em andamento. A interface permite exportar/importar JSON mediante confirmação, escolher o tema automático ou fixo e ativar sons/vibração (quando suportados) e movimento reduzido. Os três últimos ajustes começam desligados. As preferências adicionais são normalizadas por `readPlayPreferences`: confirmar dica, abrir/recolher regras rápidas, contraste e símbolos opcionais no tabuleiro e layout padrão de novos cadernos. A confirmação nativa só aciona assistência e espera após aceitar; o acordeão nativo preserva a escolha durante a tentativa. Backups antigos preservam as preferências locais, novos incluem o conjunto validado. Testes: `node --test tests/play-preferences.test.mjs`. Testes existentes: `node --test tests/settings-progress.test.mjs`.

O seletor de campanha é compartilhado pelo catálogo e pela partida. O resumo mostra o contador real e a primeira fase não concluída; a navegação entre páginas não sobrepõe cópias da tela anterior.

As edições temáticas também incluem Primeiros passos (36), Desafio da semana (28) e Para especialistas (36). O mesmo desenho de chama é reutilizado no calendário, catálogo e progresso.

### Tentativas e cronômetro

Ao abrir uma fase pelo catálogo, pelo seletor ou pelo histórico, limpa-se exclusivamente a sessão de tentativa. As conclusões históricas são independentes de rascunhos; apenas um crédito vinculado a uma grade de desenvolvimento comprovadamente substituída é invalidado, enquanto as revisões de equilíbrio preservam esse crédito. O relógio monotônico opcional aparece com um ícone discreto e tempo em negrito à esquerda, acima do tabuleiro, começa em zero, pausa em uma aba oculta e congela na vitória. O tabuleiro se adapta à largura disponível, sem botão de ampliação. Durante partidas em telas de toque, a pinça é bloqueada pela ação CSS e pelos eventos multitoque/gesture do Safari; toques únicos e rolagem permanecem disponíveis. Fora das partidas, a ampliação continua acessível. O mesmo tabuleiro diário/aleatório mantém a semente. Recarregar uma aba ainda aberta não equivale a sair da fase. Com o cronômetro desativado, não se grava tempo; ao ocultar a aba, a gravação do tempo ativo não substitui as conclusões nem as jogadas de outra aba.

### Recordes pessoais

A vitória só registra tempos de tentativas realizadas com o cronômetro ativo desde o começo; recarregar a vitória, desfazer após vencer, tentar mais lentamente ou jogar sem cronômetro não cria recordes artificiais. `personal-bests.mjs` retém o menor tempo por jogo, dificuldade e assistência. As quatro comparações de vitória e os filtros em Progresso derivam desses mesmos dados, incluindo campanha, diários e aleatórios. Cada recorde guarda a posição e dificuldade à época, a revisão e a assinatura canônica do mapa efetivamente resolvido; uma grade oficial que se alterou é identificada como edição anterior, sem inventar tempos da nova versão. A tentativa antiga sem tempo comprovado não é convertida em recorde. `personal-best-ui.mjs` mantém o cronômetro dos recordes em SVG com acabamento Brasa e IDs de degradê únicos; apresenta o resultado e a origem da fase nos quatro idiomas; cópias JSON antigas continuam compatíveis e mesclar dados locais preserva os tempos menores. Um identificador da tentativa impede que outra aba atribua ao relógio um tempo de sessão diferente.


### Regras ilustradas

`rule-examples.mjs` mantém comparações verificadas pelo motor: a solução deve vencer e o contraste não pode vencer. Cada condição recebe desenhos, marcação nas casas e explicação nos quatro idiomas em Como jogar. Regras rápidas apresentam uma solução inteira e um contraste, não apenas o primeiro movimento. As ilustrações são estáticas e não leem nem alteram a partida atual.

### Celebração E2

`victory-celebration.mjs` coloca uma camada SVG inerte no centro da grade real (inclusive a grade do Backbeat, sem seus contadores externos, o anel de Crownwake e o tear de Silk Mill), apenas na transição de vitória. Três pontos orbitam, o símbolo vetorial oficial surge, o ponto final pinga e doze formas celebram temporariamente. A camada é removida por ciclo de animação e limite de tempo de 2,25 s; também some ao sair, redesenhar, ocultar a aba ou ativar movimento reduzido. O cartão de vitória e as informações de recorde mantêm a navegação e o anúncio acessível.


### Sequência do aplicativo e progresso geral

`activity-streak.mjs` guarda as datas oficiais (Brasília) em que ocorreu uma transição real para vitória, inclusive campanha, diário de outra data, aleatório e repetição. Várias vitórias no mesmo dia contam uma vez. A sequência mantém o dia anterior até a virada seguinte quando hoje ainda está pendente. Conclusões antigas sem data comprovada não são convertidas em datas; o backup e a mesclagem local preservam o conjunto válido de dias, sem rebaixar conclusões. `hub-extras.mjs` apresenta o total das 1.800 fases em barra segmentada permanente; o acordeão individual mantém filtro e ordenação e começa fechado. O filtro não muda o total geral. O SVG Brasa, o check azul prateado e a coroa imperial original dourada usam degradês vetoriais com IDs únicos, sem mudar a regra dos selos ou a posição sobre o cartão.

`streak-flame.mjs` registra apenas o efeito visual pendente quando uma vitória real aumenta a sequência. A primeira visita ao Progresso consome o registro local, separado dos créditos e backups; uma sequência expirada, outra vitória no mesmo dia ou a importação isolada de um backup não reativam o efeito. `oficina-hub.css` movimenta somente a chama principal com duas oscilações discretas e uma celebração finita, respeitando movimento reduzido do sistema e do aplicativo.


O diário de Progresso agrupa os sete dias reais mais recentes e os desafios de hoje, apresenta a campanha global com modos de assistência e porcentagem, e abre as 18 barras no acordeão interno. Os títulos de categoria aparecem apenas se a ordem personalizada não for fragmentada. A área não apresenta um cartão de continuar jogando. Recordes medidos permanecem em seção própria, com assistência indicada no melhor tempo. No desktop, ritmo e recordes ficam à esquerda e a campanha à direita; no celular a leitura é linear. O contraste e os estados vazios não inventam datas, vitórias ou tempos. A animação breve das marcas dos dias respeita tanto o sistema quanto a configuração interna de movimento reduzido.

### Viewport de jogo por toque

`mobile-viewport.mjs` detecta celulares/tablets (inclusive iPad em modo desktop), sincroniza o meta viewport somente em partidas e cancela gestos multitoque do iOS. `mobile-viewport.css` permite rolagem vertical nativa sem pinça. Ao retornar ao menu, o conteúdo original do meta viewport é restaurado. O navegador continua responsável por recursos de acessibilidade.

A estante No Papel separa cadernos próprios de revistas prontas. O estado de navegação fica em main.mjs; os grupos contíguos e capas são apresentados por hub-extras.mjs. Intervalos respeitam a ordem da campanha, sem repetir chaves; a ordem individual e o layout persistente continuam no modelo original.

Crownwake (31) usa assentos em anel, pistas nas arestas para trechos entre coroas consecutivas e três estados (vazio, coroa, ×); Silk Mill (32) liga símbolos iguais em qualquer margem com fios independentes: cruz, curvas e curvas espelhadas, sem ciclos nem transformação. O ciclo usa só duas peças nas fáceis; a espelhada entra no Médio. Ambos têm 100 fases, tutorial independente, dicas dedutivas e SVG para impressão. Consulte as fichas dos dois jogos em [Edição](../../docs/edition/README.md).


### Oficina Viva: apresentação responsiva

`oficina-menu.css` organiza catálogo, navegação e configurações; os cartões têm tamanho uniforme no desktop e quebram linha. `oficina-hub.css` organiza Progresso e No Papel, preservando a estante, dados reais e o editor; não há sugestão de continuar jogando. `oficina-play.css` complementa `play-ludo.css` exclusivamente quando `data-play-category` está ativo. O título conserva somente o nome e o ponto colorido, sem emblema decorativo. A cor das jogadas segue a família, com contraste reforçado, tema automático, erro distinto e dica neutra; a geometria, as regras e a impressão monocromática não mudam.


Halfway usa `campaign-halfway-accessible.mjs` para os 100 mapas da edição de 31/12/2026. Os níveis têm 1–4 pares, grades de 3 × 3 a 5 × 5 e ligações curtas, com solução única sem tentativa. O modelo indica `noCrossings` nas posições 1–25, consumido pelo solver, validação do clique e regras rápidas. Os mapas anteriores permanecem em `campaign-halfway-relaxed.mjs` e `campaign-halfway-calibration.mjs`; a revisão de cada fase aumenta uma unidade, mantém os créditos e recordes identificados como edição anterior, e reinicia somente os rascunhos incompatíveis. Os diários e as sementes aleatórias publicadas permanecem inalterados.

`dash-outline.mjs` gera os traços vetoriais e as junções de cantos separados, com intervalos uniformes. É compartilhado pela prévia de arraste, pelos contornos de Mirror Line e pelos losangos usados de Halfway. Não altera a jogabilidade.

`perforate-drag.mjs` confirma somente um gesto curto posterior ao arrasto quando o navegador não emite seu clique nativo. O controle e o estado da partida precisam continuar válidos; um clique nativo tardio nunca é executado uma segunda vez.

- Split Vote interpreta cada pista como maioria real (três **ou quatro** símbolos iguais, ou exatamente dois de cada em =). O mesmo intervalo valida assistência, vitória, realce visual e texto acessível. A revisão recalibra mapas não dedutíveis, preservando IDs, larguras, faixas e créditos; rascunhos de versões incompatíveis não são restaurados.
O atalho Dia usa uma grade: calendário e selo de conclusão/Brasa na primeira linha, rótulo na segunda, sem sobreposição. Em No Papel, as abas Meus cadernos e Cadernos prontos compartilham posição, estado selecionado e foco em todos os estados (estante vazia, biblioteca, editor e revistas); alternar não descarta os dados salvos.

## Código legível e verificação de equivalência

Estilos, módulos de apresentação e testes usam formatação padronizada. Os templates de HTML/SVG conservam os seus literais, inclusive espaços internos. Não altere IDs de ações, chaves de armazenamento, ordem do CSS ou formato de dados ao refatorar. Consulte o [procedimento detalhado](../../docs/engenharia/qualidade-codigo.md).

## Separação de responsabilidades

As fachadas `session.mjs` e `boards.mjs` conservam as APIs públicas. `main.mjs` coordena a navegação e delega a apresentação ao `play-view.mjs` e `hub-view.mjs`, as operações dos cadernos ao `paper-controller.mjs`, a seleção de fases ao `campaign-dialog.mjs`, a dica ao `hint-controller.mjs` e a geração ao `random-controller.mjs`. Consulte a [arquitetura](../../docs/engenharia/arquitetura-app.md).

O progresso e a impressão também têm fachadas estáveis: `hub-extras.mjs` delega textos e páginas, enquanto `print-phase.mjs` delega catálogo, tabuleiros, composição de folhas e saída nativa.

As regras dos seis motores recém-auditados continuam acessadas pelos mesmos imports públicos, sem alterar desenhos, sessões ou estilos. Consulte a [auditoria de todo o código](../../docs/engenharia/auditoria-codigo.md).

A delegação de clique separa ações comuns, páginas gerais, controles da partida e jogadas. O desenho didático de regras rápidas utiliza as primitivas de `quick-rule-drawing.mjs`, a geometria comum de `quick-rule-board.mjs`, as camadas específicas e as variantes circulares/de tear. A fachada `quick-rule-plates.mjs` conserva a assinatura. Consulte a [prova de fluxos e desenhos](../../docs/engenharia/fluxos-e-desenhos.md).
