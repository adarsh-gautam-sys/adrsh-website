import React, { useState } from 'react';
import { ExternalLink, GitMerge, GitPullRequest, Star } from 'lucide-react';
import { OPEN_SOURCE } from '../../data/openSource';

export function OpenSourceWindow() {
  const [statusFilter, setStatusFilter] = useState('all');

  const visiblePRs = OPEN_SOURCE.featuredPRs.filter((pr) =>
    statusFilter === 'all' ? true : pr.status === statusFilter
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Banner */}
      <div className="w-full overflow-hidden rounded-2xl border border-[#e5e5ea] bg-[#0e0e10] flex items-center justify-center">
        <img
          src="/images/projects/open-source.svg"
          alt="Open source contributions summary"
          className="w-full max-h-[250px] object-contain block"
        />
      </div>

      {/* Role Summary */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
            {OPEN_SOURCE.role} — {OPEN_SOURCE.program}
          </h3>
          <span className="text-xs font-mono text-[#6e6e73]">
            {OPEN_SOURCE.period} · {OPEN_SOURCE.location}
          </span>
        </div>
        <p className="text-sm text-[#515154] leading-relaxed m-0">{OPEN_SOURCE.summary}</p>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { label: 'Merged PRs', value: OPEN_SOURCE.stats.mergedPRs },
          { label: 'Total PRs Authored', value: OPEN_SOURCE.stats.totalPRs },
          { label: 'Yearly Contributions', value: OPEN_SOURCE.stats.yearlyContributions },
          { label: 'Upstream Repos', value: OPEN_SOURCE.stats.repositories },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] px-3.5 py-2.5"
          >
            <div className="font-mono tabular-nums text-lg font-semibold text-[#1d1d1f]">
              {stat.value}
            </div>
            <div className="text-[11px] text-[#6e6e73]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Spotlighted Repositories */}
      <section className="space-y-2.5">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Upstream Repositories
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {OPEN_SOURCE.repositories.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#e5e5ea] bg-[#fbfbfd] hover:bg-[#f5f5f7] p-3.5 flex flex-col gap-1.5 transition-colors no-underline"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#1d1d1f] group-hover:text-[#0066dd] truncate">
                  {repo.label}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6e6e73] shrink-0">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                  {repo.stars}
                </span>
              </div>
              <p className="text-xs text-[#515154] leading-snug m-0">{repo.highlight}</p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-mono">
                {repo.mergedCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                    {repo.mergedCount} merged
                  </span>
                )}
                {repo.openCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {repo.openCount} open
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Engineering PRs */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
            Featured Pull Requests (Direct Diffs)
          </h4>
          <div className="flex items-center gap-1 bg-[#f5f5f7] p-0.5 rounded-lg border border-[#e5e5ea]">
            {[
              { id: 'all', label: `All (${OPEN_SOURCE.featuredPRs.length})` },
              {
                id: 'merged',
                label: `Merged (${OPEN_SOURCE.featuredPRs.filter((p) => p.status === 'merged').length})`,
              },
              {
                id: 'open',
                label: `Open (${OPEN_SOURCE.featuredPRs.filter((p) => p.status === 'open').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer border-0 transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-white text-[#1d1d1f] shadow-xs'
                    : 'bg-transparent text-[#6e6e73] hover:text-[#1d1d1f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {visiblePRs.map((pr) => (
            <a
              key={`${pr.repo}-${pr.number}`}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#e5e5ea] hover:border-[#c7c7cc] bg-white p-3.5 flex flex-col gap-1.5 transition-colors no-underline"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {pr.status === 'merged' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-violet-50 text-violet-700 border border-violet-200 shrink-0">
                      <GitMerge className="w-3 h-3" />
                      Merged
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      <GitPullRequest className="w-3 h-3" />
                      Open PR
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-[#6e6e73] truncate">
                    {pr.repo} #{pr.number}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#86868b] group-hover:text-[#0066dd]">
                  {pr.category}
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
              <div className="text-sm font-medium text-[#1d1d1f] group-hover:text-[#0066dd] leading-snug">
                {pr.title}
              </div>
              <p className="text-xs text-[#515154] leading-relaxed m-0">{pr.impact}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
