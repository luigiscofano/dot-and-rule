#!/usr/bin/env python3
"""Renderiza fichas a partir das regras, campanhas e demonstrações reais."""
import argparse
import html
import json
import os
import subprocess
from pathlib import Path

from reportlab.lib import colors
import editorial_plates as plates
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Image,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    Flowable,
)

ROOT = Path(__file__).resolve().parents[1]
D = ROOT / "docs" / "edition"
VERSION = "0.19"
SKIN = ("#FFFDF6", "#1D1E1A", "#655F55", "#A52F1B", "#C9C5BA", "#EFEDE4")
FONT_DIR = Path(os.environ.get("DAR_FONTS", "/usr/share/fonts/truetype/dejavu"))
for short, file in [
    ("DRBody", "DejaVuSans.ttf"),
    ("DRBold", "DejaVuSans-Bold.ttf"),
    ("DRHead", "DejaVuSerif-Bold.ttf"),
    ("DRAmp", "DejaVuSerif-Italic.ttf"),
]:
    pdfmetrics.registerFont(TTFont(short, str(FONT_DIR / file)))
LABELS = [
    (
        "English",
        "Rules and goal",
        "Controls",
        "First approach",
        "Advanced approach",
        "Practice board",
        "Before and after",
        "Ten original boards (stable IDs)",
        "Reference",
        "Seeded board",
        "Sample seed 2026",
        "Easy",
        "Medium",
        "Hard",
        "Manual PDF",
        "Contents",
    ),
    (
        "Português brasileiro",
        "Regras e objetivo",
        "Controles",
        "Primeira abordagem",
        "Estratégia avançada",
        "Tabuleiro de prática",
        "Antes e depois",
        "Dez tabuleiros originais (IDs estáveis)",
        "Referência",
        "Tabuleiro semeado",
        "Amostra com semente 2026",
        "Fácil",
        "Médio",
        "Difícil",
        "Manual PDF",
        "Sumário",
    ),
    (
        "Español",
        "Reglas y objetivo",
        "Controles",
        "Primer enfoque",
        "Estrategia avanzada",
        "Tablero de práctica",
        "Antes y después",
        "Diez tableros originales (ID estables)",
        "Referencia",
        "Tablero con semilla",
        "Muestra con semilla 2026",
        "Fácil",
        "Medio",
        "Difícil",
        "Manual PDF",
        "Índice",
    ),
    (
        "Français",
        "Règles et objectif",
        "Commandes",
        "Première approche",
        "Stratégie avancée",
        "Plateau d’entraînement",
        "Avant et après",
        "Dix plateaux d’origine (identifiants stables)",
        "Référence",
        "Plateau avec graine",
        "Exemple avec la graine 2026",
        "Facile",
        "Moyen",
        "Difficile",
        "Manuel PDF",
        "Sommaire",
    ),
]
TECH = [
    "On a computer, click or focus a control and press Enter; on touchscreens, tap it.",
    "No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.",
    "En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.",
    "Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.",
]
LIMIT = [
    "These are snapshots of the original boards and a fixed random sample, not a human difficulty rating.",
    "São retratos dos tabuleiros originais e de uma amostra aleatória fixa, não uma medição da dificuldade humana.",
    "Son retratos de los tableros originales y de una muestra aleatoria fija, no una medida de dificultad humana.",
    "Il s’agit des plateaux d’origine et d’un échantillon fixe, non d’une mesure de la difficulté humaine.",
]
EXTRA = [
    ("Reasoning skill", "Symbols and clues", "Common mistake", "Progression"),
    ("Raciocínio", "Símbolos e pistas", "Erro comum", "Progressão"),
    ("Razonamiento", "Símbolos y pistas", "Error común", "Progresión"),
    ("Raisonnement", "Symboles et indices", "Erreur courante", "Progression"),
]
MOTOR = [
    "prints",
    "prints",
    "deductions",
    "rigid-line",
    "trails",
    "inflow",
    "covers",
    "deductions",
    "placement",
    "rotation-prints",
    "trails",
    "rings",
    "covers",
    "rotation-prints",
    "rotation-prints",
    "placement",
    "placement",
    "trails",
    "pattern-grids",
    "rings",
    "pattern-grids",
    "covers",
    "paired-routes",
    "paired-routes",
    "deductions",
    "pattern-grids",
    "deductions",
    "tandem",
    "split-vote",
    "backbeat",
    "crownwake",
    "silkmill",
]
FORMAT = {
    # Um sinal interpretável de cada tabuleiro, acompanhado pelo nome nos quatro idiomas.
    "01": (
        "reflections",
        "source dots",
        "pontos originais",
        "puntos originales",
        "points d’origine",
    ),
    "02": (
        "overlaps",
        "coincident marks",
        "marcas coincidentes",
        "marcas coincidentes",
        "marques communes",
    ),
    "03": ("hiddenDots", "hidden dots", "pontos ocultos", "puntos ocultos", "points cachés"),
    "04": ("levelChanges", "height changes", "desníveis", "desniveles", "changements de hauteur"),
    "05": ("steps", "route steps", "passos da rota", "pasos de ruta", "pas du trajet"),
    "06": ("branches", "junctions", "junções", "cruces", "jonctions"),
    "07": (
        "overlappingConstraints",
        "cells touching multiple clues",
        "casas ligadas a várias pistas",
        "casillas ligadas a varias pistas",
        "cases liées à plusieurs indices",
    ),
    "08": ("open", "empty cells", "casas vazias", "casillas vacías", "cases vides"),
    "09": (
        "missingClues",
        "hidden gaps",
        "distâncias ocultas",
        "distancias ocultas",
        "écarts cachés",
    ),
    "10": ("inkEntries", "visible marks", "marcas visíveis", "marcas visibles", "marques visibles"),
    "11": ("steps", "route steps", "passos da rota", "pasos de ruta", "pas du trajet"),
    "12": ("missingClues", "missing targets", "metas ocultas", "metas ocultas", "cibles cachées"),
    "13": (
        "clues",
        "intersection clues",
        "pistas nos cruzamentos",
        "pistas en cruces",
        "indices d’intersection",
    ),
    "14": ("missingClues", "missing totals", "totais ocultos", "totales ocultos", "totaux cachés"),
    "15": (
        "overlapCandidates",
        "possible overlaps",
        "sobreposições possíveis",
        "superposiciones posibles",
        "superpositions possibles",
    ),
    "16": (
        "distinctGaps",
        "distinct distances",
        "distâncias distintas",
        "distancias distintas",
        "distances distinctes",
    ),
    "17": ("clues", "numbered clues", "pistas numeradas", "pistas numeradas", "indices chiffrés"),
    "18": ("turns", "route turns", "curvas da rota", "giros de ruta", "virages du trajet"),
    "19": ("clues", "block sums", "somas dos blocos", "sumas de bloques", "sommes des blocs"),
    "20": (
        "pairChoices",
        "pairs matching a total",
        "pares que atingem um total",
        "parejas que alcanzan un total",
        "paires atteignant un total",
    ),
    "21": ("open", "empty cells", "casas vazias", "casillas vacías", "cases vides"),
    "22": ("rectangles", "rectangles", "retângulos", "rectángulos", "rectangles"),
    "23": ("maxGap", "longest jump", "maior salto", "mayor salto", "plus grand saut"),
    "24": ("pairs", "pairs", "pares", "parejas", "paires"),
    "25": (
        "deductions",
        "solver deductions",
        "deduções do solucionador",
        "deducciones del solucionador",
        "déductions du solveur",
    ),
    "26": ("intersections", "intersections", "cruzamentos", "cruces", "intersections"),
    "27": ("directions", "directions", "direções", "direcciones", "directions"),
    "28": (
        "undecided",
        "undecided regions",
        "regiões em aberto",
        "regiones pendientes",
        "régions indécises",
    ),
    "30": (
        "open",
        "unfilled cells",
        "casas a preencher",
        "casillas por rellenar",
        "cases à remplir",
    ),
    "31": (
        "score",
        "deduction score",
        "escore de dedução",
        "puntuación de deducción",
        "score de déduction",
    ),
    "32": ("open", "open tiles", "casas abertas", "casillas abiertas", "cases ouvertes"),
    "29": ("open", "empty cells", "casas vazias", "casillas vacías", "cases vides"),
}


