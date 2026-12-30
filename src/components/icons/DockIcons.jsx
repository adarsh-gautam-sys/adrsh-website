import React from 'react';

export function AboutDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="aboutBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill="url(#aboutBg)" />
      <circle cx="24" cy="18.5" r="7.2" fill="#F4F4F5" />
      <path d="M11.5 39.5C13 32.8 17.8 29 24 29C30.2 29 35 32.8 36.5 39.5" fill="#F4F4F5" />
    </svg>
  );
}

export function ResumeDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="resBg" x1="0" y1="0" x2="0" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E4E7" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill="url(#resBg)" />
      <rect x="11" y="10" width="14" height="3.5" rx="1.75" fill="#18181B" />
      <rect x="11" y="16.5" width="26" height="2" rx="1" fill="#A1A1AA" />
      <rect x="11" y="21.5" width="26" height="2.2" rx="1.1" fill="#3F3F46" />
      <rect x="11" y="26.5" width="21" height="2.2" rx="1.1" fill="#52525B" />
      <rect x="11" y="31.5" width="24" height="2.2" rx="1.1" fill="#52525B" />
      <rect x="11" y="36.5" width="14" height="2.5" rx="1.25" fill="#0066DD" />
    </svg>
  );
}

export function ProjectsDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="projBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill="url(#projBg)" />
      <rect x="10" y="11" width="12" height="11" rx="3" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="26" y="11" width="12" height="11" rx="3" fill="#FFFFFF" fillOpacity="0.72" />
      <rect x="10" y="26" width="12" height="11" rx="3" fill="#FFFFFF" fillOpacity="0.72" />
      <rect x="26" y="26" width="12" height="11" rx="3" fill="#FFFFFF" fillOpacity="0.95" />
    </svg>
  );
}

export function NotesDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="48" height="48" fill="#FFFDF7" />
      <rect width="48" height="13" fill="#FACC15" />
      <line x1="0" y1="13" x2="48" y2="13" stroke="#EAB308" strokeWidth="1" />
      <line x1="9" y1="21" x2="39" y2="21" stroke="#E4E4E7" strokeWidth="1.5" />
      <line x1="9" y1="28" x2="39" y2="28" stroke="#E4E4E7" strokeWidth="1.5" />
      <line x1="9" y1="35" x2="33" y2="35" stroke="#E4E4E7" strokeWidth="1.5" />
      <rect x="9" y="17.5" width="18" height="2" rx="1" fill="#52525B" />
      <rect x="9" y="24.5" width="24" height="2" rx="1" fill="#71717A" />
      <rect x="9" y="31.5" width="15" height="2" rx="1" fill="#71717A" />
    </svg>
  );
}

export function GitHubDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="48" height="48" fill="#18181B" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 10C16.26 10 10 16.26 10 24C10 30.2 14.01 35.44 19.57 37.29C20.27 37.41 20.53 36.99 20.53 36.62C20.53 36.29 20.51 35.19 20.51 34.02C16.99 34.67 16.08 33.16 15.8 32.37C15.64 31.97 14.96 30.73 14.37 30.4C13.88 30.14 13.18 29.49 14.35 29.47C15.45 29.45 16.24 30.48 16.5 30.9C17.76 33.02 19.77 32.42 20.58 32.06C20.7 31.15 21.07 30.54 21.47 30.19C18.36 29.84 15.1 28.63 15.1 23.27C15.1 21.75 15.64 20.49 16.54 19.51C16.4 19.16 15.91 17.72 16.68 15.79C16.68 15.79 17.85 15.42 20.53 17.22C21.65 16.91 22.84 16.75 24.03 16.75C25.22 16.75 26.41 16.91 27.53 17.22C30.21 15.4 31.38 15.79 31.38 15.79C32.15 17.72 31.66 19.16 31.52 19.51C32.42 20.49 32.96 21.73 32.96 23.27C32.96 28.65 29.68 29.84 26.57 30.19C27.08 30.63 27.51 31.47 27.51 32.78C27.51 34.65 27.5 36.15 27.5 36.62C27.5 36.99 27.76 37.43 28.46 37.29C34.01 35.44 38 30.18 38 24C38 16.26 31.74 10 24 10Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LinkedInDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="48" height="48" fill="#0A66C2" />
      <rect x="13" y="20" width="4.8" height="15" rx="1" fill="#FFFFFF" />
      <circle cx="15.4" cy="14.9" r="2.7" fill="#FFFFFF" />
      <path
        d="M21.8 20H26.4V22.1C27.2 20.9 28.8 19.6 31.2 19.6C35 19.6 36.5 22.1 36.5 25.9V35H31.7V27C31.7 25 31 23.7 29.2 23.7C27.4 23.7 26.6 24.9 26.6 27V35H21.8V20Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GitHubGlyph({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.53 1.03 1.53 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
      />
    </svg>
  );
}

export function LinkedInGlyph({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function ContactDockIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="mailBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill="url(#mailBg)" />
      <rect x="10.5" y="14.5" width="27" height="19" rx="3.5" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d="M12.5 16.5L24 25.5L35.5 16.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
