# Instalação e partidas sem rede

[Abra a edição jogável no celular ou no computador](https://luigiscofano.github.io/dot-and-rule/). A edição hospedada pode ser jogada sem login. O endereço serve a mesma edição nos dois dispositivos; progresso e preferências não migram entre o ZIP local e o site.

A rota alternativa [`/jogar/`](https://luigiscofano.github.io/dot-and-rule/jogar/) recebe o mesmo pacote, com seus próprios caminhos e cache. Ela evita a cópia antiga da rota principal e mantém o armazenamento local no mesmo navegador e na mesma origem. O app instalado consulta atualizações ao voltar ao primeiro plano ou recuperar conexão e só recarrega ao confirmar.

A aplicação requer HTTPS ou localhost. O manifesto usa caminhos relativos para
funcionar também no subdiretório de um projeto. Em Chromium, use “Instalar
aplicativo” no menu do navegador quando disponível; no Safari do iPhone, abra Compartilhar e escolha
“Adicionar à Tela de Início”. O site não exibe um botão ou um bloco de instalação.
Sem instalação, o navegador pode continuar
oferecendo o mesmo jogo offline após a primeira carga completa.

## Orientação da tela

O manifesto pede `portrait-primary` para o app instalado em celulares compatíveis. Não há rotação simulada por CSS nem pedido de tela cheia: abas do navegador e plataformas que ignoram a configuração, como o Safari no iPhone, continuam seguindo a orientação do sistema. No iPhone, o [Bloqueio de Orientação Vertical](https://support.apple.com/pt-br/guide/iphone/iph3badf94ec/ios) fica na Central de Controle. O layout de computador não mudou.

Para verificar a rotação em aparelho físico: abra a versão instalada em um celular compatível com a rotação do sistema habilitada e incline o aparelho para os dois lados no menu e durante uma partida. A tela deve continuar vertical sem perder a jogada atual. O teste automatizado valida a declaração do manifesto, não o comportamento físico do aparelho.

## Publicação no GitHub Pages

O fluxo `.github/workflows/pages.yml` usa a mesma lista de ativos da edição offline e publica apenas os arquivos do jogo em `/dot-and-rule/`. Os manuais e a galeria ficam no repositório, fora do pacote hospedado. Com a origem mudando, uma partida iniciada no endereço anterior não é transferida automaticamente.

## Implementação e manutenção

- `manifest.webmanifest`: identidade, escopo relativo, abertura sem barra, orientação preferencial e ícones.
- `tools/build-offline.mjs`: lista módulos e ativos locais determinísticos, incluindo a campanha, e versiona o conjunto pelos bytes.
- `sw.js`: instala o cache completo antes de assumir controle, ignora recursos de terceiros e não intercepta URLs alheias ao jogo.
- `src/app/install.mjs`: registra o service worker e permite aplicar uma atualização pronta sem apagar o armazenamento.
- `assets/icon.svg`: original editável do ícone. Se mudar a arte, execute `python tools/build-icons.py` com Inkscape instalado.
- Depois de mudar qualquer arquivo da aplicação, rode `node tools/build-offline.mjs`. `node tools/build-offline.mjs --check` verifica no clone limpo.

O cache guarda apenas o programa; partidas, idioma e tema permanecem no
armazenamento local. A instalação no sistema não é necessária para jogar.
Limpar dados do navegador ou trocar perfil, dispositivo ou origem não transfere
o progresso. Algumas plataformas isolam os dados do navegador dos do aplicativo.
A primeira carga precisa de conexão; se o navegador remover o cache, abra
o jogo novamente conectado. O projeto não envia telemetria.

`tests/pwa-browser.mjs` testa escopo em subdiretório, recuperação offline
de partida aleatória e atualização aceita pelo usuário no Chromium. Testes
em aparelhos físicos e a instalação pelo menu nativo são verificações distintas.

## Cor do aplicativo na abertura

O [manual da marca](../edition/books/brand.pdf) define papel claro `#FFFDF6` e carvão escuro `#24231F`. A tela, as margens e os fundos da abertura usam esses tokens, com valores compatíveis mesmo quando o navegador não implementa `light-dark()`. O HTML já declara papel e carvão na primeira pintura, antes de carregar o CSS e o aplicativo, e tenta reaplicar a preferência local para não piscar na cor oposta.

A cor da barra do navegador acompanha a preferência quando suportada. O manifesto Android/PWA continua usando o papel oficial para a tela nativa inicial: esse manifesto estático fornece um único valor inicial e não lê a preferência do app; o tema escolhido é aplicado assim que o HTML começa a abrir. Isso não muda a paleta do modo escuro.
