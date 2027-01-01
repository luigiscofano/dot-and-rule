# Ferramentas de compilação e auditoria

[Projeto](../README.md) · [Engenharia](../docs/engenharia/README.md) · [Edição](../docs/edition/README.md)

<details>
<summary>Motor, campanha e distribuição</summary>

- `node tools/build-campaign.mjs --check` confronta as fases versionadas com as âncoras e as sementes da campanha.
- `node tools/build-tutorials.mjs --check` valida a reprodução das demonstrações independentes.
- `node tools/campaign-audit.mjs` emite solvabilidade e métricas das 160 fases originais.
- `node tools/generator-audit.mjs --seeds=100` mede diversidade e custo da geração original.
- `node tools/random-calibration-audit.mjs --seeds=100` valida as 64 combinações na experiência de novos jogos, com unicidade e reabertura da semente.
- `node tools/build-offline.mjs --check` verifica a lista e versão do cache.
- `python3 tools/build-preview.py Dot-and-Rule-Previa.zip` empacota a aplicação sem gabaritos da referência.

</details>

<details>
<summary>Capturas e documentação</summary>

O roteiro da galeria captura o catálogo diretamente na abertura, sem abrir uma partida para chegar ao menu. Na nova primeira fase de Halfway, registra a seleção de um círculo sem resolver o único par.

- `capture-gallery.mjs` registra telas reais em Playwright, inclusive o diálogo de seleção das cem fases; `gallery-webp.py` produz imagens otimizadas e o índice; `check-gallery.py` verifica a entrega.
- `edition-data.mjs` reúne dados canônicos e textos em quatro idiomas.
- `build-edition.py --diagrams`, `build-books.py` e `build-front.py` geram manuais, livros e READMEs.
- `editorial_plates.py` captura passos do tutorial, tabuleiros sem resposta e variantes da marca com o renderizador de produção.
- `check-edition.py` verifica PDFs e destinos locais; veja [a receita completa](../docs/edition/README.md).

</details>

### Auditoria do modo Muito difícil

`node tools/random-calibration-audit.mjs --seeds=10` confere se as novas partidas alcançam o tamanho e a pressão da fase 10 de cada jogo; `node tools/build-random-reserve.mjs --check` confere a reserva reproduzível.

### Acervo histórico

`python3 tools/build-legacy.py pasta-dos-manuais-originais` monta o PDF único dos jogos legados. As versões dos manuais de origem estão registradas no [acervo histórico](../docs/legacy/README.md).

## Calendário diário

- `node tools/daily-ledger.mjs check` valida o lote inicial: datas contínuas, cinco faixas, pressão do nível extremo e ausência de repetições por jogo, inclusive contra a campanha e o arquivo oficial anterior.
- `node tools/daily-ledger.mjs export` gera `src/app/daily-stock.mjs` a partir de `data/daily-bootstrap.json`; depois, rode `node tools/build-offline.mjs`.
- `node tools/daily-ledger.mjs refill ACERVO.json NOVO.json` acrescenta desafios até 28 dias depois da data atual, sem alterar mapas existentes. O GitHub Pages guarda o acervo na branch `daily-ledger`, fora da `main`, e o revisa semanalmente. A renovação também pode ser acionada em Actions → GitHub Pages → Run workflow, na `main`.
- Se não houver candidato válido, o comando falha em vez de aceitar um mapa repetido ou baixar sua dificuldade; o acervo anterior não muda. As assinaturas comparam as pistas visíveis normalizadas de cada jogo, não a mera troca de semente.

## Expansão da campanha

- `node tools/build-campaign-expansion.mjs --out=/tmp/campanha.mjs` reproduz
  as fases novas com as sementes editoriais e o acervo inicial. Passe
  `--ledger=ACERVO.json` para evitar também os mapas acrescentados ao acervo
  depois da estreia. Para iterar em um jogo, use `--game=06`.
- `node tools/audit-campaign-expansion.mjs` confere cinco faixas, ordem
  crescente, unicidade dos mapas e das soluções de todas as fases ativas, campanhas que começam
  em aberto e dicas iniciais. Para verificar outro manifesto, passe o caminho
  absoluto como primeiro argumento; para verificar o acervo completo, passe
  o JSON como segundo argumento.
- Cada jogo tem 10 fases fáceis, 15 médias, 25 difíceis, 25 muito difíceis
  e 25 extremamente difíceis. Os números exibidos são posições editoriais;
  as chaves internas 1 a 50 continuam identificando os mapas anteriores,
  com cinco correções localizadas em Inflow.
  As chaves 51 a 100 identificam os novos mapas.
- A comparação é local a cada jogo: carga do tabuleiro, pressão da própria
  mecânica e, se necessário, suas métricas de estrutura. Ela não estima
  tempo humano nem promete que uma mecânica de comparação visual passe a
  exigir busca em profundidade. As cinco âncoras históricas de Inflow antes ambíguas foram corrigidas;
  suas chaves e crédito de conclusão permanecem. Os mapas originais
  continuam disponíveis para o arquivo diário antigo.

