#!/usr/bin/env python3
"""Verifica o acervo, os quatro destinos e as margens do texto dos PDFs."""
from pathlib import Path
from urllib.parse import unquote
import re
import json
import subprocess
import fitz

ROOT = Path(__file__).resolve().parents[1]
folder = ROOT / "docs" / "edition"
books = list((folder / "books").glob("*.pdf"))
manuals = list(folder.glob("[0-9][0-9]-*/manual.pdf"))
ids = set(
    json.loads(
        subprocess.check_output(
            [
                "node",
                "--input-type=module",
                "-e",
                'import {games} from "./src/app/session.mjs"; console.log(JSON.stringify(games.map(g=>g.id)))',
            ],
            cwd=ROOT,
            text=True,
        )
    )
)
legacy_dir = ROOT / "docs" / "legacy"
legacy = json.loads((legacy_dir / "index.json").read_text())
archived_ids = {entry["slug"][:2] for entry in legacy}
archived_titles = {entry["title"] for entry in legacy}
assert len(archived_ids) == len(archived_titles) == 14
assert ids.isdisjoint(archived_ids)
assert {p.parent.name[:2] for p in manuals} == ids and len(books) == 6
with fitz.open(legacy_dir / "dot-and-rule-jogos-legados.pdf") as archive:
    toc = archive.get_toc()
    assert {name for depth, name, _ in toc if depth == 1} == archived_titles
    languages = [name for depth, name, _ in toc if depth == 2]
    assert languages == ["English", "Português brasileiro", "Español", "Français"] * len(
        archived_ids
    )
    assert len(archive[0].get_links()) == 14
    for depth, name, page in toc:
        if depth == 1:
            assert name in archive[page - 1].get_text(), (name, page)
for file in manuals + books:
    pdf = fitz.open(file)
    if file in books:
        print_text = " ".join(" ".join(page.get_text().split()) for page in pdf)
        assert not any(
            re.search(r"(?<!\w)" + re.escape(name) + r"(?!\w)", print_text)
            for name in archived_titles - {"Core", "Fold", "Reverse", "Offset"}
        ), file
        assert all(
            not re.search(r"(?m)^" + re.escape(title) + r"\s*$", page.get_text())
            for title in ("Core", "Fold", "Reverse", "Offset")
            for page in pdf
        ), file
    assert len(pdf[0].get_links()) == len(pdf.get_toc()) == 4, file
    assert all(int(item["page"]) > 0 for item in pdf[0].get_links()), file
    assert len(pdf) >= 5, file
    if file in manuals:
        assert len(pdf) >= 17, file
        assert sum(len(page.get_images()) for page in pdf) >= 33, file
    for page in pdf:
        text = page.get_text()
        assert len(text) > 65 and "\ufffd" not in text and "Dot&Rule." in text.replace(" ", ""), (
            file,
            page.number,
        )
        assert abs(page.rect.width - 595) < 2 and abs(page.rect.height - 842) < 2, (
            file,
            page.number,
        )
        for graphic in page.get_image_info():
            x, y, x1, y1 = graphic["bbox"]
            assert 35 < x < x1 < 560 and 35 < y < y1 < 799, (file, page.number, graphic["bbox"])
        for x, y, x1, y1, *_ in page.get_text("words"):
            assert 36 < x < x1 < 559 and 10 < y < y1 < 834, (file, page.number, (x, y, x1, y1))
front = list(ROOT.glob("README*.md"))
assert len(front) == 4
for md in front:
    text = md.read_text()
    assert set(re.findall(r"<summary>(\d\d) · ", text)) == ids, md
    for alt in front:
        assert alt.name in text, (md, alt)
for md in [*folder.rglob("README.md"), *legacy_dir.rglob("README.md"), *front]:
    for item in re.findall(r"\]\(([^)]+)\)", md.read_text()) + re.findall(
        r'(?:href|src)="([^"]+)"', md.read_text()
    ):
        if item.startswith(("https://", "http://", "#")):
            continue
        file = unquote(item.split("#")[0])
        assert (md.parent / file).exists(), (md, file)
print(
    f"{len(manuals)} fichas, {len(books)} volumes, quatro destinos por PDF e links locais válidos."
)
