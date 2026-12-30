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

  useEffect(() => {
    posRef.current = { x: 0, y: 0 };
    setPos({ x: 0, y: 0 });
  }, [resetKey]);

  const onPointerDown = useCallback(
    (e) => {
      if (disabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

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

      const handlePointerUp = () => {
        if (started) setIsDragging(false);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
      };

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
    },
    [disabled, clampFn, onDragStart, onMoved]
  );

  return { pos, isDragging, onPointerDown, dragDistanceRef };
}
