import { useState } from 'react';
import { GripVertical, LayoutTemplate, Plus, Trash2 } from 'lucide-react';
import { SECTION_LABELS, type SectionType, type SiteSection } from '../../data/websiteTemplates';

const LIBRARY: SectionType[] = ['navbar', 'hero', 'features', 'services', 'cards', 'stats', 'pricing', 'testimonials', 'faq', 'cta', 'gallery', 'footer'];

export function ComponentLibrary({ sections, selectedId, onAdd, onSelect, onReorder, onRemove }: {
  sections: SiteSection[]; selectedId: string | null; onAdd: (t: SectionType) => void; onSelect: (id: string) => void;
  onReorder: (from: number, to: number) => void; onRemove: (id: string) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  return (
    <div className="flex h-full flex-col gap-4 overflow-hidden">
      <div>
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Component library</div>
        <div className="grid grid-cols-2 gap-1.5">
          {LIBRARY.map((t) => (
            <button key={t} type="button" onClick={() => onAdd(t)} className="group flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-800/60 px-2 py-2 text-left text-[13px] font-medium text-slate-200 transition hover:border-blue-400 hover:bg-blue-500/15">
              <Plus size={13} className="text-blue-400" /> {SECTION_LABELS[t]}
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <LayoutTemplate size={13} /> Page layers <span className="font-normal normal-case tracking-normal text-slate-500">(drag to reorder)</span>
        </div>
        <div className="scroll-thin min-h-0 flex-1 space-y-1 overflow-auto pr-1">
          {sections.length === 0 && <div className="rounded-lg border border-dashed border-slate-700 p-3 text-center text-xs text-slate-500">Empty page — add a component above.</div>}
          {sections.map((s, i) => (
            <div
              key={s.id}
              draggable
              onDragStart={(e) => { setDragIndex(i); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); }}
              onDragOver={(e) => { e.preventDefault(); setOverIndex(i); }}
              onDragLeave={() => setOverIndex((o) => (o === i ? null : o))}
              onDrop={(e) => { e.preventDefault(); if (dragIndex !== null && dragIndex !== i) onReorder(dragIndex, i); setDragIndex(null); setOverIndex(null); }}
              onDragEnd={() => { setDragIndex(null); setOverIndex(null); }}
              onClick={() => onSelect(s.id)}
              className={`group flex cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-[13px] transition ${selectedId === s.id ? 'border-blue-400 bg-blue-500/15 text-white' : 'border-transparent bg-slate-800/40 text-slate-300 hover:bg-slate-800'} ${overIndex === i && dragIndex !== i ? 'border-t-2 border-t-cyan-400' : ''} ${dragIndex === i ? 'opacity-40' : ''}`}
            >
              <GripVertical size={14} className="cursor-grab text-slate-500" />
              <span className="flex-1 truncate">{SECTION_LABELS[s.type]}{s.title ? <span className="text-slate-500"> · {s.title}</span> : null}</span>
              <button type="button" aria-label="Remove section" onClick={(e) => { e.stopPropagation(); onRemove(s.id); }} className="rounded p-0.5 text-slate-500 opacity-0 transition hover:text-red-400 group-hover:opacity-100">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
