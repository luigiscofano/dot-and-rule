// Modelo e operações compartilhadas pelo motor.

export const trailIds = ['05', '11', '18'];
export const row = (index, width) => Math.floor(index / width),
  col = (index, width) => index % width;
export function around(index, width, height, s = 1) {
  const x = col(index, width),
    y = row(index, width);
  return [
    y >= s ? index - s * width : -1,
    x + s < width ? index + s : -1,
    y + s < height ? index + s * width : -1,
    x >= s ? index - s : -1
  ].filter((count) => count >= 0);
}
export function trailNext(id, level, path) {
  const { w: width, h: height = width } = level,
    tail = path.at(-1),
    previous = path.at(-2),
    end = level.end ?? width * height - 1;
  if (tail === end) return [];
  const step = id === '11' ? 1 + ((path.length - 1) % 2) : 1;
  const blocked = new Set(path);
  if (id === '11')
    for (let k = 2; k < path.length; k += 2) blocked.add((path[k] + path[k - 1]) / 2);
  return around(tail, width, height, step).filter((index) => {
    if (blocked.has(index) || (id === '05' && Object.hasOwn(level.c, index))) return false;
    if (id === '11' && step === 2) {
      const mid = (tail + index) / 2;
      if (blocked.has(mid) || mid === end || level.stars.includes(mid)) return false;
    }
    if (previous === undefined || id === '05') return true;
    const vertical = col(previous, width) === col(tail, width),
      nextVertical = col(index, width) === col(tail, width);
    if (id === '18' && level.v[previous] === level.v[tail]) return index - tail === tail - previous;
    return vertical !== nextVertical;
  });
}

function beaconFeasible(level, path, final) {
  const { w: width, h: height } = level,
    end = width * height - 1,
    visits = new Set(path);
  visits.add(end); // A chegada contribui mesmo antes de ser alcançada.
  for (const [index, count] of Object.entries(level.c)) {
    const neighbors = around(+index, width, height);
    const hit = neighbors.filter((otherIndex) => visits.has(otherIndex)).length;
    const possible = neighbors.filter((otherIndex) => !Object.hasOwn(level.c, otherIndex)).length;
    if (hit > count || possible < count || (final && hit !== count)) return false;
  }
  return true;
}

export function solveTrail(id, level, played = [], { limit = 2, budget = 240000 } = {}) {
  const path = [level.start ?? 0],
    solutions = [],
    end = level.end ?? level.w * (level.h ?? level.w) - 1;
  let nodes = 0,
    cut = false;
  function allowed() {
    return id !== '05' || beaconFeasible(level, path, path.at(-1) === end);
  }
  function result() {
    return { solutions, nodes, exhaustive: !cut && solutions.length < limit };
  }
  for (const index of played) {
    if (!trailNext(id, level, path).includes(index)) return result();
    path.push(index);
    if (!allowed()) return result();
  }
  function visit() {
    if (cut || solutions.length >= limit) return;
    if (++nodes > budget) {
      cut = true;
      return;
    }
    if (!allowed()) return;
    if (path.at(-1) === end) {
      if (id !== '11' || level.stars.every((s) => path.includes(s))) solutions.push([...path]);
      return;
    }
    for (const otherIndex of trailNext(id, level, path)) {
      path.push(otherIndex);
      visit();
      path.pop();
    }
  }
  visit();
  return result();
}

export function trailHint(id, level, dots) {
  const path = [level.start ?? 0, ...dots],
    first = path.at(-1),
    second = path.at(-2),
    options = trailNext(id, level, path);
  if (id === '05') {
    const occupied = new Set([...path, level.w * level.h - 1]);
    return Object.entries(level.c).some(
      ([index, count]) =>
        around(+index, level.w, level.h).filter((otherIndex) => occupied.has(otherIndex)).length ===
        count
    )
      ? 'beacon-full'
      : 'beacon-count';
  }
  if (!options.length) return 'trail-deadend';
  if (id === '11') return (path.length - 1) % 2 ? 'skip-long' : 'skip-short';
  if (second === undefined) return 'reverse-start';
  return level.v[second] === level.v[first] ? 'reverse-straight' : 'reverse-turn';
}
