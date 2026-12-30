import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { clampWindowOffset } from '../lib/dragMath';

export function WindowShell({
  title,
  onClose,
  children,
  isWide = false,
  isMobile = false,
  headerAction = null,
}) {
  const [active, setActive] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [winPos, setWinPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const windowRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const titleId = useId();

  useEffect(() => {
    const previousFocus = document.activeElement;
    const frameId = requestAnimationFrame(() => setActive(true));
    windowRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const handleToggleExpand = useCallback(() => {
    if (isMobile) return;
    setExpanded((prev) => {
      const next = !prev;
      if (next) {
        posRef.current = { x: 0, y: 0 };
        setWinPos({ x: 0, y: 0 });
      }
      return next;
    });
  }, [isMobile]);

  const handleTitlePointerDown = (e) => {
    if (isMobile || expanded) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const originX = posRef.current.x;
    const originY = posRef.current.y;
    const rect = windowRef.current?.getBoundingClientRect();
    const winW = rect?.width || 760;
    const winH = rect?.height || 580;

    setIsDragging(true);

    const handleMove = (me) => {
      const next = clampWindowOffset({
        x: originX + (me.clientX - startX),
        y: originY + (me.clientY - startY),
        winW,
        winH,
        viewportW: window.innerWidth,
        viewportH: window.innerHeight,
      });
      posRef.current = next;
      setWinPos(next);
    };

    const handleUp = () => {
      setIsDragging(false);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const stopDotPointer = (e) => e.stopPropagation();

  const sizeClass = isMobile
    ? 'w-[94vw] max-h-full rounded-[20px]'
    : expanded
      ? 'w-[92vw] max-w-[1160px] h-full max-h-full rounded-[20px]'
      : isWide
        ? 'w-[76vw] max-w-[880px] max-h-full rounded-[22px]'
        : 'w-[66vw] max-w-[720px] max-h-full rounded-[22px]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-2 pt-11 pb-24 sm:px-4 sm:pt-12 sm:pb-28"
      style={{
        backgroundColor: active ? 'rgba(0, 0, 0, 0.24)' : 'rgba(0, 0, 0, 0)',
        transition: 'background-color 0.25s ease',
      }}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={windowRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`${sizeClass} bg-white border border-black/10 shadow-[0_32px_80px_rgba(0,0,0,0.34)] flex flex-col overflow-hidden outline-none`}
        style={{
          transform: `translate3d(${winPos.x}px, ${winPos.y}px, 0) ${active ? 'scale(1)' : 'scale(0.92)'}`,
          opacity: active ? 1 : 0,
          transition: isDragging
            ? 'none'
            : 'transform 0.34s cubic-bezier(0.34, 1.24, 0.64, 1), opacity 0.22s ease, width 0.25s ease, height 0.25s ease',
        }}
      >
        {/* macOS Title Bar */}
        <div
          onPointerDown={handleTitlePointerDown}
          onDoubleClick={handleToggleExpand}
          className={`h-11 px-4 border-b border-[#e5e5ea] bg-[#fbfbfd] flex items-center justify-between gap-3 select-none shrink-0 ${
            !isMobile && !expanded ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
          }`}
        >
          {/* Traffic Light Buttons */}
          <div className="group/dots flex items-center gap-2 shrink-0">
            <button
              type="button"
              onPointerDown={stopDotPointer}
              onClick={onClose}
              aria-label="Close window"
              title="Close (Esc)"
              className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] border border-black/10 flex items-center justify-center text-[9px] font-bold text-black/60 cursor-pointer"
            >
              <span className="opacity-0 group-hover/dots:opacity-100 leading-none">×</span>
            </button>
            <button
              type="button"
              onPointerDown={stopDotPointer}
              onClick={onClose}
              aria-label="Minimize window"
              title="Minimize"
              className="w-3.5 h-3.5 rounded-full bg-[#febc2e] border border-black/10 flex items-center justify-center text-[9px] font-bold text-black/60 cursor-pointer"
            >
              <span className="opacity-0 group-hover/dots:opacity-100 leading-none">−</span>
            </button>
            <button
              type="button"
              onPointerDown={stopDotPointer}
              onClick={handleToggleExpand}
              disabled={isMobile}
              aria-label={expanded ? 'Restore window size' : 'Expand window'}
              title={isMobile ? 'Full width on mobile' : expanded ? 'Restore' : 'Expand'}
              className="w-3.5 h-3.5 rounded-full bg-[#28c840] border border-black/10 flex items-center justify-center text-[8px] font-bold text-black/60 disabled:opacity-45 cursor-pointer disabled:cursor-default"
            >
              <span className="opacity-0 group-hover/dots:opacity-100 leading-none">
                {expanded ? '↙' : '+'}
              </span>
            </button>
          </div>

          <h2
            id={titleId}
            className="text-[13px] sm:text-[14px] font-medium text-[#515154] tracking-[-0.02em] truncate m-0"
          >
            {title}
          </h2>

          <div className="min-w-[56px] flex justify-end shrink-0">{headerAction}</div>
        </div>

        {/* Scrollable Body */}
        <div className="window-scroll flex-1 overflow-y-auto p-4 sm:p-6 bg-white text-[#1d1d1f]">
          {children}
        </div>
      </div>
    </div>
  );
}
