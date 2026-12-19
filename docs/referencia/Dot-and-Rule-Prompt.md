# Dot and Rule. — implementação completa no meu GitHub

Quero que você crie e entregue **Dot and Rule.**, minha coleção de 29 jogos de lógica visual. Atue como responsável pela implementação, pelo design de puzzles, pela experiência de uso, pelos testes e pela documentação. Execute o projeto de ponta a ponta. Um plano inicial pode ser breve. Continue imediatamente com o código, os tabuleiros, as traduções, os documentos e a validação.

## 1. Destino, referências e prioridades

Trabalhe na minha conta GitHub, `luigiscofano`. Crie o repositório independente `luigiscofano/dot-and-rule`. Se já existir, verifique a identidade e o conteúdo antes de integrar qualquer alteração. Preserve o histórico e o trabalho existente. Respeite as permissões e a proteção das branches. Se a visibilidade ainda não estiver definida, prefira privado até eu autorizar a publicação. Não altere meus outros repositórios.

Use a última prévia aprovada, com **Tandem** e **Split Vote**, como especificação visual e funcional. Se eu anexar o pacote de referência, abra-o, leia `LEIA-ME.md` e examine o código, os estilos, os textos e as 145 fases reais dos 29 jogos. Execute a referência e registre o comportamento antes da migração. Use esses materiais como fonte de produto e dados. Mantenha a referência intacta. Se o anexo não estiver disponível, siga o contrato abaixo, sinalize a ausência e não afirme ter feito uma comparação visual que não fez.

Em caso de conflito, valem primeiro as novas exigências deste pedido, depois a interação da prévia e, por último, suas escolhas técnicas. As principais mudanças são francês, tema manual, tabuleiro maior, dez fases, gerador por dificuldade, ajuda detalhada com animação e dicas sem resposta. **Preserve o que já funciona.** Não publique a prévia dentro de um iframe como produto final.

O resultado esperado é uma aplicação web funcional para computador e celular, instalável como PWA, com campanha, modo aleatório, progresso local, documentação e testes. Se faltar acesso de escrita ao GitHub, avance no ambiente disponível e entregue o projeto completo em ZIP, com os comandos exatos para publicá-lo. Não alegue que criou, integrou ou publicou algo sem verificar.

## 2. O que o jogador deve sentir

Quero uma experiência de revista de passatempos. O jogador abre, entende a ação possível, faz a primeira jogada e encontra a próxima fase sem procurar o caminho. A satisfação vem de descobrir uma relação no tabuleiro.

Pontos, linhas, formas, trajetos e grades são a linguagem principal. Use números quando fizerem parte do raciocínio. Nenhum desafio deve depender do vocabulário de uma língua. Preserve as mecânicas próprias da coleção. Não copie tabuleiros, textos, imagens ou interfaces de outros produtos.

Na primeira visita, abra **Tandem, fase 1**, como na última prévia. Depois, retome a última partida, inclusive uma aleatória. Permita escolher qualquer jogo ou fase diretamente. Evite tela de marketing, cadastro obrigatório, carrossel, tutorial obrigatório, painel de métricas e modal antes da primeira jogada.

## 3. Identidade visual e composição exatas

O nome completo e acessível é **Dot and Rule.**. Na assinatura visual use **Dot & Rule.**, como na prévia. Mantenha o & em itálico, mais leve, na cor de destaque, e o ponto final circular nessa mesma cor. Renderize o ponto uma única vez. A marca e os 29 títulos são invariáveis nos quatro idiomas. Não transforme o ponto em emoji nem traduza a assinatura.

Use estes valores extraídos da prévia como tokens de cor.

| Função | Claro | Escuro |
|---|---|---|
| Papel e fundo principal | #FFFDF6 | #24231F |
| Tinta, texto e traços | #1D1E1A | #FAF7ED |
| Texto secundário | #655F55 | #CBC5B9 |
| Destaque e jogadas | #A52F1B | #FFAB91 |
| Linhas finas da grade e divisórias | #C9C5BA | #615E56 |
| Superfície de apoio e pistas fixas | #EFEDE4 | #36352F |
| Seleção e realce suave | #FBE7DC | #492E26 |

