# Exemplos independentes de Dot and Rule.

[Engenharia](README.md) · [Aplicação](../../src/app/README.md) · [Testes](../../tests/README.md)

Cada jogo tem uma explicação opcional aberta por **Como jogar**, com quatro partes: objetivo, como fazer as jogadas, leitura das pistas e
demonstração completa. As duas figuras com legendas mostram o antes e o depois
da primeira jogada a partir do tabuleiro didático. Regras rápidas mantém o
cartão curto junto à partida.
As explicações e os controles têm texto em inglês, português brasileiro,
espanhol e francês. Os nomes dos jogos não mudam.

## Como funciona

- As 23 sementes dos exemplos são exclusivas da demonstração e verificadas
  contra os dez candidatos de cada jogo. Não há solução da fase ativa na
  ajuda. Um gerador aleatório pode, por acaso, produzir um exemplo equivalente.
- `tools/build-tutorials.mjs` prepara e reproduz cada sequência nas mesmas
  regras da partida. O pacote gerado é separado do motor de dicas.
- A janela usa o mesmo renderizador dos jogos em um tabuleiro inerte.
  A seleção, a posição atual, as preferências e o progresso não mudam.
- A reprodução só começa a pedido. É possível pausar, voltar ao início,
  retroceder e avançar; o destaque e os rótulos descrevem o efeito da ação.
  Ao chegar à solução, um contorno sinaliza a conclusão do exemplo. Com
  movimento reduzido, tanto o contorno quanto os quadros ficam estáticos.
- O diálogo usa o foco nativo: Escape fecha e o foco retorna ao botão
  que abriu a ajuda. Ainda falta uma avaliação manual com leitor de tela.

## Manutenção

```sh
node tools/build-tutorials.mjs
node tools/build-offline.mjs
node --test tests/tutorial-frames.test.mjs
```

Não adapte um tutorial substituindo a sequência por coordenadas da
campanha. Repita os checks após mudanças de regras, tabuleiro ou tradução.
`tests/tutorial-browser.mjs` percorre as 23 janelas em desktop e celular
emulado, verifica reprodução, foco, layout e progresso.
