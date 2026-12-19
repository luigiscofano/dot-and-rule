"""Exporta o desenho SVG oficial nos tamanhos exigidos pelos navegadores."""
from pathlib import Path

from subprocess import run

assets = Path(__file__).resolve().parents[1] / "assets"
for filename, size in (
    ("icon-180.png", 180),
    ("icon-192.png", 192),
    ("icon-512.png", 512),
    ("icon-maskable-512.png", 512),
):
    run(
        ["inkscape", str(assets / "icon.svg"), f"--export-width={size}",
         f"--export-height={size}", f"--export-filename={assets / filename}"],
        check=True,
    )
