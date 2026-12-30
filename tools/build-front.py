#!/usr/bin/env python3
"""Gera quatro portas de entrada editoriais, sem nomes traduzidos."""
from importlib.machinery import SourceFileLoader
from types import ModuleType
from pathlib import Path
import fitz
import json

edition = ModuleType("edition")
edition.__file__ = str(Path(__file__).with_name("build-edition.py"))
SourceFileLoader("edition", edition.__file__).exec_module(edition)
ROOT = edition.ROOT
ROOT_NAMES = ["README.md", "README.pt-BR.md", "README.es.md", "README.fr.md"]
UI = [
    (
        "Play locally",
        "Editorial collection of visual logic, deduction and pattern recognition.",
        "Run the command below from a checkout and open the local address. On Windows, use `py` instead of `python3`. Start immediately; no account, setup or personal data is required.",
        "The repository is not publicly deployed.",
        "Guides and verification",
        "Game collection",
        "Books",
        "Real screenshots",
        "Independent practice diagram",
        "Code",
        "Layout, languages, installation and themes",
    ),
    (
        "Jogue localmente",
        "Coleção editorial de lógica visual, dedução e reconhecimento de padrões.",
        "Execute o comando abaixo a partir de um clone e abra o endereço local. No Windows, use `py` em vez de `python3`. Não é preciso criar conta, configurar ou fornecer dados pessoais.",
        "O repositório não está publicado como site público.",
        "Guias e verificação",
        "Coleção de jogos",
        "Livros",
        "Capturas reais",
        "Diagrama independente de prática",
        "Código",
        "Interface, idiomas, instalação e temas",
    ),
    (
        "Juega en local",
        "Colección editorial de lógica visual, deducción y reconocimiento de patrones.",
        "Ejecuta el comando desde un clon y abre la dirección local. En Windows, usa `py` en lugar de `python3`. Puedes comenzar sin cuenta, configuración ni datos personales.",
        "El repositorio no está desplegado públicamente.",
        "Guías y verificación",
        "Colección de juegos",
        "Libros",
        "Capturas reales",
        "Diagrama independiente de práctica",
        "Código",
        "Interfaz, idiomas, instalación y temas",
    ),
    (
        "Jouez en local",
        "Collection éditoriale de logique visuelle, de déduction et de reconnaissance de motifs.",
        "Exécutez la commande depuis une copie du dépôt et ouvrez l’adresse locale. Sous Windows, utilisez `py` au lieu de `python3`. Jouez sans compte, configuration ni données personnelles.",
        "Le dépôt n’est pas déployé publiquement.",
        "Guides et vérification",
        "Collection de jeux",
        "Livres",
        "Captures réelles",
        "Diagramme indépendant d’entraînement",
        "Code",
        "Interface, langues, installation et thèmes",
    ),
]
# O mesmo jogo responde a toque, mouse e teclado; os dois atalhos abrem a mesma edição.
PLAY_URL = "https://luigiscofano.github.io/dot-and-rule/"
PLAY = [
    (
        "Play on mobile",
        "Play on desktop",
        "Play in your browser. No sign-in required.",
        "On iPhone, open in Safari; to install, tap Share → Add to Home Screen.",
    ),
    (
        "Jogar no celular",
        "Jogar no computador",
        "Jogue no navegador, sem precisar entrar em uma conta.",
        "No iPhone, abra no Safari; para instalar, toque em Compartilhar → Adicionar à Tela de Início.",
    ),
    (
        "Jugar en el móvil",
        "Jugar en el ordenador",
        "Juega en el navegador sin iniciar sesión.",
        "En iPhone, abre Safari; para instalar, pulsa Compartir → Añadir a pantalla de inicio.",
    ),
    (
        "Jouer sur mobile",
        "Jouer sur ordinateur",
        "Jouez dans le navigateur, sans compte.",
        "Sur iPhone, ouvrez Safari ; pour installer, touchez Partager → Sur l’écran d’accueil.",
    ),
]
DETAILS = [
    [
        "The approved reference contains 145 boards. The current application connects 16 rule engines to 100 campaign boards per game and four seeded settings (Easy, Medium, Hard and Very hard; [how difficulty is verified](docs/engenharia/dificuldade-muito-dificil.md)). A campaign board can be playable and still be a difficulty candidate.",
        "Save data stays in the browser. From localhost or HTTPS, use the browser installation command where available; in iOS Safari use Share → Add to Home Screen. The first complete visit is required before offline use.",
        "English is the default; Brazilian Portuguese, Spanish and French are available. The wordmark and game names do not change. Light and dark themes use separate palettes. Navigation and labels do not depend on language or colour.",
    ],
    [
        "A referência aprovada contém 145 tabuleiros. A aplicação conecta 16 motores a 100 tabuleiros de campanha por jogo e quatro faixas com semente (Fácil, Médio, Difícil e Muito difícil; [como a dificuldade é verificada](docs/engenharia/dificuldade-muito-dificil.md)). Um tabuleiro pode ser jogável e ainda estar em avaliação de dificuldade.",
        "O progresso fica no navegador. Em localhost ou HTTPS, use o comando de instalação onde disponível; no Safari para iPhone, Compartilhar → Adicionar à Tela de Início. É preciso concluir a primeira visita para jogar offline.",
        "Inglês é o padrão; também há português brasileiro, espanhol e francês. A assinatura e os nomes dos jogos são invariáveis. Os temas claro e escuro têm paletas distintas. A navegação e os rótulos não dependem de um idioma ou de cor.",
    ],
    [
        "La referencia aprobada contiene 145 tableros. La aplicación vincula 16 motores a 100 tableros de campaña por juego y cuatro niveles con semilla (Fácil, Medio, Difícil y Muy difícil; [cómo se verifica la dificultad](docs/engenharia/dificuldade-muito-dificil.md)). Un tablero jugable aún puede estar en evaluación de dificultad.",
        "El progreso queda en el navegador. En localhost o HTTPS, usa la opción de instalación donde esté disponible; en Safari para iPhone, Compartir → Añadir a pantalla de inicio. Completa la primera visita para jugar sin conexión.",
        "El inglés es el idioma inicial; también hay portugués brasileño, español y francés. La marca y los nombres de juegos no cambian. Los temas claro y oscuro tienen paletas distintas. La navegación y las etiquetas no dependen de un idioma o del color.",
    ],
    [
        "La référence approuvée contient 145 plateaux. L’application relie 16 moteurs à 100 plateaux de campagne par jeu et quatre niveaux avec graine (Facile, Moyen, Difficile et Très difficile ; [comment la difficulté est vérifiée](docs/engenharia/dificuldade-muito-dificil.md)). Un plateau jouable peut rester candidat pour la difficulté.",
        "La progression reste dans le navigateur. Sur localhost ou HTTPS, utilisez l’installation si elle est disponible ; dans Safari sur iPhone, Partager → Sur l’écran d’accueil. Une première visite complète est requise avant le jeu hors ligne.",
        "L’anglais est la langue initiale ; le portugais brésilien, l’espagnol et le français sont disponibles. La marque et les noms des jeux ne changent pas. Les thèmes clair et sombre ont leurs palettes. Navigation et libellés ne dépendent ni de la langue ni de la couleur.",
    ],
]
ENTRANCE = [
    "The Games page opens on the game shelf: two columns on phones and four on wide screens. Filter by category to find a game, or select All to show the whole collection in its curated order. Settings has a compact view and lets you change the language or appearance. The browser remembers those preferences. About the project is also in Settings, below those preferences.",
    "A página Jogos abre na Estante de Jogos: duas colunas no celular e quatro em telas largas. Use os filtros Posição, Linhas e Padrões ou toque em Todos para ver a coleção em ordem editorial. Em Configurações, você pode escolher a Grade compacta ou ajustar idioma e aparência. O navegador lembra essas preferências. A seção Sobre o projeto fica em Configurações, abaixo dessas preferências.",
    "La página Juegos se abre con dos columnas en el móvil y cuatro en pantallas amplias. Filtra por categoría o elige Todos para ver la colección en orden editorial. En Ajustes puedes elegir la cuadrícula compacta o cambiar el idioma y la apariencia. El navegador recuerda esas preferencias. La sección Sobre el proyecto también está en la página de configuración, debajo de esas preferencias.",
    "La page Jeux affiche deux colonnes sur téléphone et quatre sur grand écran. Filtrez par catégorie ou choisissez Tous pour afficher la collection dans son ordre éditorial. Les paramètres permettent de choisir la grille compacte et de régler la langue ou l’apparence. Le navigateur retient ces préférences. La section À propos du projet se trouve dans les paramètres, sous ces préférences.",
]
ASSIST = [
    "Free play is the default. Turn on Assisted mode inside any game to reject a move when it proves impossible to finish the puzzle; no solution is shown. If a difficult search cannot decide, the game says it could not verify the move. Hint, Undo and Redo remain separate controls.",
    "O modo livre é o padrão. Ative Modo assistido dentro de qualquer jogo para bloquear uma jogada que torna o tabuleiro impossível de resolver, sem revelar a solução. Se a verificação não for conclusiva, o jogo informa isso. Dica, Desfazer e Refazer continuam separados.",
    "El modo libre es el predeterminado. Activa Modo asistido dentro del juego para bloquear una jugada que impida resolver el tablero, sin revelar la solución. Si la comprobación no es concluyente, el juego lo indica. Pista, Deshacer y Rehacer siguen siendo controles independientes.",
    "Le mode libre est le mode par défaut. Activez Mode assisté dans le jeu pour bloquer un coup qui rend le plateau impossible à résoudre, sans révéler la solution. Si la vérification ne permet pas de conclure, le jeu le signale. Indice, Annuler et Rétablir restent des commandes distinctes.",
]
TECH = [
    "Source files in `src/app` handle rendering, accessibility labels and progress; `src/logic` implements independent rule engines; `tools` reproduces campaigns, documents and offline assets; `tests` verifies rules and browser flows; `docs/referencia` preserves the approved reference. Use the engineering notes for limitations and run evidence. No external assets or licences are presumed.",
    "Em `src/app` ficam renderização, rótulos acessíveis e progresso; `src/logic` reúne motores independentes; `tools` reproduz campanhas, documentos e ativos offline; `tests` verifica regras e fluxos no navegador; `docs/referencia` preserva a referência aprovada. Consulte os registros de engenharia para limites e evidências. Não presuma licenças ou direitos sobre ativos externos.",
    "En `src/app` están el renderizado, las etiquetas accesibles y el progreso; `src/logic` reúne motores independientes; `tools` reproduce campañas, documentos y recursos sin conexión; `tests` verifica reglas y flujos; `docs/referencia` conserva la referencia aprobada. Consulta ingeniería para límites y evidencias. No se presuponen licencias de recursos externos.",
    "Dans `src/app` figurent le rendu, les libellés accessibles et la progression ; `src/logic` regroupe les moteurs indépendants ; `tools` reproduit campagnes, documents et ressources hors ligne ; `tests` vérifie règles et parcours ; `docs/referencia` conserve la référence approuvée. Consultez les notes d’ingénierie pour preuves et limites. Aucun droit sur des ressources externes n’est présumé.",
]
NAV = [
    (
        "Documentation",
        "Player edition",
        "Engineering",
        "Matrix",
        "Offline",
        "Difficulty review",
        "Tutorials",
        "Hints",
        "Original package",
        "Tests",
    ),
    (
        "Documentação",
        "Edição para jogadores",
        "Engenharia",
        "Matriz",
        "Modo offline",
        "Revisão de dificuldade",
        "Tutoriais",
        "Dicas",
        "Pacote original",
        "Testes",
    ),
    (
        "Documentación",
        "Edición para jugadores",
        "Ingeniería",
        "Matriz",
        "Modo sin conexión",
        "Revisión de dificultad",
        "Tutoriales",
        "Pistas",
        "Paquete original",
        "Pruebas",
    ),
    (
        "Documentation",
        "Édition pour les joueurs",
        "Ingénierie",
        "Matrice",
        "Mode hors ligne",
        "Révision de difficulté",
        "Tutoriels",
        "Indices",
        "Paquet original",
        "Tests",
    ),
]
PATHS = [
    "docs/README.md",
    "docs/edition/README.md",
    "docs/engenharia/README.md",
    "docs/engenharia/matriz.csv",
    "docs/engenharia/pwa.md",
    "docs/engenharia/dificuldade.md",
    "docs/engenharia/tutoriais.md",
    "docs/engenharia/dicas.md",
    "docs/referencia/Dot-and-Rule-Prompt.md",
    "tests/README.md",
]
LEGACY_TITLES = ["Legacy games", "Jogos legados", "Juegos legados", "Jeux historiques"]
LEGACY_INTRO = [
    "Retired from the live catalogue; preserved with rules, strategy and level design.",
    "Retirados do catálogo jogável; preservados com regras, estratégias e design de fases.",
    "Retirados del catálogo jugable; conservados con reglas, estrategias y diseño de niveles.",
    "Retirés du catalogue jouable ; règles, stratégies et conception des niveaux sont conservées.",
]
LEGACY_PDF = [
    "Illustrated legacy PDF",
    "PDF ilustrado dos jogos legados",
    "PDF ilustrado de los juegos legados",
    "PDF illustré des jeux historiques",
]