def size_label(i):
    return ("Size", "Tamanho", "Tamaño", "Taille")[i]


def read_records():
    return json.loads(subprocess.check_output(["node", "tools/edition-data.mjs"], cwd=ROOT))


def shot(page, game, dest):
    tutorial = game["tutorial"]
    css = (ROOT / "src/app/style.css").read_text(encoding="utf-8")
    markup = (
        '<!doctype html><html lang="en" data-theme="light"><meta charset="utf-8"><style>'
        + css
        + """
       body { margin:0; padding:0; }
       #sheet { display:grid; grid-template-columns:1fr 1fr; background:var(--paper); padding:16px; gap:22px; width:692px; }
       #sheet > section { min-width:0; }
       #sheet .tutorial-board { max-width:100%; }
       #sheet .board { --board-size:300px; }
       </style><div id="sheet">"""
        + "".join(
            '<section><div class="tutorial-board">' + tutorial[which] + "</div></section>"
            for which in ("first", "last")
        )
        + "</div>"
    )
    page.set_content(markup)
    page.locator("#sheet").screenshot(path=str(dest), animations="disabled", caret="hide")


def facts(game, i, random=False):
    key, *names = FORMAT[game["id"]]
    s = LABELS[i]
    source = game["random"] if random else game["levels"]
    if random:
        left = s[11:14]
    else:
        left = [str(level["number"]).zfill(2) for level in source]
    ring = ("positions", "posições", "posiciones", "positions")
    triangle = ("rows", "linhas", "filas", "rangées")

    def extent(board):
        if board.get("geometry") == "ring":
            return str(board["w"]) + " " + ring[i]
        if board.get("geometry") == "triangle":
            return str(board["w"]) + " " + triangle[i]
        return f"{board['w']} × {board['h']}"

    return names[i], [
        (
            label,
            extent(each),
            str(each["metrics"][key]),
            "" if random else s[8] if each["anchor"] else s[9],
        )
        for label, each in zip(left, source)
    ]


