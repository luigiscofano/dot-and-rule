# Modos livre e assistido

Por padrão, o jogador experimenta sem avaliação automática. As regras de
entrada continuam iguais: não é possível editar pistas impressas, usar duas
peças na mesma casa ou selecionar uma aresta inexistente. Em uma jogada
representável, o modo livre não impede um caminho sem saída. **Dica** continua
sendo uma ação explícita e **Desfazer** e **Refazer** preservam a exploração.

**Modo assistido** avalia o tabuleiro antes de gravar uma jogada. A solução,
quando encontrada, jamais é mostrada: o jogo só informa se a jogada foi
rejeitada. O modo é uma preferência local e funciona nos quatro idiomas.
Ativá-lo não altera partidas anteriores; desfazer, apagar e reiniciar
continuam possíveis se uma partida aberta no modo livre já não tiver solução.
Uma posição incompatível também não pode ser reintroduzida pelo Refazer.

## Como a prova funciona

A interface aplica a entrada a um rascunho e consulta os mesmos modelos
de restrições usados pelos 24 motores, fixando somente as escolhas do
jogador. Não compara contra uma resposta armazenada e aceita caminhos
alternativos. Entradas estruturalmente inválidas mantêm o aviso específico do jogo nos dois
modos. Para as entradas representáveis, o motor retorna uma das três respostas:

- **Possível:** encontrou pelo menos uma continuação válida.
- **Impossível:** esgotou as alternativas e demonstrou que não há solução.
- **Não verificado:** a busca atingiu o limite; a jogada não é gravada, com
  uma mensagem diferente para não apresentar incerteza como prova.

As notas do Tandem são hipóteses e não restringem o gabarito. Em um ajuste
cíclico (peças e traços de uma casa, setas do Inflow ou giros do Quarter
Turn), pressionar novamente experimenta a próxima alternativa, sem
registrar a opção rejeitada. Não há salto automático para um gabarito.
Ao mudar de casa ou comando, a sequência retoma a posição visível.
Nos jogos com paleta, o jogador também pode escolher um símbolo
antes de tocar a casa; o atalho é usado uma vez e passa pela mesma prova. Toda
rejeição preserva o tabuleiro, a seleção e o histórico.

Testes: `node --test tests/assist.test.mjs`. Cobrem 240 fases no estado
inicial, 24 tutoriais resolvidos, alternativas do Inflow, giros cíclicos,
histórico, persistência e localização.
