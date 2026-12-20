# Ferramentas de compilação e auditoria

[Projeto](../README.md) · [Engenharia](../docs/engenharia/README.md) · [Edição](../docs/edition/README.md)

<details>
<summary>Motor, campanha e distribuição</summary>

- `node tools/build-campaign.mjs --check` confronta as fases versionadas com as âncoras e as sementes da campanha.
- `node tools/build-tutorials.mjs --check` valida a reprodução das demonstrações independentes.
- `node tools/campaign-audit.mjs` emite solvabilidade e métricas das 210 fases.
- `node tools/generator-audit.mjs --seeds=100` mede diversidade e custo da geração original.
- `node tools/random-calibration-audit.mjs --seeds=100` valida as 84 combinações na experiência de novos jogos, com unicidade e reabertura da semente.
- `node tools/build-offline.mjs --check` verifica a lista e versão do cache.
- `python3 tools/build-preview.py Dot-and-Rule-Previa.zip` empacota a aplicação sem gabaritos da referência.

</details>

<details>
<summary>Capturas e documentação</summary>

O roteiro da galeria captura o catálogo diretamente na abertura, sem abrir uma partida para chegar ao menu.

- `capture-gallery.mjs` registra telas reais em Playwright; `gallery-webp.py` produz imagens otimizadas e o índice; `check-gallery.py` verifica a entrega.
- `edition-data.mjs` reúne dados canônicos e textos em quatro idiomas.
- `build-edition.py --diagrams`, `build-books.py` e `build-front.py` geram manuais, livros e READMEs.
- `editorial_plates.py` captura passos do tutorial, tabuleiros sem resposta e variantes da marca com o renderizador de produção.
- `check-edition.py` verifica PDFs e destinos locais; veja [a receita completa](../docs/edition/README.md).

</details>

### Auditoria do modo Muito difícil

`node tools/random-calibration-audit.mjs --seeds=10` confere se as novas partidas alcançam o tamanho e a pressão da fase 10 de cada jogo; `node tools/build-random-reserve.mjs --check` confere a reserva reproduzível.

### Acervo histórico

`python3 tools/build-legacy.py pasta-dos-manuais-originais` monta o PDF único dos jogos legados. As versões dos manuais de origem estão registradas no [acervo histórico](../docs/legacy/README.md).