## Recalibração da campanha de Tandem

- `node tools/build-tandem-calibration.mjs --check` regenera as 90 fases recalibradas pelas sementes selecionadas; as dez primeiras e todos os diários históricos permanecem intocados.
- `node --test tests/tandem-calibration.test.mjs` prova unicidade, progressão pela métrica, camadas simultâneas de dedução, migração de progresso e impressão.

## Recalibração da campanha de Halfway

- `node tools/build-halfway-calibration.mjs` regenera os mapas de Halfway e preserva a ordem dos IDs. `halfway-deduction-profile.mjs` verifica ligações forçadas sem busca por tentativas; a auditoria geral lê os mapas efetivos da campanha.

Crownwake e Silk Mill estreiam no calendário em 25/12/2026 e têm, cada um, blocos próprios de cinco faixas e o mesmo horizonte de reposição dos demais jogos. Os 60 exemplos certificados de reserva por jogo não retroagem no histórico nem reutilizam tabuleiros de campanha. `python tools/build-edition.py --games 31,32 --capture` gera as novas fichas com os renderizadores reais.


`node tools/build-halfway-accessible.mjs` reproduz os 100 tabuleiros simplificados de Halfway: 1–4 pares, 3 × 3 a 5 × 5, soluções únicas e forçadas, sem cruzamentos nas soluções até a posição 75. O construtor reutiliza a geometria e a prova de `halfway-campaign-candidates.mjs`, conserva os IDs e evita mapas históricos repetidos e simetrias dentro da campanha. O script `node tools/build-halfway-relaxed.mjs` reproduz a edição histórica de 25/12/2026 sem alterações.

Na revisão 2 de Crownwake, o gerador certifica comprimentos dos trechos entre coroas consecutivas, eliminando duplicatas por reflexão e rotação; as pistas são indexadas por aresta.

A revisão de Crownwake migra o acervo persistente de pistas nos assentos para pistas nas arestas antes da validação, exportação e reposição. Datas e faixas permanecem estáveis; a execução repetida não troca os mapas já revisados.

Na revisão 2 de Silk Mill, `node tools/build-silkmill.mjs` regenera a campanha de 100 fases e os 60 diários certificados com fios independentes, sem ciclos internos; atualiza somente o estoque de Silk Mill, preservando as outras datas e faixas. Exporte a fila com `node tools/daily-ledger.mjs export data/daily-bootstrap.json src/app/daily-stock.mjs`. `node tools/build-silkmill.mjs --check` verifica os artefatos byte a byte.

A migração idempotente `tools/silk-daily-revision.mjs` também converte o acervo de Silk Mill da branch diária na exportação e antes da reposição, sem tocar os outros jogos ou trocar datas/faixas. O CLI usa a cópia migrada para a nova extensão do calendário.

`node tools/build-split-vote-majority.mjs` reproduz somente as substituições de campanha necessárias à regra majoritária, sem reescrever as âncoras históricas. `--check` confere a geração. `tools/split-vote-daily-revision.mjs` migra o estoque existente antes da reposição, preservando data, faixa e mapas ainda dedutíveis; exporte com `node tools/daily-ledger.mjs export`. Os arquivos da referência com cotas exatas são preservados como registro histórico, nunca usados para validar partidas novas.

## Código legível e verificação de equivalência

Use `npm run format:check` para ferramentas JS e `python -m black --line-length 100 --check tools/*.py` para scripts Python. Os geradores continuam produzindo os mesmos artefatos; a verificação de equivalência usa `node tools/check-format-equivalence.mjs COMMIT --runtime`. Consulte o [procedimento detalhado](../docs/engenharia/qualidade-codigo.md).

## Separação de responsabilidades

`check-modular-equivalence.mjs` compara declarações relocadas e referências léxicas, reconstitui o despacho de jogadas e confere literais visuais; `compare-session-actions.mjs` executa as duas versões em paralelo lógico. O manifesto de cache continua produzido por `build-offline.mjs`. Consulte a [arquitetura](../docs/engenharia/arquitetura-app.md).

`compare-print-format.mjs` compara as folhas, revistas e cadernos das duas versões, incluindo HTML/SVG e soluções calculadas.

`audit-maintained-code.mjs` inventaria arquivos, declarações CSS, etapas de CI e funções, inclusive Python por meio de `audit-python-functions.py`. `check-engine-equivalence.mjs` e `compare-engine-generation.mjs` verificam as fachadas e a equivalência da geração após a terceira revisão. Consulte a [auditoria](../docs/engenharia/auditoria-codigo.md).

`check-flow-equivalence.mjs` reconstrói a árvore original completa do main a partir dos novos controladores. `compare-rule-plates.mjs` compara cada ilustração didática em quatro idiomas. Consulte a [quarta revisão](../docs/engenharia/fluxos-e-desenhos.md).
