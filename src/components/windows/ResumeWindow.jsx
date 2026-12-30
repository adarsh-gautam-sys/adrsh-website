import React from 'react';
import { ArrowUpRight, Check, Copy, FileDown } from 'lucide-react';
import { GitHubGlyph, LinkedInGlyph } from '../icons/DockIcons';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { PROFILE } from '../../data/profile';
import { OPEN_SOURCE } from '../../data/openSource';
import { PROJECTS } from '../../data/projects';

export function ResumeWindow({ onSelectProject, onOpenOpenSource }) {
  const { copied, copy: handleCopyEmail } = useCopyToClipboard(PROFILE.email, PROFILE.links.email);
  const flagshipProjects = PROJECTS.filter((p) => p.tier === 'flagship');
  const repoLabels = OPEN_SOURCE.repositories.map((r) => r.label);
  const repoSummary =
    repoLabels.length > 1
      ? `${repoLabels.slice(0, -1).join(', ')} & ${repoLabels[repoLabels.length - 1]}`
      : repoLabels[0] || '';

  return (
    <div className="flex flex-col gap-5">
      {/* Header + Sticky Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#e5e5ea]">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
            {PROFILE.name}
          </h3>
          <p className="text-xs text-[#6e6e73] mt-1 mb-0">
            {PROFILE.location} · {PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.resumePdfUrl}
            download="Adarsh_Gautam_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066dd] hover:bg-[#0055ba] text-white text-xs font-medium no-underline transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] text-xs font-medium border border-[#e5e5ea] cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-xl bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] border border-[#e5e5ea] transition-colors"
          >
            <GitHubGlyph className="w-3.5 h-3.5" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 rounded-xl bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] border border-[#e5e5ea] transition-colors"
          >
            <LinkedInGlyph className="w-3.5 h-3.5 text-[#0A66C2]" />
          </a>
        </div>
      </div>

      {/* Education */}
      <section className="space-y-2.5">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">Education</h4>
        <div className="space-y-2">
          {PROFILE.education.map((edu) => (
            <div key={edu.institution} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
              <div>
                <div className="text-sm font-semibold text-[#1d1d1f]">{edu.institution}</div>
                <div className="text-xs text-[#515154]">{edu.degree}</div>
              </div>
              <div className="text-xs font-mono text-[#6e6e73] sm:text-right">
                {edu.period} · {edu.location}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">Experience</h4>
          <button
            type="button"
            onClick={onOpenOpenSource}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0066dd] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            <span>Inspect PRs</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] p-4 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <div>
              <div className="text-sm font-semibold text-[#1d1d1f]">
                {OPEN_SOURCE.role} — {OPEN_SOURCE.program}
              </div>
              <div className="text-xs text-[#6e6e73]">{repoSummary}</div>
            </div>
            <span className="text-xs font-mono text-[#6e6e73]">
              {OPEN_SOURCE.period} · {OPEN_SOURCE.location}
            </span>
          </div>
          <ul className="m-0 pl-4 space-y-1.5 text-xs text-[#3a3a3c] leading-relaxed list-disc">
            <li>
              Contributed <strong>{OPEN_SOURCE.stats.mergedPRs} merged PRs</strong> across {OPEN_SOURCE.stats.repositories} upstream repositories ({OPEN_SOURCE.stats.yearlyContributions} yearly GitHub contributions), including Bandit/pip-audit/Gitleaks Security CI, out-of-domain RAG anti-hallucination guard, and query audit-log APIs in <code>EnterpriseRAG-AI</code>.
            </li>
            <li>
              Modularized the ML story detection pipeline with unit tests, moved streak enforcement server-side, and fixed Socket.IO JWT re-authentication in <code>story-spark-ai</code> alongside merged contributions to <code>dreamshift</code>, <code>DevPath</code>, and <code>EaseMotion-css</code>.
            </li>
          </ul>
        </div>
      </section>

      {/* Flagship Projects */}
      <section className="space-y-2.5">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Selected Projects (Click to Open Case Study)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {flagshipProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              className="text-left rounded-xl border border-[#e5e5ea] hover:border-[#0066dd]/50 bg-white hover:bg-[#fbfbfd] p-3.5 flex flex-col gap-1 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-sm font-semibold text-[#1d1d1f]">{project.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#86868b] shrink-0" />
              </div>
              <p className="text-xs text-[#515154] leading-snug m-0">{project.tagline}</p>
              <div className="text-[11px] font-mono text-[#0066dd] pt-0.5">
                {project.metrics[0]?.value} {project.metrics[0]?.label}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="space-y-2.5">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          Technical Skills
        </h4>
        <div className="space-y-2">
          {PROFILE.skills.map((row) => (
            <div
              key={row.group}
              className="grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-1 sm:gap-3 text-xs items-baseline"
            >
              <span className="font-semibold text-[#1d1d1f]">{row.group}</span>
              <span className="text-[#515154] leading-relaxed">{row.items.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Achievements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#e5e5ea]">
        <section className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
            Certifications
          </h4>
          <ul className="m-0 pl-4 space-y-1 text-xs text-[#3a3a3c] list-disc">
            {PROFILE.certifications.map((cert) => (
              <li key={cert.name}>
                <strong className="font-medium text-[#1d1d1f]">{cert.name}</strong> — {cert.issuer}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
            Patent &amp; Achievements
          </h4>
          <ul className="m-0 pl-4 space-y-1 text-xs text-[#3a3a3c] list-disc">
            {PROFILE.achievements.map((ach) => (
              <li key={ach.title}>
                <strong className="font-medium text-[#1d1d1f]">{ach.title}</strong> — {ach.detail}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
