# Instalação e partidas sem rede

[Abra a edição jogável no celular ou no computador](https://dot-and-rule.luigiscofano.chatgpt.site). A edição hospedada pode ser jogada sem login. O repositório e a documentação continuam privados. O endereço serve a mesma edição nos dois dispositivos; progresso e preferências não migram entre o ZIP local e o site.

A aplicação requer HTTPS ou localhost. O manifesto usa caminhos relativos para
funcionar também no subdiretório de um projeto. Em Chromium, use “Instalar
aplicativo” quando disponível; no Safari do iPhone, abra Compartilhar e escolha
“Adicionar à Tela de Início”. Sem instalação, o navegador pode continuar
oferecendo o mesmo jogo offline após a primeira carga completa.

## Implementação e manutenção

- `manifest.webmanifest`: identidade, escopo relativo, abertura sem barra e ícones.
- `tools/build-offline.mjs`: lista módulos e ativos locais determinísticos, incluindo a campanha, e versiona o conjunto pelos bytes.
- `sw.js`: instala o cache completo antes de assumir controle, ignora recursos de terceiros e não intercepta URLs alheias ao jogo.
- `src/app/install.mjs`: pede instalação quando a API está disponível e oferece instruções nos demais navegadores; permite aplicar atualização pronta sem apagamento do armazenamento.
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
