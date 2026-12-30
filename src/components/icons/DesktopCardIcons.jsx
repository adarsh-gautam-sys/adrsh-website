import React from 'react';

function CardShell({ id, children, className = 'w-[88px] h-[56px]' }) {
  const gradId = `mono-surf-${id}`;
  const patId = `mono-dots-${id}`;

  return (
    <svg viewBox="0 0 176 112" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="42%" r="68%">
          <stop offset="0%" stopColor="#222227" />
          <stop offset="100%" stopColor="#0D0D0F" />
        </radialGradient>
        <pattern id={patId} width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="0.85" fill="#FFFFFF" fillOpacity="0.09" />
        </pattern>
      </defs>
      <rect
        x="1"
        y="1"
        width="174"
        height="110"
        rx="16"
        fill={`url(#${gradId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      <rect x="2" y="2" width="172" height="108" rx="15" fill={`url(#${patId})`} />
      {/* Precision corner registration ticks */}
      <path
        d="M12 20V12H20M156 12H164V20M12 92V100H20M156 100H164V92"
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      {children}
    </svg>
  );
}

/** 1. CliniCare AI — Clinical pulse waveform framed inside a diagnostic lens ring */
function CliniCareIcon({ className }) {
  return (
    <CardShell id="clinicare" className={className}>
      {/* Dotted outer calibration ring */}
      <circle
        cx="88"
        cy="56"
        r="34"
        stroke="#FFFFFF"
        strokeOpacity="0.25"
        strokeWidth="2.4"
        strokeDasharray="3 6"
      />
      {/* 87.6% solid monochrome progress arc */}
      <circle
        cx="88"
        cy="56"
        r="34"
        stroke="#FAFAFA"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="187 214"
        transform="rotate(-90 88 56)"
      />
      {/* Bold clinical pulse + handwriting inflection */}
      <path
        d="M61 56H72L78 40L86 72L94 47L100 56H115"
        stroke="#FAFAFA"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="115" cy="56" r="3" fill="#FAFAFA" />
    </CardShell>
  );
}

/** 2. Open Source — Iconic monochrome Git merge fork + dot-matrix commit nodes */
function OpenSourceIcon({ className }) {
  return (
    <CardShell id="opensource" className={className}>
      {/* Trunk line */}
      <line x1="68" y1="26" x2="68" y2="86" stroke="#FAFAFA" strokeWidth="3.2" strokeLinecap="round" />
      {/* Merge branch arc */}
      <path
        d="M68 38C96 38 108 48 108 58C108 68 96 74 68 74"
        stroke="#FAFAFA"
        strokeOpacity="0.72"
        strokeWidth="2.8"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
      {/* Commit nodes */}
      <circle cx="68" cy="30" r="6.5" fill="#111113" stroke="#FAFAFA" strokeWidth="3" />
      <circle cx="68" cy="82" r="6.5" fill="#111113" stroke="#FAFAFA" strokeWidth="3" />
      <circle cx="108" cy="56" r="7.5" fill="#FAFAFA" />
      {/* Mini contribution dots on far left */}
      <g fill="#FAFAFA">
        <circle cx="42" cy="44" r="2.3" fillOpacity="0.35" />
        <circle cx="51" cy="44" r="2.3" fillOpacity="0.85" />
        <circle cx="42" cy="56" r="2.3" fillOpacity="0.85" />
        <circle cx="51" cy="56" r="2.3" fillOpacity="0.35" />
        <circle cx="42" cy="68" r="2.3" fillOpacity="0.55" />
        <circle cx="51" cy="68" r="2.3" fillOpacity="1" />
      </g>
    </CardShell>
  );
}

/** 3. Pipeline Root Cause Agent — 3-node self-healing CI/CD circuit */
function RootCauseIcon({ className }) {
  return (
    <CardShell id="rca" className={className}>
      {/* Trace bus */}
      <line
        x1="54"
        y1="56"
        x2="72"
        y2="56"
        stroke="#FFFFFF"
        strokeOpacity="0.4"
        strokeWidth="2.6"
        strokeDasharray="3 4"
      />
      <line x1="104" y1="56" x2="122" y2="56" stroke="#FAFAFA" strokeWidth="2.8" />

      {/* Left fault node (X) */}
      <circle cx="42" cy="56" r="12" fill="#141417" stroke="#A1A1AA" strokeWidth="2.4" />
      <path d="M38 52L46 60M46 52L38 60" stroke="#D4D4D8" strokeWidth="2.4" strokeLinecap="round" />

      {/* Center autonomous agent core (inverted white circle) */}
      <circle cx="88" cy="56" r="17" fill="#FAFAFA" />
      <circle cx="88" cy="56" r="7.5" fill="#111113" />
      <circle cx="88" cy="56" r="2.8" fill="#FAFAFA" />

      {/* Right healed check node */}
      <circle cx="134" cy="56" r="12" fill="#141417" stroke="#FAFAFA" strokeWidth="2.6" />
      <path
        d="M128.5 56.5L132 60L139.5 52"
        stroke="#FAFAFA"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </CardShell>
  );
}

/** 4. Flood ML 30m — Topographic elevation contours + spatial block holdout square */
function FloodMlIcon({ className }) {
  return (
    <CardShell id="flood" className={className}>
      {/* Spatial holdout 3x3 block frame */}
      <rect
        x="58"
        y="26"
        width="32"
        height="32"
        rx="4"
        fill="#FFFFFF"
        fillOpacity="0.1"
        stroke="#FAFAFA"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <rect
        x="90"
        y="26"
        width="32"
        height="32"
        rx="4"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.6"
      />
      {/* Sweeping monochrome topographic contours */}
      <path
        d="M26 78C50 58 68 86 92 66C114 48 130 68 150 52"
        stroke="#FAFAFA"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M26 90C50 70 68 96 92 78C114 60 130 80 150 64"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="92" cy="66" r="3.5" fill="#FAFAFA" />
    </CardShell>
  );
}

/** 5. Reconciliation Copilot — 3-ledger convergence into geometric verification gate */
function ReconCopilotIcon({ className }) {
  return (
    <CardShell id="recon" className={className}>
      {/* 3 source ledger nodes */}
      <circle cx="42" cy="34" r="4" fill="#A1A1AA" />
      <circle cx="42" cy="56" r="4" fill="#FAFAFA" />
      <circle cx="42" cy="78" r="4" fill="#A1A1AA" />
      {/* Convergence lines */}
      <path d="M46 34C62 34 62 56 76 56" stroke="#A1A1AA" strokeWidth="2.2" />
      <line x1="46" y1="56" x2="76" y2="56" stroke="#FAFAFA" strokeWidth="2.6" />
      <path d="M46 78C62 78 62 56 76 56" stroke="#A1A1AA" strokeWidth="2.2" />
      {/* Diamond confidence gate */}
      <rect
        x="77"
        y="40"
        width="32"
        height="32"
        rx="6"
        transform="rotate(45 93 56)"
        fill="#FAFAFA"
      />
      <circle cx="93" cy="56" r="4.5" fill="#111113" />
      {/* Verified output bar */}
      <line x1="115" y1="56" x2="128" y2="56" stroke="#FAFAFA" strokeWidth="2.6" />
      <circle cx="136" cy="56" r="7.5" fill="#111113" stroke="#FAFAFA" strokeWidth="2.8" />
      <circle cx="136" cy="56" r="2.6" fill="#FAFAFA" />
    </CardShell>
  );
}

/** 6. All Projects (16) — Monochrome folder outline housing a 4x4 (16-dot) matrix */
function AllProjectsIcon({ className }) {
  return (
    <CardShell id="archive" className={className}>
      <path
        d="M44 29C44 25.686 46.686 23 50 23H74.5C76.7 23 78.7 24.2 79.8 26.1L83 31.5H126C129.314 31.5 132 34.186 132 37.5V83C132 86.314 129.314 89 126 89H50C46.686 89 44 86.314 44 83V29Z"
        fill="#141418"
        stroke="#FAFAFA"
        strokeWidth="2.8"
      />
      {/* Exact 4x4 = 16 dot matrix */}
      <g fill="#FAFAFA">
        <circle cx="67" cy="45" r="2.6" />
        <circle cx="81" cy="45" r="2.6" />
        <circle cx="95" cy="45" r="2.6" />
        <circle cx="109" cy="45" r="2.6" fillOpacity="0.4" />

        <circle cx="67" cy="56" r="2.6" />
        <circle cx="81" cy="56" r="2.6" fillOpacity="0.4" />
        <circle cx="95" cy="56" r="2.6" />
        <circle cx="109" cy="56" r="2.6" />

        <circle cx="67" cy="67" r="2.6" fillOpacity="0.4" />
        <circle cx="81" cy="67" r="2.6" />
        <circle cx="95" cy="67" r="2.6" />
        <circle cx="109" cy="67" r="2.6" />

        <circle cx="67" cy="78" r="2.6" />
        <circle cx="81" cy="78" r="2.6" />
        <circle cx="95" cy="78" r="2.6" fillOpacity="0.4" />
        <circle cx="109" cy="78" r="2.6" />
      </g>
    </CardShell>
  );
}

const ICON_MAP = {
  'clinicare-ai': CliniCareIcon,
  'open-source': OpenSourceIcon,
  'pipeline-root-cause-agent': RootCauseIcon,
  'flood-susceptibility-ml': FloodMlIcon,
  'recon-copilot': ReconCopilotIcon,
  'all-projects-folder': AllProjectsIcon,
};

export function DesktopCardIcon({ cardId, className = 'w-[88px] h-[56px]' }) {
  const Component = ICON_MAP[cardId] || AllProjectsIcon;
  return <Component className={className} />;
}
