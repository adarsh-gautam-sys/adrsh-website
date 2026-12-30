// Engineering field notes grounded directly in Adarsh's projects and systems work.

export const NOTES = [
  {
    id: 'verification-over-generation',
    number: '01',
    title: 'Verification Capacity Beats Generation Speed',
    tag: 'Agentic Systems',
    readTime: '2 min read',
    paragraphs: [
      'Pure LLM agents optimize for plausibility rather than provability. In high-stakes domains like financial settlement or budget planning, a smooth hallucinated match is strictly worse than an honest exception.',
      'In Reconciliation Copilot, a 5-pass symbolic matcher proves 89% of ledger-gateway-bank rows in under 15 ms at zero AI cost. Only the 11% genuinely ambiguous rows ever reach an LLM, and every proposal must clear a hard Python confidence gate (τ ≥ 0.70) or halt into a human exception queue.',
      'The same bifurcation powered Gatherly AI (98.94% test coverage, 100% domain math coverage): deterministic code owns arithmetic and invariants; language models own ambiguity and creativity.',
    ],
    keyTakeaway: 'Treat LLMs as bounded proposers behind deterministic code gates — never as unconstrained truth engines.',
  },
  {
    id: 'spatial-honesty',
    number: '02',
    title: 'Spatial Honesty in Geospatial ML',
    tag: 'Research ML',
    readTime: '2 min read',
    paragraphs: [
      'If you evaluate a 30-meter flood susceptibility model using standard random K-fold cross-validation, adjacent pixels end up in both train and test folds. Because nearby terrain shares elevation, slope, and drainage (Tobler’s First Law), accuracy looks brilliant while true out-of-region generalization stays untested.',
      'For Metropolitan Maceió, holding out entire 3 km × 3 km spatial blocks with StratifiedGroupKFold exposed the empirical optimism gap and still beat the published AHP-FR baseline by +0.2109 ROC-AUC (0.9407 vs 0.7298).',
      'Good validation splits feel harder during experimentation — that friction is the only reason the metric means anything.',
    ],
    keyTakeaway: 'Always design your validation split around the real axis of leakage — space, time, patient, or tenant.',
  },
  {
    id: 'multi-tenant-agents',
    number: '03',
    title: 'Hardening Multi-Tenant Agent Backends',
    tag: 'Security & OSS',
    readTime: '2 min read',
    paragraphs: [
      'When teams move an LLM prototype to FastAPI production, two subtle bugs show up repeatedly: shared singleton memory state leaking across concurrent requests, and flat Redis conversation keys enabling cross-tenant IDOR reads.',
      'Working across agentapi and EnterpriseRAG-AI reinforced that agent reliability is mostly classic backend engineering: scoped keys (tenant_id:user_id:conversation_id), request-scoped MemoryFactory dependency injection, Bandit/Gitleaks CI gates, and out-of-domain RAG confidence thresholds.',
    ],
    keyTakeaway: 'AI frameworks inherit every distributed-systems and security failure mode of web backends — solve them at the boundary.',
  },
  {
    id: 'about-this-desktop',
    number: '04',
    title: 'Navigating This Desktop',
    tag: 'Workspace Guide',
    readTime: '1 min read',
    paragraphs: [
      'Drag any of the 6 cards freely across the desktop canvas on desktop screens; if you rearrange things, a Reset Layout pill appears in the top bar.',
      'Click any card or Dock app to open a draggable macOS-style window. Use the green traffic light to expand a window, press Escape (or click outside) to close, and use Prev / Next inside case studies to browse flagship work seamlessly.',
      'Built with React 19, Vite 8, Tailwind CSS v4, self-hosted assets, and a single src/data/ layer so updates take seconds.',
    ],
    keyTakeaway: 'Shortcut: press Esc anytime to close the active window and return to the canvas.',
  },
];
