# Dicas por estado: rotas e pontos médios

[Engenharia](README.md) · [Aplicação](../../src/app/README.md)

| Jogo | Estado examinado | Decisão que a dica orienta |
|---|---|---|
| Beacon Run | Prefixo da rota, faróis e suas contagens | Comparar um desvio com as contagens que ainda precisam ser completadas. |
| Skip Turn | Prefixo, casas atravessadas, losangos e alternância | Conferir se um pouso deixa algum losango inacessível. |
| Reverse | Prefixo, relação entre círculos e casas livres | Ver se a reta ou curva seguinte deixaria a rota sem saída. |
| Stride | Pontos visitados, distâncias restantes e bloqueios intermediários | Comparar quais destinos permitem cumprir as distâncias que ainda faltam. |
| Halfway | Pares escolhidos, círculos e diamantes livres | Cruzar os recursos ainda disponíveis antes de confirmar outro par. |

O motor primeiro enumera continuações admissíveis pela regra local. Uma
alternativa só pode ser descartada se a busca terminar sem solução; atingir
o orçamento de 3.000 nós significa resultado desconhecido. Para rotas, se
todas as alternativas falharem, o texto recomenda rever a jogada; se só
algumas falharem, recomenda comparar as consequências. Para Halfway,
pistas consideram os pares já registrados e reutilizam a restrição de
usar cada ponto médio uma única vez.

Nenhuma dica consulta gabarito, executa jogada ou entrega destino, valor
ou par. O mesmo estado gera a mesma mensagem nos quatro idiomas. Testes
cobrem estados testemunhados de ramificação e conflito nos cinco jogos.
Esta rodada não altera as dicas dos outros 24 jogos.
