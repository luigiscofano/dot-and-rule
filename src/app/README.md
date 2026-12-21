# Aplicação web e estado da partida

[Voltar à raiz](../../README.md) · [Matriz dos 19 jogos](../../docs/engenharia/matriz.csv) · [Testes](../../tests/README.md)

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

O menu é a rota inicial. `entrance.mjs` monta o catálogo por estilo e a abertura de 3,5 s: as duas palavras aparecem primeiro, dois traços contínuos se alongam e se cruzam até formar o & cursivo, sem troca de símbolo, há uma pausa de quase meio segundo, e o ponto cai; a marca completa permanece visível por 750 ms antes da transição para o catálogo; qualquer interação ou foco dispensa a animação, que não é iniciada com movimento reduzido. A rota `#game-NN` restaura o jogo em uma recarga; o botão **Menu**, à esquerda do título na área de jogo, retorna ao catálogo, sem alterar os dados salvos. A seleção de fases abre seu próprio painel; o botão ⋯ fica na mesma linha do Menu e abre um diálogo com fundo escurecido. Clique fora ou use Esc para fechar sem alterar o jogo. Ali ficam a geração aleatória e o modo assistido; o idioma, o tema e a grade ficam na página Configurações, acessível pelo hub. Reiniciar tem um ícone próprio na barra de ações. O quadro de vitória aparece abaixo do tabuleiro e oferece fase anterior e próxima fase no mesmo jogo. A Estante de Jogos mostra todos os jogos agrupados em Posição, Linhas e Padrões. A categoria Linhas segue a ordem Slantwise, Underpass, Inflow, Seams, Perforate e Stride; Halfway é o terceiro na categoria Posição, e Misprint encerra a categoria Padrões. A ordem editorial de `entrance.mjs` não altera IDs, links nem progresso. Os selos dos cartões usam vermelho #A52F1B para Posição, azul #346BAC para Linhas e amarelo #EBBD43 para Padrões, com os mesmos desenhos nos dois temas. No cabeçalho do jogo, o indicador mostra a fase ou a dificuldade e a semente da fase aleatória. O seletor de tema usa SVGs de traço monocromático: lua para ativar o escuro e sol para ativar o claro.

