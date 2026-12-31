"""Dez painéis que desenham o estado canônico do tutorial, não a campanha."""

from collections import Counter
from math import cos, pi, sin

from edition_diagram import FADE, FINE, FONT, INK, PAPER, RED, SMALL, WASH, glyph, grid


def label(draw, text, center, ink=INK, font=SMALL):
    draw.text(center, str(text), font=font, fill=ink, anchor="mm")


def circle(draw, center, radius, fill=PAPER, outline=INK):
    x, y = center
    draw.ellipse(
        (x - radius, y - radius, x + radius, y + radius), fill=fill, outline=outline, width=2
    )


def center_cell(origin, size, width, index):
    x, y = origin
    return x + (index % width + 0.5) * size, y + (index // width + 0.5) * size


def rotate_cell(index, width, angle=1):
    for _ in range(angle):
        index = (index % width) * width + width - 1 - index // width
    return index


def ring(draw, game_id, level, state, offset):
    width = level["w"]
    xy = [
        (offset + 155 + 105 * sin(i * 2 * pi / width), 205 - 105 * cos(i * 2 * pi / width))
        for i in range(width)
    ]
    if game_id == "12":
        receivers = Counter()
        for start in state["dots"]:
            for hop in (1, 2, 6):
                end = (start + hop) % 12
                receivers[end] += 1
                draw.line((*xy[start], *xy[end]), fill=FINE, width=2)
        for i, point in enumerate(xy):
            active = i in state["dots"]
            ink = PAPER if active else INK
            circle(draw, point, 21, RED if active else PAPER, RED if active else INK)
            target = level["c"].get(str(i))
            x, y = point
            label(draw, i or 12, (x, y if target is None else y - 7), ink)
            if target is not None:
                label(draw, f"{receivers[i]}/{target}", (x, y + 8), ink)
        label(draw, f'{len(state["dots"])}/4', (offset + 155, 205), RED, FONT)
    else:
        for origin, end in state["shapes"].items():
            start = int(origin)
            draw.line((*xy[start], *xy[end]), fill=RED, width=4)
        for value, point in zip(level["v"], xy):
            circle(draw, point, 19)
            label(draw, value, point, font=FONT)
        label(draw, "  ·  ".join(map(str, level["c"])), (offset + 155, 355), font=FONT)


def route(draw, game_id, level, state, offset):
    width = level["w"]
    size = min(62, 260 // width)
    origin = (offset + (312 - width * size) // 2, 203 - width * size // 2)
    center = lambda i: center_cell(origin, size, width, i)
    grid(draw, width, width, *origin, size, [], [])
    start, end = level.get("start", 0), level.get("end", width * width - 1)
    path = [start, *state["dots"]]
    if len(path) > 1:
        draw.line([center(i) for i in path], fill=RED, width=4)
    if game_id == "11":
        circle(draw, center(start), 8)
        circle(draw, center(end), 8, INK)
        for i in level["stars"]:
            x, y = center(i)
            draw.polygon([(x, y - 10), (x + 10, y), (x, y + 10), (x - 10, y)], fill=INK)
        for i in state["dots"]:
            if i not in level["stars"] and i != end:
                circle(draw, center(i), 4, RED, RED)
    else:
        for i, value in enumerate(level["v"]):
            circle(draw, center(i), 8, INK if value else PAPER)
        for i in (start, end):
            x, y = center(i)
            draw.rounded_rectangle((x - 17, y - 17, x + 17, y + 17), radius=4, outline=RED, width=2)


def quarter(draw, level, state, offset):
    width = level["w"]
    size = min(37, 126 // width)
    joint = 9
    span = 2 * width * size + joint
    x, y = offset + (312 - span) // 2, 202 - span // 2
    for piece, marks in enumerate(level["v"]):
        angle = state["shapes"].get(str(piece), 0)
        left = x + (piece % 2) * (width * size + joint)
        top = y + (piece // 2) * (width * size + joint)
        grid(draw, width, width, left, top, size, [rotate_cell(i, width, angle) for i in marks], [])
        label(
            draw,
            f"{angle*90}°",
            (left + width * size / 2, top + width * size + 23 if piece >= 2 else top - 31),
            RED if angle else FADE,
        )
    for axis, index, value in level["c"]:
        where = (index + 0.5) * size + joint * (index >= width)
        pos = (x + where, y - 11) if axis else (x - 13, y + where)
        label(draw, value, pos)


def overprint(draw, level, state, offset):
    width = level["w"]
    size = min(38, 127 // width)
    x = offset + (312 - width * size) // 2
    print_top, source_top = 48, 218
    grid(draw, width, width, x, print_top, size, [], [])
    occupied = set(state["dots"])
    printed = occupied | {rotate_cell(i, width) for i in occupied}
    for i in level["c"]:
        has_ink = i in printed
        circle(
            draw,
            center_cell((x, print_top), size, width, i),
            6,
            RED if has_ink else PAPER,
            RED if has_ink else INK,
        )
    grid(draw, width, width, x, source_top, size, [], occupied)
    for axis, totals in enumerate(level["v"]):
        for i, value in enumerate(totals):
            where = (i + 0.5) * size
            pos = (x + where, source_top - 12) if axis else (x - 14, source_top + where)
            label(draw, value, pos)


def fold(draw, level, state, offset):
    width = level["w"]
    half = width // 2
    size = min(40, 257 // width)
    x, y = offset + (312 - width * size) // 2, 65
    grid(draw, width, half, x, y, size, level["g"], state["dots"])
    axis = x + half * size
    for at in range(0, half * size, 11):
        draw.line((axis, y + at, axis, y + min(at + 6, half * size)), fill=RED, width=3)
    for row, clue in enumerate(level["c"]):
        label(draw, clue, (x + width * size + 13, y + (row + 0.5) * size))
    overlay = Counter(
        (i // width, i % width - half if i % width >= half else half - 1 - i % width)
        for i in [*level["g"], *state["dots"]]
    )
    small = min(40, 126 // half)
    ox, oy = offset + (312 - half * small) // 2, y + half * size + 33
    grid(draw, half, half, ox, oy, small, [], [])
    for (r, c), count in overlay.items():
        center = center_cell((ox, oy), small, half, r * half + c)
        if count == 2:
            circle(draw, center, 11, PAPER, RED)
        glyph(draw, 0, *center, RED)


def draw_games_11_20(draw, game_id, level, state, offset):
    """Renderiza um painel inicial ou resolvido no enquadramento editorial."""
    if game_id in ("12", "20"):
        ring(draw, game_id, level, state, offset)
    elif game_id in ("11", "18"):
        route(draw, game_id, level, state, offset)
    elif game_id == "14":
        quarter(draw, level, state, offset)
    elif game_id == "15":
        overprint(draw, level, state, offset)
    elif game_id == "16":
        fold(draw, level, state, offset)
    elif game_id in ("13", "17", "19"):
        width = level["w"]
        height = level.get("h", width)
        size = min(65, 242 // width, 277 // height)
        x, y = offset + (312 - width * size) // 2, 201 - height * size // 2
        givens = level["givens"] if game_id == "19" else {}
        config = level["c"] if game_id == "17" else givens
        grid(draw, width, height, x, y, size, [], state["dots"], config)
        center = lambda i: center_cell((x, y), size, width, i)
        if game_id == "13":
            for a, b in state["shapes"].items():
                draw.line((*center(int(a)), *center(b)), fill=RED, width=4)
            for i in range(width * height):
                glyph(draw, 0, *center(i), INK)
        elif game_id == "19":
            for i, value in state["shapes"].items():
                label(draw, value, center(int(i)), RED, FONT)
        if game_id in ("13", "19"):
            for row, col, value in level["c"]:
                point = (x + (col + 1) * size, y + (row + 1) * size)
                circle(draw, point, 11, WASH, FADE)
                label(draw, value, point)
    else:
        raise ValueError(f"ID fora da seção de diagramas 11–20: {game_id}")
