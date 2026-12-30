import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DRAG_THRESHOLD_PX,
  isClickGesture,
  clampCardOffset,
  clampWindowOffset,
} from '../src/lib/dragMath.js';

test('isClickGesture honors 5px drag threshold', () => {
  assert.equal(DRAG_THRESHOLD_PX, 5);
  assert.equal(isClickGesture(0), true);
  assert.equal(isClickGesture(4.9), true);
  assert.equal(isClickGesture(5), false);
  assert.equal(isClickGesture(24), false);
});

test('clampCardOffset keeps extreme drags safely inside viewport margins', () => {
  const base = {
    anchorX: 50,
    anchorY: 50,
    viewportW: 1440,
    viewportH: 900,
    cardW: 120,
    cardH: 112,
    topMargin: 44,
    bottomMargin: 112,
  };

  const baseLeft = (base.anchorX / 100) * base.viewportW - base.cardW / 2;
  const baseTop = (base.anchorY / 100) * base.viewportH - base.cardH / 2;

  const farLeftTop = clampCardOffset({ ...base, dx: -5000, dy: -5000 });
  assert.equal(baseLeft + farLeftTop.x, 16);
  assert.equal(baseTop + farLeftTop.y, base.topMargin);

  const farRightBottom = clampCardOffset({ ...base, dx: 5000, dy: 5000 });
  assert.equal(baseLeft + farRightBottom.x, base.viewportW - base.cardW - 16);
  assert.equal(baseTop + farRightBottom.y, base.viewportH - base.bottomMargin - base.cardH);

  const normalMove = clampCardOffset({ ...base, dx: 40, dy: -30 });
  assert.deepEqual(normalMove, { x: 40, y: -30 });
});

test('clampWindowOffset keeps title bar reachable inside viewport', () => {
  const base = {
    winW: 760,
    winH: 600,
    viewportW: 1440,
    viewportH: 900,
  };

  const topOut = clampWindowOffset({ ...base, x: 0, y: -1000 });
  // Top edge of centered window is (900 - 600)/2 + y = 150 + y; must remain >= 36px
  assert.ok((base.viewportH - base.winH) / 2 + topOut.y >= 36);

  const bottomOut = clampWindowOffset({ ...base, x: 0, y: 1000 });
  // Title bar (44px) must stay reachable above bottom edge
  assert.ok((base.viewportH - base.winH) / 2 + bottomOut.y <= base.viewportH - 64);

  const leftOut = clampWindowOffset({ ...base, x: -5000, y: 0 });
  // At least 120px of window right side remains inside left edge
  assert.ok((base.viewportW - base.winW) / 2 + leftOut.x + base.winW >= 120);

  const rightOut = clampWindowOffset({ ...base, x: 5000, y: 0 });
  // At least 120px of window left side remains inside right edge
  assert.ok((base.viewportW - base.winW) / 2 + rightOut.x <= base.viewportW - 120);
});
