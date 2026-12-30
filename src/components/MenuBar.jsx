import React, { useEffect, useState } from 'react';
import { ChevronDown, FileDown, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/profile';

function formatPuneTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function MenuBar({ hasMovedCards, onResetLayout, onOpenAbout, onOpenResume }) {
  const [timeStr, setTimeStr] = useState(formatPuneTime);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTimeStr(formatPuneTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header
      aria-label="Desktop status bar"
      style={{
        width: expanded ? '100vw' : '152px',
        height: expanded ? '36px' : '30px',
        top: expanded ? '0px' : '8px',
        borderRadius: expanded ? '0px' : '9999px',
        transition:
          'width 480ms cubic-bezier(0.22, 1, 0.36, 1), top 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, border-color 300ms ease',
      }}
      className={`fixed left-1/2 -translate-x-1/2 z-30 overflow-hidden backdrop-blur-md text-white select-none shadow-sm ${
        expanded
          ? 'bg-black/28 border-b border-white/12'
          : 'bg-black/32 hover:bg-black/44 border border-white/18'
      }`}
    >
      <div className="relative w-full h-full flex items-center">
        {/* Expanding secondary items: smoothly appear on the left as the bar opens */}
        <div
          aria-hidden={!expanded}
          style={{
            transition: expanded
              ? 'opacity 320ms ease 150ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) 110ms'
              : 'opacity 140ms ease 0ms, transform 200ms ease 0ms',
          }}
          className={`flex items-center gap-2 sm:gap-2.5 pl-3 sm:pl-4 pr-[168px] min-w-0 whitespace-nowrap ${
            expanded
              ? 'opacity-100 translate-x-0 pointer-events-auto'
              : 'opacity-0 -translate-x-3 pointer-events-none'
          }`}
        >
          <button
            type="button"
            tabIndex={expanded ? 0 : -1}
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/12 hover:bg-white/22 text-white border border-white/15 transition-colors cursor-pointer"
          >
            <FileDown className="w-3 h-3" />
            <span>Resume</span>
          </button>

          {hasMovedCards && (
            <button
              type="button"
              tabIndex={expanded ? 0 : -1}
              onClick={onResetLayout}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/15 hover:bg-white/25 text-white border border-white/15 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Layout</span>
            </button>
          )}

          <span className="hidden sm:inline text-xs text-white/65 truncate">
            {PROFILE.shortRole} · {PROFILE.location}
          </span>

          {timeStr && (
            <span className="hidden md:inline text-[11px] font-mono tabular-nums text-white/70">
              · {timeStr}
            </span>
          )}
        </div>

        {/* Persistent name + toggle anchored to the right wall so it glides smoothly from center → right */}
        <div
          className="absolute right-0 top-0 bottom-0 flex items-center justify-center gap-1 whitespace-nowrap"
          style={{ width: '152px' }}
        >
          <button
            type="button"
            onClick={() => (expanded ? onOpenAbout() : setExpanded(true))}
            aria-expanded={expanded}
            aria-label={expanded ? `About ${PROFILE.name}` : 'Expand top header'}
            className="text-xs font-semibold tracking-tight text-white/95 hover:text-white cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/10 transition-colors bg-transparent border-0"
          >
            {PROFILE.name}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse top header' : 'Expand top header'}
            title={expanded ? 'Collapse header' : 'Expand header'}
            className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white/75 hover:text-white hover:bg-white/15 transition-colors cursor-pointer bg-transparent border-0"
          >
            <ChevronDown
              className="w-3.5 h-3.5 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
