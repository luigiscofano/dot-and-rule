"""Exporta o desenho SVG oficial nos tamanhos exigidos pelos navegadores."""

from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

assets = Path(__file__).resolve().parents[1] / "assets"
source = assets / "icon.svg"
for size in (180, 192, 512):
    run(
        [
            "inkscape",
            str(source),
            f"--export-width={size}",
            f"--export-height={size}",
            f"--export-filename={assets / f'icon-{size}.png'}",
        ],
        check=True,
    )

with TemporaryDirectory() as directory:
    # O navegador pode recortar o ícone em círculo: reduzimos só a marca,
    # para preservar o desenho aprovado nos demais ícones e a cor até as bordas.
    maskable = Path(directory) / "maskable.svg"
    svg = source.read_text(encoding="utf-8")
    start = svg.index("<g ")
    end = svg.index("</g>", start) + len("</g>")
    safe_mark = '<g transform="translate(256 256) scale(.88) translate(-256 -256)">'
    maskable.write_text(
        svg[:start] + safe_mark + svg[start:end] + "</g>" + svg[end:], encoding="utf-8"
    )
    run(
        [
            "inkscape",
            str(maskable),
            "--export-width=512",
            "--export-height=512",
            f"--export-filename={assets / 'icon-maskable-512.png'}",
        ],
        check=True,
    )
