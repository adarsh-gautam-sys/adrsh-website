import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { GitHubGlyph } from '../icons/DockIcons';
import { PROJECTS, PROJECT_CATEGORIES } from '../../data/projects';
import { filterProjects } from '../../lib/filterProjects';

export function ProjectsArchiveWindow({ onSelectProject }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterProjects(PROJECTS, { category, query }),
    [category, query]
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Search + Category Pills */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#86868b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 16 projects by name, tech stack, or domain..."
            aria-label="Search projects"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#0066dd] outline-none transition-colors"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer border transition-colors ${
                category === cat
                  ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                  : 'bg-[#f5f5f7] text-[#515154] border-[#e5e5ea] hover:bg-[#ebebf0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Count Readout */}
      <div className="text-[11px] font-mono text-[#86868b]">
        Showing {filtered.length} of {PROJECTS.length} curated repositories
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d2d2d7] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-[#1d1d1f] m-0">No matching repositories</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="text-xs text-[#0066dd] hover:underline bg-transparent border-0 cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-[#e5e5ea] hover:border-[#c7c7cc] bg-[#fbfbfd] p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id, true)}
                    className="text-left text-sm font-semibold text-[#1d1d1f] hover:text-[#0066dd] bg-transparent border-0 p-0 cursor-pointer leading-snug"
                  >
                    {project.title}
                  </button>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-[#e5e5ea] text-[#6e6e73] shrink-0">
                    {project.category}
                  </span>
                </div>

                <p className="text-xs text-[#515154] leading-relaxed m-0">{project.tagline}</p>

                <div className="flex flex-wrap gap-1 pt-0.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#e5e5ea] font-mono text-[10px] text-[#515154]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-1.5 py-0.5 font-mono text-[10px] text-[#86868b]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#e5e5ea] flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id, true)}
                  className="inline-flex items-center gap-1 font-medium text-[#0066dd] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-medium no-underline"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#515154] hover:text-[#1d1d1f] no-underline"
                  >
                    <GitHubGlyph className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
