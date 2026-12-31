"""Verifica o manifesto editorial e as imagens geradas pelo navegador."""

import json
import re
import sys
import subprocess
from pathlib import Path

from PIL import Image

repository = Path(__file__).resolve().parents[1]
expected_games = set(
    json.loads(
        subprocess.check_output(
            [
                "node",
                "--input-type=module",
                "-e",
                'import {games} from "./src/app/session.mjs"; console.log(JSON.stringify(games.map(g=>g.id)))',
            ],
            cwd=repository,
            text=True,
        )
    )
)
expected_screens = {"menu", "levels", "random", "theme", "hint", "tutorial"}
devices = {"desktop": 1440, "mobile": 390}
variants = {("light", "initial"), ("dark", "interaction")}


def check(root):
    # A galeria versionada guarda uma edição histórica anterior a Backbeat,
    # Crownwake e Silk Mill; a captura nova da CI cobre o catálogo completo.
    edition_ids = (
        (expected_games - {"30", "31", "32"}) | {"02", "04", "10", "11", "12", "17", "23"}
        if root.resolve() == repository / "docs" / "galeria"
        else expected_games
    )
    manifest = json.loads((root / "capturas.json").read_text(encoding="utf-8"))
    readme = (root / "README.md").read_text(encoding="utf-8")
    records = manifest["records"]
    seen = set()
    game_records, screen_records = set(), set()
    for rec in records:
        if rec["screen"] == "game":
            key = (rec["id"], rec["device"], rec["theme"], rec["state"])
            assert key not in game_records, key
            game_records.add(key)
        else:
            key = (rec["screen"], rec["device"])
            assert key not in screen_records, key
            screen_records.add(key)
        assert rec["width"] == devices[rec["device"]], rec["file"]
        assert rec["height"] >= rec["viewport"]["height"], rec["file"]
        for field in ("file", "preview"):
            path = rec[field]
            assert path not in seen, path
            seen.add(path)
            assert f"]({path})" in readme, f"Captura sem link: {path}"
            with Image.open(root / path) as image:
                image.load()
                assert image.format == "WEBP", path
                if field == "file":
                    assert image.size == (rec["width"], rec["height"]), path
                else:
                    assert image.width <= 480 and image.height <= 620, path
    assert game_records == {
        (game, device, theme, variant)
        for game in edition_ids
        for device in devices
        for theme, variant in variants
    }
    assert screen_records == {(screen, device) for screen in expected_screens for device in devices}
    assert set(re.findall(r"<details><summary>(\d{2}) · ", readme)) == edition_ids
    assert {str(p.relative_to(root).as_posix()) for p in root.rglob("*.webp")} == seen
    print(f"{len(records)} capturas reais e {len(seen) - len(records)} miniaturas conferidas.")


if __name__ == "__main__":
    check(Path(sys.argv[1] if len(sys.argv) > 1 else "docs/galeria"))
