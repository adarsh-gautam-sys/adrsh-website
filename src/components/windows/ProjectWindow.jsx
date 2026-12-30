import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubGlyph } from '../icons/DockIcons';
import { PROJECTS } from '../../data/projects';

export function ProjectWindow({ project, fromArchive, onBackToArchive, onSelectProject, onOpenArchive }) {
  const flagshipList = PROJECTS.filter((p) => p.tier === 'flagship');
  const currentFlagshipIdx = flagshipList.findIndex((p) => p.id === project.id);
  const prevProject =
    currentFlagshipIdx >= 0
      ? flagshipList[(currentFlagshipIdx - 1 + flagshipList.length) % flagshipList.length]
      : null;
  const nextProject =
    currentFlagshipIdx >= 0
      ? flagshipList[(currentFlagshipIdx + 1) % flagshipList.length]
      : null;

  return (
    <div className="flex flex-col gap-5">
      {fromArchive && (
        <button
          type="button"
          onClick={onBackToArchive}
          className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-[#0066dd] hover:underline cursor-pointer bg-transparent border-0 p-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Projects</span>
        </button>
      )}

      {/* Hero Visual or Editorial Header */}
      {project.thumbnail ? (
        <div className="w-full overflow-hidden rounded-2xl border border-[#e5e5ea] bg-[#0e0e10] flex items-center justify-center">
          <img
            src={project.thumbnail}
            alt={`${project.title} architecture visual`}
            className="w-full max-h-[290px] object-contain block"
          />
        </div>
      ) : (
        <div className="rounded-2xl bg-[#16171a] text-white p-5 border border-black/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              {project.category} · {project.year}
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-white mt-1 mb-0">
              {project.title}
            </h3>
          </div>
          <Layers className="w-7 h-7 text-zinc-500 shrink-0" />
        </div>
      )}

      {/* Title, Badges & Action Links */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                  badge.toLowerCase().includes('patent')
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : badge.toLowerCase().includes('live')
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#f5f5f7] text-[#515154] border border-[#e5e5ea]'
                }`}
              >
                {badge}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
            {project.title}
          </h3>
          <p className="text-sm text-[#515154] leading-relaxed m-0">{project.tagline}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#0066dd] hover:bg-[#0055ba] text-white transition-colors no-underline"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#1d1d1f] hover:bg-black text-white transition-colors no-underline"
          >
            <GitHubGlyph className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
        </div>
      </div>

      {/* Verified Metrics Strip */}
      {project.metrics?.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] px-3.5 py-2.5"
            >
              <div className="font-mono tabular-nums text-base font-semibold text-[#1d1d1f] leading-tight">
                {metric.value}
              </div>
              <div className="text-[11px] text-[#6e6e73] mt-0.5">{metric.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Problem */}
      <section className="space-y-1.5">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Problem Statement
        </h4>
        <p className="text-sm text-[#3a3a3c] leading-relaxed m-0">{project.problem}</p>
      </section>

      {/* Architecture */}
      <section className="space-y-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          System Architecture &amp; Pipeline
        </h4>
        <ol className="m-0 pl-4 space-y-1.5 text-sm text-[#3a3a3c] leading-relaxed list-decimal">
          {project.architecture.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Highlights */}
      <section className="space-y-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Key Engineering Highlights
        </h4>
        <ul className="m-0 pl-4 space-y-1.5 text-sm text-[#3a3a3c] leading-relaxed list-disc">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Tech Stack */}
      <section className="space-y-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Technology Stack
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-[#f5f5f7] border border-[#e5e5ea] font-mono text-[11px] text-[#3a3a3c]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="pt-4 mt-1 border-t border-[#e5e5ea] flex items-center justify-between gap-2 text-xs">
        {prevProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id, false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] font-medium cursor-pointer border-0 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="truncate max-w-[130px] sm:max-w-[200px]">{prevProject.title}</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onOpenArchive}
          className="px-3 py-1.5 rounded-lg text-[#515154] hover:text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium cursor-pointer border-0 bg-transparent transition-colors"
        >
          All 16 Projects
        </button>

        {nextProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id, false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] font-medium cursor-pointer border-0 transition-colors"
          >
            <span className="truncate max-w-[130px] sm:max-w-[200px]">{nextProject.title}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span />
        )}
      </footer>
    </div>
  );
}
