import React, { useCallback, useMemo, useState } from 'react';
import { ExternalLink, FileDown } from 'lucide-react';
import { PROFILE } from './data/profile';
import { DESKTOP_CARDS, PROJECTS } from './data/projects';
import { useMediaQuery } from './hooks/useMediaQuery';
import { MenuBar } from './components/MenuBar';
import { ProjectCard } from './components/ProjectCard';
import { DockBar } from './components/DockBar';
import { WindowShell } from './components/WindowShell';
import { BootSplash } from './components/BootSplash';
import { ProjectWindow } from './components/windows/ProjectWindow';
import { OpenSourceWindow } from './components/windows/OpenSourceWindow';
import { AboutWindow } from './components/windows/AboutWindow';
import { ResumeWindow } from './components/windows/ResumeWindow';
import { ProjectsArchiveWindow } from './components/windows/ProjectsArchiveWindow';
import { NotesWindow } from './components/windows/NotesWindow';
import { ContactWindow } from './components/windows/ContactWindow';

export function App() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [activeModal, setActiveModal] = useState(null);
  const [resetKey, setResetKey] = useState(0);
  const [hasMovedCards, setHasMovedCards] = useState(false);
  const [cardOrder, setCardOrder] = useState(() => DESKTOP_CARDS.map((c) => c.id));

  const closeModal = useCallback(() => setActiveModal(null), []);

  const handleOpenWindow = useCallback((type) => {
    setActiveModal({ type });
  }, []);

  const handleSelectProject = useCallback((projectId, fromArchive = false) => {
    setActiveModal({ type: 'project', projectId, fromArchive });
  }, []);

  const handleCardOpen = useCallback(
    (card) => {
      if (card.kind === 'project') {
        handleSelectProject(card.projectId, false);
      } else if (card.kind === 'opensource') {
        setActiveModal({ type: 'opensource' });
      } else if (card.kind === 'archive') {
        setActiveModal({ type: 'archive' });
      }
    },
    [handleSelectProject]
  );

  const handleBringToFront = useCallback((cardId) => {
    setCardOrder((prev) => [...prev.filter((id) => id !== cardId), cardId]);
  }, []);

  const handleAnyMoved = useCallback(() => {
    setHasMovedCards(true);
  }, []);

  const handleResetLayout = useCallback(() => {
    setResetKey((k) => k + 1);
    setHasMovedCards(false);
  }, []);

  const activeProject = useMemo(() => {
    if (activeModal?.type !== 'project') return null;
    return PROJECTS.find((p) => p.id === activeModal.projectId) || null;
  }, [activeModal]);

  const modalConfig = useMemo(() => {
    if (!activeModal) return null;
    switch (activeModal.type) {
      case 'project':
        if (!activeProject) return null;
        return {
          title: activeProject.title,
          isWide: true,
          headerAction: (
            <a
              href={activeProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#515154] hover:text-[#0066dd] no-underline"
            >
              <span className="hidden sm:inline">GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ),
          body: (
            <ProjectWindow
              project={activeProject}
              fromArchive={Boolean(activeModal.fromArchive)}
              onBackToArchive={() => setActiveModal({ type: 'archive' })}
              onSelectProject={handleSelectProject}
              onOpenArchive={() => setActiveModal({ type: 'archive' })}
            />
          ),
        };
      case 'opensource':
        return {
          title: "Open Source · GSSoC '26",
          isWide: true,
          headerAction: (
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#515154] hover:text-[#0066dd] no-underline"
            >
              <span className="hidden sm:inline">Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ),
          body: <OpenSourceWindow />,
        };
      case 'about':
        return {
          title: 'About Adarsh Gautam',
          isWide: false,
          body: <AboutWindow onOpenWindow={handleOpenWindow} />,
        };
      case 'resume':
        return {
          title: 'Resume — Adarsh Gautam',
          isWide: true,
          headerAction: (
            <a
              href={PROFILE.resumePdfUrl}
              download="Adarsh_Gautam_Resume.pdf"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0066dd] hover:underline no-underline"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF</span>
            </a>
          ),
          body: (
            <ResumeWindow
              onSelectProject={(id) => handleSelectProject(id, false)}
              onOpenOpenSource={() => setActiveModal({ type: 'opensource' })}
            />
          ),
        };
      case 'archive':
        return {
          title: 'All Projects (16)',
          isWide: true,
          body: <ProjectsArchiveWindow onSelectProject={handleSelectProject} />,
        };
      case 'notes':
        return {
          title: 'Engineering Field Notes',
          isWide: false,
          body: <NotesWindow />,
        };
      case 'contact':
        return {
          title: 'Contact',
          isWide: false,
          body: <ContactWindow />,
        };
      default:
        return null;
    }
  }, [activeModal, activeProject, handleOpenWindow, handleSelectProject]);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#141416]">
      <BootSplash />
      {/* 1. Monochrome Portrait Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url("${PROFILE.wallpaperUrl}")`,
          backgroundPosition: isMobile ? '58% 12%' : '56% center',
        }}
      />

      {/* 2. Atmospheric Gradient Scrim */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,16,18,0.28) 0%, rgba(16,16,18,0.08) 40%, rgba(0,0,0,0.58) 100%)',
        }}
      />

      {/* 3. Progressive Bottom Blur Layer (matches template signature) */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full pointer-events-none z-[1]"
        style={{
          height: isMobile ? '36%' : '45%',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 48%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 48%)',
        }}
      />

      {/* 4. Minimal Translucent Top Status Bar */}
      <MenuBar
        hasMovedCards={hasMovedCards && !isMobile}
        onResetLayout={handleResetLayout}
        onOpenAbout={() => handleOpenWindow('about')}
        onOpenResume={() => handleOpenWindow('resume')}
      />

      {/* 5. Interactive Desktop Canvas (Desktop) or Responsive Grid (Mobile) */}
      <main
        aria-label="Adarsh Gautam portfolio desktop"
        className={
          isMobile
            ? 'relative z-10 h-full overflow-y-auto pt-12 pb-[86px] px-3 flex flex-col justify-between'
            : 'relative z-10 w-full h-full'
        }
      >
        {isMobile ? (
          <>
            <div className="pt-2 pb-4 max-w-[230px]">
              <h1 className="text-xl font-semibold tracking-[-0.03em] text-white desktop-label-shadow m-0">
                {PROFILE.name}
              </h1>
              <p className="text-xs text-white/85 desktop-label-shadow mt-1 mb-0 leading-snug">
                AI/ML Engineer · 241 Merged OSS PRs
              </p>
            </div>

            <div className="grid grid-cols-3 gap-x-2 gap-y-2.5 mt-auto">
              {DESKTOP_CARDS.map((card) => (
                <ProjectCard
                  key={card.id}
                  card={card}
                  isMobile={true}
                  onOpen={handleCardOpen}
                />
              ))}
            </div>
          </>
        ) : (
          DESKTOP_CARDS.map((card) => (
            <ProjectCard
              key={card.id}
              card={card}
              isMobile={false}
              zIndex={2 + cardOrder.indexOf(card.id)}
              onBringToFront={() => handleBringToFront(card.id)}
              onOpen={handleCardOpen}
              resetKey={resetKey}
              onAnyMoved={handleAnyMoved}
            />
          ))
        )}
      </main>

      {/* 6. Floating Glassmorphic Dock */}
      <DockBar
        activeModalType={activeModal?.type || null}
        onOpenWindow={handleOpenWindow}
        links={PROFILE.links}
      />

      {/* 7. Focused Draggable Window */}
      {modalConfig && (
        <WindowShell
          key={`${activeModal.type}-${activeModal.projectId || ''}`}
          title={modalConfig.title}
          isWide={modalConfig.isWide}
          isMobile={isMobile}
          headerAction={modalConfig.headerAction}
          onClose={closeModal}
        >
          {modalConfig.body}
        </WindowShell>
      )}
    </div>
  );
}

export default App;
