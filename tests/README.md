# Tests

> As menções a jogos retirados documentam versões anteriores; consulte a matriz atual para o catálogo vigente.

[Project home](../README.md) · [Engineering evidence](../docs/engenharia/README.md)

Use Node.js 22 or later. Run `node --test tests/logic.test.mjs` for the independent rule checks and the reproducible seeded batches. Reference compatibility tests stay with the archived preview and check its original interactions; they are not substitutes for a solver or browser test.

<details>
<summary>Fluxos da aplicação</summary>

`entrance.test.mjs` cobre a rota inicial, a ordem editorial do catálogo, o catálogo completo sem faixa de filtros e o agrupamento por estilo, e os quatro idiomas. O roteiro de navegador confirma o catálogo antes do primeiro tabuleiro, mostra as três categorias e só então inicia uma partida; no Chromium também verifica a evolução dos dois traços, a pausa antes do ponto e a saída da abertura pelo teclado.

`print-browser.mjs` também verifica a superfície unificada dos cadernos pessoais em 320, 390 e 1440 px, nos quatro idiomas e dois temas, com criação, edição, reordenação, prévia de 1/2/4 fases, exclusão e recriação.

`print-phase.test.mjs` e `print-browser.mjs` verificam a capa e as duas folhas de regras das revistas e cadernos, os 18 contrastes, o fundo branco, os desafios sem parágrafos repetidos, a paginação A4 real e a separação de quatro gabaritos por folha.

`clue-feedback.test.mjs` verifica pistas atendidas em 12 jogos, quatro amostras por campanha e estados parciais, inválidos e desfeitos. `clue-feedback-browser.mjs` recarrega sessões reais das fases iniciais e extremas, conferindo aro, contraste, legibilidade e sem rolagem horizontal nos temas claro/escuro em 320, 390 e 1440 px; também toca/clique em Ripple e desfaz a jogada.

`compact-hints-browser.mjs` audita os contornos internos das 16 peças, níveis iniciais e finais, celular e computador, claro e escuro; verifica também a região incompatível real de Perforate e a geometria das setas de Inflow.

O navegador verifica a confirmação de reinício no próprio jogo, com foco inicial na opção segura, cancelamento, Escape, confirmação e temas claro/escuro. O controle é exercitado nos 16 jogos.

O navegador verifica o rodapé de autoria e a seção Sobre nos quatro idiomas, em celular e desktop, sem mostrar Sobre na área de jogo. No catálogo regular e no compacto, os créditos aparecem logo após o último jogo, sem ficar atrás da barra fixa do celular.

`progress-order.test.mjs` valida a ordem inicial do catálogo, movimentos, a preferência persistida e a filtragem de IDs antigos. O navegador verifica o ícone de reorganização, o cartão flutuante durante o arrasto e a posição final dos jogos.

A regressão da margem segura superior verifica uma superfície opaca sem sobreposição da marca nos tamanhos móveis; o efeito nativo de desfoque do iOS requer validação em um iPhone real.

`campaign-badges-browser.mjs` usa progresso sintético em contexto isolado para verificar os dois selos, o caso legado, campanhas incompletas, os atalhos livres e a posição nos dois temas e modos de grade em quatro larguras, além dos contadores 0/100, 99/100 e 100/100. `entrance.test.mjs` verifica a regra nos 16 jogos, incluindo registros de desafios diários que não contam para a campanha. `editorial-browser.mjs` abre os 16 jogos em 320, 390, 844 e 1440 px nos dois temas, verifica a grade normal e compacta e a ausência de rolagem horizontal. A interface editorial compartilha a paleta de papel e cores de categoria em `src/app/editorial.css`; o navegador verifica cartões regulares e compactos, contraste, dimensões de controles, navegação, ações, jogabilidade e espaçamento dos 16 contadores de progresso. O mesmo roteiro verifica o pop dos cartões nos modos regular e compacto, tanto com mouse quanto com toque prolongado, sem alteração da cor de texto, ícones ou fundo, inclusive em movimento reduzido.

