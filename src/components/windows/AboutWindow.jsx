import React, { useState } from 'react';
import { Award, ExternalLink, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function AboutWindow({ onOpenWindow }) {
  const [showAscii, setShowAscii] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      {/* Header Profile Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#e5e5ea] bg-[#141416] flex items-center justify-center shadow-sm">
            {showAscii ? (
              <img
                src={PROFILE.avatarAsciiUrl}
                alt="ASCII portrait of Adarsh Gautam"
                className="w-full h-full object-contain p-1 bg-white"
              />
            ) : (
              <img
                src={PROFILE.wallpaperUrl}
                alt="Adarsh Gautam monochrome portrait"
                className="w-full h-full object-cover object-[62%_22%]"
              />
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowAscii((v) => !v)}
            className="text-[11px] font-mono text-[#0066dd] hover:underline bg-transparent border-0 p-0 cursor-pointer"
          >
            {showAscii ? 'Show Photo' : 'Show GitHub ASCII'}
          </button>
        </div>

        <div className="space-y-1.5 min-w-0">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
            {PROFILE.name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6e6e73]">
            <span>{PROFILE.role}</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {PROFILE.location}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-2.5 text-sm text-[#3a3a3c] leading-relaxed">
        <p className="m-0">{PROFILE.bio}</p>
        <p className="m-0">{PROFILE.extendedBio}</p>
      </div>

      {/* Dual-Degree Education */}
      <section className="space-y-2.5">
        <h4 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          <GraduationCap className="w-3.5 h-3.5" />
          Education
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PROFILE.education.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-xl bg-[#f5f5f7] border border-[#e5e5ea] p-3.5 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-[#6e6e73]">{edu.period}</span>
                <span className="text-[11px] text-[#86868b]">{edu.location}</span>
              </div>
              <div className="text-sm font-semibold text-[#1d1d1f] leading-snug">
                {edu.institution}
              </div>
              <div className="text-xs text-[#515154]">{edu.degree}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Patent & Honors */}
      <section className="space-y-2.5">
        <h4 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#86868b] m-0">
          <Award className="w-3.5 h-3.5" />
          Patent &amp; Recognitions
        </h4>
        <div className="space-y-2">
          {PROFILE.achievements.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#e5e5ea] bg-white p-3 flex items-start justify-between gap-3"
            >
              <div className="space-y-0.5 min-w-0">
                <div className="text-sm font-medium text-[#1d1d1f] flex items-center gap-1.5 flex-wrap">
                  <span>{item.title}</span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-[#0066dd] hover:underline"
                      aria-label="View patent announcement"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-xs text-[#515154] m-0">{item.detail}</p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#f5f5f7] border border-[#e5e5ea] font-mono text-[11px] font-medium text-[#1d1d1f] shrink-0">
                {item.metric}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <div className="pt-3 border-t border-[#e5e5ea] flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenWindow('resume')}
          className="px-3.5 py-2 rounded-xl bg-[#1d1d1f] hover:bg-black text-white text-xs font-medium cursor-pointer border-0 transition-colors"
        >
          View Interactive Resume
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('archive')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f5f5f7] hover:bg-[#ebebf0] text-[#1d1d1f] text-xs font-medium cursor-pointer border border-[#e5e5ea] transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#0066dd]" />
          <span>Explore 16 Projects</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('contact')}
          className="px-3.5 py-2 rounded-xl bg-transparent hover:bg-[#f5f5f7] text-[#515154] text-xs font-medium cursor-pointer border border-[#e5e5ea] transition-colors"
        >
          Get in Touch
        </button>
      </div>
    </div>
  );
}
