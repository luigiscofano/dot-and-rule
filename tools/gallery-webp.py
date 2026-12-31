"""Converte uma captura PNG do navegador, preservando o original sem perdas."""

import json
import sys
from io import BytesIO

from PIL import Image


def main():
    image = Image.open(BytesIO(sys.stdin.buffer.read())).convert("RGB")
    image.save(sys.argv[1], format="WEBP", lossless=True, method=6)
    thumbnail = image.copy()
    thumbnail.thumbnail((480, 620), Image.Resampling.LANCZOS)
    thumbnail.save(sys.argv[2], format="WEBP", quality=80, method=6)
    print(json.dumps(dict(width=image.width, height=image.height)))


if __name__ == "__main__":
    main()
