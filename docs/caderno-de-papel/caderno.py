"""Compõe um A4 vetorial, com solução imediatamente após cada tabuleiro."""
import json
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor,white,black
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

base = Path(__file__).parent
puzzles = json.loads((base/'tabuleiros.json').read_text())
titles = {'hush-rail':'Hush Rail','latch-grid':'Latch Grid','soundings':'Soundings'}
rules = {
 'hush-rail': ['Trace um único caminho de 1 até 4, passando por 2 e 3 nessa ordem.',
               'Use só as laterais; o caminho não pode se tocar por uma lateral fora da sequência.',
               'Os números de fora contam as casas visitadas; × é uma casa proibida.'],
 'latch-grid': ['Pinte casas para formar uma só região ligada por laterais, sem quadrado 2 × 2 cheio.',
                'Em cada linha, a pista esquerda tem total pintado / número de blocos separados.',
                'Em cada coluna, a pista de cima indica só o total; ● = pintada e × = branca.'],
 'soundings': ['Pinte casas até cumprir os totais indicados à esquerda e acima do tabuleiro.',
               'O número dentro de uma casa conta ela própria e as casas pintadas visíveis',
               'em linha reta nos quatro sentidos; o primeiro branco bloqueia a visão.',
               'A casa numerada e o ● já estão pintados; × fica branco.']
}
logic = {
 'hush-rail':'Elimine uma hipótese se criar um beco fora de 1 e 4, um ciclo isolado ou um atalho entre dois trechos.',
 'latch-grid':'Combine o total e o número de blocos para cortar arranjos; descarte os que fecham 2 × 2 ou isolam um trecho.',
 'soundings':'Conte primeiro a casa numerada, depois trate cada direção como um feixe interrompido pelo primeiro branco.'
}
fonts='/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('D',fonts+'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DS',fonts+'DejaVuSerif.ttf'))
W,H=A4
muted=HexColor('#454840'); outline=HexColor('#66675e'); ink=HexColor('#242823'); mutedFill=HexColor('#c4cbc1')
c=Canvas(str(base/'Dot-and-Rule-Caderno-de-Papel.pdf'),pagesize=A4,invariant=1)
c.setTitle('Dot and Rule. | Caderno de papel')
c.setAuthor('Dot and Rule.')
for i,p in enumerate(puzzles):
    name=titles[p['game']]; phase=p['level']
    for answer in (False,True):
        c.bookmarkPage(f'{i}-{int(answer)}')
        if not answer:
            c.addOutlineEntry(f'{name} · {phase}',f'{i}-0')
        c.setFillColor(ink); c.setFont('D',11); c.drawString(57,785,'DOT AND RULE.  /  CADERNO DE PAPEL')
        c.setFont('DS',34); c.drawString(55,725,name)
        c.setFont('D',12); c.drawString(57,697,f'FASE {phase:02d}  /  '+('GABARITO' if answer else 'TABULEIRO'))
        c.setStrokeColor(outline); c.line(57,679,W-57,679)
        c.setFont('D',11); c.setFillColor(muted)
        for j,line in enumerate(rules[p['game']]):
            c.drawString(57,653-j*19,line)
        n=p['size']; cell=min(58,348/n); span=n*cell; left=(W-span)/2+14; top=540
        fixed={(y,x):v for y,x,v in p['fixed']}
        printed={tuple(v):str(j+1) for j,v in enumerate(p.get('stations',[]))}
        printed.update({(y,x):str(v) for y,x,v in p.get('docks',[])})
        c.setFont('D',12)
        for x,num in enumerate(p['columns']): c.drawCentredString(left+(x+.5)*cell,top+13,str(num))
        for y,num in enumerate(p['rows']):
            clue=f'{num} / {p["runs"][y]}' if 'runs' in p else str(num)
            c.drawRightString(left-13,top-(y+.5)*cell-4,clue)
        for y in range(n):
            for x in range(n):
                xy=(y,x); px=left+x*cell; py=top-(y+1)*cell
                dark=answer and bool(p['solution'][y]>>x&1)
                c.setFillColor(mutedFill if dark or xy in printed else white); c.setStrokeColor(outline); c.setLineWidth(.7)
                c.rect(px,py,cell,cell,fill=1)
                marker=printed.get(xy,'●' if fixed.get(xy)==1 else '×' if fixed.get(xy)==0 else '')
                if marker:
                    c.setFillColor(ink); c.setFont('D',15)
                    c.drawCentredString(px+cell/2,py+cell/2-5,marker)
        c.setStrokeColor(ink); c.setLineWidth(1.4); c.rect(left,top-span,span,span)
        c.setFillColor(ink); c.setFont('D',10)
        if answer:
            line=logic[p['game']]
            words=line.split(); ll=''
            for w in words:
                if pdfmetrics.stringWidth(ll+' '+w,'D',10)>W-114:
                    break
                ll=(ll+' '+w).lstrip()
            c.drawString(57,top-span-38,ll); c.drawString(57,top-span-55,line[len(ll):].strip())
        else:
            c.drawString(57,top-span-38,'Uma única solução. O gabarito está na página seguinte.')
        c.setFont('D',9); c.setFillColor(muted)
        dest=f'{i}-{int(not answer)}'; foot='Voltar ao tabuleiro' if answer else 'Ir ao gabarito'
        c.drawString(57,45,foot); c.linkRect('',dest,(54,39,161,57),relative=0,thickness=0)
        c.drawRightString(W-57,45,f'{i*2+1+answer:02d} / {len(puzzles)*2:02d}')
        c.showPage()
c.save()
