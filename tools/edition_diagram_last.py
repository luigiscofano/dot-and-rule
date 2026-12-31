"""Desenha os modelos reais dos exemplos 21–29, sem simular capturas."""

from PIL import ImageFont

PAPER, INK, FADE, RED, FINE, WASH = (
    "#FFFDF6",
    "#1D1E1A",
    "#655F55",
    "#A52F1B",
    "#C9C5BA",
    "#EFEDE4",
)
SMALL = ImageFont.truetype("DejaVuSans.ttf", 15)


def draw_games_21_29(d, id, l, state, off):
    w, h = l["w"], l.get("h", l["w"])
    s = min(50, 218 // w, 242 // h)
    x, y = off + (312 - w * s) // 2, 76 + (256 - h * s) // 2
    shapes, dots = state["shapes"], state["dots"]

    def centre(i):
        return x + (i % w + 0.5) * s, y + (i // w + 0.5) * s

    def dot(a, b, fill=INK, empty=False, r=7):
        d.ellipse(
            (a - r, b - r, a + r, b + r), fill=PAPER if empty else fill, outline=fill, width=2
        )

    def label(a, b, content, ink=INK):
        d.text((a, b), str(content), font=SMALL, fill=ink, anchor="mm")

    def stroke(a, b, value, r=10, ink=RED):
        if value == 0:
            d.line((a, b - r, a, b + r), fill=ink, width=3)
        else:
            d.line((a - r, b, a + r, b), fill=ink, width=3)

    def clue(a, b, content, r=11):
        d.ellipse((a - r, b - r, a + r, b + r), fill=PAPER, outline=INK, width=1)
        label(a, b, content)

    def seg(a, b, ink=RED):
        d.line((*centre(a), *centre(b)), fill=ink, width=4)

    for i in range(w * h):
        a, b = centre(i)
        background = (
            WASH if str(i) in l.get("givens", {}) or (id == "27" and str(i) in l["c"]) else PAPER
        )
        d.rectangle(
            (a - s / 2, b - s / 2, a + s / 2, b + s / 2), fill=background, outline=FINE, width=2
        )
    d.rectangle((x, y, x + w * s, y + h * s), outline=INK, width=2)

    if id == "21":
        for i, n in enumerate(l["c"]):
            a, b = (x - 15, y + (i + 0.5) * s) if i < w else (x + (i % w + 0.5) * s, y - 15)
            label(a, b, n)
        for i in range(w * h):
            key = str(i)
            value = l["givens"].get(key, shapes.get(key))
            if value is not None:
                stroke(*centre(i), value, ink=INK if key in l["givens"] else RED)
    elif id == "22":
        for a, b in shapes.items():
            ax, ay = centre(int(a))
            bx, by = centre(b)
            p = s / 2 - 3
            d.rectangle(
                (min(ax, bx) - p, min(ay, by) - p, max(ax, bx) + p, max(ay, by) + p),
                fill="#F0DAD4",
                outline=RED,
                width=2,
            )
        for i in l["solid"]:
            dot(*centre(i))
        for i in l["hollow"]:
            dot(*centre(i), empty=True)
    elif id == "23":
        path = [l["start"], *dots]
        for a, b in zip(path, path[1:]):
            seg(a, b)
        for i in l["points"]:
            dot(*centre(i), fill=RED if i in dots else INK, empty=i == l["start"])
        # A lista canônica pode passar de uma linha sem comprimir os números.
        for j, n in enumerate(l["c"]):
            label(x + (j % 10) * 22 + 10, y - 24 + (j // 10) * 15, n, RED if j < len(dots) else INK)
    elif id == "24":
        for a, b in shapes.items():
            seg(int(a), b)
        for u, v in l["c"]:
            a, b = x + (u + 1) * s / 2, y + (v + 1) * s / 2
            d.polygon(
                [(a, b - 7), (a + 7, b), (a, b + 7), (a - 7, b)], fill=PAPER, outline=RED, width=2
            )
        for i in l["solid"]:
            dot(*centre(i))
        for i in l["hollow"]:
            dot(*centre(i), empty=True)
    elif id == "25":
        for i, v in shapes.items():
            a, b = centre(int(i))
            r = s / 2 - 2
            d.line((a - r, b - (1 - 2 * v) * r, a + r, b + (1 - 2 * v) * r), fill=RED, width=3)
        for i, n in l["c"].items():
            q = int(i)
            clue(x + (q % (w + 1)) * s, y + (q // (w + 1)) * s, n)
    elif id == "26":
        values = list(l["v"])
        for i, g in enumerate(l["g"]):
            if g < w:
                a, b = x + (g + 0.5) * s, y - 17
                arrow = "↓"
                cells = [r * w + g for r in range(w)]
            elif g < 2 * w:
                a, b = x - 17, y + (g - w + 0.5) * s
                arrow = "→"
                cells = [(g - w) * w + c for c in range(w)]
            else:
                start = g - 2 * w
                a, b = x + (start + 0.5) * s, y + w * s + 17
                arrow = "↗"
                cells = [(w - 1 - j) * w + start + j for j in range(w - start)]
            if i in dots:
                d.rectangle((a - 11, b - 11, a + 11, b + 11), fill=RED)
                for cell in cells:
                    values[cell] ^= 1
            label(a, b, arrow, PAPER if i in dots else INK)
        for i, v in enumerate(values):
            dot(*centre(i), empty=not v)
    elif id == "27":
        arrows = ("→", "↘", "↓", "↙", "←", "↖", "↑", "↗")
        for i, (k, v) in l["c"].items():
            label(*centre(int(i)), f"{arrows[k]}{v}")
        for i in dots:
            dot(*centre(i), fill=RED)
    elif id == "28":
        marked = set(l["g"]) | set(dots)
        for i, region in enumerate(l["z"]):
            a, b = centre(i)
            if i % w < w - 1:
                if region != l["z"][i + 1]:
                    d.line((a + s / 2, b - s / 2, a + s / 2, b + s / 2), fill=INK, width=3)
                elif i in marked and i + 1 in marked:
                    seg(i, i + 1)
            if i + w < len(l["z"]):
                if region != l["z"][i + w]:
                    d.line((a - s / 2, b + s / 2, a + s / 2, b + s / 2), fill=INK, width=3)
                elif i in marked and i + w in marked:
                    seg(i, i + w)
        for i in marked:
            dot(*centre(i), fill=INK if i in l["g"] else RED)
    elif id == "30":
        for c, quota in enumerate(l["quotas"]):
            clue(x + (c + 0.5) * s, y - 12, str(quota))
        for i in range(w * h):
            k = str(i)
            v = l["givens"].get(k, shapes.get(k))
            a, b = centre(i)
            ink = INK if k in l["givens"] else RED
            if v == 0:
                dot(a, b, fill=ink)
            if v == 1:
                r = min(s * 0.2, 8)
                d.line((a - r, b - r, a + r, b + r), fill=ink, width=2)
                d.line((a + r, b - r, a - r, b + r), fill=ink, width=2)
    elif id == "29":
        for i in range(w * h):
            k = str(i)
            v = l["givens"].get(k, shapes.get(k))
            if v is None:
                continue
            a, b = centre(i)
            ink = INK if k in l["givens"] else RED
            if v == 0:
                dot(a, b, fill=ink)
            else:
                d.polygon([(a, b - 8), (a - 8, b + 7), (a + 8, b + 7)], outline=ink, width=2)
        for i, n in l["q"].items():
            q = int(i)
            clue(x + (q % w + 1) * s, y + (q // w + 1) * s, ("", "●", "=", "△")[n])
    else:
        raise ValueError("Jogo não suportado por este renderizador: " + id)


def backbeat_plates(game, output):
    """Diagramas dos estados canônicos de campanha, prática e geração."""
    from PIL import Image, ImageDraw, ImageFont

    paper, ink, border, accent = "#FFFDF6", "#1D1E1A", "#C9C5BA", "#A52F1B"
    font = ImageFont.truetype("DejaVuSans.ttf", 17)

    def draw(level, shapes, focus, path):
        pic = Image.new("RGB", (345, 345), paper)
        d = ImageDraw.Draw(pic)
        w, h = level["w"], level["h"]
        size = min(300 // w, 250 // h)
        x, y = (345 - w * size) // 2, (345 - h * size) // 2 + 12
        for c, quota in enumerate(level["quotas"]):
            d.text((x + (c + 0.5) * size, y - 13), str(quota), font=font, fill=ink, anchor="mm")
        for i in range(w * h):
            c, r = i % w, i // w
            left, top = x + c * size, y + r * size
            u, v = left + size / 2, top + size / 2
            key = str(i)
            fixed = key in level["givens"]
            value = level["givens"].get(key, shapes.get(key))
            tone = ink if fixed else accent
            d.rectangle(
                (left, top, left + size, top + size),
                outline=border,
                fill="#EFEDE4" if fixed else paper,
            )
            if i in focus:
                d.rectangle(
                    (left + 3, top + 3, left + size - 3, top + size - 3), outline=accent, width=2
                )
            radius = max(size * 0.15, 3)
            if value == 0:
                d.ellipse((u - radius, v - radius, u + radius, v + radius), fill=tone)
            if value == 1:
                d.line((u - radius, v - radius, u + radius, v + radius), fill=tone, width=2)
                d.line((u + radius, v - radius, u - radius, v + radius), fill=tone, width=2)
        path.parent.mkdir(parents=True, exist_ok=True)
        pic.save(path)

    for index, frame in enumerate(game["tutorial"]["frames"]):
        draw(
            game["tutorial"]["level"], frame["shapes"], frame["focus"], output("30", "step", index)
        )
    for level in game["levels"]:
        if "markup" in level:
            draw(level["model"], {}, [], output("30", "level", level["number"]))
    for level in game["random"]:
        draw(level["model"], {}, [], output("30", "random", level["difficulty"]))
