import test from 'node:test';
import assert from 'node:assert/strict';
import { touchDevice, installPlayViewport } from '../src/app/mobile-viewport.mjs';

const base = 'width=device-width,initial-scale=1,viewport-fit=cover';
function surface(opts = {}) {
  const attrs = new Map(),
    meta = {
      content: base,
      getAttribute() {
        return this.content;
      },
      setAttribute(_, value) {
        this.content = value;
      }
    };
  const win = new EventTarget(),
    doc = new EventTarget();
  Object.assign(win, {
    navigator: {
      maxTouchPoints: opts.touches ?? 0,
      userAgent: opts.ua ?? 'Desktop',
      platform: opts.platform ?? 'Linux'
    },
    innerWidth: opts.width ?? 1440,
    screen: { width: opts.width ?? 1440, height: 900 },
    matchMedia(query) {
      return {
        matches:
          query === '(pointer: coarse)'
            ? !!opts.coarse
            : query === '(any-pointer: coarse)'
              ? !!opts.anyCoarse
              : false,
        addEventListener() {}
      };
    }
  });
  Object.assign(doc, {
    querySelector: () => meta,
    documentElement: {
      toggleAttribute(name, on) {
        on ? attrs.set(name, '') : attrs.delete(name);
      }
    }
  });
  return { win, doc, attrs, meta };
}
function touch(target, type, count) {
  const e = new Event(type, { cancelable: true });
  Object.defineProperty(e, 'touches', { value: Array.from({ length: count }) });
  target.dispatchEvent(e);
  return e.defaultPrevented;
}
test('detecta iPhone/iPad com agente desktop, celular e toque estreito, sem bloquear desktop de mouse', () => {
  for (const opts of [
    { ua: 'iPhone' },
    { platform: 'MacIntel', touches: 5 },
    { coarse: true },
    { touches: 1, width: 390 },
    { touches: 1, anyCoarse: true, width: 844 }
  ])
    assert.ok(touchDevice(surface(opts).win), JSON.stringify(opts));
  for (const opts of [
    {},
    { width: 390 },
    { platform: 'MacIntel', touches: 0 },
    { touches: 1, width: 1440 },
    { touches: 1, width: 1440, anyCoarse: true }
  ])
    assert.equal(touchDevice(surface(opts).win), false, JSON.stringify(opts));
});
test('meta viewport e gestos são restringidos só nas partidas; rolagem de um dedo permanece', () => {
  const { win, doc, attrs, meta } = surface({ ua: 'iPhone', touches: 5, width: 390 });
  let playing = false;
  const sync = installPlayViewport(win, doc, () => playing);
  assert.equal(sync(), false);
  assert.equal(meta.content, base);
  assert.equal(touch(doc, 'touchmove', 2), false);
  playing = true;
  assert.equal(sync(), true);
  assert.ok(attrs.has('data-touch-play'));
  assert.match(meta.content, /minimum-scale=1,maximum-scale=1,user-scalable=no/);
  for (const target of [win, doc]) {
    for (const type of ['touchstart', 'touchmove']) {
      assert.equal(touch(target, type, 1), false);
      assert.equal(touch(target, type, 2), true);
    }
    for (const type of ['gesturestart', 'gesturechange', 'gestureend'])
      assert.equal(touch(target, type, 0), true);
  }
  playing = false;
  assert.equal(sync(), false);
  assert.equal(meta.content, base);
  assert.equal(attrs.has('data-touch-play'), false);
  assert.equal(touch(win, 'touchstart', 2), false);
});
test('desktop continua com zoom normal mesmo durante a partida', () => {
  const { win, doc, meta } = surface();
  const sync = installPlayViewport(win, doc, () => true);
  assert.equal(sync(), false);
  assert.equal(meta.content, base);
  assert.equal(touch(doc, 'gesturestart', 2), false);
});
