"""Monta a prévia offline sem embutir soluções nem contagem de busca."""
from pathlib import Path
import json
base = Path(__file__).parent
levels = json.loads((base/'tabuleiros.json').read_text())
for level in levels:
    level.pop('solution')
    level.pop('visits')
data = json.dumps(levels, ensure_ascii=False, separators=(',', ':'))
template = (base/'previa-modelo.html').read_text()
(base/'jogar.html').write_text(template.replace('/*TABULEIROS*/[]', data))
