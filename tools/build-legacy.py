#!/usr/bin/env python3
"""Reúne as fichas originais em um PDF histórico sem reescrever as regras."""
import argparse
import json
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "docs" / "legacy"


def assemble(source_dir, destination):
    catalogue = json.loads((ARCHIVE / "index.json").read_text(encoding="utf-8"))
    paper, ink, accent = (1, 0.992, 0.965), (0.117, 0.117, 0.10), (0.22, 0.34, 0.52)
    outline, links = [], []
    with fitz.open() as volume:
        cover = volume.new_page(width=595, height=842)
        cover.draw_rect(cover.rect, color=None, fill=paper)
        cover.insert_text((54, 79), "Dot & Rule.", fontsize=29, fontname="tibo", color=ink)
        cover.insert_text((54, 142), "Jogos legados", fontsize=36, fontname="tibo", color=ink)
        cover.draw_line((54, 171), (541, 171), color=accent, width=1)
        cover.insert_textbox(
            fitz.Rect(54, 192, 530, 261),
            f"{len(catalogue)} jogos retirados do catálogo atual, preservados com regras, "
            "estratégias, diagramas, exemplos e design de fases. "
            "Abra um capítulo para consultar a ficha histórica.",
            fontsize=12,
            fontname="helv",
            color=ink,
            lineheight=1.5,
        )
        for position, entry in enumerate(catalogue):
            slug, title = entry["slug"], entry["title"]
            path = source_dir / (slug + ".pdf")
            start = len(volume)
            with fitz.open(path) as manual:
                languages = manual.get_toc()
                if len(languages) != 4:
                    raise ValueError(f"Faltam os quatro idiomas: {path}")
                volume.insert_pdf(manual)
            outline += [[1, title, start + 1]]
            outline += [[2, name, start + number] for _, name, number in languages]
            y = 302 + min(39, 398 / max(1, len(catalogue) - 1)) * position
            cover = volume[0]  # Inserir páginas invalida referências anteriores.
            cover.draw_line((54, y + 13), (541, y + 13), color=(0.82, 0.82, 0.79), width=0.5)
            cover.insert_text((54, y), slug[:2], fontsize=10, fontname="cour", color=accent)
            cover.insert_text((89, y), title, fontsize=16, fontname="tibo", color=ink)
            cover.insert_text((510, y), str(start + 1), fontsize=10, fontname="cour", color=accent)
            links.append(
                dict(kind=fitz.LINK_GOTO, page=start, from_=fitz.Rect(54, y - 19, 541, y + 9))
            )
        cover = volume[0]
        for link in links:
            link["from"] = link.pop("from_")
            cover.insert_link(link)
        cover.insert_text(
            (54, 740), "EN / PT-BR / ES / FR", fontsize=10, fontname="cour", color=accent
        )
        cover.insert_text(
            (54, 776),
            "Luigi Scofano de Araujo  |  Acervo histórico",
            fontsize=10,
            fontname="helv",
            color=ink,
        )
        volume.set_toc(outline)
        volume.set_metadata(
            {
                "title": "Dot & Rule. | Jogos legados",
                "author": "Luigi Scofano de Araujo",
                "subject": "Regras, como jogar, estratégias e design de fases",
            }
        )
        volume.save(destination, garbage=4, deflate=True, no_new_id=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("originais", type=Path, help="Pasta com os PDFs chamados <id>-<slug>.pdf")
    args = parser.parse_args()
    assemble(args.originais, ARCHIVE / "dot-and-rule-jogos-legados.pdf")