- Marca e títulos em Georgia, com Times New Roman e serif como alternativas. Marca em negrito, 22–28 px e letras levemente aproximadas. Títulos de jogo em torno de 25–36 px conforme o espaço. Corpo em Helvetica Neue ou Arial, 14–15 px, entrelinha confortável. Contadores e etiquetas em monoespaçada, 11–13 px. Ajuste a escala para acessibilidade.
- Preserve o papel quente, linhas finas, contorno externo mais forte, margens precisas, áreas vazias e contraste sóbrio. Use o vermelho com parcimônia. Sem degradês decorativos, sombras pesadas, vidro, excesso de cartões, ilustrações aleatórias ou estética de painel administrativo.
- O cabeçalho é compacto. Marca à esquerda, seletor “29 games”, idioma e novo botão de tema à direita. Abaixo, um filete duplo de aproximadamente 4 px. Ao abrir a lista de jogos, substitua temporariamente o conteúdo pela lista agrupada, com números, nome, marca do jogo ativo e progresso. Feche sem apagar a partida.
- Mantenha as três abas horizontais **Position 10**, **Lines 09**, **Patterns 10**, traduzindo as categorias. Aba ativa com sublinhado e texto de destaque. Cada uma lembra o último jogo visitado. O menu geral dá acesso direto aos 29.
- Na área de jogo, preserve o contador global, como “28 / 29”, o nível de dificuldade, os seletores circulares de fase, o título em serifada e os botões circulares ← e → de jogo anterior e seguinte. As setas seguem a ordem numérica do catálogo e fecham o ciclo. A fase ativa tem preenchimento de tinta e texto em papel. Fases concluídas têm marca de conclusão.
- Mantenha a explicação curta junto ao título, o tabuleiro, as ferramentas específicas logo ao lado dele e a faixa discreta de contexto com fundo suave, filete à esquerda e etiqueta pequena. No rodapé, filete fino, ações de desfazer e reiniciar à esquerda e ação principal à direita.
- Em telas largas, mantenha o tabuleiro à esquerda e as informações à direita. Amplie a área útil do jogo para ocupar cerca de dois terços do espaço quando a geometria permitir. Em telas estreitas, use uma coluna com cabeçalho, navegação compacta, título, regra breve, tabuleiro em quase toda a largura, ferramentas e ações. O ponto de partida da prévia é 620 px de largura útil. Ajuste a quebra conforme o conteúdo.
- O tabuleiro é o maior e mais importante elemento. Aproveite a largura e a altura disponíveis sem distorcer células, anéis ou distâncias. Remova os pequenos limites de tamanho típicos do chat. Em telas curtas, compacte primeiro as explicações e os controles. Para dez fases, use duas fileiras de cinco ou um seletor compacto que permita escolher qualquer fase. Evite alvos minúsculos, ferramentas sobre a grade e rolagem horizontal da página.
- Preserve os estados visuais de casa vazia, pista fixa, ponto lançado, seleção, casa proibida, rota, conflito e conclusão. Não dependa só da cor. Mantenha padrões, bordas, contornos, símbolos e espessuras onde já têm significado.

## 4. Idiomas, temas e persistência

Implemente **English** como idioma inicial e principal, **Português do Brasil**, **Español** e **Français**. O seletor mostra EN, PT, ES e FR. Traduza a interface por inteiro, inclusive categorias, dificuldades, ações, mensagens, dicas construídas em tempo real, legendas das demonstrações, textos de acessibilidade, instalação e estados de erro. Revise a naturalidade em cada língua. Nomes dos jogos e da marca são a exceção. O mesmo tabuleiro, identificador de fase e semente precisam funcionar nas quatro línguas.

Implemente tema claro e escuro com controle visível de sol/lua, nome acessível e escolha persistida. Na ausência de preferência salva, respeite o sistema. Revise também SVG, grades, setas, pistas, animações, foco, seleção, elementos desabilitados e contraste nos dois temas.

