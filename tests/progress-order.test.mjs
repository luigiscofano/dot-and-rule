import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogNumbers } from '../src/app/entrance.mjs';
import { games } from '../src/app/session.mjs';
import {
  moveProgressGame,
  normalizeProgressOrder,
  readProgressOrder,
  writeProgressOrder
} from '../src/app/progress-order.mjs';

test('ordem editorial, personalização e persistência não alteram o catálogo', () => {
  const defaults = [...catalogNumbers(['position', 'lines', 'patterns'], games).keys()];
  assert.deepEqual(defaults, [
    '28',
    '27',
    '24',
    '01',
    '03',
    '31',
    '25',
    '07',
    '06',
    '13',
    '21',
    '26',
    '30',
    '22',
    '29',
    '08',
    '20',
    '32'
  ]);
  let raw = null;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  assert.deepEqual(readProgressOrder(storage, defaults), defaults);
  const reorder = moveProgressGame(defaults, '28', 2);
  assert.deepEqual(reorder.slice(0, 4), ['27', '24', '28', '01']);
  assert.equal(writeProgressOrder(storage, reorder), true);
  assert.deepEqual(readProgressOrder(storage, defaults), reorder);
  assert.deepEqual(normalizeProgressOrder(['20', '20', '11', '10', '02', '23'], defaults), [
    '20',
    ...defaults.filter((id) => id !== '20')
  ]);
  assert.deepEqual(moveProgressGame(defaults, '28', -1), defaults);
  assert.deepEqual([...catalogNumbers(['position', 'lines', 'patterns'], games).keys()], defaults);
  assert.equal(
    writeProgressOrder(
      {
        setItem() {
          throw Error();
        }
      },
      defaults
    ),
    false
  );
});
