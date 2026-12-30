import React, { useState } from 'react';
import { NOTES } from '../../data/notes';

export function NotesWindow() {
  const [selectedId, setSelectedId] = useState(NOTES[0].id);
  const current = NOTES.find((n) => n.id === selectedId) || NOTES[0];

  return (
    <div className="flex flex-col gap-5">
      {/* Note Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {NOTES.map((note) => {
          const isSelected = note.id === current.id;
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => setSelectedId(note.id)}
              className={`text-left rounded-xl p-2.5 border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                  : 'bg-[#f5f5f7] text-[#3a3a3c] border-[#e5e5ea] hover:bg-[#ebebf0]'
              }`}
            >
              <div
                className={`font-mono text-[10px] ${
                  isSelected ? 'text-zinc-400' : 'text-[#86868b]'
                }`}
              >
                {note.number} · {note.tag}
              </div>
              <div className="text-xs font-medium mt-0.5 line-clamp-2 leading-snug">
                {note.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Note Body */}
      <article className="space-y-4">
        <header className="space-y-1">
          <div className="text-[11px] font-mono text-[#86868b]">
            Field Note {current.number} · {current.tag} · {current.readTime}
          </div>
          <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#1d1d1f] m-0">
            {current.title}
          </h3>
        </header>

        <div className="space-y-3 text-sm text-[#3a3a3c] leading-relaxed">
          {current.paragraphs.map((para) => (
            <p key={para} className="m-0">
              {para}
            </p>
          ))}
        </div>

        <blockquote className="m-0 rounded-xl bg-[#f5f5f7] border-l-4 border-[#0066dd] px-4 py-3 text-sm font-medium text-[#1d1d1f]">
          {current.keyTakeaway}
        </blockquote>
      </article>
    </div>
  );
}