Trocar idioma, tema, orientação, jogo ou fase não pode apagar jogadas. Salve separadamente preferências, campanha, sessões aleatórias, seleção, anotações, histórico e conclusão por jogo e fase. Restaure após recarregar. Faça a migração de versões do salvamento sem descartar o progresso.

## 5. Contrato dos 29 jogos

Mantenha grafia, espaços, ordem e IDs abaixo. A coluna final orienta a criação de fases mais exigentes sem alterar a regra. Reproduza os gestos e controles especializados da prévia. Quando uma interação começa pela seleção de uma casa, mostre essa seleção antes de pedir o valor. Quando for um par, permita cancelar a primeira ponta. Quando for uma rota, mostre a ponta atual e cada trecho.

| ID e jogo | Regra e ação que precisam funcionar | Como aprofundar a dedução |
|---|---|---|
| 01 Mirror Line | Toque nas casas que refletem os pontos em relação ao eixo vermelho. Preserve distância perpendicular e lado oposto. | Combine eixos verticais, horizontais e diagonais com pares menos evidentes. |
| 02 Blackout | Compare as duas grades superiores. Na inferior, marque as casas com ponto em apenas uma delas. Dois pontos coincidentes se anulam. | Aumente as sobreposições e a semelhança entre padrões. |
| 03 Ripple | Encontre os pontos escondidos. Cada número indica a distância ortogonal ao ponto mais próximo. A contagem pode passar sobre pistas. | Cruze zonas de exclusão e pistas que compartilham possíveis pontos. |
| 04 Rigid Line | Marque um ponto por coluna. Acima, a diferença absoluta de altura entre colunas vizinhas. À esquerda, o total da linha. Evite as casas listradas. | Crie saltos com dois sentidos plausíveis resolvidos pelos totais distantes. |
| 05 Beacon Run | Trace, casa a casa, uma rota ortogonal do círculo ao quadrado. Não repita casas nem entre nas pistas. Cada número conta vizinhos laterais da rota, inclusive início e fim. | Crie gargalos em que um desvio local isola parte da rota. |
| 06 Inflow | Toque nos nós para orientar setas pelos canais até o 0. Cada número dá a distância exata. Preserve o contrato especial abaixo. | Cruze trajetos com junções, desvios obrigatórios e restrições de distância compartilhadas. |
| 07 Underpass | Selecione a casa e escolha traço horizontal ou vertical. Cada pista conta pontas de traços incidentes pelos lados. | Faça uma orientação afetar duas pistas e propagar restrições em cadeia. |
| 08 Cascade | Preencha o arranjo triangular. Se os dois símbolos acima diferem, use o terceiro. Se coincidem, avance um símbolo no ciclo exibido. | Desloque lacunas para o alto e exija inferência de baixo para cima. |
| 09 Offset | Um ponto por linha e coluna. À esquerda, distância horizontal entre pontos de linhas vizinhas. No alto, distância vertical entre pontos de colunas vizinhas. | Encadeie distâncias que só se resolvem cruzando os dois eixos. |
| 10 Misprint | Compare quatro rotações da mesma figura. Toque no ponto excedente ou na posição do ponto ausente de cada cópia. Preserve alinhar e ampliar as cópias. | Use quase simetrias e alterações em posições parecidas. |
| 11 Skip Turn | Ligue o círculo ao ponto cheio, parando nos dois losangos. Alterne passos de uma e duas casas, começando por uma. Vire 90° a cada mudança e não reutilize o trajeto. | Faça o jogador antecipar a paridade dos passos e a ordem dos losangos. |
| 12 Pulse Ring | Ative quatro posições distintas no relógio de 12. Cada uma envia um pulso às duas seguintes no sentido horário e à oposta. Faça as contagens atingirem as metas. | Varie a interseção dos pulsos e a quantidade de pistas decisivas. |
| 13 Seams | Una os pontos em pares ortogonais adjacentes. Cada pista de interseção conta pares inteiros nas quatro casas ao redor. | Combine blocos sobrepostos que disputam as mesmas pontas. |
| 14 Quarter Turn | Cada toque gira uma peça 90° no sentido horário. Ao final, use 0°, 90°, 180° e 270° uma vez cada e respeite os totais globais de linhas e colunas. | Exija comparar rotações localmente equivalentes e o conjunto de ângulos ainda disponíveis. |
| 15 Overprint | Recupere a grade original usando totais e a impressão da união do original com sua cópia girada 90° à direita. Coincidências viram um só ponto. | Combine colisões de impressão e totais que eliminam alternativas. |
| 16 Fold | Em cada metade, um ponto por linha e coluna. As pistas medem as distâncias entre pontos após dobrar no eixo. Preserve o diagrama da dobra, o anel duplo e a ampliação de cada metade. | Faça as duas metades dependerem de várias distâncias ao mesmo tempo. |
| 17 Margin | Em casas vazias, um ponto por linha e por coluna. Cada pista soma as casas estritamente entre ela e os dois pontos da sua linha e coluna. Outras pistas também contam nos intervalos. | Crie somas com decomposições concorrentes. |
| 18 Reverse | Vá do canto superior esquerdo ao inferior direito, um passo ortogonal por vez. Os dois últimos círculos iguais exigem seguir reto. Diferentes exigem curva de 90°. Sem revisitas. | Faça decisões iniciais determinarem saídas várias curvas depois. |
| 19 Core | Use os números de 1 a N uma vez por linha e coluna. Cada círculo soma somente os valores que aparecem exatamente uma vez nas quatro casas ao redor. | Combine cancelamentos, posições restantes e blocos sobrepostos. |
| 20 Dial | Selecione pares de números no círculo. Use cada meta de soma uma vez e não cruze segmentos. | Crie pares aritmeticamente possíveis que se tornam impossíveis pela geometria. |
| 21 Wave | Escolha traços verticais ou horizontais. As pistas contam mudanças de orientação entre vizinhos sucessivos em cada linha e coluna. | Exija localizar transições compartilhadas e trechos constantes. |
| 22 Perforate | Toque em um ponto cheio e um círculo vazio como cantos opostos de um retângulo. Cubra a grade sem sobreposição nem marcas extras. Permita largura ou altura de uma casa. | Explore espaços residuais que só admitem uma cobertura. |
| 23 Stride | Saia do círculo e visite cada ponto uma vez seguindo as distâncias na ordem indicada. Mova-se por linhas ou colunas sem saltar sobre pontos, mesmo visitados. | Varie sequências que parecem intercambiáveis até os últimos saltos. |
| 24 Halfway | Ligue ponto cheio a círculo vazio. O ponto médio exato do segmento deve coincidir com um losango. Use cada losango uma vez. Inclinações livres e cruzamentos permitidos. | Crie vários pares candidatos para o mesmo ponto médio. |
| 25 Slantwise | Escolha uma diagonal por casa. Cada número de vértice conta extremidades de diagonais incidentes. | Encadeie restrições entre borda e interior. Não acrescente regras de outros jogos. |
| 26 Odd Tracks | Toque nas setas externas para inverter os círculos de cada trajeto até a borda. Duas inversões se anulam. Deixe todos cheios. | Aumente o número de interseções e as dependências de paridade. |
| 27 Sight Line | Encontre os pontos ocultos contados por cada seta até a borda, inclusive em diagonais. Outras pistas não bloqueiam a visão. Um ponto pode atender várias setas. | Cruze raios e faça exclusões locais afetarem linhas distantes. |
| 28 Tandem | Em cada região de contorno grosso, forme dois pontos vizinhos por um lado. Pares de regiões diferentes só podem se tocar na diagonal. Pontos fixos contam. Preserve Ponto, Riscar, exclusões automáticas e linha do par. | Compare pares concorrentes nas fronteiras e elimine os que inviabilizam regiões vizinhas. |
| 29 Split Vote | Selecione uma casa e escolha ● ou △. Cada pista central vale para as quatro casas ao redor. Uma forma exige três iguais a ela e uma diferente. O sinal = exige duas de cada. | Exija comparar blocos sobrepostos e descontar as casas compartilhadas. |

