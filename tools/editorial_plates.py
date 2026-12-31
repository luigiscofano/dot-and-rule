"""Figuras produzidas com o renderizador e o CSS do jogo, não redesenhadas."""

import os
import re
from pathlib import Path
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Image, Paragraph, Spacer, Table
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(os.environ.get("DAR_PLATES", ROOT / "tmp" / "editorial-plates"))

STRATEGIES = (
    "Strategy in action",
    "Estratégia em ação",
    "Estrategia en acción",
    "Stratégie en action",
)
LEVELS = (
    "Opening · midpoint · finale",
    "Estreia · transição · final",
    "Inicio · transición · final",
    "Début · étape médiane · finale",
)
SPOILER = (
    "These moves solve a separate practice board, not a campaign level.",
    "Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.",
    "Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.",
    "Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.",
)
FOCUS = (
    "Dashed outlines locate the relevant cells; the final frame shows the completed rule.",
    "O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.",
    "El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.",
    "Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.",
)
CHALLENGE = (
    "Compare the visible clues and available positions before making a move.",
    "Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.",
    "Compara la distribución de las pistas y las posiciones disponibles antes de jugar.",
    "Comparez les indices visibles et les positions disponibles avant le premier coup.",
)
METHOD = (
    "The engine checks the goal from the resulting state. A displayed sequence illustrates one valid path, not the only admissible order.",
    "O motor verifica o objetivo pelo estado resultante. A sequência ilustra um caminho válido, não uma ordem obrigatória de jogadas.",
    "El motor comprueba el objetivo a partir del estado resultante. La secuencia muestra un camino válido, no un orden obligatorio.",
    "Le moteur vérifie le but dans l’état obtenu. La séquence illustre une voie valide, pas un ordre obligatoire.",
)
GENERATION = (
    "A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.",
    "Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.",
    "Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.",
    "Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.",
)
LABEL = ("Level", "Fase", "Nivel", "Niveau")
CAPTION = ParagraphStyle("plate-caption", fontName="DRBody", fontSize=7.8, leading=10, spaceAfter=2)


def output(id, kind, key):
    return CACHE / id / f"{kind}-{key}.png"


def add_focus(markup, focus):
    return re.sub(
        r'data-action="c(\d+)"',
        lambda m: m[0] + (" data-tutorial-focus" if int(m[1]) in focus else ""),
        markup,
    )


def shots(page, markup, targets):
    css = (ROOT / "src/app/style.css").read_text(encoding="utf-8")
    # Cada alvo usa a mesma caixa: compara-se a geometria, não o recorte.
    page.set_content(
        '<!doctype html><html lang="en" data-theme="light"><meta charset="utf-8"><style>'
        + css
        + """
      .plate { width:345px; height:345px; background:var(--paper); display:grid; place-items:center; }
      .plate .tutorial-board { width:320px; }
      .plate .tutorial-board .tools { display:none; }
      body { margin:0; }
      </style>"""
        + "".join(
            f'<div class="plate"><div class="field tutorial-board">{m}</div></div>' for m in markup
        )
    )
    page.locator(".tutorial-board").evaluate_all(
        """boards => {
      for (const board of boards) {
        const bounds=board.getBoundingClientRect();
        if (bounds.height>319) {
          const factor=319/bounds.height;
          board.style.transform='scale('+factor+')';
          board.style.transformOrigin='top center';
          board.style.marginTop='13px';
        }
      }
    }"""
    )
    for index, path in enumerate(targets):
        path.parent.mkdir(parents=True, exist_ok=True)
        page.locator(".plate").nth(index).screenshot(
            path=str(path), animations="disabled", caret="hide"
        )


def brand_shots(page):
    main = (ROOT / "assets/wordmark.svg").read_text(encoding="utf-8")
    icon = (ROOT / "assets/icon.svg").read_text(encoding="utf-8")
    dark = main
    for old, new in (
        ("#FFFDF6", "#24231F"),
        ("#1D1E1A", "#FAF7ED"),
        ("#A52F1B", "#FFAB91"),
        ("#C9C5BA", "#615E56"),
    ):
        dark = re.sub(old, new, dark, flags=re.IGNORECASE)
    page.set_content(
        "<style>.mark{width:350px;height:108px;}svg{display:block}.icon{width:128px;height:128px;}</style>"
        + f'<div class="mark">{main}</div><div class="mark">{dark}</div><div class="icon">{icon}</div>'
    )
    for CSS, idx, kind in ((".mark", 0, "light"), (".mark", 1, "dark"), (".icon", 0, "icon")):
        path = output("brand", kind, 0)
        path.parent.mkdir(parents=True, exist_ok=True)
        page.locator(CSS).nth(idx).screenshot(path=str(path), animations="disabled")


def capture(records, brand=True):
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=os.environ.get("DAR_CHROMIUM"), args=["--no-sandbox"]
        )
        page = browser.new_page(
            viewport={"width": 720, "height": 760}, device_scale_factor=1, reduced_motion="reduce"
        )
        if brand:
            brand_shots(page)
        for g in records:
            frames = g["tutorial"]["frames"]
            levels = [x for x in g["levels"] if "markup" in x]
            all_plates = [
                (add_focus(f["markup"], f["focus"]), output(g["id"], "step", n))
                for n, f in enumerate(frames)
            ]
            all_plates += [(l["markup"], output(g["id"], "level", l["number"])) for l in levels]
            all_plates += [
                (l["markup"], output(g["id"], "random", l["difficulty"])) for l in g["random"]
            ]
            shots(page, *zip(*all_plates))
        browser.close()


def plate_tables(entries, columns=3):
    width = 464 / columns
    rows = []
    for start in range(0, len(entries), columns):
        group = entries[start : start + columns]
        cells = []
        for path, label in group:
            cells.append(
                [
                    Image(str(path), width=width - 20, height=width - 20),
                    Spacer(1, 3),
                    Paragraph(escape(label), CAPTION),
                ]
            )
        cells += [""] * (columns - len(cells))
        table = Table([cells], colWidths=[width] * columns, hAlign="LEFT")
        table.setStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 4)])
        rows.append(table)
    return rows


def sequence(game, i):
    frames = game["tutorial"]["frames"]
    return [
        (output(game["id"], "step", n), f'{n+1:02d} · {f["caption"][i]}')
        for n, f in enumerate(frames)
    ]


def campaign_plates(game, i, label, rows):
    return [
        (
            output(game["id"], "level", n),
            f"{LABEL[i]} {n:02d} · {rows[n-1][1]} · {label}: {rows[n-1][2]}",
        )
        for n in (1, 5, 10)
    ]


def random_plates(game, rows, label):
    return [
        (output(game["id"], "random", l["difficulty"]), f"{r[0]} · {r[1]} · {label}: {r[2]}")
        for l, r in zip(game["random"], rows)
    ]
