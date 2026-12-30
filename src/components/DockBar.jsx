import React, { useState } from 'react';
import {
  AboutDockIcon,
  ContactDockIcon,
  GitHubDockIcon,
  LinkedInDockIcon,
  NotesDockIcon,
  ProjectsDockIcon,
  ResumeDockIcon,
} from './icons/DockIcons';

function DockItem({ label, children, onClick, href, isActive = false }) {
  const [hovered, setHovered] = useState(false);

  const iconTile = (
    <span className="w-9 h-9 sm:w-12 sm:h-12 rounded-[26%] overflow-hidden flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.28)] border border-white/15 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-translate-y-1">
      {children}
    </span>
  );

  const tooltip = (
    <span
      aria-hidden="true"
      className={`hidden sm:flex flex-col items-center pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 z-20 transition-opacity duration-150 ${
        hovered ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className="bg-white text-[#1d1d1f] px-3 py-1 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.18)] text-xs font-medium tracking-[-0.02em] whitespace-nowrap">
        {label}
      </span>
      <span className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-white" />
    </span>
  );

  const dot = (
    <span
      aria-hidden="true"
      className={`w-1 h-1 rounded-full mt-1 transition-opacity ${
        isActive ? 'bg-white opacity-95' : 'bg-white opacity-0'
      }`}
    />
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (opens in new tab)`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group relative flex flex-col items-center focus-visible:rounded-xl cursor-pointer"
      >
        {tooltip}
        {iconTile}
        {dot}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={isActive}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative flex flex-col items-center bg-transparent border-0 p-0 focus-visible:rounded-xl cursor-pointer"
    >
      {tooltip}
      {iconTile}
      {dot}
    </button>
  );
}

export function DockBar({ activeModalType, onOpenWindow, links }) {
  return (
    <nav
      aria-label="Portfolio dock"
      className="fixed bottom-3 sm:bottom-8 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-20px)] flex items-center gap-2 sm:gap-3.5 px-2.5 pt-1.5 pb-1 sm:px-3.5 sm:pt-2.5 sm:pb-1.5 rounded-[20px] sm:rounded-[22px] bg-white/14 border border-white/22 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.32)]"
    >
      <DockItem
        label="About Me"
        isActive={activeModalType === 'about'}
        onClick={() => onOpenWindow('about')}
      >
        <AboutDockIcon />
      </DockItem>

      <DockItem
        label="Resume"
        isActive={activeModalType === 'resume'}
        onClick={() => onOpenWindow('resume')}
      >
        <ResumeDockIcon />
      </DockItem>

      <DockItem
        label="All Projects"
        isActive={activeModalType === 'archive' || activeModalType === 'project'}
        onClick={() => onOpenWindow('archive')}
      >
        <ProjectsDockIcon />
      </DockItem>

      <DockItem
        label="Field Notes"
        isActive={activeModalType === 'notes'}
        onClick={() => onOpenWindow('notes')}
      >
        <NotesDockIcon />
      </DockItem>

      <div
        aria-hidden="true"
        className="w-px h-7 sm:h-10 bg-white/25 rounded-full mx-0.5 self-center mb-1.5"
      />

      <DockItem label="GitHub" href={links.github}>
        <GitHubDockIcon />
      </DockItem>

      <DockItem label="LinkedIn" href={links.linkedin}>
        <LinkedInDockIcon />
      </DockItem>

      <DockItem
        label="Contact"
        isActive={activeModalType === 'contact'}
        onClick={() => onOpenWindow('contact')}
      >
        <ContactDockIcon />
      </DockItem>
    </nav>
  );
}