**Position** contém 01, 02, 03, 04, 09, 16, 17, 24, 27 e 28. **Lines** contém 05, 06, 07, 11, 13, 18, 22, 23 e 25. **Patterns** contém 08, 10, 12, 14, 15, 19, 20, 21, 26 e 29. Preserve Pulse Ring como um único jogo e as grafias Sight Line e Split Vote. Não inclua os demais candidatos.

### Regressão obrigatória de Inflow

O único nó sem saída é o 0. Cada outro nó tem exatamente uma seta sobre um canal existente. As rotas podem se unir. Não podem formar ciclos, terminar antes do 0 ou deixar nós sem caminho. Uma pista 4 precisa de **exatamente quatro arestas** até o 0. Uma rota de três ou cinco é inválida. O número conta deslocamentos no grafo, não cliques do jogador.

O gesto padrão é tocar repetidamente no próprio círculo. Em um nó com quatro canais, o ciclo é ↑, →, ↓, ←, sem seta, ↑. Onde faltarem canais, pule apenas as direções inexistentes, sempre em sentido horário. A ponta da seta fica na aresta, indicando o destino. Não use losango. Preserve ligar dois pontos, escolher direção, apagar, conferir, desfazer e refazer. Conte a distância efetiva de cada nó sem comparar a partida com uma única lista de setas. Remova a revelação de solução, inclusive após verificações malsucedidas.