SILK_GENERATION = [
    "The fixed example SM-EX-01 is reproducible; the generator produces separate seeded campaign boards. Difficulty is a measured signal, not a human rating.",
    "O exemplo fixo SM-EX-01 é reproduzível; o gerador produz outras fases por semente. A dificuldade é um sinal medido, não uma avaliação humana.",
    "El ejemplo fijo SM-EX-01 es reproducible; el generador produce otros niveles por semilla. La dificultad es una medida, no una valoración humana.",
    "L’exemple fixe SM-EX-01 est reproductible ; le générateur produit des niveaux distincts par graine. La difficulté est un signal mesuré, pas une note humaine.",
]


def readme(game, dest):
    id, title = game["id"], game["title"]
    section = [
        f"# {id} · {title}",
        "",
        f"[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/{MOTOR[int(id)-1]}.mjs)",
        "",
        "[![Practice board: before and after](practice.png)](practice.png)",
        "",
    ]
    for i, tr in enumerate(game["translations"]):
        s = LABELS[i]
        section += [
            "<details>",
            f'<summary>{s[0]} · {tr["group"]}</summary>',
            "",
            f"### {s[1]}",
            tr["rule"],
            "",
            f"### {s[2]}",
            tr["controls"] + " " + TECH[i],
            "",
            f"### {s[3]}",
            tr["initial"],
            "",
        ]
        for field, label in zip(("skill", "symbols", "error", "growth"), EXTRA[i]):
            section += [f"### {label}", tr[field], ""]
        section += [f"### {s[4]}", tr["advanced"], ""]
        section += [f"### {s[5]}", f'{s[6]} · {game["tutorial"]["seed"]}', ""]
        for random in (False, True):
            name, rows = facts(game, i, random)
            section += [
                f"### {s[10] if random else s[7]}",
                "",
                f"| # | {size_label(i)} | {name} | |",
                "|---|---|---:|---|",
            ]
            section += ["| " + " | ".join(row) + " |" for row in rows]
            section += [""]
        section += [
            LIMIT[i],
            "",
            f"### {plates.STRATEGIES[i]}",
            f"[{s[14]}](manual.pdf) · {plates.SPOILER[i]}",
            plates.FOCUS[i],
            plates.CHALLENGE[i],
            (SILK_GENERATION[i] if id == "32" else plates.GENERATION[i]),
            "",
            "</details>",
            "",
        ]
    dest.write_text("\n".join(section), encoding="utf-8")


