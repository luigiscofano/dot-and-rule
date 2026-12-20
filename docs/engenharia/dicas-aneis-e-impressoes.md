# Dicas para círculos e impressões

> Registro histórico das pistas pedagógicas. O botão Dica da edição atual usa a [orientação contextual](README.md#dicas-contextuais).

> As menções a jogos retirados documentam versões anteriores; consulte a matriz atual para o catálogo vigente.

[Engenharia](README.md) · [Regras dos jogos](../referencia/Dot-and-Rule-Prompt.md#5-contrato-dos-29-jogos)

A dica comenta uma relação que as jogadas atuais deixam visível; ela não
busca uma solução nem aponta um controle específico para acionar.

| Jogo | Estado observado | O que revisar |
|---|---|---|
| Pulse Ring | Pulsos já recebidos, menos de quatro emissores disponíveis e metas que já não podem receber outro pulso | Identificar excesso ou falta de capacidade, excluir fontes de metas cheias e cruzar metas que ainda compartilham fontes. |
| Quarter Turn | Ângulos atuais e contagens das linhas e colunas com pista | Distinguir totais excedidos, totais ainda insuficientes e ângulos repetidos, inclusive se todas as contagens já batem. |
| Overprint | Marcas atuais, união das duas impressões e cotas do original | Separar tinta fora do alvo, cota excedida, alvo sem origem disponível, fontes que podem ser eliminadas e sobreposição de marcas. |
| Dial | Pontas ocupadas, somas restantes, cruzamentos e paridade, considerando a ponta selecionada quando houver | Comparar a soma com as demais restrições antes de confirmar um segmento. Um arco de número ímpar de pontas livres não se fecha em pares internos. |

As mensagens são determinísticas e não alteram a partida. Uma condição
local necessária pode descartar um ramo, mas não certifica que as
alternativas restantes sirvam para completar a partida. Os motores
continuam verificando vitórias como antes.
