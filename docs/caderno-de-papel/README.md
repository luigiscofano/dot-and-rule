# Dot and Rule. · Caderno de papel

Três jogos experimentais em que as pistas cabem numa grade impressa e toda informação necessária está visível desde o começo. Projetado para lápis e borracha, sem cronômetro, aplicativo ou dependência de cor.

- [Baixar o caderno A4](Dot-and-Rule-Caderno-de-Papel.pdf): 9 fases com gabarito na página seguinte.
- [Prévia HTML](jogar.html): baixe o arquivo e abra no navegador, mesmo offline. Clique ou toque numa célula para alternar vazio → pintado → × → vazio.

> Esta edição é independente do catálogo publicado. A prévia demonstra as regras e verifica a fase; não inclui progresso persistente, gerador no navegador, tutoriais animados, dicas ou quatro idiomas. A integração à campanha deve passar pelo mesmo padrão de aceite dos demais jogos.

<details>
<summary>Hush Rail · conexão e ordem</summary>

Trace um único caminho de 1 a 4, passando por 2 e 3, sem tocar por uma lateral um trecho que não esteja imediatamente antes ou depois. Os totais externos contam casas visitadas. Uma casa interna da rota precisa de duas vizinhas pintadas; início e fim precisam de uma. Use esse fato para eliminar os becos que surgiriam se você ocupasse uma casa candidata.

</details>

<details>
<summary>Latch Grid · totais, grupos e conectividade</summary>

Pinte uma região única, ligada por laterais, sem quadrados 2 × 2 totalmente pintados. Cada pista de linha fornece o total pintado e a contagem de blocos separados. As colunas fornecem apenas o total. Compare as consequências de ligar dois trechos: se uma ligação fechar um 2 × 2 ou seccionar o que falta, ela não pode ser feita dessa forma.

</details>

<details>
<summary>Soundings · visibilidade e interferência</summary>

Combine totais de linhas e colunas com pistas de visibilidade. Cada boia conta a própria casa e as casas pintadas contínuas nas quatro direções até o primeiro branco ou a borda. Uma casa branca pode reduzir o alcance de duas boias de uma vez. Use-a para reconciliar contagens que, à primeira vista, admitem soluções locais diferentes.

</details>

<details>
<summary>Geração, verificação e limites</summary>

- `python verificar.py` verifica as nove soluções únicas e a consistência das pistas.
- `python puzzles.py` recria as fases. O gerador usa sementes fixas, verifica todas as soluções por busca exata até encontrar duas e só conserva os tabuleiros que têm uma única solução.
- `python preparar-previa.py` recria o HTML com pistas, sem publicar o gabarito no código da prévia; a correção verifica as regras.
- `python -m pip install reportlab==4.4.10` e `python caderno.py` recriam o PDF (fontes DejaVu Sans e Serif instaladas nos caminhos Debian).
- Para reproduzir a verificação em navegador, instale Playwright e Chromium; rode `node test-browser.mjs`. O teste resolve as nove fases em 320 e 1440 px, por toque emulado e teclado, respectivamente.
- As fases crescem em tamanho e aumentam a quantidade de estados visitados pelo verificador de cada jogo (17·30·155, 59·306·2955 e 63·593·4250). Essa medida depende do algoritmo e não equivale a dificuldade humana; a confirmação exige partidas observadas.

</details>
