import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { directionalIndex, focusAfterAction } from '../src/app/keyboard.mjs';

// O teste procura as declarações reais, independentemente de espaços ou quebras de linha.
const css = readFileSync(new URL('../src/app/style.css', import.meta.url), 'utf8');
function colors(name) {
  const pair = css.match(
    new RegExp(
      '--' + name + '\\s*:\\s*light-dark\\(\\s*(#[0-9a-f]{6})\\s*,\\s*(#[0-9a-f]{6})\\s*\\)'
    )
  );
  assert.ok(pair, 'Paleta: ' + name);
  return pair.slice(1);
}
function luminance(color) {
  return [0.2126, 0.7152, 0.0722].reduce((sum, factor, i) => {
    const component = Number.parseInt(color.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    const linear = component <= 0.04045 ? component / 12.92 : ((component + 0.055) / 1.055) ** 2.4;
    return sum + factor * linear;
  }, 0);
}
function contrast(first, second) {
  const low = Math.min(luminance(first), luminance(second));
  const high = Math.max(luminance(first), luminance(second));
  return (high + 0.05) / (low + 0.05);
}

test('contraste calculado da paleta CSS cobre texto, foco e canais/listras nos dois temas', () => {
  for (const [text, paper] of [
    ['ink', 'paper'],
    ['fade', 'paper'],
    ['red', 'paper'],
    ['ink', 'wash'],
    ['fade', 'wash'],
    ['red', 'wash'],
    ['ink', 'rose'],
    ['red', 'rose'],
    ['paper', 'red']
  ]) {
    for (let theme = 0; theme < 2; theme++)
      assert.ok(
        contrast(colors(text)[theme], colors(paper)[theme]) >= 4.5,
        text + ' / ' + paper + ' · ' + theme
      );
  }
  for (const surface of ['paper', 'wash', 'rose']) {
    for (let theme = 0; theme < 2; theme++) {
      assert.ok(contrast(colors('red')[theme], colors(surface)[theme]) >= 3, 'foco');
      assert.ok(contrast(colors('structure')[theme], colors(surface)[theme]) >= 3, 'estrutura');
    }
  }
  assert.match(css, /\.channel\s*\{[^}]*\bstroke\s*:\s*var\(--structure\)/);
  assert.match(
    css,
    /\.striped\s*\{[^}]*\bbackground\s*:\s*repeating-linear-gradient\([^}]*var\(--structure\)/
  );
});

test('setas escolhem vizinho na direção visual, pulando casas desabilitadas omitidas', () => {
  const origin = { x: 0, y: 0 },
    centres = [origin, { x: 8, y: 12 }, { x: 16, y: 0 }, { x: -8, y: 0 }, { x: 0, y: 8 }];
  assert.equal(directionalIndex(origin, centres, 'ArrowRight'), 2);
  assert.equal(directionalIndex(origin, centres, 'ArrowDown'), 4);
  assert.equal(directionalIndex(origin, centres, 'ArrowLeft'), 3);
  assert.equal(directionalIndex(origin, centres, 'ArrowUp'), -1);
});

test('ciclo mantém o foco na casa e o atalho não desloca o teclado para o tabuleiro', () => {
  const cell = { dataset: { action: 'c3' } };
  const tool = { dataset: { action: 'tool-triangle' } };
  const primary = { dataset: { action: 'advance' } };
  const root = {
    querySelectorAll: () => [cell, tool, primary],
    querySelector: (key) =>
      key.startsWith('.tools') ? tool : key.startsWith('footer') ? primary : null
  };
  assert.equal(focusAfterAction(root, { action: 'c3' }), cell);
  assert.equal(focusAfterAction(root, { action: 'tool-triangle' }), tool);
  assert.equal(focusAfterAction(root, { action: 'c4' }), primary);
});
