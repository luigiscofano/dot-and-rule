// Distingue um limite computacional de uma prova de unicidade.
export function search(initial, propagate, { limit = 2, budget = 100000 } = {}) {
  const solutions = [];
  let nodes = 0,
    deductions = 0,
    branches = 0,
    exhausted = false;
  function visit(domains) {
    if (solutions.length >= limit || exhausted) return;
    if (++nodes > budget) {
      exhausted = true;
      return;
    }
    const before = domains.reduce((sum, domain) => sum + domain.length, 0);
    if (!propagate(domains)) return;
    deductions += before - domains.reduce((sum, domain) => sum + domain.length, 0);
    let choice = -1;
    for (let i = 0; i < domains.length; i++)
      if (domains[i].length > 1 && (choice < 0 || domains[i].length < domains[choice].length))
        choice = i;
    if (choice < 0) {
      solutions.push(domains.map(([value]) => value));
      return;
    }
    branches++;
    for (const value of domains[choice]) {
      const next = domains.slice();
      next[choice] = [value];
      visit(next);
    }
  }
  visit(initial.slice());
  return {
    solutions,
    nodes,
    deductions,
    branches,
    exhaustive: !exhausted && solutions.length < limit
  };
}

export function orthogonal(a, b, w) {
  return Math.abs((a % w) - (b % w)) + Math.abs(Math.floor(a / w) - Math.floor(b / w)) === 1;
}
