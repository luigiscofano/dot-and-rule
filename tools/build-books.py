#!/usr/bin/env python3
"""Exporta os seis volumes gerais do acervo editorial."""
from importlib.machinery import SourceFileLoader
from types import ModuleType
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Flowable, Image, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
import json

edition = ModuleType('edition')
edition.__file__=str(Path(__file__).with_name('build-edition.py'))
SourceFileLoader('edition',edition.__file__).exec_module(edition)
DOC = edition.D / 'books'
BODY = ParagraphStyle('body',fontName='DRBody',fontSize=9,leading=13,spaceAfter=6,textColor=colors.HexColor(edition.SKIN[1]))
TITLE = ParagraphStyle('title',fontName='DRHead',fontSize=30,leading=35,spaceAfter=15,textColor=colors.HexColor(edition.SKIN[1]))
HEAD = ParagraphStyle('head',fontName='DRHead',fontSize=17,leading=21,spaceAfter=9,textColor=colors.HexColor(edition.SKIN[1]))
SMALL = ParagraphStyle('small',fontName='DRBody',fontSize=8,leading=11,spaceAfter=0,textColor=colors.HexColor(edition.SKIN[2]))
RED = colors.HexColor(edition.SKIN[3])
FINE = colors.HexColor(edition.SKIN[4])
TOKENS = [
 ('Paper / Papel / Papel / Papier','#FFFDF6','#24231F'),
 ('Ink / Tinta / Tinta / Encre','#1D1E1A','#FAF7ED'),
 ('Secondary / Secundário / Secundario / Secondaire','#655F55','#CBC5B9'),
 ('Accent / Destaque / Acento / Accent','#A52F1B','#FFAB91'),
 ('Grid / Grade / Cuadrícula / Grille','#C9C5BA','#615E56'),
 ('Support / Apoio / Apoyo / Support','#EFEDE4','#36352F'),
 ('Selection / Seleção / Selección / Sélection','#FBE7DC','#492E26'),
]
def p(text,style=BODY):
    return Paragraph(escape(text),style)

def color_ratio(background, foreground):
    def component(v): return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    def lum(hexcolor):
        return sum(f * component(int(hexcolor[i:i+2],16)/255) for f,i in zip((.2126,.7152,.0722),(1,3,5)))
    hi,lo=sorted((lum(background),lum(foreground)),reverse=True)
    return f'{(hi+.05)/(lo+.05):.2f}:1'

def table(rows, widths):
    rows=[[p(str(cell),SMALL) for cell in row] for row in rows]
    layout=Table(rows,colWidths=widths,repeatRows=1,hAlign='LEFT')
    layout.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor(edition.SKIN[-1])),
          ('LINEBELOW',(0,0),(-1,-1),.3,FINE),('VALIGN',(0,0),(-1,-1),'TOP'),('BOTTOMPADDING',(0,0),(-1,-1),6)]))
    return layout

class Target(Flowable):
    def __init__(self, key, label):
        super().__init__()
        self.key,self.label = key,label
    def draw(self):
        self.canv.bookmarkPage(self.key)
        self.canv.addOutlineEntry(self.label,self.key)

def practice(game):
    return edition.D / (game['id']+'-'+game['title'].lower().replace(' ','-')) / 'practice.png'

def add_collection(story,records,i,mode):
    s=edition.LABELS[i]
    for game in records:
        tr=game['translations'][i]
        headline=game['id']+' · '+game['title']
        if mode=='concept':
            story.append(KeepTogether([p(headline,HEAD),p(tr['skill']),p(tr['growth']),Spacer(1,6)]))
        elif mode=='games':
            photo=practice(game)
            kit=[p(headline,HEAD),p(tr['rule']),p(tr['symbols']),p(tr['controls']+' '+edition.TECH[i]),
                 p(tr['initial']),p(tr['error']),p(tr['advanced']),
                 Image(str(photo),width=290,height=290*edition.image_ratio(photo),hAlign='LEFT'),p(s[5]+' · '+s[6],SMALL)]
            story.append(KeepTogether(kit+[Spacer(1,16)]))
        else:
            label,rows=edition.facts(game,i)
            story.append(KeepTogether([p(headline,HEAD),p(tr['growth']),
                         table([('#',edition.size_label(i),label,'')]+rows,[45,85,143,183]),Spacer(1,11)]))

