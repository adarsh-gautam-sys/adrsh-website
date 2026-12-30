import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const MIN_DRAW_MS = 920;
const MAX_WAIT_MS = 2600;
const FADE_MS = 420;

function waitForWallpaper(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve, resolve);
      } else {
        resolve();
      }
    };
    img.onerror = resolve;
    img.src = url;
  });
}

function waitForFonts() {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    return document.fonts.ready.catch(() => {});
  }
  return Promise.resolve();
}

export function BootSplash() {
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [progress, setProgress] = useState(reducedMotion ? 100 : 18);
  const [phase, setPhase] = useState('visible'); // 'visible' | 'fading' | 'done'

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    let minTimer = null;
    let capTimer = null;
    let fadeTimer = null;

    const markLoaded = () => {
      if (cancelled) return;
      loadedCount += 1;
      setProgress((prev) => Math.max(prev, loadedCount === 1 ? 62 : 100));
    };

    const assetsReady = Promise.all([
      waitForWallpaper(PROFILE.wallpaperUrl).then(markLoaded),
      waitForFonts().then(markLoaded),
    ]);

    const minDelay = reducedMotion
      ? Promise.resolve()
      : new Promise((resolve) => {
          minTimer = setTimeout(resolve, MIN_DRAW_MS);
        });

    const hardCap = new Promise((resolve) => {
      capTimer = setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.race([Promise.all([assetsReady, minDelay]), hardCap]).then(() => {
      if (cancelled) return;
      setProgress(100);
      if (reducedMotion) {
        setPhase('done');
        return;
      }
      setPhase('fading');
      fadeTimer = setTimeout(() => {
        if (!cancelled) setPhase('done');
      }, FADE_MS);
    });

    return () => {
      cancelled = true;
      clearTimeout(minTimer);
      clearTimeout(capTimer);
      clearTimeout(fadeTimer);
    };
  }, [reducedMotion]);

  if (phase === 'done') return null;

  const isFading = phase === 'fading';

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] bg-[#0e0e10] flex flex-col items-center justify-center gap-6 select-none transition-opacity duration-[420ms] ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Bespoke AG Monogram — A draws first, then G sweeps around and crosses A */}
      <svg
        viewBox="0 0 120 140"
        fill="none"
        aria-hidden="true"
        className="w-[74px] h-[86px] sm:w-[86px] sm:h-[100px] drop-shadow-[0_0_24px_rgba(255,255,255,0.14)]"
      >
        <path
          d="M 45 91 Q 59 64 61.5 30 C 67 56 78 95 93 132"
          pathLength="1"
          stroke="#FAFAFA"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={reducedMotion ? undefined : 'ag-path-a'}
        />
        <path
          d="M 66 18 C 44 17.5 24 30 23 60 C 22 95 37 127 64 129 C 84 129.5 89 124 91.5 104 C 94 84 95.5 68 91.5 56 Q 76 65 55.5 76.5"
          pathLength="1"
          stroke="#FAFAFA"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={reducedMotion ? undefined : 'ag-path-g'}
        />
      </svg>

      {/* Thin Mac-style monochrome progress bar */}
      <div className="w-32 sm:w-36 h-[2.5px] rounded-full bg-white/14 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#FAFAFA] transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