O navegador testa a grade compacta em 320, 390 e 1440 px, a vista regular, os filtros e a navegação por teclado e toque, o foco na página de configurações, o tema e o idioma sincronizados e a persistência após recarga.

A regressão de navegação abre os 16 jogos por toque, clique e teclado, partindo do catálogo rolado, e verifica o topo e o título visível ao abrir um jogo, retornar ao catálogo e navegar pelo histórico. Os endereços dos quatorze legados voltam ao catálogo sem abrir um tabuleiro.

- `node --test tests/board-hints.test.mjs`: segue as dicas nas 1600 fases oficiais e em amostras aleatórias dos 16 jogos nas quatro dificuldades; verifica correções, traduções, desenhos das peças, escolha de uma dedução local, soluções alternativas e que o histórico não muda.
- `node --test tests/hint-recovery.test.mjs`: testa recuperação de Dica em todos os 18 jogos, limiar, alternativas válidas, histórico não monotônico, prova desconhecida e reversibilidade. Halfway usa partidas aleatórias com sementes fixas para obter três escolhas incompatíveis, impossíveis de acumular nos primeiros mapas simplificados da campanha. `node tests/hint-recovery-browser.mjs`: verifica a recuperação real pelo botão Dica no celular/computador, quatro idiomas, ausência de link extra, cooldown, cronômetro e preservação de créditos/recordes.
- `node --test tests/*.test.mjs`: ações, vitória, desfazer/refazer, anotações,
  retomada, geração por semente e chaves de dicas nos quatro idiomas.
- `tests/browser.mjs`: navega com Chromium em 320×640, 390×844, 844×390 e
  1440×900, exercitando toque ou teclado, salvamento e estado da interface, incluindo vitória e retomada nas rodadas de dedução e de posicionamento.
  Instale `npm install --no-save --package-lock=false playwright@1.55.1` e
  `npx playwright install chromium`, inicie o servidor do README e execute
  `node tests/browser.mjs`. Navegador emulado não substitui aparelhos reais
  nem auditoria de acessibilidade. A troca por arrasto em ambos os sentidos não
  pode sobrepor a página anterior nem aplicar transparência; o roteiro também
  cobre o gesto cancelado e a preferência de movimento reduzido.

</details>

`pattern-grids.test.mjs` confere as 30 fases de Core, Wave e Odd Tracks,
compara as 15 âncoras com a referência, prova unicidade, testa estados
incompatíveis e equivalentes e valida 900 amostras de geração. O roteiro
Chromium também joga as três fases iniciais, recarrega, desfaz jogadas e verifica reinício com confirmação.

`paired-routes.test.mjs` valida 30 fases e 900 sementes de Rigid Line,
Stride e Halfway, compara as âncoras com a prévia, e testa listras,
intervenções no percurso, meios exatos e o histórico de jogadas.

`trails.test.mjs` resolve as 30 fases de Beacon Run, Skip Turn e Reverse,
compara as 15 âncoras, exercita as ações públicas e audita 900 sementes.
A CI também conclui e recarrega cada fase inicial em Chromium.

`rotation-prints.test.mjs` valida as 30 fases de Misprint, Quarter Turn e
Overprint, a solução das âncoras, a variedade de 900 sementes, a rejeição de
empates entre cópias e o caso da casa central impressa uma única vez.

`perforate-drag.test.mjs` verifica o arrasto atômico no motor, nos dois sentidos, e a rejeição de marcas incompatíveis, sobreposição e jogadas impossíveis no modo assistido. `perforate-drag-browser.mjs` reproduz arrastos reais com mouse e toque em Chromium, cliques, cancelamento, seleção, desfazer, remoção e teclado; Firefox e WebKit verificam também o fluxo com mouse.