class LanguageTarget(Flowable):
    def __init__(self, index):
        super().__init__()
        self.index = index

    def draw(self):
        key = "lang" + str(self.index)
        self.canv.bookmarkPage(key)
        self.canv.addOutlineEntry(LABELS[self.index][0], key)


def pdf(game, dest, practice):
    def style(name, font="DRBody", size=10, leading=14, tone=1):
        return ParagraphStyle(
            name,
            fontName=font,
            fontSize=size,
            leading=leading,
            textColor=colors.HexColor(SKIN[tone]),
        )

    title = style("title", "DRHead", 30, 34)
    heading = style("heading", "DRHead", 15, 19)
    body = style("body")
    small = style("small", "DRBody", 8, 11, 2)
    accent = style("accent", "DRBold", 9, 12, 3)
    p = lambda data, sty=body: Paragraph(html.escape(data), sty)
    story = []
    story += [
        Spacer(1, 52),
        p(game["title"], title),
        p("ID " + game["id"] + " · Luigi Scofano de Araujo", accent),
        Spacer(1, 22),
        p("Contents / Sumário / Índice / Sommaire", heading),
    ]
    for i, s in enumerate(LABELS):
        story += [
            Spacer(1, 5),
            Paragraph(f'<link href="#lang{i}">{i+1:02d}   {html.escape(s[0])}</link>', body),
        ]
    story += [
        Spacer(1, 26),
        Image(str(practice), width=435, height=435 * image_ratio(practice)),
        PageBreak(),
    ]
    for i, tr in enumerate(game["translations"]):
        s = LABELS[i]
        story += [
            LanguageTarget(i),
            p(tr["group"] + " / " + s[0], accent),
            p(game["title"], title),
            p(tr["skill"], small),
            Spacer(1, 10),
        ]
        for key, label in [
            ("rule", s[1]),
            ("controls", s[2]),
            ("initial", s[3]),
            ("advanced", s[4]),
            ("symbols", EXTRA[i][1]),
        ]:
            if not tr[key]:
                continue
            value = tr[key] + (" " + TECH[i] if key == "controls" else "")
            story += [p(label, heading), p(value), Spacer(1, 7)]
        story += [
            p(s[5] + " · " + s[6], heading),
            Image(str(practice), width=375, height=375 * image_ratio(practice)),
            p(
                ("EXAMPLE " if game["id"] == "32" else "SEED ") + str(game["tutorial"]["seed"]),
                small,
            ),
            Spacer(1, 9),
            PageBreak(),
        ]
        steps = plates.sequence(game, i)
        for start in range(0, len(steps), 6):
            story += [
                p(game["title"], title),
                p(plates.STRATEGIES[i], heading),
                p(plates.SPOILER[i]),
                p(plates.FOCUS[i], small),
                Spacer(1, 8),
                *plates.plate_tables(steps[start : start + 6]),
                Spacer(1, 15),
            ]
            if start + 6 >= len(steps):
                story += [p(s[4], heading), p(tr["advanced"]), p(plates.METHOD[i], small)]
            story.append(PageBreak())
        label, rows = facts(game, i)
        story += [
            p(game["title"], title),
            p(plates.LEVELS[i], heading),
            p(plates.CHALLENGE[i]),
            *plates.plate_tables(plates.campaign_plates(game, i, label, rows)),
            Spacer(1, 9),
            p(EXTRA[i][3], heading),
            p(tr["growth"]),
            Spacer(1, 10),
        ]
        story += [p(s[7], heading), Spacer(1, 4)]
        data = [
            [p(cell, small) for cell in row] for row in [("#", size_label(i), label, "")] + rows
        ]
        table = Table(data, colWidths=[48, 61, 215, 140])
        table.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor(SKIN[5])),
                    ("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor(SKIN[4])),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ]
            )
        )
        story += [table, Spacer(1, 11)]
        label, rows = facts(game, i, True)
        story += [
            p(EXTRA[i][2], heading),
            p(tr["error"]),
            p(LIMIT[i], small),
            PageBreak(),
            p(game["title"], title),
            p(s[9], heading),
            p(s[10]),
            p(plates.GENERATION[i]),
            *plates.plate_tables(plates.random_plates(game, rows, label)),
            Spacer(1, 12),
            p(plates.METHOD[i]),
            p(MOTOR[int(game["id"]) - 1] + ".mjs", small),
        ]
        if i + 1 < len(LABELS):
            story.append(PageBreak())
    doc = SimpleDocTemplate(
        str(dest),
        pagesize=A4,
        title=game["title"] + " · Dot and Rule.",
        author="Luigi Scofano de Araujo",
        leftMargin=48,
        rightMargin=48,
        topMargin=71,
        bottomMargin=44,
        invariant=True,
    )

    def paginate(canvas, doc):
        canvas.setStrokeColor(colors.HexColor(SKIN[4]))
        canvas.line(48, 786, 547, 786)
        canvas.line(48, 36, 547, 36)
        canvas.setFillColor(colors.HexColor(SKIN[1]))
        canvas.setFont("DRHead", 12)
        canvas.drawString(48, 795, "Dot")
        canvas.setFillColor(colors.HexColor(SKIN[3]))
        canvas.setFont("DRAmp", 12)
        canvas.drawString(68, 795, "&")
        canvas.setFillColor(colors.HexColor(SKIN[1]))
        canvas.setFont("DRHead", 12)
        canvas.drawString(80, 795, "Rule")
        canvas.setFillColor(colors.HexColor(SKIN[3]))
        canvas.drawString(105, 795, ".")
        canvas.setFont("DRBody", 8)
        canvas.drawString(48, 23, VERSION)
        canvas.drawRightString(547, 23, str(doc.page))

    doc.build(story, onFirstPage=paginate, onLaterPages=paginate)