## 6. Campanha e níveis aleatórios

Crie **29 campanhas de 10 níveis fixos, total de 290**, e **29 geradores com três dificuldades**, total de 87 combinações de jogo e dificuldade. Cada campanha deve ser selecionável desde o início. Os dez níveis são estáveis entre dispositivos e idiomas.

Parta dos cinco mapas aprovados por jogo. Use-os como âncoras, inicialmente nas posições 1, 3, 5, 7 e 9, intercalando novos mapas e fechando com um desafio inédito. Conserve a ordem dos originais sempre que possível. Se uma calibração exigir mudar a posição ou corrigir uma ambiguidade, documente o motivo e o mapeamento. Garanta dez desafios realmente distintos em cada jogo.

| Nível | Experiência e habilidade |
|---|---|
| 1 | Reconhecer o gesto e a regra central em um mapa muito fácil, com um exemplo evidente. |
| 2 | Repetir a regra com autonomia em uma configuração nova. |
| 3 | Aplicar uma exclusão simples. |
| 4 | Relacionar duas pistas ou operações. |
| 5 | Encadear deduções curtas sem perder o contexto. |
| 6 | Conciliar áreas ou transformações que interferem entre si. |
| 7 | Antecipar uma consequência posterior e descartar uma alternativa atraente. |
| 8 | Combinar estratégias ou acompanhar dependências mais longas. |
| 9 | Resolver um mapa exigente com menos apoios imediatos. |
| 10 | Dominar a mesma regra em um problema de maior profundidade, com raciocínio em várias etapas e maior tempo esperado. |

Para cada jogo, defina critérios próprios e meça a progressão usando dependências, escolhas plausíveis, passos lógicos, interseções, simetrias, informação disponível e esforço de conferência. Nos jogos de percepção, varie a complexidade da transformação visual. Evite aumentar artificialmente o tempo com cliques repetitivos, símbolos ilegíveis, pistas insuficientes ou mudanças silenciosas de regra. Diferencie estimativas do solucionador de tempos medidos em pessoas.

Disponibilize **Novo nível aleatório → Fácil, Médio ou Difícil → Gerar**. Depois, ofereça outra partida na mesma dificuldade e retorno à campanha intacta. Gere instâncias de verdade com semente reproduzível. Varie estrutura, pistas e raciocínio. Evite escolher entre poucos mapas prontos ou apenas espelhar, girar e recolorir níveis.