- O catálogo começa logo abaixo da marca, sem introdução nem filtros visíveis. As categorias são seções da lista; o título continua disponível para leitores de tela. A opção de grade compacta permanece em Configurações.
- Cada jogo tem um Desafio do dia determinado pela data UTC e pelo ID do jogo. `daily-menu.mjs` determina uma das quatro faixas e a semente inicial; `session.mjs` usa o gerador calibrado ao abrir o tabuleiro. As chaves diárias são separadas da campanha e as partidas da primeira edição continuam válidas. O catálogo abre o desafio de hoje ao selecionar um jogo. Cada cartão tem dois atalhos independentes: calendário para o arquivo e degraus para a campanha. No catálogo, o calendário traz um selo separado: check quando o desafio de hoje foi concluído e chama quando a sequência atual tem dois ou mais dias. O seletor Fases 1–10 também fica disponível dentro do jogo e usa a mesma grade de progresso. A barra alterna entre Jogos e Configurações; a rota antiga `#daily` abre o catálogo. Links `#game-NN` preservam a campanha ou a fase aleatória salva; `#game-NN/AAAA-MM-DD` abre o desafio daquela data. No celular, a barra fixa inferior preserva a área segura e permite tocar nas páginas ou deslizar nos dois sentidos, sem capturar a rolagem vertical. No computador, os botões de página ficam no topo. `dailyStreak` lê o histórico existente, não conta fases da campanha e mantém a sequência de ontem enquanto o desafio de hoje estiver pendente. Cada jogo tem um calendário em `daily-calendar.mjs`: a data UTC seleciona a mesma chave e o mesmo tabuleiro v2 originais, com bolinha vazia nos dias jogáveis, bolinha com check nos concluídos e chama no dia atual após dois ou mais dias consecutivos neste jogo. O número do dia sempre fica visível, e datas futuras não têm marca nem acesso. Se o calendário estiver aberto na virada UTC, ou voltar ao primeiro plano depois dela, os marcadores se atualizam sem trocar o mês em exibição.
- A seção Sobre o projeto aparece só em Configurações, ao lado do cartão de Preferências em telas largas e abaixo dele no celular, com a proposta dos passatempos de lápis e papel; o rodapé de créditos encerra a lista do catálogo logo após o último jogo, também está presente dentro dos jogos e acompanha o idioma da interface.
- A estante é a vista inicial para novas instalações: duas colunas no celular e quatro em telas largas. A Grade compacta usa uma única borda por cartão, com duas colunas no celular, três em larguras intermediárias e quatro em telas largas. Nos celulares estreitos, calendário e fases ocupam uma segunda linha para liberar espaço para o nome; nas demais larguras, ficam ao lado. Os alvos permanecem independentes e com pelo menos 44 px. A aba inativa não recebe contorno; o foco pelo teclado é indicado por sublinhado. Preferências salvas de grade continuam válidas.
- Os símbolos editoriais são independentes das regras e usam a mesma geometria nas grades compacta e regular. Inflow usa uma torneira; Underpass, um sinal de passagem; Tandem, cerejas; Halfway, um laço; Wave, uma sanfona; e Odd Tracks, uma gangorra.
- A página `#settings` do hub, substitui a engrenagem separada no catálogo e nos jogos. `menu-settings.mjs` reúne os controles de aparência (sol e lua com texto), idioma e grade em um cartão próprio, mantém o foco na opção alterada e salva essas preferências no mesmo armazenamento local. No celular, o gesto horizontal pode começar fora do conteúdo, no espaço vazio acima da barra.
- `session.mjs` liga as ações ao modelo e ao validador de cada jogo. O histórico e o rascunho de cada posição são isolados por jogo/fase; no aleatório, dificuldade e semente fazem parte do identificador.
- `boards.mjs` exibe células, nós, conexões e pistas dos motores. Cascade usa a pirâmide e ciclo de três figuras; Slantwise usa números nas interseções. Ripple e Sight Line mantêm suas pistas e contadores no tabuleiro. As pistas estáticas são identificadas; as setas ficam sobre as arestas. O ciclo peça → × → vazio está disponível onde a posição é opcional: Mirror Line, Blackout, Ripple, Rigid Line, Misprint, Pulse Ring, Margin, Sight Line e Tandem. Riscar é só uma anotação que fica no histórico; o solucionador, a assistência, os contadores e as pistas não usam o ×. Os percursos, os pares e as casas que exigem um valor mantêm os controles próprios.
- `strings.mjs` mantém os quatro textos de cada chave. Nome, semente, tabuleiro e fase não mudam com o idioma.
- `tutorial-detail.mjs` reúne 23 explicações em quatro idiomas, e `tutorial-dialog.mjs` mostra o antes e o depois da primeira jogada em figuras estáticas, sem reprodução no final.
- `quick-rules.mjs` monta um cartão ilustrado para os 19 jogos, com texto traduzido e duas figuras do mesmo exemplo: antes e depois da primeira jogada destacada no tutorial, sem mexer na partida. As miniaturas reservam espaço para pistas nas bordas e redimensionam os símbolos de acordo com a largura do cartão, sem recortar as figuras. Em Cascade, o cartão usa um triângulo de duas fileiras para mostrar diretamente por que dois triângulos iguais formam um quadrado logo abaixo. No computador, o tabuleiro fica à esquerda das ações e do cartão; no celular, as ações, o tutorial completo e o cartão ficam abaixo do tabuleiro.
- Títulos focados ao trocar de tela não ganham contorno; controles acessados por teclado mantêm um contorno neutro, contrastante no claro e no escuro.
- `main.mjs` orquestra foco, menus, mensagens, regras, seletores de fases e tema. O formato de armazenamento tem versão 1 e usa uma chave exclusiva; não é um formato de exportação ou sincronização.
- Os controles de interface têm transições discretas no hover do mouse. No toque, o realce só entra após 360 ms e termina ao soltar ou arrastar. Isso não muda a ativação, não anima as casas do tabuleiro e respeita a preferência por movimento reduzido.
- `style.css` usa as cores do prompt mestre e ajusta a área do tabuleiro à largura útil, sem carregar código da prévia.
- `board-hint-copy.mjs` transforma a orientação do motor em uma ação localizada com coordenadas e um realce no tabuleiro; o cartão reutiliza a figura da peça e mantém o nome para leitores de tela. O painel só aparece por solicitação. No celular, pedir uma dica coloca o texto em vista se ele estiver fora da tela; “Ver no tabuleiro” leva à marcação quando há uma posição específica. O botão mantém o foco durante o intervalo de 5 s; a cobertura cinza recua da direita para a esquerda para revelar o fundo do botão. Com movimento reduzido, a cobertura fica estática até liberar.
- Slantwise, Sight Line e Tandem oferecem uma folha imprimível nas fases da campanha. O desenho vetorial em preto e branco usa o tabuleiro inicial, não a partida em curso; a solução vem do motor e ocupa uma segunda página. A impressão não altera a sessão.
- Nenhuma dica lê um gabarito e mudar de tela não modifica o tabuleiro. Reiniciar abre uma confirmação no próprio jogo. Ao abrir, o título recebe o foco sem destacar “Continuar jogando”; o primeiro Tab leva a esse botão e mostra o contorno neutro do foco de teclado. Cancelar ou pressionar Escape preserva a partida; confirmar limpa somente a partida aberta, sem apagar conclusões anteriores. O contorno de uma fase é contínuo sem modo assistido, pontilhado se houve uma jogada ou bloqueio assistido; uma vitória antiga sem modo registrado mostra apenas o ✓. Uma vitória sem modo assistido prevalece mesmo se a fase for repetida com ajuda.

