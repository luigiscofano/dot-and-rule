#!/usr/bin/env python3
"""Exporta os seis volumes gerais do acervo editorial."""
from importlib.machinery import SourceFileLoader
from types import ModuleType
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    Flowable,
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)
import json
import re
import editorial_plates as plates

edition = ModuleType("edition")
edition.__file__ = str(Path(__file__).with_name("build-edition.py"))
SourceFileLoader("edition", edition.__file__).exec_module(edition)
DOC = edition.D / "books"
BODY = ParagraphStyle(
    "body",
    fontName="DRBody",
    fontSize=9,
    leading=13,
    spaceAfter=6,
    textColor=colors.HexColor(edition.SKIN[1]),
)
TITLE = ParagraphStyle(
    "title",
    fontName="DRHead",
    fontSize=30,
    leading=35,
    spaceAfter=15,
    textColor=colors.HexColor(edition.SKIN[1]),
)
HEAD = ParagraphStyle(
    "head",
    fontName="DRHead",
    fontSize=17,
    leading=21,
    spaceAfter=9,
    textColor=colors.HexColor(edition.SKIN[1]),
)
SMALL = ParagraphStyle(
    "small",
    fontName="DRBody",
    fontSize=8,
    leading=11,
    spaceAfter=0,
    textColor=colors.HexColor(edition.SKIN[2]),
)
RED = colors.HexColor(edition.SKIN[3])
FINE = colors.HexColor(edition.SKIN[4])
BRAND = json.loads((edition.D / "brand-notes.json").read_text())


def active_tokens():
    css = (edition.ROOT / "src/app/style.css").read_text()
    palette = dict(
        (key, (light.upper(), dark.upper()))
        for key, light, dark in re.findall(
            r"--([a-z-]+):light-dark\((#[a-f0-9]{6}),(#[a-f0-9]{6})\)", css, re.I
        )
    )
    return [(label, *palette[key], purpose) for label, key, purpose in BRAND["tokens"]]


def p(text, style=BODY):
    return Paragraph(escape(text), style)


def color_ratio(background, foreground):
    def component(v):
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    def lum(hexcolor):
        return sum(
            f * component(int(hexcolor[i : i + 2], 16) / 255)
            for f, i in zip((0.2126, 0.7152, 0.0722), (1, 3, 5))
        )

    hi, lo = sorted((lum(background), lum(foreground)), reverse=True)
    return f"{(hi+.05)/(lo+.05):.2f}:1"


