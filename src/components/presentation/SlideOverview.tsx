import { SECTIONS, slides, type SectionId } from '../../data/slides';
import { Overlay } from './Overlay';
import { SlideThumb } from './SlideRenderer';

export function SlideOverview({ open, onClose, current, onSelect }: { open: boolean; onClose: () => void; current: number; onSelect: (i: number) => void }) {
  const sections = Object.keys(SECTIONS) as SectionId[];
  return (
    <Overlay open={open} onClose={onClose} wide title={<span>Slide overview <span className="ml-2 text-sm font-normal text-slate-400">click a slide to jump · Esc to close</span></span>}>
      <div className="space-y-8 p-6">
        {sections.map((sid) => (
          <div key={sid}>
            <div className="mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: SECTIONS[sid].color }}>
              <span className="h-[3px] w-8 rounded" style={{ background: SECTIONS[sid].color }} />
              Section {sid} · {SECTIONS[sid].name}
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
              {slides.map((s, i) => s.section !== sid ? null : (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { onSelect(i); onClose(); }}
                  className={`group overflow-hidden rounded-xl border-2 text-left transition hover:-translate-y-1 hover:border-blue-400 ${i === current ? 'border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,.35)]' : 'border-slate-800'}`}
                >
                  {open && <SlideThumb index={i} />}
                  <div className="flex items-center gap-2 bg-[#111827] px-3 py-2">
                    <span className="code-font text-xs text-slate-500">{String(s.id).padStart(2, '0')}</span>
                    <span className="truncate text-sm font-semibold text-slate-200">{s.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Overlay>
  );
}
