export const DRAG_THRESHOLD_PX = 5;

export function isClickGesture(distancePx) {
  return distancePx < DRAG_THRESHOLD_PX;
}

function clamp(value, min, max) {
  if (min > max) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Clamps a desktop card's translation offset (dx, dy) so its box stays inside viewport margins.
 */
export function clampCardOffset({
  anchorX,
  anchorY,
  dx,
  dy,
  viewportW,
  viewportH,
  cardW = 120,
  cardH = 112,
  sideMargin = 16,
  topMargin = 44,
  bottomMargin = 112,
}) {
  const baseLeft = (anchorX / 100) * viewportW - cardW / 2;
  const baseTop = (anchorY / 100) * viewportH - cardH / 2;

  const minLeft = sideMargin;
  const maxLeft = Math.max(sideMargin, viewportW - cardW - sideMargin);
  const minTop = topMargin;
  const maxTop = Math.max(topMargin, viewportH - bottomMargin - cardH);

  const clampedLeft = clamp(baseLeft + dx, minLeft, maxLeft);
  const clampedTop = clamp(baseTop + dy, minTop, maxTop);

  return {
    x: clampedLeft - baseLeft,
    y: clampedTop - baseTop,
  };
}

/**
 * Clamps a centered WindowShell's offset (x, y) so at least 120px of its title bar stays reachable.
 */
export function clampWindowOffset({
  x,
  y,
  winW,
  winH,
  viewportW,
  viewportH,
  topMargin = 36,
  minVisibleTitleX = 120,
  bottomTitleKeep = 64,
}) {
  const baseLeft = (viewportW - winW) / 2;
  const baseTop = (viewportH - winH) / 2;

  const minX = minVisibleTitleX - winW - baseLeft;
  const maxX = viewportW - minVisibleTitleX - baseLeft;
  const minY = topMargin - baseTop;
  const maxY = viewportH - bottomTitleKeep - baseTop;

  return {
    x: clamp(x, minX, maxX),
    y: clamp(y, minY, maxY),
  };
}