Cada gerador precisa produzir, resolver, avaliar e validar antes de exibir. Para jogos de dedução com resposta determinada, comprove unicidade. Para jogos com rotas, ordens ou configurações equivalentes válidas, aceite toda solução que satisfaça as regras. Não prive o jogador de uma vitória por usar outra sequência. Rejeite tabuleiros inválidos, já resolvidos, ambíguos contra a proposta ou fora da faixa de dificuldade. Limite o custo da geração e mantenha a interface responsiva. Preserve a semente ao reiniciar.

## 7. Interação, ajuda e dicas

- **↶ Undo** desfaz a última ação real, inclusive uma anotação ou rotação. Se houver uma seleção ainda incompleta, cancele primeiro essa seleção, como na prévia. Desabilite o botão quando não houver o que desfazer.
- **↻ Restart** é o reset. Restaure o mesmo mapa inicial, com as mesmas pistas e a mesma semente. Proteja contra perda acidental de uma partida em andamento. Não apague conclusões, outros jogos ou preferências. Diferencie essa ação de refazer uma jogada em Inflow.
- **Hint** fornece uma única pista de raciocínio para o estado atual. Na vitória, o botão principal vira **Next level**. Ao terminar a campanha, ofereça outra partida aleatória ou o jogo seguinte. Não avance sozinho.
- Todas as ações têm rótulo traduzido, ícone legível quando aplicável, estado de foco e alternativa por teclado. Toque e clique devem produzir o mesmo efeito. Não dependa de passar o mouse nem de gestos ocultos. Preserve o uso com uma mão.

### Duas camadas de ensino

Ao abrir um jogo, exiba uma regra curta de uma a três frases, com objetivo e gesto. A opção **Como jogar** abre uma explicação detalhada, opcional e traduzida, com legenda visual de cada símbolo, regras completas, condições de vitória, movimentos permitidos, um erro comum e um exemplo resolvido passo a passo.

Crie **29 demonstrações animadas próprias**, uma por jogo, somente dentro dessa explicação detalhada. Use o renderizador e as regras reais em um minitabuleiro independente. Mostre a pista relevante, a dedução, o gesto e seu efeito. Permita pausar, repetir e avançar por etapas. Forneça quadros estáticos e texto equivalente para redução de movimento. A animação não toca na grade ativa, não altera o progresso e não entrega a solução da fase atual.

### Dicas que ensinam a pensar

Substitua o comportamento antigo de revelar jogadas. Não mantenha “Mostrar jogada”, “Mostrar solução”, o segundo toque que entrega a resposta ou uma seleção automática que indique a única casa certa. Essa mudança vale também para o primeiro nível. O exemplo concreto fica no tutorial independente.

Ao pedir uma dica, analise pistas fixas, ações, anotações, restrições já satisfeitas, conflitos e consequências lógicas. Se houver uma contradição comprovada, indique a regra que merece revisão. Caso contrário, escolha a dedução mais simples que ajude a destravar a partida. Mostre uma frase curta, opcionalmente com um realce discreto de uma região, faixa, cruzamento ou conjunto de pistas. Não forneça coordenada com valor, direção exata, par pronto nem execute a ação.

Use o tom destes exemplos apenas quando a posição justificar a observação.

- **Tandem** — “Qual dos pares da borda ainda deixa espaço para a região vizinha?”
- **Split Vote** — “Compare as duas pistas e desconte as casas que elas compartilham.”
- **Inflow** — “Depois que duas rotas se unem, a distância restante até o zero precisa ser a mesma.”
- **Mirror Line** — “Compare a distância até o eixo antes de conferir a outra metade.”

Cada dica deve ter uma justificativa verificável no motor. O gabarito pode servir para testes, mas nunca como fonte de uma instrução disfarçada. Se o tabuleiro não mudou, pedir outra dica não deve produzir uma sequência que revele a resposta. Após uma jogada, limpe o realce e recalcule quando solicitado. Não rejeite uma hipótese apenas por divergir de um gabarito oculto. Preserve o retorno imediato para violações demonstráveis das regras e trate anotações como hipóteses.

## 8. Engenharia e qualidade