def image_ratio(path):
    from PIL import Image

    with Image.open(path) as picture:
        return picture.height / picture.width


def build(ids, screenshots, diagrams, refresh_plates):
    if screenshots:
        from playwright.sync_api import sync_playwright
    records = [g for g in read_records() if not ids or g["id"] in ids]
    # Backbeat oferece diagramas dos estados canônicos sem navegador.
    diagrams_only = [g for g in records if diagrams and g["id"] == "30"]
    for game in diagrams_only:
        from edition_diagram_last import backbeat_plates

        backbeat_plates(game, plates.output)
    browser_records = [g for g in records if g not in diagrams_only]
    if browser_records and (
        refresh_plates
        or any(not plates.output(g["id"], "step", 0).exists() for g in browser_records)
    ):
        plates.capture(browser_records)

    def each(page=None):
        for game in records:
            if ids and game["id"] not in ids:
                continue
            folder = D / (game["id"] + "-" + game["title"].lower().replace(" ", "-"))
            folder.mkdir(parents=True, exist_ok=True)
            practice = folder / "practice.png"
            if page:
                shot(page, game, practice)
            if diagrams:
                from edition_diagram import draw_practice

                draw_practice(game, practice)
            if not practice.exists():
                raise FileNotFoundError(practice)
            readme(game, folder / "README.md")
            pdf(game, folder / "manual.pdf", practice)

    if screenshots:
        with sync_playwright() as p:
            executable = os.environ.get("DAR_CHROMIUM")
            browser = p.chromium.launch(executable_path=executable, args=["--no-sandbox"])
            each(
                browser.new_page(
                    viewport={"width": 700, "height": 900},
                    device_scale_factor=1,
                    color_scheme="light",
                    reduced_motion="reduce",
                )
            )
            browser.close()
    else:
        each()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--games", default="", help="IDs separados por vírgula; sem IDs, gera o catálogo inteiro"
    )
    parser.add_argument(
        "--capture", action="store_true", help="Recria as imagens do tutorial em Chromium"
    )
    parser.add_argument(
        "--diagrams",
        action="store_true",
        help="Desenha os exemplos editoriais dos jogos 01 a 10 sem navegador",
    )
    parser.add_argument(
        "--refresh-plates",
        action="store_true",
        help="Refaz as figuras de todos os estados selecionados.",
    )
    options = parser.parse_args()
    if options.capture and options.diagrams:
        parser.error("Use um único modo de ilustração.")
    build(
        set(filter(bool, options.games.split(","))),
        options.capture,
        options.diagrams,
        options.refresh_plates,
    )
