#!/usr/bin/env python3
"""Verifica o acervo, os quatro destinos e as margens do texto dos PDFs."""
from pathlib import Path
from urllib.parse import unquote
import re
import json
import subprocess
import fitz

ROOT=Path(__file__).resolve().parents[1]
folder=ROOT/'docs'/'edition'
books=list((folder/'books').glob('*.pdf'))
manuals=list(folder.glob('[0-9][0-9]-*/manual.pdf'))
ids=set(json.loads(subprocess.check_output(
    ['node','--input-type=module','-e',
     'import {games} from "./src/app/session.mjs"; console.log(JSON.stringify(games.map(g=>g.id)))'],
    cwd=ROOT,text=True)))
# A ficha retirada permanece no acervo, mas não no catálogo.
archived={'14'}
assert ids.isdisjoint(archived)
assert {p.parent.name[:2] for p in manuals}==ids|archived and len(books)==6
for file in manuals+books:
    pdf=fitz.open(file)
    assert len(pdf[0].get_links())==len(pdf.get_toc())==4, file
    assert all(int(item['page'])>0 for item in pdf[0].get_links()), file
    assert len(pdf)>=5, file
    if file in manuals:
        assert len(pdf)>=17, file
        assert sum(len(page.get_images()) for page in pdf) >= 33, file
    for page in pdf:
        text=page.get_text()
        assert len(text)>65 and '\ufffd' not in text and 'Dot&Rule.' in text.replace(' ', ''),(file,page.number)
        assert abs(page.rect.width-595)<2 and abs(page.rect.height-842)<2,(file,page.number)
        for graphic in page.get_image_info():
            x,y,x1,y1=graphic['bbox']
            assert 35<x<x1<560 and 35<y<y1<799, (file,page.number,graphic['bbox'])
        for x,y,x1,y1,*_ in page.get_text('words'):
            assert 36<x<x1<559 and 10<y<y1<834, (file,page.number,(x,y,x1,y1))
front=list(ROOT.glob('README*.md'))
assert len(front)==4
for md in front:
    text=md.read_text()
    assert set(re.findall(r'<summary>(\d\d) · ',text))==ids, md
    for alt in front: assert alt.name in text, (md,alt)
for md in [*folder.rglob('README.md'),*front]:
    for item in re.findall(r'\]\(([^)]+)\)',md.read_text())+re.findall(r'(?:href|src)="([^"]+)"',md.read_text()):
        if item.startswith(('https://','http://','#')): continue
        file=unquote(item.split('#')[0])
        assert (md.parent/file).exists(), (md, file)
print(f'{len(manuals)} fichas, {len(books)} volumes, quatro destinos por PDF e links locais válidos.')
