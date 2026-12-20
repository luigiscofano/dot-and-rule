# Dicas por estado: contagens, trios e regiões

> Registro histórico das pistas pedagógicas. O botão Dica da edição atual usa a [orientação contextual](README.md#dicas-contextuais).

[Engenharia](README.md) · [Aplicação](../../src/app/README.md)

| Jogo | O que é calculado a partir da partida | O que a pista pede |
|---|---|---|
| Ripple | Posições proibidas pela distância menor, candidatas à distância exata e quantidade de pontos restantes | Conferir a menor distância ou a disponibilidade de casas para o total global. |
| Cascade | Combinações admissíveis de cada trio, usando símbolos impressos e marcados | Deduzir para baixo pelo ciclo ou excluir duplas para cima quando o símbolo de baixo já é conhecido. |
| Slantwise | Mínimo e máximo de pontas que podem incidir em cada vértice | Distinguir vértice satisfeito, que não admite mais pontas, de vértice que precisa de todas as pontas disponíveis. |
| Sight Line | Casas elegíveis ao longo de cada seta e quantidade de pontos restantes | Rever uma contagem contraditória ou reconhecer uma seta com o total atingido ou forçado. |
| Tandem | Duplas que respeitam as marcas da região e ainda têm uma dupla compatível nas demais regiões | Comparar limites ou rever um risco se todas as duplas locais restantes dependerem de alguma casa riscada. |
| Split Vote | Quantidades que ainda faltam a cada bloco; intervalos possíveis para a interseção | Comparar as duas pistas descontando as casas exclusivas e identificar uma interseção incompatível. |

Uma dedução é escolhida pelas pistas, marcas e candidatos atuais, nunca
pelo gabarito da campanha. A busca adicional pode confirmar uma
contradição, mas nenhuma jogada é extraída da solução. O limite é de 500
nós por consulta; uma busca inconclusiva não justifica rejeitar uma jogada.
Os riscos em Tandem não participam do verificador de vitória. Split Vote
mantém a checagem local de clique separada da busca feita ao pedir dica.

Os testes exercitam início, meio e quase conclusão nas dez fases de cada
um desses seis jogos, além de conflitos com testemunhas pequenas,
incluindo uma sobreposição impossível apesar de cada bloco ser possível
isoladamente. As mensagens são estáveis, traduzidas nos quatro idiomas,
não alteram a sessão e não fornecem coordenadas.
