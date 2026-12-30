import { useCallback, useEffect, useRef, useState } from 'react';
import { DRAG_THRESHOLD_PX } from '../lib/dragMath';

export function useDraggable({
  disabled = false,
  clampFn,
  onDragStart,
  onMoved,
  resetKey = 0,
} = {}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragDistanceRef = useRef(0);
  const posRef = useRef({ x: 0, y: 0 });
  const dragCleanupRef = useRef(null);

  useEffect(() => () => dragCleanupRef.current?.(), []);

  useEffect(() => {
    posRef.current = { x: 0, y: 0 };
    setPos({ x: 0, y: 0 });
  }, [resetKey]);

  useEffect(() => {
    if (disabled || !clampFn) return;
    const handleResize = () => {
      if (posRef.current.x === 0 && posRef.current.y === 0) return;
      const next = clampFn(posRef.current.x, posRef.current.y);
      posRef.current = next;
      setPos(next);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [disabled, clampFn]);

  const onPointerDown = useCallback(
    (e) => {
      if (disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      dragCleanupRef.current?.();

      const startX = e.clientX;
      const startY = e.clientY;
      const originX = posRef.current.x;
      const originY = posRef.current.y;
      let started = false;
      dragDistanceRef.current = 0;

      const handlePointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        const dist = Math.hypot(dx, dy);
        dragDistanceRef.current = dist;

        if (!started && dist >= DRAG_THRESHOLD_PX) {
          started = true;
          setIsDragging(true);
          onDragStart?.();
        }

        if (started) {
          const rawX = originX + dx;
          const rawY = originY + dy;
          const next = clampFn ? clampFn(rawX, rawY) : { x: rawX, y: rawY };
          posRef.current = next;
          setPos(next);
          onMoved?.();
        }
      };

      const cleanup = () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
        if (dragCleanupRef.current === cleanup) {
          dragCleanupRef.current = null;
        }
      };

      const handlePointerUp = () => {
        if (started) setIsDragging(false);
        cleanup();
      };

      dragCleanupRef.current = cleanup;
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
    },
    [disabled, clampFn, onDragStart, onMoved]
  );

  return { pos, isDragging, onPointerDown, dragDistanceRef };
}
