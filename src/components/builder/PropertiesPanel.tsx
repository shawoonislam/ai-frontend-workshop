import { ArrowDown, ArrowUp, Copy, MousePointerClick, Plus, Trash2, X } from 'lucide-react';
import { SECTION_LABELS, THEMES, type SiteSection, type SiteTemplate } from '../../data/websiteTemplates';

const SWATCHES = ['#3b82f6', '#8b5cf6', '#22d3ee', '#ec4899', '#f97316', '#16a34a', '#eab308', '#ef4444', '#111111'];

const field = 'w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-blue-400';
const label = 'mb-1 block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400';

export function PropertiesPanel({ site, section, onChange, onRemove, onMove, onDuplicate, onTheme, onBrand, onDeselect }: {
  site: SiteTemplate; section: SiteSection | null; onChange: (patch: Partial<SiteSection>) => void; onRemove: () => void;
  onMove: (dir: -1 | 1) => void; onDuplicate: () => void; onTheme: (id: string) => void; onBrand: (b: string) => void; onDeselect: () => void;
}) {
  return (
    <div className="scroll-thin flex h-full flex-col gap-4 overflow-auto pr-1">
      <div>
        <div className={label}>Theme</div>
        <div className="grid grid-cols-2 gap-1.5">
          {Object.values(THEMES).map((t) => (
            <button key={t.id} type="button" onClick={() => onTheme(t.id)} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-[12px] font-medium ${site.theme.id === t.id ? 'border-blue-400 bg-blue-500/15 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
              <span className="h-4 w-4 rounded-full border border-white/20" style={{ background: `linear-gradient(135deg, ${t.bg} 50%, ${t.accent} 50%)` }} />
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {!section ? (
        <div className="space-y-3">
          <div>
            <label className={label} htmlFor="brand">Brand name</label>
            <input id="brand" className={field} value={site.brand} onChange={(e) => onBrand(e.target.value)} />
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700 p-5 text-center text-[13px] text-slate-400">
            <MousePointerClick size={22} className="text-blue-400" />
            Click any section on the canvas (or in the layer list) to edit its text, colors and spacing.
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[15px] font-bold text-white">{SECTION_LABELS[section.type]}</div>
            <button type="button" onClick={onDeselect} className="rounded p-1 text-slate-400 hover:bg-white/10" aria-label="Deselect"><X size={15} /></button>
          </div>
          <div className="flex gap-1.5">
            <button type="button" className="btn btn-ghost flex-1 px-2 py-1.5 text-[12px]" onClick={() => onMove(-1)}><ArrowUp size={13} /> Up</button>
            <button type="button" className="btn btn-ghost flex-1 px-2 py-1.5 text-[12px]" onClick={() => onMove(1)}><ArrowDown size={13} /> Down</button>
            <button type="button" className="btn btn-ghost px-2 py-1.5 text-[12px]" onClick={onDuplicate} title="Duplicate"><Copy size={13} /></button>
            <button type="button" className="btn px-2 py-1.5 text-[12px] text-red-300 hover:bg-red-500/20" onClick={onRemove} title="Remove"><Trash2 size={13} /></button>
          </div>

          {section.title !== undefined && (
            <div>
              <label className={label}>{section.type === 'navbar' || section.type === 'footer' ? 'Brand / title' : 'Heading'}</label>
              <input className={field} value={section.title} onChange={(e) => onChange({ title: e.target.value })} />
            </div>
          )}
          {section.subtitle !== undefined && (
            <div>
              <label className={label}>Text</label>
              <textarea rows={3} className={field} value={section.subtitle} onChange={(e) => onChange({ subtitle: e.target.value })} />
            </div>
          )}
          {section.cta !== undefined && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={label}>Button</label>
                <input className={field} value={section.cta} onChange={(e) => onChange({ cta: e.target.value })} />
              </div>
              {section.cta2 !== undefined && (
                <div>
                  <label className={label}>Button 2</label>
                  <input className={field} value={section.cta2} onChange={(e) => onChange({ cta2: e.target.value })} />
                </div>
              )}
            </div>
          )}

          <div>
            <div className={label}>Accent color</div>
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => onChange({ accent: undefined })} className={`h-7 rounded-md border px-2 text-[11px] ${!section.accent ? 'border-blue-400 text-white' : 'border-slate-700 text-slate-400'}`}>Theme</button>
              {SWATCHES.map((c) => (
                <button key={c} type="button" aria-label={`Accent ${c}`} onClick={() => onChange({ accent: c })} className={`h-7 w-7 rounded-md border-2 ${section.accent === c ? 'border-white' : 'border-transparent'}`} style={{ background: c }} />
              ))}
            </div>
          </div>

          {section.type !== 'navbar' && (
            <div>
              <div className={label}>Vertical spacing · {section.padding ?? 64}px</div>
              <input type="range" min={16} max={160} step={4} value={section.padding ?? 64} onChange={(e) => onChange({ padding: Number(e.target.value) })} className="w-full accent-blue-500" />
            </div>
          )}

          {['features', 'services', 'cards', 'testimonials', 'pricing', 'faq', 'stats', 'hero'].includes(section.type) && section.type !== 'hero' && (
            <div>
              <div className={label}>Alignment</div>
              <div className="flex gap-1.5">
                {(['left', 'center'] as const).map((a) => (
                  <button key={a} type="button" onClick={() => onChange({ align: a })} className={`flex-1 rounded-lg border px-2 py-1 text-[12px] capitalize ${(section.align ?? 'center') === a ? 'border-blue-400 bg-blue-500/15 text-white' : 'border-slate-700 text-slate-400'}`}>{a}</button>
                ))}
              </div>
            </div>
          )}

          {section.items && (
            <div>
              <div className={label}>{section.type === 'navbar' ? 'Links' : 'Items'}</div>
              <div className="space-y-2">
                {section.items.map((it, i) => (
                  <div key={i} className="space-y-1 rounded-lg border border-slate-800 bg-slate-900/60 p-2">
                    <div className="flex gap-1">
                      <input className={field} value={it.title} onChange={(e) => onChange({ items: section.items!.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)) })} />
                      <button type="button" aria-label="Remove item" className="rounded px-1 text-slate-500 hover:text-red-400" onClick={() => onChange({ items: section.items!.filter((_, j) => j !== i) })}><X size={14} /></button>
                    </div>
                    {it.text !== undefined && (
                      <input className={field} value={it.text} onChange={(e) => onChange({ items: section.items!.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)) })} />
                    )}
                    {it.meta !== undefined && (
                      <input className={field} value={it.meta} onChange={(e) => onChange({ items: section.items!.map((x, j) => (j === i ? { ...x, meta: e.target.value } : x)) })} />
                    )}
                  </div>
                ))}
                <button type="button" className="btn btn-ghost w-full px-2 py-1.5 text-[12px]" onClick={() => {
                  const tpl = section.items![section.items!.length - 1] ?? { title: 'New item' };
                  onChange({ items: [...section.items!, { ...tpl, title: 'New item', highlight: false }] });
                }}><Plus size={13} /> Add item</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
