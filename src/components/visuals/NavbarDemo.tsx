import { useState } from 'react';
import { Menu, TriangleAlert, X } from 'lucide-react';

const LINKS = ['Home', 'Features', 'Pricing', 'Contact'];

/**
 * A real, working navbar whose features appear level by level, mirroring the code snapshots:
 * 0 empty nav · 1 logo · 2 links · 3 CTA · 4+ responsive menu
 */
export function NavbarDemo({ level, mobile, scale = 1, brand = 'Nova' }: { level: number; mobile: boolean; scale?: number; brand?: string }) {
  const [open, setOpen] = useState(false);
  const responsive = level >= 4;
  const f = (n: number) => n * scale;
  return (
    <div data-interactive style={{ fontSize: f(15) }} className="relative w-full">
      <nav
        className="flex items-center justify-between border-b border-white/10 bg-[#0f1629] text-white"
        style={{ padding: `${f(12)}px ${f(mobile ? 14 : 24)}px`, minHeight: f(56), outline: level === 0 ? '2px dashed rgba(148,163,184,.4)' : undefined }}
      >
        {level === 0 && <span className="text-slate-500" style={{ fontSize: f(14) }}>&lt;nav&gt; — empty container</span>}
        {level >= 1 && (
          <a className="flex items-center gap-2 font-extrabold" style={{ fontSize: f(19) }}>
            <span className="rounded-md bg-gradient-to-br from-blue-500 to-violet-500" style={{ width: f(24), height: f(24) }} />
            {brand}
          </a>
        )}
        {level >= 2 && (!mobile || !responsive) && (
          <ul className={`flex items-center text-slate-300 ${mobile ? 'overflow-hidden whitespace-nowrap' : ''}`} style={{ gap: f(mobile ? 10 : 24), fontSize: f(mobile ? 13 : 15) }}>
            {LINKS.map((l) => <li key={l}>{l}</li>)}
          </ul>
        )}
        <div className="flex items-center" style={{ gap: f(10) }}>
          {level >= 3 && (!mobile || !responsive) && (
            <button type="button" className="whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 font-bold" style={{ padding: `${f(7)}px ${f(14)}px`, fontSize: f(14) }}>Get Started</button>
          )}
          {responsive && mobile && (
            <button type="button" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)} className="rounded-md border border-white/20" style={{ padding: f(6) }}>
              {open ? <X size={f(20)} /> : <Menu size={f(20)} />}
            </button>
          )}
        </div>
      </nav>
      {responsive && mobile && open && (
        <div className="flex flex-col border-b border-white/10 bg-[#141d35] text-white" style={{ padding: f(14), gap: f(10) }}>
          {LINKS.map((l) => <span key={l} className="font-semibold">{l}</span>)}
          <span className="rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 text-center font-bold" style={{ padding: f(8) }}>Get Started</span>
        </div>
      )}
      {mobile && !responsive && level >= 2 && (
        <div className="flex items-center gap-1 bg-amber-500/15 text-amber-300" style={{ padding: `${f(4)}px ${f(10)}px`, fontSize: f(12) }}>
          <TriangleAlert size={f(13)} /> Links are squeezed on mobile — needs a responsive menu
        </div>
      )}
    </div>
  );
}