Escolha uma arquitetura simples, modular e testável. Prefira TypeScript, componentes responsivos e tabuleiros em HTML, CSS e SVG quando adequados. Justifique outra escolha por uma necessidade real. Compartilhe navegação, temas, internacionalização, persistência e componentes comuns. Separe, para cada jogo, definição de regras, ações, validação, vitória, campanhas, gerador, solucionador, dificuldade, dicas, demonstração, renderização e testes. Não dependa de um serviço de IA em tempo real para decidir se uma jogada é válida.

Garanta instalação como PWA, ícones próprios, manifesto, funcionamento offline após a primeira carga, recuperação de progresso e atualização de cache segura. O jogo deve funcionar também em navegador comum. Teste toque, mouse, teclado, foco visível, leitores de tela, zoom, contraste e áreas de toque confortáveis. Preserve áreas seguras do celular, orientação retrato e paisagem. Atenda aos critérios de acessibilidade aplicáveis e registre os testes realizados.

## 9. README e documentação editorial

Estude, se acessíveis, meus READMEs de [Intuição](https://github.com/luigiscofano/intuicao/blob/main/README.md), [Miudezas](https://github.com/luigiscofano/Miudezas/blob/main/README.md) e [Maré Miúda](https://github.com/luigiscofano/mare-miuda-entre-ilhas/blob/main/README.md). Reutilize o padrão editorial, preservando a identidade própria de Dot and Rule.

- Crie `README.md` principal em inglês e versões equivalentes em português, espanhol e francês com links recíprocos no topo. No primeiro bloco, mostre logo oficial centralizado, título, propósito em uma frase, autoria de Luigi Scofano de Araujo, captura real, resumo factual, acesso ao jogo quando existente, execução local e índice com âncoras.
- Organize quase todo o aprofundamento em acordeões nativos do GitHub, com títulos externos claros, `<details>`, `<summary>` e linhas em branco para o Markdown interno. Mantenha o início fácil de percorrer. Use imagens clicáveis, tabelas objetivas, legendas, miniaturas de PDFs e links relativos. Confira a renderização real. Use apenas badges e afirmações verificáveis.
- Cubra motivação, público, proposta de uso rápido, princípios de design, identidade, símbolos, paletas, tipografia, UX, acessibilidade, instalação, temas, idiomas, navegação, os 29 jogos, level design, geração, validação, dicas, arquitetura, estrutura de pastas, comandos, testes, funcionamento offline, publicação, limitações, referências, autoria, créditos e licenças efetivas.
- Crie **uma seção expansível completa por jogo no README principal**. Inclua por que ele pertence à coleção, habilidade exercitada, objetivo, símbolos, regras, controles de computador e celular, vitória, exemplo ilustrado, erros comuns, estratégias iniciais e avançadas, evolução específica dos dez níveis, diferenças entre as três dificuldades aleatórias, imagens e links diretos ao manual, à documentação interna e ao código. O README deve permitir entender e jogar sem abrir um PDF.
- Inclua um README em cada pasta relevante criada por você, inclusive nas 29 áreas de jogo, documentação, arte, tradução, motores e testes. Explique finalidade, arquivos, contratos, exemplos, como alterar e validar, com links de ida e volta. Evite arquivos genéricos ou idênticos.
- Faça uma galeria numerada dos 29 jogos. Capture **cada jogo real em computador e celular**, com exemplos dos dois temas, estados de interação e detalhes das regras. Sem cursor, indicador de toque, barra de navegador, ferramentas de desenvolvimento, textos provisórios ou imagens de stock. Capture também menu, seletor de fases, aleatório, tema, tutorial e dica. Diferencie diagramas explicativos de screenshots. Preserve qualidade e legibilidade com miniaturas otimizadas ligadas aos originais.

## 10. PDFs reais dentro do repositório

Produza material editorial diagramado com a marca do projeto, texto selecionável, margens, índice, paginação, exemplos legíveis e versão. Guarde os PDFs e as fontes de geração em pastas temáticas dentro de `docs/`. Vincule cada PDF diretamente no README principal e no README da pasta correspondente. Use capas ou páginas de amostra clicáveis. Evite documentos vazios, páginas cortadas, duplicações artificiais ou links externos frágeis.

Entregue pelo menos estes materiais distintos.

1. **Conceito e curadoria** — motivação do site e do modo aplicativo, estilo de raciocínio, escolha das famílias e justificativa individual dos 29 jogos.
2. **Manual de marca** — construção da assinatura, ponto final, respiro, usos corretos e incorretos, tipografia, cores HEX, contraste, temas e exemplos.
3. **Guia de interface e acessibilidade** — composição, componentes, estados, proporções, controles, navegação e idiomas em ambos os formatos.
4. **Manual completo dos 29 jogos** — objetivo, legendas, regras, como jogar, exemplos ilustrados, estratégias e erros frequentes.
5. **Livro de level design** — método de criação, parâmetros e tabelas das 290 fases, progressão por jogo, raciocínio exigido, critérios de revisão, dificuldade e exemplos comparativos.
6. **Guia de geração e pistas** — sementes, solucionadores, critérios de aceitação, casos com múltiplas soluções e como justificar dicas sem revelar a jogada.
7. **29 manuais individuais**, um PDF por jogo, com regras, controles, estratégias, exemplos, evolução dos dez níveis e modo aleatório. Inclua uma ficha visual curta adequada à impressão em A4 em cada manual.

Mantenha os conteúdos destinados ao jogador disponíveis nos quatro idiomas, em edições correspondentes ou seções multilíngues bem indexadas. Centralize dados compartilhados entre aplicação, READMEs e PDFs para evitar divergências. Não reduza a parte escrita a uma lista de links.

## 11. Como executar e comprovar a entrega

1. Faça o inventário da referência. Crie uma matriz real de 29 linhas com estado do motor, dez fases, aleatórios, dicas, tutorial, traduções, testes, capturas, README e PDF por jogo.
2. Valide a composição comum e os principais tipos de interação em Tandem, Split Vote e Inflow. Prossiga com os demais até completar os 29. A amostra inicial não encerra o trabalho.
3. Execute testes automatizados de ações, restrições, vitória, reinício, desfazer, persistência e casos inválidos. Resolva as 290 fases por regras. Teste as 87 combinações aleatórias com lotes de sementes reproduzíveis e informe volume, falhas, duplicatas, tempo de geração e calibração. Verifique as dicas em estados iniciais, intermediários, contraditórios e quase completos.
4. Teste a navegação e os quatro idiomas nos dois temas. Confira telas estreitas de 320 e 390 px, tablet, computador e celular em paisagem. Verifique Chrome, Firefox e WebKit quando disponíveis. Diferencie simulação de dispositivo real. Compare os 29 tabuleiros com a prévia em posições equivalentes. Justifique diferenças intencionais.
5. Em uma cópia limpa, verifique instalação, lint, tipos, testes, build e execução. Inclua automação de integração contínua compatível com o repositório. Confira links, âncoras, imagens, PDFs renderizados e correspondência entre catálogo e documentação.
6. Entregue o trabalho pelo fluxo permitido do GitHub. Use commits que representem alterações reais. Respeite revisões exigidas. Não publique o site na internet nem torne o projeto público sem autorização. Se houver autorização de implantação, confira o endereço final, inclusive recursos, caminhos e modo offline.

Mantenha um registro de progresso versionado e atualize-o com evidências. Se um limite técnico interromper o trabalho, preserve o que foi feito, informe exatamente o que falta e registre o próximo passo executável. Não use a extensão do projeto como motivo para entregar apenas um plano, uma amostra ou uma estrutura com botões inativos.

**Resposta final em português.** Informe o link real do repositório, branch e commit ou PR, link jogável se disponível, como abrir no computador e instalar no celular, acesso aos READMEs e PDFs, contagens conferidas, testes executados, limitações e pendências. Separe claramente o que foi implementado, testado, integrado e publicado. Só chame o projeto de completo quando os critérios acima estiverem atendidos.