def table(rows, widths):
    rows = [[p(str(cell), SMALL) for cell in row] for row in rows]
    layout = Table(rows, colWidths=widths, repeatRows=1, hAlign="LEFT")
    layout.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor(edition.SKIN[-1])),
                ("LINEBELOW", (0, 0), (-1, -1), 0.3, FINE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    return layout


class Target(Flowable):
    def __init__(self, key, label):
        super().__init__()
        self.key, self.label = key, label

    def draw(self):
        self.canv.bookmarkPage(self.key)
        self.canv.addOutlineEntry(self.label, self.key)


def add_collection(story, records, i, mode):
    s = edition.LABELS[i]
    for game in records:
        tr = game["translations"][i]
        headline = game["id"] + " · " + game["title"]
        if mode == "concept":
            story.append(
                KeepTogether(
                    [
                        p(headline, HEAD),
                        p(tr["skill"]),
                        p(tr["symbols"]),
                        p(tr["growth"]),
                        *plates.plate_tables([plates.sequence(game, i)[0]], columns=3),
                        Spacer(1, 6),
                    ]
                )
            )
        elif mode == "games":
            seq = plates.sequence(game, i)
            kit = [
                p(headline, HEAD),
                p(tr["rule"]),
                p(tr["symbols"]),
                p(tr["controls"] + " " + edition.TECH[i]),
                p(tr["initial"]),
                p(tr["error"]),
                p(tr["advanced"]),
                *plates.plate_tables([seq[0], seq[len(seq) // 2], seq[-1]]),
                p(plates.SPOILER[i], SMALL),
            ]
            story.append(KeepTogether(kit + [Spacer(1, 16)]))
        else:
            label, rows = edition.facts(game, i)
            story.append(
                KeepTogether(
                    [
                        p(headline, HEAD),
                        p(tr["growth"]),
                        *plates.plate_tables(plates.campaign_plates(game, i, label, rows)),
                        table([("#", edition.size_label(i), label, "")] + rows, [45, 85, 143, 183]),
                        Spacer(1, 11),
                    ]
                )
            )


def book(key, spec, records):
    story = [Spacer(1, 81), p(spec["titles"][0], TITLE)]
    story += [p(title, HEAD) for title in spec["titles"][1:]]
    story += [
        Spacer(1, 17),
        p("Luigi Scofano de Araujo", BODY),
        p("Dot & Rule. · " + edition.VERSION, SMALL),
        Spacer(1, 28),
        p("Contents / Sumário / Índice / Sommaire", HEAD),
    ]
    story += [
        Paragraph(f'<link href="#lang{i}">{escape(row[0])}</link>', BODY)
        for i, row in enumerate(edition.LABELS)
    ]
    for i, title in enumerate(spec["titles"]):
        story += [PageBreak(), Target("lang" + str(i), edition.LABELS[i][0]), p(title, TITLE)]
        story += [p(paragraph[i]) for paragraph in spec["sections"]]
        if key in ("concept", "games", "levels"):
            add_collection(story, records, i, key)
        if key == "brand":
            tokens = active_tokens()
            story += [p(BRAND["lockups"][0][i], HEAD)]
            for kind in ("light", "dark"):
                story += [
                    Image(
                        str(plates.output("brand", kind, 0)), width=220, height=67.89, hAlign="LEFT"
                    ),
                    Spacer(1, 9),
                ]
            story += [
                Image(str(plates.output("brand", "icon", 0)), width=74, height=74, hAlign="LEFT"),
                *[p(line[i]) for line in BRAND["lockups"][1:]],
                Spacer(1, 10),
                PageBreak(),
            ]
            swatches = table(
                [("Token", "Light", "Dark", "Role / Função / Función / Rôle")] + tokens,
                [145, 65, 65, 181],
            )
            for row, (_, lo, hi, _) in enumerate(tokens, start=1):
                for col, hexcode in enumerate((lo, hi), start=1):
                    base = colors.HexColor(hexcode)
                    style = ParagraphStyle(
                        "swatch",
                        parent=SMALL,
                        textColor=(
                            colors.black
                            if color_ratio(hexcode, "#000000") > color_ratio(hexcode, "#FFFFFF")
                            else colors.white
                        ),
                    )
                    swatches._cellvalues[row][col] = p(hexcode, style)
                    swatches.setStyle([("BACKGROUND", (col, row), (col, row), base)])
            bg = tokens[0]
            contrasts = [
                (role, color_ratio(bg[1], lo), color_ratio(bg[2], hi))
                for role, lo, hi, _ in tokens[1:4]
            ]
            story += [
                swatches,
                Spacer(1, 14),
                table(
                    [("Contrast on paper / Contraste sobre papel", "Light", "Dark")] + contrasts,
                    [252, 100, 100],
                ),
                Spacer(1, 14),
            ]
            # Um caso real separa pista fixa, seleção e marca final.
            game = records[0]
            story += [
                p(game["title"], HEAD),
                p(game["translations"][i]["symbols"]),
                *plates.plate_tables([plates.sequence(game, i)[n] for n in (0, 1, -1)]),
            ]
        if key == "interface":
            for game in (
                entry for entry in records if entry["id"] in ("01", "06", "13", "20", "29")
            ):
                seq = plates.sequence(game, i)
                story += [
                    KeepTogether(
                        [
                            p(game["title"], HEAD),
                            p(game["translations"][i]["controls"]),
                            *plates.plate_tables([seq[0], seq[1], seq[-1]]),
                            Spacer(1, 10),
                        ]
                    )
                ]
        if key == "generation":
            for cmd in [
                "node tools/generator-audit.mjs --seeds=100",
                "node tools/campaign-audit.mjs",
                "node --test tests/*.test.mjs",
            ]:
                story += [p(cmd, SMALL), Spacer(1, 4)]
            story += [p(plates.GENERATION[i])]
            for game in records:
                tr = game["translations"][i]
                label, rows = edition.facts(game, i, True)
                story += [
                    KeepTogether(
                        [
                            p(game["title"] + " / " + tr["group"], HEAD),
                            *plates.plate_tables(plates.random_plates(game, rows, label)),
                            table(
                                [("#", edition.size_label(i), label, "")] + rows, [70, 90, 155, 141]
                            ),
                            Spacer(1, 8),
                            p(tr["advanced"]),
                            Spacer(1, 10),
                        ]
                    )
                ]

    def footer(canvas, doc):
        canvas.setStrokeColor(FINE)
        canvas.line(48, 786, 547, 786)
        canvas.line(48, 36, 547, 36)
        canvas.setFillColor(RED)
        canvas.setFont("DRBold", 10)
        canvas.drawString(48, 795, "Dot & Rule.")
        canvas.setFont("DRBody", 8)
        canvas.drawString(48, 23, edition.VERSION)
        canvas.drawRightString(547, 23, str(doc.page))

    doc = SimpleDocTemplate(
        str(DOC / (key + ".pdf")),
        pagesize=A4,
        title=spec["titles"][0],
        author="Luigi Scofano de Araujo",
        leftMargin=48,
        rightMargin=48,
        topMargin=71,
        bottomMargin=44,
        invariant=True,
    )
    doc.build(story, onFirstPage=footer, onLaterPages=footer)


if __name__ == "__main__":
    DOC.mkdir(exist_ok=True)
    specs = json.loads((edition.D / "books.json").read_text())
    records = edition.read_records()
    if not plates.output("brand", "light", 0).exists() or any(
        not plates.output(g["id"], "step", 0).exists() for g in records
    ):
        plates.capture(records)
    for key, spec in specs.items():
        book(key, spec, records)
