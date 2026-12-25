# Crownwake — trechos entre coroas (revisão 2)

**Categoria:** Posição. **Identificador estável:** `31`.

Coloque na mesa circular exatamente o total de coroas indicado no centro. Cada pista fica numa **aresta**, entre dois assentos, e indica a quantidade de passos naquele trecho entre duas coroas consecutivas. Não pode haver outra coroa no interior do trecho. Não existe uma direção de leitura privilegiada. O ciclo de toques é vazio → coroa → × → vazio; o × é opcional.

Exemplo aprovado: oito assentos, três coroas. Numerando os assentos de 1 a 8 apenas para explicar, a aresta 2–3 diz 2 e a aresta 3–4 diz 3. A única solução coloca coroas nos assentos 1, 3 e 6. Os trechos medem 2, 3 e 3 passos, incluindo o que atravessa a junção 8–1.

## Dados, motor e dedução

```js
{ type:'crownwake', size:8, w:8, h:1, crowns:3,
  clues:[{edge:1,value:2},{edge:2,value:3}] }
```

O índice de uma aresta é o do primeiro assento em coordenadas internas, começando em zero; a aresta une esse assento ao próximo (módulo o tamanho). A escolha de indexação não faz parte da regra. Estados: 0 indefinido, 1 coroa, 2 ×. A validação percorre as arestas até encontrar as coroas dos dois lados e nunca usa o campo `solution`.

O motor enumera os trechos de comprimento indicado que contêm a aresta. Cada alternativa impõe duas coroas nos extremos e assentos vazios no interior. Alternativas incompatíveis com marcas ou o total são descartadas. Consequências comuns a todos os trechos restantes são obrigatórias. Quando necessário, uma contradição obtida por propagar uma hipótese sobre um assento permite determinar o estado oposto. Completar o total também força os assentos restantes. A dica explica uma dessas deduções e não consulta o gabarito. Conflitos de marcação têm um subconjunto incompatível mínimo por inclusão.

## Campanha e calendário

100 fases, 10/15/25/25/25 pelas cinco dificuldades. Tamanhos 8–9, 10–11, 12–14, 15–17, 18–20. Densidade média de pistas decrescente (74,7%, 67,0%, 54,2%, 48,3%, 42,2%). O escore ordena tamanho, esforço de hipóteses, rodadas de propagação, pistas removidas e comprimentos indicados. Trata-se de estimativa lógica, não de medição de tempo humano.

As 100 fases e 60 diários de reserva têm solução única e dedutível, sem equivalência de pistas ou soluções por rotação **ou reflexão**. O calendário mantém as faixas e datas do aplicativo; a reserva começa em 25/12/2026. Os 27 primeiros diários alimentam o estoque inicial e os restantes são reserva certificada. A chave da fase permanece estável; a revisão 2 invalida rascunhos das antigas pistas nos assentos e preserva os créditos de conclusão. A regra anterior e os tabuleiros originais permanecem no histórico Git.

## Reprodução

```sh
node tools/generate-crownwake.mjs
node tools/daily-ledger.mjs export
node tools/build-offline.mjs
node --test tests/crownwake.test.mjs tests/clue-feedback.test.mjs
python tools/build-edition.py --games=31 --capture --refresh-plates
```

Os testes usam um oráculo independente que enumera combinações de coroas, divide o anel em trechos e calcula os comprimentos diretamente.
