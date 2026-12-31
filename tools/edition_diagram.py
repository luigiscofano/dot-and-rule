"""Diagramas editoriais dos exemplos canônicos: não são capturas da interface."""

from PIL import Image, ImageDraw, ImageFont
from edition_diagram_last import draw_games_21_29

PAPER, INK, FADE, RED, FINE, WASH = (
    "#FFFDF6",
    "#1D1E1A",
    "#655F55",
    "#A52F1B",
    "#C9C5BA",
    "#EFEDE4",
)
FONT = ImageFont.truetype("DejaVuSans.ttf", 21)
SMALL = ImageFont.truetype("DejaVuSans.ttf", 15)


def draw_practice(game, dest):
    id = game["id"]
    state = game["tutorial"]
    l = state["level"]
    b = state["board"]
    w = l["w"]
    h = l.get("h", w)
    pic = Image.new("RGB", (708, 400), PAPER)
    d = ImageDraw.Draw(pic)
    for after in (False, True):
        off = 32 + after * 354
        d.rectangle((off - 12, 12, off + 310, 388), outline=FINE, width=2)
        d.text((off, 25), "02" if after else "01", font=SMALL, fill=FADE)
        state = b if after else {"dots": [], "shapes": {}, "links": []}
        dots = state["dots"]
        shapes = state["shapes"]
        links = state["links"]
        if int(id) >= 21:
            draw_games_21_29(d, id, l, state, off)
        elif 11 <= int(id) <= 20:
            from edition_diagram_next import draw_games_11_20

            draw_games_11_20(d, id, l, state, off)
        elif id == "02":
            for j, marks in enumerate(l["v"]):
                grid(d, w, h, off + j * 151, 58, 28, marks, [])
            grid(d, w, h, off + 61, 198, 42, [], dots)
        elif id == "10":
            for j, marks in enumerate(l["prints"]):
                x = off + 28 + j % 2 * 147
                y = 60 + j // 2 * 158
                marks = list(marks)
                if after:
                    for _ in range((4 - j) % 4):
                        marks = [(i % w) * w + w - 1 - i // w for i in marks]
                grid(d, w, h, x, y, 37, marks, [])
                if after:
                    wrong = shapes[str(j)]
                    cx = x + (wrong % w) * 37
                    cy = y + (wrong // w) * 37
                    d.rectangle((cx + 3, cy + 3, cx + 34, cy + 34), outline=RED, width=3)
        elif id == "08":
            at = 0
            size = 59
            x = off + 25
            y = 75
            for row in range(w):
                for col in range(w - row):
                    x0 = x + (col + row / 2) * size
                    y0 = y + row * size
                    d.rectangle((x0, y0, x0 + size, y0 + size), outline=FINE, width=2)
                    point = (x0 + size / 2, y0 + size / 2)
                    m = l["givens"].get(str(at))
                    ink = INK
                    if m is None:
                        m = shapes.get(str(at))
                        ink = RED
                    if m is not None:
                        glyph(d, m, *point, ink)
                    at += 1
        elif id == "06":
            size = 80
            x = off + 28
            y = 92
            center = lambda i: (x + (i % w + 0.5) * size, y + (i // w + 0.5) * size)
            for a, c in l["channels"]:
                d.line((*center(a), *center(c)), fill=FINE, width=4)
            for a, c in enumerate(links):
                if c < 0:
                    continue
                u, v = center(a)
                xx, yy = center(c)
                dx = (xx - u) / size
                dy = (yy - v) / size
                d.line((u + dx * 14, v + dy * 14, xx - dx * 16, yy - dy * 16), fill=RED, width=4)
                tip = (xx - dx * 16, yy - dy * 16)
                mid = (xx - dx * 26, yy - dy * 26)
                d.polygon(
                    [tip, (mid[0] + dy * 6, mid[1] - dx * 6), (mid[0] - dy * 6, mid[1] + dx * 6)],
                    fill=RED,
                )
            for i in range(w * h):
                u, v = center(i)
                point = (u - 15, v - 15, u + 15, v + 15)
                root = i == l["root"]
                d.ellipse(point, fill=INK if root else PAPER, outline=INK, width=2)
                label = "0" if root else l["clues"].get(str(i))
                if label is not None:
                    d.text((u, v), str(label), font=SMALL, fill=PAPER if root else INK, anchor="mm")
        else:
            size = min(65, 242 // w, 285 // h)
            x = off + (312 - w * size) // 2
            y = 70 + (300 - h * size) // 2
            clue = l.get("c", {}) if id in ("03", "05", "07") else {}
            config = {} if not isinstance(clue, dict) else clue
            grid(d, w, h, x, y, size, l.get("g", []), dots if id != "05" else [], config)
            center = lambda i: (x + (i % w + 0.5) * size, y + (i // w + 0.5) * size)
            if id == "01":
                if l["axis"] != "v":
                    raise ValueError("Atualize a geometria se mudar a semente de Mirror Line.")
                cut = x + w * size / 2
                for dy in range(0, h * size, 13):
                    d.line((cut, y + dy, cut, y + min(dy + 8, h * size)), fill=RED, width=3)
            if id == "03":
                d.text(
                    (off + 155, y + h * size + 22),
                    f'{len(dots)} / {l["count"]}',
                    fill=FADE,
                    font=SMALL,
                    anchor="mm",
                )
            if id == "04":
                for j, n in enumerate(l["d"]):
                    d.text((x + (j + 1) * size, y - 12), str(n), font=SMALL, fill=INK, anchor="mm")
                for j, n in enumerate(l["count"]):
                    d.text(
                        (x - 14, y + (j + 0.5) * size), str(n), font=SMALL, fill=INK, anchor="mm"
                    )
                for j in l["blocks"]:
                    cx, cy = center(j)
                    for s in (-9, 0, 9):
                        d.line((cx - 10 + s, cy + 10, cx + 10 + s, cy - 10), fill=FADE, width=2)
            if id == "05":
                path = [l.get("start", 0), *dots]
                if len(path) > 1:
                    d.line([center(i) for i in path], fill=RED, width=4)
                a, c = center(path[0])
                d.ellipse((a - 9, c - 9, a + 9, c + 9), fill=PAPER, outline=RED, width=3)
                a, c = center(l.get("end", w * h - 1))
                d.rectangle((a - 9, c - 9, a + 9, c + 9), fill=INK)
            if id == "07":
                for j, s in shapes.items():
                    a, c = center(int(j))
                    if s:
                        d.line((a, c - 13, a, c + 13), fill=RED, width=4)
                    else:
                        d.line((a - 13, c, a + 13, c), fill=RED, width=4)
            if id == "09":
                for row, gaps in enumerate(l["c"]):
                    for j, n in enumerate(gaps):
                        if n is None:
                            continue
                        a, c = (
                            (x - 14, y + (j + 1) * size)
                            if not row
                            else (x + (j + 1) * size, y - 12)
                        )
                        d.text((a, c), str(n), font=SMALL, fill=INK, anchor="mm")
    pic.save(dest, optimize=True)


def grid(d, w, h, x, y, s, g, dots, clues=None):
    clues = clues or {}
    for i in range(w * h):
        a = x + i % w * s
        c = y + i // w * s
        d.rectangle(
            (a, c, a + s, c + s), outline=FINE, fill=WASH if str(i) in clues else None, width=2
        )
        if i in g or i in dots:
            glyph(d, 0, a + s / 2, c + s / 2, INK if i in g else RED)
        if str(i) in clues:
            d.text((a + s / 2, c + s / 2), str(clues[str(i)]), font=FONT, fill=INK, anchor="mm")
    d.rectangle((x, y, x + w * s, y + h * s), outline=INK, width=2)


def glyph(d, n, x, y, ink):
    if n == 0:
        d.ellipse((x - 7, y - 7, x + 7, y + 7), fill=ink)
    if n == 1:
        d.polygon([(x, y - 8), (x - 8, y + 7), (x + 8, y + 7)], outline=ink, width=2)
    if n == 2:
        d.rectangle((x - 7, y - 7, x + 7, y + 7), fill=ink)
