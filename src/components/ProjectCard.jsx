import React, { useCallback, useState } from 'react';
import { useDraggable } from '../hooks/useDraggable';
import { clampCardOffset, isClickGesture } from '../lib/dragMath';
import { DesktopCardIcon } from './icons/DesktopCardIcons';

export function ProjectCard({
  card,
  onOpen,
  isMobile,
  zIndex = 2,
  onBringToFront,
  resetKey = 0,
  onAnyMoved,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const clampFn = useCallback(
    (dx, dy) =>
      clampCardOffset({
        anchorX: card.anchorX,
        anchorY: card.anchorY,
        dx,
        dy,
        viewportW: window.innerWidth,
        viewportH: window.innerHeight,
        cardW: 120,
        cardH: 112,
        topMargin: 44,
        bottomMargin: 112,
      }),
    [card.anchorX, card.anchorY]
  );

  const { pos, isDragging, onPointerDown, dragDistanceRef } = useDraggable({
    disabled: isMobile,
    clampFn,
    onDragStart: onBringToFront,
    onMoved: onAnyMoved,
    resetKey,
  });

  const handleClick = () => {
    if (isMobile || isClickGesture(dragDistanceRef.current)) {
      onOpen(card);
    }
  };

  if (isMobile) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-black/35 backdrop-blur-md border border-white/15 active:scale-95 transition-transform text-center cursor-pointer"
      >
        <div className="w-full aspect-[16/10] max-w-[118px] flex items-center justify-center rounded-xl overflow-hidden">
          <DesktopCardIcon cardId={card.id} className="w-full h-full drop-shadow-md" />
        </div>
        <div className="flex flex-col items-center gap-0.5 min-w-0 w-full">
          <span className="text-[13px] font-medium text-white leading-tight truncate max-w-full desktop-label-shadow">
            {card.desktopLabel}
          </span>
          {card.subtitle && (
            <span className="text-[10px] font-mono text-white/70 truncate max-w-full">
              {card.subtitle}
            </span>
          )}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onPointerDown={onPointerDown}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Open ${card.desktopLabel} — ${card.subtitle || ''}`}
      style={{
        position: 'absolute',
        left: `calc(${card.anchorX}% - 60px)`,
        top: `calc(${card.anchorY}% - 56px)`,
        width: '120px',
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) ${isDragging ? 'scale(1.04)' : 'scale(1)'}`,
        zIndex: isDragging ? 25 : zIndex,
        transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.34, 1.4, 0.64, 1)',
      }}
      className={`group flex flex-col items-center gap-1.5 bg-transparent border-0 p-0 select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-pointer'
      }`}
    >
      {/* Finder Icon Bezel */}
      <div
        className={`p-2 rounded-xl border-2 transition-colors duration-150 flex items-center justify-center ${
          isHovered || isDragging
            ? 'border-white/25 bg-black/25 backdrop-blur-xs shadow-lg'
            : 'border-transparent bg-transparent'
        }`}
      >
        <DesktopCardIcon
          cardId={card.id}
          className="w-[88px] h-[56px] drop-shadow-[0_6px_16px_rgba(0,0,0,0.42)] block"
        />
      </div>

      {/* Finder Label */}
      <span
        className={`px-2 py-0.5 rounded-[5px] text-[13px] font-medium tracking-[-0.02em] leading-snug text-white whitespace-nowrap transition-colors duration-150 ${
          isHovered || isDragging
            ? 'bg-[#0066dd] shadow-sm'
            : 'bg-transparent desktop-label-shadow'
        }`}
      >
        {card.desktopLabel}
      </span>
    </button>
  );
}
