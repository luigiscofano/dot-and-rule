import { printCrown, printSilk } from './new-game-boards.mjs';
import { trackDots, trackCells } from '../logic/pattern-grids.mjs';
import { tandemPairs } from './session.mjs';

// Desenhos vetoriais dos exemplos didáticos aprovados. O viewBox reserva margem
// para pistas externas e realces; as peças usam as mesmas coordenadas do motor.
export function quickRulePlate(id, example, kind, lang) {
  if (id === '31' || id === '32') {
    const l = example.level,
      focus = kind === 'good' ? example.focus : example.badFocus;
    const svg = (id === '31' ? printCrown : printSilk)(l, example[kind].board.shapes)
      .replace('<svg ', '<svg class="quick-rule-plate" ')
      .replaceAll('#111', 'var(--ink)')
      .replaceAll('white', 'var(--paper)')
      .replaceAll('#fff', 'var(--paper)');
    // Mesmo espaço interno dos desenhos de impressão: o realce nunca
    // intercepta as pistas externas, nem ultrapassa a casa ou o anel.
    const color = kind === 'good' ? 'var(--rule-positive)' : 'var(--red)';
    const border = `class="quick-change" fill="none" stroke="${color}" stroke-width="1.8"`;
    const marks = focus
      .map((i) => {
        if (id === '31') {
          const angle = (i * 2 * Math.PI) / l.size,
            rad = Math.min(15, 110 / l.size) - 2;
          return `<circle ${border} cx="${100 + 64 * Math.sin(angle)}" cy="${100 - 64 * Math.cos(angle)}" r="${rad}"/>`;
        }
        return `<rect ${border} x="${((i % l.w) + 1) * 32 + 2.5}" y="${(Math.floor(i / l.w) + 1) * 32 + 2.5}" width="27" height="27" rx="2"/>`;
      })
      .join('');
    return svg.replace('</svg>', marks + '</svg>');
  }
  const ink = 'var(--ink)',
    red = 'var(--red)',
    blue = 'var(--rule-link)',
    teal = 'var(--rule-positive)',
    paper = 'var(--paper)',
    faint = 'var(--fine)',
    shade = 'var(--wash)';
  const p = [];
  const add = (s) => p.push(s);
  const esc = (s) =>
    String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const txt = (x, y, s, size = 15, color = ink, weight = 400, anchor = 'start', family = 'Arial') =>
    add(
      `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`
    );
  const line = (x, y, X, Y, color = ink, width = 2, dash = '') =>
    add(
      `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`
    );
  const rect = (x, y, w, h, fill = 'none', stroke = 'none', width = 1, r = 0, cls = '') =>
    add(
      `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
    );
  const circ = (x, y, r, fill = ink, stroke = 'none', width = 1, cls = '') =>
    add(
      `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
    );
  const triangle = (x, y, r) =>
    add(
      `<path d="M${x} ${y - r} L${x - r} ${y + r * 0.8} L${x + r} ${y + r * 0.8} Z" fill="${ink}"/>`
    );
  const sym = (x, y, v, r) =>
    v === 0
      ? circ(x, y, r)
      : v === 1
        ? triangle(x, y, r)
        : rect(x - r, y - r, r * 2, r * 2, 'none', ink, 2.4);
  const mark = (x, y, w, h, c) => {
    rect(x + 3, y + 3, w - 6, h - 6, 'none', c, 2, 3, 'quick-change');
  };
  const arrow = (x, y, X, Y, c = blue, width = 3, head = 0.42, wing = 6) => {
    line(x, y, X, Y, c, width);
    let dx = X - x,
      dy = Y - y,
      L = Math.hypot(dx, dy),
      cx = x + dx * head,
      cy = y + dy * head;
    dx /= L;
    dy /= L;
    line(cx - dx * 7 + dy * wing, cy - dy * 7 - dx * wing, cx, cy, c, width);
    line(cx - dx * 7 - dy * wing, cy - dy * 7 + dx * wing, cx, cy, c, width);
  };
  // Setas desenhadas como vetores, inclusive diagonais; não dependem dos glifos
  // disponíveis no aparelho e permanecem legíveis nos cartões pequenos.
  const direction = (x, y, d, color, size = 7) => {
    const angle = (d * Math.PI) / 4,
      dx = Math.cos(angle),
      dy = Math.sin(angle);
    const X = x + dx * size,
      Y = y + dy * size;
    line(x - dx * size, y - dy * size, X, Y, color, 1.7);
    line(
      X - dx * size * 0.72 + dy * size * 0.55,
      Y - dy * size * 0.72 - dx * size * 0.55,
      X,
      Y,
      color,
      1.7
    );
    line(
      X - dx * size * 0.72 - dy * size * 0.55,
      Y - dy * size * 0.72 + dx * size * 0.55,
      X,
      Y,
      color,
      1.7
    );
  };
  function board(id, ex, s, kind, boxX, boxY, focus) {
    const l = ex.level,
      b = s.board,
      w = l.w,
      h = l.h ?? w,
      c = kind === 'good' ? teal : red;
    let maxW = 184,
      maxH = 174;
    let gx = boxX + (260 - maxW) / 2,
      gy = boxY + 5;
    // Os exemplos mínimos aprovados isolam uma única condição das regras.
    if (id === '13' || id === '22') {
      const cell = 50,
        ww = w * cell,
        hh = h * cell;
      gx = boxX + (260 - ww) / 2;
      gy = boxY + 52;
      const pt = (i) => [gx + ((i % w) + 0.5) * cell, gy + (Math.floor(i / w) + 0.5) * cell];
      const used = new Set();
      for (let i = 0; i < w * h; i++) {
        let [x, y] = pt(i);
        rect(x - cell / 2, y - cell / 2, cell, cell, paper, faint, 0.8);
      }
      if (id === '13') {
        rect(
          gx + cell + 2,
          gy + 2,
          2 * cell - 4,
          2 * cell - 4,
          kind === 'good' ? 'var(--rule-good-wash)' : 'var(--rule-bad-wash)',
          c,
          2,
          4,
          'quick-change'
        );
        line(gx + 2 * cell, gy, gx + 2 * cell, gy + hh, faint, 0.8);
        line(gx, gy + cell, gx + ww, gy + cell, faint, 0.8);
        const inside = (i) => i % w === 1 || i % w === 2;
        for (const [a, v] of Object.entries(b.shapes))
          line(...pt(+a), ...pt(v), inside(+a) && inside(v) ? c : blue, 4);
        for (let i = 0; i < w * h; i++) circ(...pt(i), 6.5);
        rect(gx, gy, ww, hh, 'none', ink, 1.6);
        circ(gx + 2 * cell, gy + cell, 10, paper, ink, 1.4);
        txt(gx + 2 * cell, gy + cell + 5, 1, 14, ink, 700, 'middle');
        return;
      }
      for (const [a, v] of Object.entries(b.shapes)) {
        const ax = +a % w,
          ay = Math.floor(+a / w),
          bx = v % w,
          by = Math.floor(v / w),
          x1 = Math.min(ax, bx),
          y1 = Math.min(ay, by),
          wide = Math.abs(ax - bx) + 1,
          high = Math.abs(ay - by) + 1;
        for (let r = y1; r < y1 + high; r++)
          for (let j = x1; j < x1 + wide; j++) used.add(r * w + j);
        rect(
          gx + x1 * cell + 3,
          gy + y1 * cell + 3,
          wide * cell - 6,
          high * cell - 6,
          'var(--rule-link-wash)',
          blue,
          2.5,
          4,
          kind === 'good' ? 'quick-change' : ''
        );
        for (let j = 1; j < wide; j++)
          line(
            gx + (x1 + j) * cell,
            gy + y1 * cell + 6,
            gx + (x1 + j) * cell,
            gy + (y1 + high) * cell - 6,
            faint,
            0.8
          );
        for (let j = 1; j < high; j++)
          line(
            gx + x1 * cell + 6,
            gy + (y1 + j) * cell,
            gx + (x1 + wide) * cell - 6,
            gy + (y1 + j) * cell,
            faint,
            0.8
          );
      }
      if (kind === 'bad')
        for (let i = 0; i < w * h; i++)
          if (!used.has(i)) {
            let [x, y] = pt(i);
            rect(
              x - cell / 2 + 3,
              y - cell / 2 + 3,
              cell - 6,
              cell - 6,
              'var(--rule-bad-wash)',
              red,
              2,
              4,
              'quick-change'
            );
            for (let q = -15; q <= 15; q += 8)
              line(
                x - 14 + Math.max(0, q),
                y + 14 - Math.max(0, -q),
                x + 14 + Math.min(0, q),
                y - 14 + Math.max(0, q),
                red,
                0.7
              );
            txt(x, y + 5, '×', 17, red, 700, 'middle');
          }
      for (const i of l.solid) circ(...pt(i), 8);
      for (const i of l.hollow) circ(...pt(i), 8, paper, ink, 2);
      rect(gx, gy, ww, hh, 'none', ink, 1.6);
      return;
    }
    if (id === '20') {
      let cx = boxX + 130,
        cy = boxY + 86,
        r = 70;
      circ(cx, cy, r, 'none', faint, 1.5);
      const at = (i) => [
        cx + r * Math.sin((i * 2 * Math.PI) / w),
        cy - r * Math.cos((i * 2 * Math.PI) / w)
      ];
      for (const [a, v] of Object.entries(b.shapes)) {
        let [x, y] = at(+a),
          [X, Y] = at(v);
        line(x, y, X, Y, blue, 3);
      }
      l.v.forEach((v, i) => {
        let [x, y] = at(i);
        circ(
          x,
          y,
          13,
          paper,
          focus.includes(i) ? c : ink,
          1.5,
          focus.includes(i) ? 'quick-change' : ''
        );
        txt(x, y + 5, v, 15, ink, 700, 'middle');
      });
      l.c.forEach((v, i) => {
        const x = cx + (i - (l.c.length - 1) / 2) * 34;
        rect(x - 13, boxY + 169, 26, 22, shade, faint, 1, 5);
        txt(x, boxY + 185, v, 14, ink, 700, 'middle');
      });
      return;
    }
    if (id === '06') {
      const sz = 58,
        pt = (i) => [
          boxX + 130 + ((i % w) - (w - 1) / 2) * sz,
          boxY + 90 + (Math.floor(i / w) - (h - 1) / 2) * sz
        ];
      l.channels
        .filter(([a, v]) => b.links[a] !== v && b.links[v] !== a)
        .forEach(([a, v]) => {
          let [x, y] = pt(a),
            [X, Y] = pt(v);
          line(x, y, X, Y, 'var(--structure)', 4);
        });
      b.links.forEach((v, i) => {
        if (v < 0) return;
        let [x, y] = pt(i),
          [X, Y] = pt(v);
        let dx = X - x,
          dy = Y - y,
          L = Math.hypot(dx, dy);
        let both = b.links[v] === i,
          n = both ? 5.5 : 0;
        arrow(
          x + (dy / L) * n,
          y - (dx / L) * n,
          X + (dy / L) * n,
          Y - (dx / L) * n,
          kind === 'bad' && both ? red : blue,
          3.5,
          0.65,
          both ? 4 : 6
        );
      });
      b.links.forEach((_, i) => {
        let [x, y] = pt(i);
        circ(
          x,
          y,
          14,
          i === l.root ? ink : paper,
          focus.includes(i) ? c : ink,
          focus.includes(i) ? 2 : 1.5,
          focus.includes(i) ? 'quick-change' : ''
        );
        txt(
          x,
          y + 5,
          i === l.root ? '0' : (l.clues[i] ?? '·'),
          14,
          i === l.root ? paper : ink,
          600,
          'middle'
        );
      });
      return;
    }
    if (id === '08') {
      let cell = 37,
        y = boxY + 31,
        i = 0;
      add('<g class="quick-cycle">');
      [0, 1, 2, 0].forEach((v, i) => {
        sym(boxX + 77 + i * 35, boxY + 14, v, 6);
        if (i < 3) txt(boxX + 94 + i * 35, boxY + 18, '→', 15, ink, 600, 'middle');
      });
      add('</g>');
      for (let r = 0; r < w; r++) {
        for (let j = 0; j < w - r; j++) {
          let x = boxX + 130 - ((w - r) * cell) / 2 + j * cell;
          rect(x, y, cell, cell, Object.hasOwn(l.givens, i) ? shade : paper, faint, 1, 2);
          if (focus.includes(i)) mark(x, y, cell, cell, c);
          sym(x + cell / 2, y + cell / 2, l.givens[i] ?? b.shapes[i], 8);
          i++;
        }
        y += cell;
      }
      return;
    }
    let cs = Math.min(maxW / w, maxH / h);
    if (['25', '26', '21', '03', '27'].includes(id)) cs -= 4;
    let ww = w * cs,
      hh = h * cs;
    gx = boxX + (260 - ww) / 2;
    gy = boxY + 10 + (174 - hh) / 2 + (id === '30' ? 12 : 3);
    const pt = (i) => [gx + ((i % w) + 0.5) * cs, gy + (Math.floor(i / w) + 0.5) * cs];
    let fixed = (i) =>
      id === '01'
        ? l.g.includes(i)
        : id === '28'
          ? l.g.includes(i)
          : id === '03' || id === '27'
            ? Object.hasOwn(l.c, i)
            : Object.hasOwn(l.givens ?? {}, i);
    for (let i = 0; i < w * h; i++) {
      let [x, y] = pt(i);
      rect(x - cs / 2, y - cs / 2, cs, cs, fixed(i) ? shade : paper, faint, 0.8);
    }
    if (id === '26') focus = (ex.tracks ?? []).flatMap((i) => trackCells(w, l.g[i]));
    if (['25', '13', '29', '26'].includes(id))
      for (const i of focus) {
        if (i >= w * h) continue;
        let [x, y] = pt(i);
        mark(x - cs / 2, y - cs / 2, cs, cs, c);
      }
    rect(gx, gy, ww, hh, 'none', ink, 1.6);
    if (id === '01') {
      l.g.forEach((i) => circ(...pt(i), cs * 0.17));
      b.dots.forEach((i) => circ(...pt(i), cs * 0.17, red));
      if (l.axis === 'v') line(gx + ww / 2, gy, gx + ww / 2, gy + hh, red, 3);
      else if (l.axis === 'h') line(gx, gy + hh / 2, gx + ww, gy + hh / 2, red, 3);
    }
    if (id === '03' || id === '27') {
      for (const [k, v] of Object.entries(l.c)) {
        let [x, y] = pt(+k);
        if (id === '03') txt(x, y + 5, v, cs * 0.32, ink, 600, 'middle');
        else {
          direction(x - cs * 0.16, y, v[0], ink, cs * 0.13);
          txt(x + cs * 0.18, y + 5, v[1], cs * 0.31, ink, 600, 'middle');
        }
      }
      b.dots.forEach((i) => circ(...pt(i), cs * 0.18, red));
      txt(
        boxX + 130,
        gy + hh + 18,
        ({ en: 'Dots', 'pt-BR': 'Pontos', es: 'Puntos', fr: 'Points' }[lang] ?? 'Dots') +
          ': ' +
          b.dots.length +
          ' / ' +
          l.count,
        13,
        ink,
        500,
        'middle'
      );
    }
    if (id === '28') {
      for (let i = 0; i < w * h; i++) {
        let [x, y] = pt(i);
        if (i % w < w - 1 && l.z[i] !== l.z[i + 1])
          line(x + cs / 2, y - cs / 2, x + cs / 2, y + cs / 2, ink, 2.8);
        if (i + w < w * h && l.z[i] !== l.z[i + w])
          line(x - cs / 2, y + cs / 2, x + cs / 2, y + cs / 2, ink, 2.8);
      }
      const dots = new Set([...l.g, ...b.dots]);
      tandemPairs(l, b.dots).forEach(([a, v]) => line(...pt(a), ...pt(v), red, 5));
      dots.forEach((i) => circ(...pt(i), cs * 0.16, ink));
    }
    if (id === '24') {
      for (const [a, v] of Object.entries(b.shapes)) {
        let [x, y] = pt(+a),
          [X, Y] = pt(v);
        line(x, y, X, Y, blue, 3.4);
      }
      l.solid.forEach((i) => circ(...pt(i), cs * 0.13));
      (l.hollow ?? []).forEach((i) => circ(...pt(i), cs * 0.13, paper, ink, 2));
      l.c.forEach(([j, r]) => {
        let x = gx + (j * cs) / 2 + cs / 2,
          y = gy + (r * cs) / 2 + cs / 2;
        add(
          `<path d="M${x} ${y - 7} L${x - 7} ${y} L${x} ${y + 7} L${x + 7} ${y}Z" fill="none" stroke="${paper}" stroke-width="4"/><path d="M${x} ${y - 7} L${x - 7} ${y} L${x} ${y + 7} L${x + 7} ${y}Z" fill="none" stroke="${ink}" stroke-width="1.8"/>`
        );
      });
    }
    if (id === '07' || id === '21') {
      for (let i = 0; i < w * h; i++) {
        let [x, y] = pt(i);
        if (id === '07' && Object.hasOwn(l.c, i)) {
          txt(x, y + 6, l.c[i], 17, ink, 600, 'middle');
          continue;
        }
        let v = l.givens?.[i] ?? b.shapes[i];
        if (v === undefined) continue;
        let vertical = id === '07' ? v === 1 : v === 0;
        line(
          x - (vertical ? 0 : cs * 0.31),
          y - (vertical ? cs * 0.31 : 0),
          x + (vertical ? 0 : cs * 0.31),
          y + (vertical ? cs * 0.31 : 0),
          ink,
          4.3
        );
      }
      if (id === '21')
        l.c.forEach((n, i) =>
          i < w
            ? txt(gx - 9, gy + (i + 0.5) * cs + 5, n, 13, ink, 600, 'middle')
            : txt(gx + (i - w + 0.5) * cs, gy - 6, n, 13, ink, 600, 'middle')
        );
    }
    if (id === '25') {
      for (let i = 0; i < w * w; i++) {
        let [x, y] = pt(i),
          v = b.shapes[i];
        if (v !== undefined)
          line(
            x - cs / 2,
            y + (v ? cs / 2 : -cs / 2),
            x + cs / 2,
            y + (v ? -cs / 2 : cs / 2),
            ink,
            2.5
          );
      }
      for (const [i, v] of Object.entries(l.c)) {
        let x = gx + (i % (w + 1)) * cs,
          y = gy + Math.floor(i / (w + 1)) * cs;
        circ(x, y, 9, paper, ink, 1);
        txt(x, y + 4, v, 11, ink, 600, 'middle');
      }
    }
    if (id === '26') {
      const values = trackDots(l, b.dots);
      values.forEach((v, i) => circ(...pt(i), cs * 0.18, v ? ink : paper, ink, 1.5));
      l.g.forEach((d, i) => {
        let loc = d % w,
          dir = d < w ? 2 : d < 2 * w ? 0 : 7,
          x = d < w ? gx + (loc + 0.5) * cs : d < 2 * w ? gx - 13 : gx + (loc + 0.5) * cs,
          y = d < w ? gy - 13 : d < 2 * w ? gy + (loc + 0.5) * cs : gy + hh + 13;
        circ(x, y, 11, b.dots.includes(i) ? ink : paper, ink, 1);
        direction(x, y, dir, b.dots.includes(i) ? paper : ink, 6);
      });
    }
    if (id === '29') {
      for (let i = 0; i < w * h; i++) sym(...pt(i), l.givens[i] ?? b.shapes[i], cs * 0.16);
      Object.entries(l.q).forEach(([i, n]) => {
        let x = gx + ((+i % w) + 1) * cs,
          y = gy + (Math.floor(+i / w) + 1) * cs;
        circ(x, y, 9, paper, ink, 1);
        txt(x, y + 4, ['', '●', '=', '△'][n], 11, ink, 700, 'middle');
      });
    }
    if (id === '30') {
      for (let i = 0; i < w * h; i++) {
        let v = l.givens[i] ?? b.shapes[i];
        if (v === 0) circ(...pt(i), cs * 0.17);
        else if (v === 1) txt(pt(i)[0], pt(i)[1] + 5, '×', 18, 'var(--fade)', 700, 'middle');
      }
      l.quotas.forEach((n, i) => txt(gx + (i + 0.5) * cs, gy - 8, n, 12, ink, 600, 'middle'));
      for (let r = 0; r < h; r++) {
        let count = 0;
        for (let j = 0; j < w; j++) if ((l.givens[r * w + j] ?? b.shapes[r * w + j]) === 0) count++;
        txt(gx + ww + 8, gy + (r + 0.5) * cs + 4, count + '/3', 11, ink, 600);
      }
    }
    if (!['25', '29', '26'].includes(id))
      for (let i of focus) {
        if (i >= w * h) continue;
        let [x, y] = pt(i);
        mark(x - cs / 2, y - cs / 2, cs, cs, c);
      }
  }
  board(
    id,
    example,
    kind === 'good' ? example.good : example.bad,
    kind,
    0,
    0,
    kind === 'good' ? example.focus : example.badFocus
  );
  const view =
    {
      '13': '18 40 224 124',
      '22': '44 40 172 124',
      '06': '47 8 166 164',
      '08': '47 0 166 186',
      '20': '40 -3 180 201',
      '30': '28 25 226 150'
    }[id] ?? '18 -2 224 214';
  return (
    '<svg class="quick-rule-plate" aria-hidden="true" focusable="false" viewBox="' +
    view +
    '">' +
    p.join('') +
    '</svg>'
  );
}
