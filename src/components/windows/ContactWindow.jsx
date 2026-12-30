import React, { useState } from 'react';
import { Check, Copy, ExternalLink, FileDown, Mail, MapPin } from 'lucide-react';
import { GitHubGlyph, LinkedInGlyph } from '../icons/DockIcons';
import { PROFILE } from '../../data/profile';

export function ContactWindow() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = PROFILE.links.email;
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="space-y-1.5">
        <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
          Get in Touch
        </h3>
        <p className="text-sm text-[#515154] leading-relaxed m-0">
          Best reached via email or LinkedIn for AI/ML engineering internships, research collaborations, or open-source work.
        </p>
      </div>

      {/* Primary Email Card */}
      <div className="rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#1d1d1f] text-white flex items-center justify-center shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#86868b]">
              Direct Email
            </div>
            <div className="text-sm font-medium text-[#1d1d1f] truncate">{PROFILE.email}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#fbfbfd] border border-[#d2d2d7] text-xs font-medium text-[#1d1d1f] cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <a
            href={PROFILE.links.email}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066dd] hover:bg-[#0055ba] text-white text-xs font-medium no-underline transition-colors"
          >
            <span>Send Mail</span>
          </a>
        </div>
      </div>

      {/* Social Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-[#e5e5ea] hover:border-[#c7c7cc] bg-white p-3.5 flex items-center justify-between gap-2 no-underline transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <GitHubGlyph className="w-4 h-4 text-[#1d1d1f]" />
            <div>
              <div className="text-sm font-medium text-[#1d1d1f]">GitHub</div>
              <div className="text-xs font-mono text-[#6e6e73]">@{PROFILE.githubHandle}</div>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-[#86868b]" />
        </a>

        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-[#e5e5ea] hover:border-[#c7c7cc] bg-white p-3.5 flex items-center justify-between gap-2 no-underline transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <LinkedInGlyph className="w-4 h-4 text-[#0A66C2]" />
            <div>
              <div className="text-sm font-medium text-[#1d1d1f]">LinkedIn</div>
              <div className="text-xs font-mono text-[#6e6e73]">in/adarshgautam01</div>
            </div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 text-[#86868b]" />
        </a>
      </div>

      {/* Location + PDF Footer */}
      <div className="pt-3 border-t border-[#e5e5ea] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6e6e73]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" />
          {PROFILE.location} (IST · UTC+5:30)
        </span>
        <a
          href={PROFILE.resumePdfUrl}
          download="Adarsh_Gautam_Resume.pdf"
          className="inline-flex items-center gap-1 text-[#0066dd] hover:underline font-medium no-underline"
        >
          <FileDown className="w-3.5 h-3.5" />
          <span>Download Resume PDF</span>
        </a>
      </div>
    </div>
  );
}