def book(key,spec,records):
    story = [Spacer(1,81),p(spec['titles'][0],TITLE)]
    story += [p(title,HEAD) for title in spec['titles'][1:]]
    story += [Spacer(1,17),p('Luigi Scofano de Araujo',BODY),p('Dot & Rule. · '+edition.VERSION,SMALL),Spacer(1,28),
              p('Contents / Sumário / Índice / Sommaire',HEAD)]
    story += [Paragraph(f'<link href="#lang{i}">{escape(row[0])}</link>',BODY) for i,row in enumerate(edition.LABELS)]
    for i,title in enumerate(spec['titles']):
        story += [PageBreak(),Target('lang'+str(i),edition.LABELS[i][0]),p(title,TITLE)]
        story += [p(paragraph[i]) for paragraph in spec['sections']]
        if key in ('concept','games','levels'): add_collection(story,records,i,key)
        if key=='brand':
            story += [Spacer(1,8),table([('Token','# Light','# Dark')]+TOKENS,[252,100,100]),Spacer(1,13)]
            bg=TOKENS[0]
            contrasts=[(role,color_ratio(bg[1],lo),color_ratio(bg[2],hi)) for role,lo,hi in TOKENS[1:4]]
            story += [table([('Contrast on paper / Contraste sobre papel','Light','Dark')]+contrasts,[252,100,100]),Spacer(1,18)]
            # Use casos reais para ver a separação entre tinta, pista e destaque.
            for game in (records[0],):
                path=practice(game);story += [p(game['title'],HEAD),Image(str(path),width=230,height=230*edition.image_ratio(path),hAlign='LEFT'),Spacer(1,12)]
        if key=='interface':
            for game in (records[0],records[5],records[28]):
                path=practice(game);story += [KeepTogether([p(game['title'],HEAD),p(game['translations'][i]['controls']), Image(str(path),width=271,height=271*edition.image_ratio(path),hAlign='LEFT'),Spacer(1,10)])]
        if key=='generation':
            for cmd in ['node tools/generator-audit.mjs --seeds=100','node tools/campaign-audit.mjs','node --test tests/*.test.mjs']:
                story += [p(cmd,SMALL),Spacer(1,4)]
            for j,k in ((0,'Position'),(5,'Lines'),(27,'Patterns')):
                game=records[j]; title=game['title']; tr=game['translations'][i]
                label,rows=edition.facts(game,i,True)
                story += [KeepTogether([p(title+' / '+tr['group'],HEAD),
                          table([('#',edition.size_label(i),label,'')]+rows,[70,90,155,141]),
                          Spacer(1,8),p(tr['advanced']),Spacer(1,10)])]
    def footer(canvas,doc):
        canvas.setStrokeColor(FINE);canvas.line(48,786,547,786);canvas.line(48,36,547,36)
        canvas.setFillColor(RED);canvas.setFont('DRBold',10);canvas.drawString(48,795,'Dot & Rule.')
        canvas.setFont('DRBody',8)
        canvas.drawString(48,23,edition.VERSION);canvas.drawRightString(547,23,str(doc.page))
    doc=SimpleDocTemplate(str(DOC/(key+'.pdf')),pagesize=A4,title=spec['titles'][0],author='Luigi Scofano de Araujo',
                          leftMargin=48,rightMargin=48,topMargin=71,bottomMargin=44,invariant=True)
    doc.build(story,onFirstPage=footer,onLaterPages=footer)

if __name__=='__main__':
    DOC.mkdir(exist_ok=True)
    specs=json.loads((edition.D/'books.json').read_text())
    records=edition.read_records()
    for key,spec in specs.items(): book(key,spec,records)
