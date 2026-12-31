"""Empacota apenas os arquivos públicos da aplicação, sem a referência com respostas."""

from pathlib import Path
import json
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / "offline-assets.js").read_text(encoding="utf-8")
settings = json.loads(re.search(r"self\.DOT_AND_RULE_ASSETS = (\{.*\});", source, re.S)[1])
paths = ["offline-assets.js"] + [item[2:] for item in settings["entries"] if item != "./"]
instructions = """Dot and Rule. — prévia local / local preview

PT: Extraia o ZIP e abra um terminal nesta pasta. Execute o comando abaixo.
No navegador, abra http://127.0.0.1:8765/. Não abra index.html por duplo clique.
EN: Extract the ZIP, open a terminal in this folder and run the command below.
Open http://127.0.0.1:8765/ in your browser. Do not double-click index.html.
ES: Extrae el ZIP, abre un terminal en la carpeta y ejecuta el comando.
En el navegador, abre http://127.0.0.1:8765/; no abras index.html directamente.
FR : Décompressez le ZIP, ouvrez un terminal dans le dossier et lancez la commande.
Ouvrez http://127.0.0.1:8765/ ; ne double-cliquez pas sur index.html.

python3 -m http.server 8765 --bind 127.0.0.1

Windows: py -m http.server 8765 --bind 127.0.0.1

Luigi Scofano de Araujo
"""
if len(sys.argv) != 2:
    raise SystemExit("Uso: python3 tools/build-preview.py arquivo.zip")
with ZipFile(sys.argv[1], "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
    for path, content in [(p, (ROOT / p).read_bytes()) for p in sorted(set(paths))] + [
        ("LEIA-ME.txt", instructions.encode())
    ]:
        # Metadados fixos tornam a prévia reproduzível para o mesmo commit.
        entry = ZipInfo("dot-and-rule/" + path, date_time=(2000, 1, 1, 0, 0, 0))
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, content, compress_type=ZIP_DEFLATED, compresslevel=9)