def accord(label, contents):
    return ["<details>", f"<summary>{label}</summary>", "", *contents, "", "</details>", ""]


def folder(game):
    return "docs/edition/" + game["id"] + "-" + game["title"].lower().replace(" ", "-")


def snapshots(id):
    paths = [
        f"docs/galeria/jogos/{id}-desktop-light.webp",
        f"docs/galeria/jogos/{id}-mobile-dark.webp",
    ]
    return [s for s in paths if (ROOT / s).exists()]


def covers(books):
    for key in books:
        folder = edition.D / "books"
        pdf = fitz.open(folder / (key + ".pdf"))
        pdf[0].get_pixmap(matrix=fitz.Matrix(0.32, 0.32)).save(folder / (key + "-cover.png"))


def rendering(records, books, i):
    ui = UI[i]
    labels = edition.LABELS[i]
    mobile, desktop, access, install = PLAY[i]
    result = [
        f"**[{mobile}]({PLAY_URL})** · **[{desktop}]({PLAY_URL})**",
        "",
        access + " " + install,
        "",
        '<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>',
        "",
        " · ".join(f"[{each[0]}]({name})" for each, name in zip(edition.LABELS, ROOT_NAMES)),
        "",
        "# Dot & Rule.",
        "",
        ui[1] + " **Luigi Scofano de Araujo.**",
        "",
    ]
    lead = snapshots("28")
    if lead:
        result += [f"[![Tandem · {ui[7]}]({lead[0]})]({lead[0]})", ""]
    result += [
        DETAILS[i][0],
        "",
        ui[3],
        "",
        f"[{ui[0]}](#play) · [{ui[5]}](#games) · [{ui[6]}](#books) · [{ui[4]}](#verification)",
        "",
        '<a id="play"></a>',
        f"## {ui[0]}",
        "",
        ui[2],
        "",
        "```sh",
        "python3 -m http.server 8765 --bind 127.0.0.1",
        "```",
        "",
        "[http://127.0.0.1:8765/](http://127.0.0.1:8765/)",
        "",
    ]
    result += accord(
        ui[10],
        [
            DETAILS[i][1],
            "",
            DETAILS[i][2],
            "",
            ENTRANCE[i],
            "",
            ASSIST[i],
            "",
            f"[{NAV[i][4]}](docs/engenharia/pwa.md)",
        ],
    )
    result += ['<a id="games"></a>', f"## {ui[5]}", ""]
    for game in records:
        site = folder(game)
        tr = game["translations"][i]
        name = f'{game["id"]} · {game["title"]}'
        desc = [f'**{tr["group"]}. {tr["skill"]}**', ""]
        for label, text in (
            (labels[1], tr["rule"]),
            (edition.EXTRA[i][1], tr["symbols"]),
            (labels[2], tr["controls"] + " " + edition.TECH[i]),
            (labels[3], tr["initial"]),
            (edition.EXTRA[i][2], tr["error"]),
            (labels[4], tr["advanced"]),
            (edition.EXTRA[i][3], tr["growth"]),
        ):
            desc += [f"**{label}:** {text}", ""]
        preview = site + "/practice.png"
        desc += [f'[![{ui[8]}: {game["title"]}]({preview})]({preview})', ""]
        for path in snapshots(game["id"]):
            desc += [
                f'<a href="{path}"><img src="{path}" width="225" alt="{game["title"]} · {ui[7]}"></a>'
            ]
        for random in (False, True):
            metric, rows = edition.facts(game, i, random)
            desc += [
                "",
                f"**{labels[10] if random else labels[7]}**",
                "",
                f"| # | {edition.size_label(i)} | {metric} | |",
                "|---|---|---:|---|",
            ]
            desc += ["| " + " | ".join(row) + " |" for row in rows]
        motor = edition.MOTOR[int(game["id"]) - 1]
        desc += [
            "",
            f"[{labels[14]}]({site}/manual.pdf) · [README]({site}/README.md) · [{ui[9]}](src/logic/{motor}.mjs)",
        ]
        result += accord(name, desc)
    archive = json.loads((ROOT / "docs/legacy/index.json").read_text())
    legacy_root = "docs/legacy"
    result += accord(
        LEGACY_TITLES[i],
        [
            LEGACY_INTRO[i],
            "",
            f"[{LEGACY_PDF[i]}]({legacy_root}/dot-and-rule-jogos-legados.pdf) · [Índice]({legacy_root}/README.md)",
            "",
            *[f"- [{item['title']}]({legacy_root}/{item['slug']}/README.md)" for item in archive],
        ],
    )
    result += ['<a id="books"></a>', f"## {ui[6]}", ""]
    for key, value in books.items():
        title = value["titles"][i]
        link = f"docs/edition/books/{key}.pdf"
        cover = f"docs/edition/books/{key}-cover.png"
        result += [
            f'<a href="{link}"><img src="{cover}" width="100" alt="{title}"></a> [{title}]({link})',
            "",
        ]
    result += ['<a id="verification"></a>', f"## {ui[4]}", ""]
    result += accord(
        ui[4],
        [
            TECH[i],
            "",
            *("- [" + x + "](" + y + ")" for x, y in zip(NAV[i], PATHS)),
            "",
            "```sh",
            "node docs/referencia/testes/campanha.cjs",
            "node docs/referencia/testes/inflow.cjs",
            "node --test tests/*.test.mjs",
            "node tools/build-campaign.mjs --check",
            "node tools/build-tutorials.mjs --check",
            "node tools/build-offline.mjs --check",
            "node tools/generator-audit.mjs",
            "python3 tools/check-edition.py",
            "```",
        ],
    )
    return "\n".join(result)


if __name__ == "__main__":
    data = edition.read_records()
    books = json.loads((edition.D / "books.json").read_text())
    covers(books)
    for i, name in enumerate(ROOT_NAMES):
        (ROOT / name).write_text(rendering(data, books, i), encoding="utf-8")
    games = edition.D / "README.md"
    existing = games.read_text().split("## Fichas publicáveis")[0]
    index = ["## Fichas publicáveis", "", "| ID | Jogo | Manual |", "|---:|---|---|"]
    index += [
        f'| {g["id"]} | [{g["title"]}]({folder(g).split("/")[-1]}/README.md) | [PDF]({folder(g).split("/")[-1]}/manual.pdf) |'
        for g in data
    ]
    index += [
        "",
        "## Jogos legados",
        "",
        "- [Acervo histórico](../legacy/README.md) · [PDF ilustrado](../legacy/dot-and-rule-jogos-legados.pdf)",
        "",
        "## Volumes gerais",
        "",
    ]
    index += [f'- [{spec["titles"][1]}](books/{key}.pdf)' for key, spec in books.items()]
    games.write_text(existing + "\n".join(index) + "\n", encoding="utf-8")