`covers.test.mjs` verifica as cinco âncoras e cinco fases novas de cada
jogo de cobertura, 900 sementes, desfazer/refazer, pares que cruzam a
borda de pistas e retângulos válidos com apenas uma casa de largura.

`rings.test.mjs` cobre as 20 fases circulares, 600 sementes, o giro modular
dos pulsos, cruzamentos e multiplicidade de somas no motor de Dial.

Em Cascade, `quick-rules.test.mjs` confere a dedução ilustrada e `quick-rules-browser.mjs` verifica se os quatro símbolos do ciclo ficam visíveis e sem cortes.

`pwa.test.mjs` verifica orientação declarada, dimensões, caminho-base e módulos do cache; o bloqueio físico depende de teste em aparelho compatível.
`pwa-browser.mjs` testa recarga offline e atualização explícita, preservando
a identificação do tabuleiro aleatório e o idioma selecionado.

`tutorial-frames.test.mjs` reproduz 23 exemplos até a primeira vitória,
confere que nenhum é uma fase oficial candidata e renderiza cada etapa nos
quatro idiomas e verifica o texto detalhado de todos os jogos. `tutorial-browser.mjs` abre os 16 tutoriais ativos em desktop e
celular emulado e confere as quatro seções, os casos permitidos e proibidos, as figuras, a ausência da reprodução final, o progresso intacto e o retorno de foco.

`difficulty-signals.test.mjs` garante que os perfis dos 240 tabuleiros mantidos nos dados (incluindo 30 fases arquivadas de Skip Turn, Pulse Ring e Quarter Turn)
sejam completos e numéricos. Veja a [metodologia de dificuldade](../docs/engenharia/dificuldade.md)
para limites de interpretação.

Os perfis combinados da primeira calibração verificam ordem, dez
tabuleiros distintos, âncoras nas posições aprovadas e preservação
das partidas que não passaram por revisão.

