# Aplicação web e estado da partida

[Voltar à raiz](../../README.md) · [Matriz dos 29 jogos](../../docs/engenharia/matriz.csv) · [Testes](../../tests/README.md)

<details>
<summary>Como executar e o que esta etapa cobre</summary>

Na raiz, execute `python3 -m http.server 8765 --bind 127.0.0.1` e abra
`http://127.0.0.1:8765/`. O navegador carrega módulos ES sem dependências de produção.
A interface cobre Mirror Line, Blackout, Ripple, Rigid Line, Beacon Run, Inflow, Underpass, Cascade, Offset, Misprint, Skip Turn, Pulse Ring, Seams, Quarter Turn, Overprint, Fold, Margin, Reverse, Core, Dial, Wave, Perforate, Stride, Halfway, Slantwise, Odd Tracks, Sight Line, Tandem e Split Vote. O catálogo mostra
jogos disponíveis e preserva a numeração original; o arquivo de referência não é
carregado por essa aplicação. A fonte continua no formato de módulos ES para reutilizar
os motores deste repositório sem empacotar ou importar as funções de revelação da prévia.

</details>

<details>
<summary>Estado local, eventos e renderização</summary>

- `session.mjs` liga as ações ao modelo e ao validador de cada jogo. O histórico e o rascunho de cada posição são isolados por jogo/fase; no aleatório, dificuldade e semente fazem parte do identificador.
- `boards.mjs` exibe células, nós, conexões e pistas dos motores. Cascade usa a pirâmide e ciclo de três figuras; Slantwise usa números nas interseções; Fold oferece vista inteira, metades e a projeção espelhada das marcas atuais. Ripple e Sight Line mantêm suas pistas e contadores no tabuleiro. As pistas estáticas são identificadas; as setas ficam sobre as arestas. A opção de riscar em Tandem é uma hipótese, não uma regra do solucionador.
- `strings.mjs` mantém os quatro textos de cada chave. Nome, semente, tabuleiro e fase não mudam com o idioma.
- `main.mjs` orquestra foco, menus, mensagens, regras, seletores de fases e tema. O formato de armazenamento tem versão 1 e usa uma chave exclusiva; não é um formato de exportação ou sincronização.
- `style.css` usa as cores do prompt mestre e ajusta a área do tabuleiro à largura útil, sem carregar código da prévia.
- Nenhuma dica lê um gabarito e mudar de tela não modifica o tabuleiro. Reiniciar limpa apenas a partida aberta, sem apagar conclusões anteriores.

</details>

<details>
<summary>Limites e evidência</summary>

Os mapas ainda são candidatos à calibração. A redação da interface existe nos quatro idiomas; há tutoriais por jogo e instalação offline, mas a documentação individual e a auditoria final ainda estão em andamento. Verifique teclado, toque, contraste e legibilidade antes de aprovar a interface como final.

</details>

Em Misprint, alinhamento e ampliação ficam na sessão, separados dos palpites. Quarter Turn gira a peça pelos dois controles; Overprint atualiza a impressão ao marcar o original.

Underpass permite escolher e editar a orientação de cada casa. Em Seams e Perforate, o primeiro toque seleciona uma ponta, o segundo confirma o par e repetir a primeira ponta cancela.

Pulse Ring atualiza as frações a cada ativação; Dial usa os mesmos controles de seleção de pares num tabuleiro circular.

A entrada `install.mjs` integra o manifesto e o atualizador offline. O
[painel é independente da partida](../../docs/engenharia/pwa.md): as ações
de instalação e atualização não resetam sessões nem alteram o tabuleiro.

[Auxílio animado e exemplos independentes](../../docs/engenharia/tutoriais.md).

As revisões nos tabuleiros de desenvolvimento invalidam somente o
rascunho incompatível da fase revisada; as demais fases continuam
retomáveis. A revisão está nos metadados da campanha, não na lógica
das regras nem no identificador de uma partida aleatória.

Beacon Run, Skip Turn, Reverse, Stride e Halfway verificam restrições do
estado atual ao pedir dica. O [guia de engenharia](../../docs/engenharia/dicas.md)
explica quais contradições são comprovadas e por que nenhum destino é marcado.

Ripple, Cascade, Slantwise, Sight Line, Tandem e Split Vote também dispõem
de [dicas baseadas no estado](../../docs/engenharia/dicas-deducao.md).
Em Tandem, riscar casas representa hipótese, não regra obrigatória de vitória.