</details>

<details>
<summary>Limites e evidência</summary>

As dez fases por jogo passaram pela calibração automatizada, que não substitui testes com jogadores. A interface, as dicas e os 23 tutoriais estão presentes nos quatro idiomas. Consulte as [fichas e os manuais](../../docs/edition/README.md), a [matriz de aceitação](../../docs/engenharia/matriz.csv) e os [testes](../../tests/README.md) para distinguir verificações automatizadas de validação manual.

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

O botão de geração oferece Fácil, Médio, Difícil e Muito difícil. Novas partidas Muito difícil usam sementes V3 e o nível 10 como referência; chaves antigas reabrem sem migração. Consulte [a prova de calibração e compatibilidade das sementes](../../docs/engenharia/dificuldade-muito-dificil.md).

A legenda textual de alternância não é exibida sob os tabuleiros. O ciclo de cliques, as marcações com ×, os nomes acessíveis das células e as dicas acionáveis permanecem.

Na vitória, o selo ganha um traço de tinta: primeiro o círculo, depois o check e um único brilho que se dissipa. O efeito não bloqueia os controles, não se repete ao recarregar e é omitido com movimento reduzido.

Em [Backbeat](../../docs/edition/30-backbeat/README.md), cada toque percorre batida → × (vazia confirmada) → indecisa. A fase só termina quando todas as casas estão decididas e as cotas conferem. O contador à direita de cada linha inclui os pontos fixos e não conta os ×.

A vitória recém-concluída desenha o selo e depois o check, sem bloquear os botões
ou repetir na recarga. Ao usar os botões de Menu, Desafios diários e Configurações,
`hub-navigation.mjs` anima a saída e a entrada sem mover a barra de navegação.
No celular, a página acompanha levemente o arrasto; ao soltar, só a nova página
faz um deslize curto e opaco, sem sobrepor a anterior. Se o gesto for curto ou
cancelado, a página atual volta ao lugar. Movimento reduzido mantém a navegação
por gestos, sem animação.
