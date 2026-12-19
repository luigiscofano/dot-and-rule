"""Verifica as fases empacotadas, a solução única e as pistas fixas."""
from pathlib import Path
from collections import Counter
import json
from puzzles import solve

root = Path(__file__).parent
levels = json.loads((root/'tabuleiros.json').read_text())
assert Counter(p['game'] for p in levels) == dict.fromkeys(['hush-rail','latch-grid','soundings'],3)
for p in levels:
    solutions, visits = solve(p)
    assert solutions == [p['solution']], (p['game'],p['level'])
    assert p['visits'] == visits
    assert all((p['solution'][y] >> x) & 1 == v for y,x,v in p['fixed'])
    print(p['game'], p['level'], f'{p["size"]} × {p["size"]}', '1 solução')
for game in {p['game'] for p in levels}:
    visits = [p['visits'] for p in levels if p['game']==game]
    assert visits == sorted(set(visits))
