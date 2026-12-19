# Dot and Rule. — materiais de referência

O pedido completo está em [Dot-and-Rule-Prompt.md](Dot-and-Rule-Prompt.md). Ele descreve o produto a construir. Os demais arquivos registram a versão aprovada de partida. Em caso de conflito, prevalecem as novas exigências do pedido.

## Para usar em outra conversa

Anexe este ZIP inteiro a uma conversa com acesso ao GitHub e à execução de código. Diga que deseja executar o pedido de `Dot-and-Rule-Prompt.md` e que os arquivos da pasta `referencia` representam o comportamento a preservar, exceto pelas mudanças explícitas. Se o chat não puder abrir ZIPs, extraia o pacote e envie o Markdown junto com os três arquivos de `referencia`.

## O que já existe e o que foi pedido

| Item | Referência aprovada | Nova implementação |
|---|---|---|
| Marca | Dot & Rule. | Preservar a assinatura e usar Dot and Rule. como nome completo |
| Jogos | 29, em três categorias | Os mesmos 29, na mesma ordem |
| Campanha | 5 fases por jogo, 145 no total | 10 por jogo, 290 no total |
| Aleatórios | Sem gerador de produto | Gerador em cada jogo com três dificuldades |
| Idiomas | EN, PT-BR, ES | EN principal, PT-BR, ES e FR |
| Paletas | Claro e escuro conforme o ambiente | Mesmo desenho, com seletor e preferência persistida |
| Ajuda | A prévia pode indicar uma jogada ou mostrar solução | Uma pista lógica por vez, sem revelar a resposta, e tutorial animado separado |
| Dispositivos | Protótipo responsivo | Site e experiência instalável no celular, com o jogo ocupando a maior área útil |

## Como consultar a referência

Extraia a pasta inteira e abra [referencia/index.html](referencia/index.html) no navegador. A página lê dois arquivos vizinhos. [estilo.css](referencia/estilo.css) traz a identidade visual e [jogos.js](referencia/jogos.js) traz o comportamento, os textos e os mapas da prévia. O invólucro local reproduz a largura de leitura do chat em telas grandes. Ele não define os limites de tamanho da aplicação final.

O ponto de entrada é Tandem, em inglês, na primeira fase. A seta para a direita abre Split Vote. A lista no alto dá acesso aos outros jogos. O protótipo preserva a navegação da conversa e só guarda o andamento enquanto a página fica aberta.

- [Catálogo](dados/catalogo.json) contém IDs estáveis, categorias, títulos e regras originais em três idiomas. Em Core, substitua `{n}` pela ordem do tabuleiro.
- [Fases](dados/fases.json) contém a extração estruturada dos 145 mapas originais, incluindo as respostas existentes quando presentes. O formato dos campos depende do motor de cada jogo. O primeiro item de um vetor JavaScript tem índice 0. Não confunda o índice com o número de fase exibido.
- [Matriz de entrega](dados/matriz.csv) traz 29 linhas de verificação para o novo produto. As colunas de execução começam como pendentes. Não as marque por simples existência de um arquivo.
- [Campanha](testes/campanha.cjs) exercita as interações originais nas 145 fases e nos três idiomas da prévia. [Inflow](testes/inflow.cjs) cobre a alternância das setas, as distâncias e os ciclos.

Para reproduzir as verificações no diretório extraído, use Node.js sem instalar dependências.

```sh
node testes/campanha.cjs
node testes/inflow.cjs
```

Esses testes executam a lógica com uma simulação mínima do DOM. O primeiro usa deliberadamente a antiga revelação de jogadas para percorrer as fases. Eles servem para comparar o protótipo e não comprovam unicidade, acessibilidade, qualidade visual nem a nova política de dicas. Escreva testes independentes para o produto novo. Não leve a revelação da resposta para a interface final.

## Cuidados de migração

As regras dos 29 jogos, os gestos, a hierarquia e os mapas de referência têm valor de especificação. A organização interna do protótipo pode mudar. Valide o resultado pelas regras, sobretudo nos jogos em que mais de uma trajetória ou ordem de ações pode ser válida. Não exiba gabaritos nem dados internos de testes ao jogador. Os PDFs, as capturas da nova interface, os dez níveis e a tradução francesa serão entregas da implementação futura.