A regressão de rotas verifica a unicidade de todas as fases de Beacon Run,
Skip Turn e Reverse, preserva suas quinze âncoras e testa a ordem da
[progressão calibrada](../docs/engenharia/dificuldade.md#segunda-calibração-beacon-run-skip-turn-e-reverse).

`route-hints.test.mjs` prova que a dica distingue um desvio impossível
quando outras rotas ainda funcionam de uma posição já bloqueada e que
repeti-la não muda o estado nem devolve coordenadas.

`deduction-hints.test.mjs` exercises representative states and contradictions
of Ripple, Cascade, Slantwise, Sight Line, Tandem and Split Vote.

`link-difficulty.test.mjs` verifica a progressão dos quatro jogos de
ligações e percorre simetrias da grade para evitar variações repetidas.

## Edição em revisão

O teste de navegação roda em Chromium, Firefox e WebKit nas larguras móveis de 320 e 390 px, tablet de 768 px, paisagem de 844 px e computador de 1440 px. O Chromium também verifica uso offline, os 29 tutoriais e foco e rótulos semânticos em quatro idiomas. Emulação não é teste em aparelhos físicos.

O teste de navegador em Chromium confere a ordem e a pausa entre o & e o ponto em dois tamanhos, além de pular a abertura com o teclado.

`tests/assist-browser.mjs` verifica a mesma jogada incorreta nos modos livre e assistido, incluindo desfazer, persistência e dica explícita, com toque e teclado. Com o servidor local ligado, use `node tests/assist-browser.mjs`.

## Ciclo de peças e símbolos

`node --test tests/cell-cycles.test.mjs` testa as sete grades com mais de um preenchimento, a volta ao vazio, pistas fixas, atalhos, histórico e tentativas rejeitadas no modo assistido, além de verificar a rotação de Quarter Turn e os canais de Inflow. A suíte também cobre os doze jogos com posição opcional, o × fora do solucionador, as pistas fixas e o limite de emissores. No navegador, Sight Line verifica o × após recarregar, desfazer e refazer, tanto por toque quanto por teclado. Os testes de navegador verificam cliques/toques sucessivos, teclado, foco e o caminho assistido que exige rejeitar duas opções antes de aceitar a terceira.

- `node tests/expert-browser.mjs` valida as cinco opções e os nomes de Muito difícil em EN/PT-BR/ES/FR, a geração e reabertura de Inflow Muito difícil pelo navegador (o teste random-bands verifica adicionalmente a faixa extrema dos 16 jogos e a reserva de sementes independente) e a exibição de um tabuleiro V3 de cada jogo em celular e computador.

`completion.test.mjs` verifica a migração e a prioridade de uma conclusão
sem ajuda. `completion-browser.mjs` joga duas fases de Mirror Line
por toque e teclado, confere os dois contornos e o ✓ sem contorno de vitórias antigas,
mede a folga do número e do ✓ na fase 10, alterna o modo assistido,
recupera o progresso e testa a navegação após a vitória.

`node --test tests/backbeat.test.mjs` verifica a paridade com o Pulso original, a campanha, a geração, os modos livre/assistido e a retomada.

## Área de jogo e regras rápidas

`node --test tests/quick-rules.test.mjs` verifica os 16 cartões nos quatro idiomas e garante que as figuras não contenham controles de jogo. `node tests/browser.mjs` verifica as posições do tabuleiro e das ações, a ordem no celular e as interações com os painéis de fase e opções.

O teste de vitória confere a ordem dos três efeitos, os botões disponíveis durante a animação e a conclusão estática após recarregar ou com movimento reduzido. No teste de recarga real, `location.reload()` evita que a automação do Firefox transforme a recarga de uma rota dinâmica em navegação nova.

`node tests/compact-hints-browser.mjs` percorre os 16 jogos, os quatro idiomas e os temas claro e escuro em celular e computador, verifica o cartão conciso, a marcação azul neutra, o realce duplo de revisão, as ilustrações e a apresentação de texto e casa alvo sem botão adicional; também cobre a fase 100 dos 16 jogos a 320 px, além da hachura de uma marca individual em todas as mecânicas.

A suíte de navegador usa um relógio simulado para verificar o intervalo de 5 s entre dicas, bloqueio durante o redesenho, cobertura cinza que recua da direita para a esquerda, liberação automática e modo sem animação.

- `node --test tests/legacy-catalog.test.mjs`: garante que retirar jogos não apaga campanhas nem partidas antigas e não os torna selecionáveis.

A suíte de navegador cobre as três páginas do hub, a persistência de idioma/tema/grade, a posição fixa da barra inferior, os gestos curtos e verticais e as transições de entrada e saída com movimento normal ou reduzido. No Chromium, o teste envia toques nas coordenadas reais da tela para entrar em Configurações, sair pelo espaço vazio acima da barra inferior e confirmar que a rolagem vertical continua funcionando.

- `node --test tests/daily-*.test.mjs`: valida a virada em Brasília, a continuidade do calendário, as cinco dificuldades, o reconhecimento de tabuleiros repetidos e a preservação das partidas antigas.

- `node --test tests/campaign-expansion.test.mjs`: prova a composição das 16 campanhas e a estabilidade de chaves, rascunhos e vizinhança na ordem de exibição.

- `node tests/hub-navigation-browser.mjs` verifica as quatro páginas por clique, URL e histórico em desktop e celular, incluindo a barra em 320 px nos quatro idiomas e o redirecionamento da antiga rota Coleções.

- Os testes de impressão validam as 1600 folhas e a composição dos cadernos. Os testes verificam também seleção, cancelamento da exclusão, exclusão isolada e a persistência da biblioteca vazia. No Chromium, monte um caderno com a 100ª fase dos 16 jogos e exporte A4 para conferir que os gabaritos ficam em folhas próprias.

`click-reversal.test.mjs` audita os ciclos, interruptores, canais e pares dos 16 jogos mantidos; verifica remoção por ambas as pontas, modo assistido, histórico e preservação de outras ligações. `click-reversal-browser.mjs` repete as ações pelo tabuleiro publicado localmente, com cliques e toques reais em 18 jogos. No Halfway, ambos os testes selecionam uma fase de pelo menos três pares para conferir a remoção por ambas as pontas sem encerrar a partida.

- `node --test tests/halfway-calibration.test.mjs`: verifica a redução de carga por faixa de Halfway, solução única por dedução, ausência de simetrias repetidas, impressão e migração de créditos de conclusão.

- `node --test tests/tandem-calibration.test.mjs`: verifica solução única, ordem crescente, aumento da carga em cada fase média a extrema, camadas de dedução, migração do progresso e impressão. O teste editorial de navegador verifica a fase final em 320 e 1440 px, com toque/clique reversível.

`node --test tests/attempt-clock.test.mjs` verifica o relógio monotônico e a separação de sessão/conclusão; `difficulty-signals.test.mjs` distingue créditos sem rascunho e dados incompatíveis de grades de desenvolvimento substituídas. `node tests/attempt-browser.mjs` verifica saída e reentrada, conclusão e cronômetro opcional discreto acima do tabuleiro. Os testes de navegador também conferem a semente interna e a ausência de botão de ampliação. O teste da tentativa verifica bloqueio de pinça dentro da partida e gestos livres no menu, sem cancelar os toques de um dedo. A prova de impressão inclui 16 revistas individuais e três edições mistas, com gabaritos separados.

`node --test tests/personal-bests.test.mjs` verifica as quatro comparações de recordes, modos de assistência, valores inválidos, migração, mesclagem e localização. Com a aplicação servida por HTTP, `node tests/personal-bests-browser.mjs` resolve fases pelo tabuleiro, repete com tempos controlados e verifica a vitória, o painel de progresso, os idiomas, as tentativas sem cronômetro e a recarga em telas de 320 e 1440 pixels.


Os testes de regras ilustradas conferem que todos os jogos possuem pelo menos dois contrastes (solução correta e configuração que viola uma regra), verificados pelo validador real, textos nos quatro idiomas e figuras inertes. A validação visual cobre regras rápidas e Como jogar em diferentes larguras.

A validação de vitória E2 em `victory-browser.mjs` conclui os 18 jogos com clique real no celular e computador. Verifica o centro da grade, assinatura autêntica, camada inerte, remoção após o efeito ou navegação, ausência de repetição após recarga, e movimento reduzido do sistema e das configurações.

`node --test tests/app-streak.test.mjs` verifica datas reais de vitória, múltiplos jogos, repetições, virada de Brasília, backups antigos e barra geral independente de filtro. `node tests/app-streak-browser.mjs` verifica a vitória real sem cronômetro, acordeão, filtros, total e sequência nos quatro idiomas, dois temas e duas larguras.

As mesmas suítes verificam a animação visual da chama principal: aumento real de 1 para 2 dias, primeira visita após recarga do catálogo, repetição no mesmo dia, continuidade do movimento leve após a celebração, armazenamento indisponível, sequência expirada e movimento reduzido do sistema e do aplicativo.

O teste `app-streak.test.mjs` também confere a janela de sete dias na virada de Brasília, estados vazios e completos, ausência de registros inventados, o agrupamento sem alterar a ordem e a chave estável da próxima fase. Em `app-streak-browser.mjs`, a navegação pelo teclado verifica abertura e foco do acordeão, o movimento reduzido, as marcas da semana, o total diário e o atalho de fase sugerida.

`node --test tests/slantwise-hints.test.mjs` verifica zero, quatro interno, dois na borda, cota satisfeita, cota restante e última casa, a orientação contrária e a ausência de falsa dedução local. Percorre as 100 fases até a vitória sem repetir casas e confere as cinco faixas geradas e os quatro idiomas. `node tests/slantwise-hints-browser.mjs` reproduz os três exemplos nas fases oficiais em celular e computador, valida realces e anúncio acessível, e confere que a barra só entra pelo clique do jogador.


`mobile-viewport.test.mjs` testa detecção por toque/iPad, alternância do viewport, gestos múltiplos e preservação de um dedo. `mobile-viewport-browser.mjs` valida a regra em Chromium e WebKit em dispositivos emulados, incluindo entrada direta, menu e rolagem; não substitui um teste físico no iPhone.

O teste print-browser.mjs verifica a estante separada, filtros de categorias, inserção de intervalo sem duplicação, reordenação individual, layouts visuais e os invariantes de impressão A4 nos quatro idiomas.

`play-preferences.test.mjs` verifica migração, persistência entre abas, cópias antigas/novas, quatro idiomas e layout por caderno. `play-preferences-browser.mjs` usa a entrada real em 320, 390 e 1440 px, verifica confirmação/cancelamento da dica, preferência de regras rápidas, temas claro e escuro e novos cadernos.

**Crownwake e Silk Mill:** `node --test tests/crownwake.test.mjs tests/silkmill.test.mjs` verifica oráculos independentes, 100 fases por jogo e 60 desafios de reserva por jogo. `quick-rules.test.mjs` cobre os 18 jogos e a consistência do texto nos quatro idiomas e na impressão. Os registros históricos de 16 jogos acima descrevem a edição anterior.

`node tests/play-ludo-browser.mjs` percorre os 18 jogos em 320, 390 e 1440 px, claro e escuro: valida cores das categorias, área dos botões, borda das regras, dica neutra, abertura dos diálogos e o título com ponto colorido, sem emblema decorativo. Compara os estilos computados e a geometria de Menu, Progresso, No Papel, Configurações e do seletor aberto pelo catálogo com as folhas específicas das partidas habilitadas e desabilitadas; o escopo não deve vazar para as outras páginas. A suíte principal executa essa verificação também em Firefox e WebKit.


`node --test tests/halfway-calibration.test.mjs` certifica os 100 novos mapas de Halfway, unicidade também por enumeração independente, progressão não decrescente, redução de pelo menos 30% da carga editorial em cada faixa e limites de pares, grades, cruzamentos e centros compartilhados. Testa resolução por ações reais do motor, dicas, impressão, créditos e recordes anteriores. `node tests/halfway-accessible-browser.mjs` resolve posições representativas das cinco faixas nas telas de celular e computador e verifica controles e persistência.

`node tests/crownwake-marks-browser.mjs` confere o X centralizado, com dimensões proporcionais ao assento, nas fases 1 e 100, temas claro e escuro, três larguras e ciclo reversível.

`node --test tests/dash-outline.test.mjs` verifica todos os 144 tamanhos de retângulo de 1 a 12 casas e os nove polígonos dos eixos e losangos. Os roteiros de navegador de Perforate e Halfway também verificam os segmentos descontínuos sem fechamento irregular.

O teste de Perforate envia o primeiro toque nativo em Desfazer logo após arrastar e verifica que apenas o último retângulo desaparece, inclusive quando um clique nativo tardio poderia duplicar o desfazer.


`tests/oficina-menu-browser.mjs` verifica as duas grades responsivas, dimensões uniformes de cartões, quebra de linha, convite diário real, navegação e quatro idiomas. `node tests/oficina-hub-browser.mjs` percorre Progresso e No Papel em 320/390/1440 px, três temas e quatro idiomas, sem sugestão de continuar, verificando selos, 1.800 fases, cadernos, revistas e impressão.

A revisão 2 de Crownwake certifica os trechos de arestas por enumeração independente, inclusive o exemplo de oito assentos aprovado; confere também as pistas atendidas apenas quando o trecho está confirmado.

Na revisão 2 de Silk Mill, `tests/silkmill.test.mjs` certifica 100 fases, 60 diários, todas as alternativas excluídas pelas dicas e a necessidade de curvas espelhadas editáveis a partir do Médio, por um oráculo independente de percurso das portas. Verifica cruzamentos independentes, conexões entre margens iguais, proibição de ciclos e preservação do crédito ao descartar rascunhos antigos. `node tests/silkmill-browser.mjs` percorre o jogo real, as três peças e o ciclo reduzido das fases fáceis, ajuda, vitória, margem satisfeita, quatro idiomas, telas móveis e computador.

**Split Vote:** `node --test tests/split-vote-majority.test.mjs` enumera as 48 combinações das pistas, testa unanimidade, igualdade e conflitos vizinhos, certifica 100 fases por enumeração independente das possibilidades locais, verifica diários, reservas aleatórias e migração de créditos. `node tests/split-vote-majority-browser.mjs` resolve fases reais com 4 pontos e 4 triângulos, verifica o aro de pista atendida, vitória e créditos sem ajuda nos temas claro/escuro e nas larguras 320, 390 e 1440 px.
O teste catalog-controls-browser.mjs verifica os limites e a separação entre ícone, selo e rótulo de todos os atalhos nas duas grades, quatro larguras, temas claro/escuro e quatro idiomas. O teste oficina-hub-browser.mjs também alterna as abas de No Papel na biblioteca e no editor e verifica o foco e a preservação de nome e fases.


`node tests/split-vote-booklet-browser.mjs` restaura uma biblioteca anterior à atualização, confere nome, chaves e ordem e compara folhas e gabaritos atuais com a mesma fase revisada. Com `DAR_PREVIOUS_URL`, gera o caderno na versão anterior em um perfil descartável e compara as duas versões na mesma origem, preservando as fases de controle.

## Código legível e verificação de equivalência

A regressão da formatação compara DOM e capturas de todas as telas em duas larguras e temas, jogadas, dados salvos e atualização offline. Use `DAR_BASE_DIR=/copia/da/base node tests/refactor-equivalence-browser.mjs` após instalar Playwright. O teste da paleta ignora espaços sintaticamente insignificantes do CSS, não os valores e seletores. Consulte o [procedimento detalhado](../docs/engenharia/qualidade-codigo.md).

## Separação de responsabilidades

Na segunda revisão, `node tools/compare-session-actions.mjs PASTA_BASE` confere movimentos livres e assistidos, seleção, histórico e respostas nos jogos ativos e históricos; `node tools/check-modular-equivalence.mjs COMMIT_BASE` demonstra a equivalência das declarações relocadas e reconstrói o despachante de células. O roteiro comparativo no navegador continua verificando o produto real. Consulte a [arquitetura](../docs/engenharia/arquitetura-app.md).

A comparação de impressão percorre 336 publicações nos quatro idiomas com os layouts disponíveis, incluindo soluções calculadas, revistas e cadernos.

A terceira revisão também confere o inventário de declarações dos motores e 49 saídas determinísticas de geração. Use `node tools/check-engine-equivalence.mjs COMMIT_BASE` e `node tools/compare-engine-generation.mjs PASTA_BASE`, além das provas de campanha, sessão, impressão e navegador. Consulte a [auditoria](../docs/engenharia/auditoria-codigo.md).

A quarta revisão compara 424 SVGs didáticos e reconstrói os fluxos de renderização/clique do main. Execute `node tools/check-flow-equivalence.mjs COMMIT_BASE` e `node tools/compare-rule-plates.mjs PASTA_BASE`. Os cenários de navegador permanecem obrigatórios.

No teste longo de navegação, o fechamento do tutorial aguarda a remoção pelo evento
`close` e confere o foco devolvido ao botão original antes de pressionar Enter
no seletor de tema. Isso evita uma corrida do próprio teste, reproduzida também
na versão original com Chromium 140: o foco podia retornar ao tutorial após o
teste selecionar o tema, fazendo Enter reabrir o diálogo. A aplicação não muda.
