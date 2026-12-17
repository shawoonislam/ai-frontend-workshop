import { useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, Blocks, CircleHelp, CreditCard, LayoutGrid, MessageSquareQuote, PanelBottom, Plus, Undo2, Wrench } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { useSlideContext } from '../components/slide/SlideContext';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { MiniSite, SiteViewport } from '../components/visuals/MiniSite';
import { cloneTemplate, defaultSection, type SiteTemplate } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const LIST = [
  { label: 'Features', icon: LayoutGrid },
  { label: 'Services', icon: Wrench },
  { label: 'Statistics', icon: BarChart3 },
  { label: 'Testimonials', icon: MessageSquareQuote },
  { label: 'Pricing', icon: CreditCard },
  { label: 'FAQ', icon: CircleHelp },
  { label: 'Footer', icon: PanelBottom },
];

function buildSite(): SiteTemplate {
  const base = cloneTemplate('saas', 'midnight');
  const nav = { ...defaultSection('navbar'), title: 'Nova' };
  const hero = { ...defaultSection('hero'), title: 'Launch your idea faster.', subtitle: 'A landing page assembled from reusable components — one click at a time.', cta: 'Get started', cta2: 'See features' };
  const stats = { ...defaultSection('stats'), title: 'Nova in numbers (demo data)', items: [{ title: 'Projects shipped', meta: '120+' }, { title: 'Happy clients', meta: '80+' }, { title: 'Countries', meta: '12' }, { title: 'Avg. rating', meta: '4.9' }] };
  return {
    ...base, brand: 'Nova', url: 'nova.dev',
    sections: [nav, hero, defaultSection('features'), defaultSection('services'), stats, defaultSection('testimonials'), defaultSection('pricing'), defaultSection('faq'), { ...defaultSection('footer'), title: 'Nova', subtitle: '© 2026 Nova. All rights reserved.' }],
  };
}

export default function Slide18({ step, meta }: SlideProps) {
  const { openLab, preview } = useSlideContext();
  const site = useMemo(buildSite, []);
  const [manual, setManual] = useState<number | null>(null);
  useEffect(() => setManual(null), [step]);
  const added = manual ?? Math.min(step, 7);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || preview) return;
    const id = window.setTimeout(() => el.scrollTo({ top: added === 0 ? 0 : el.scrollHeight, behavior: 'smooth' }), 60);
    return () => window.clearTimeout(id);
  }, [added, preview]);

  return (
    <SlideFrame meta={meta} step={step} hook="Navbar + Hero are done. Now each click snaps in another reusable section.">
      <div className="grid h-full grid-cols-[500px_1fr] gap-10">
        <div className="flex flex-col gap-2.5">
          {LIST.map(({ label, icon: Icon }, i) => {
            const on = i < added;
            const latest = i === added - 1;
            return (
              <div key={label} className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-3 transition-all duration-500 ${latest ? 'border-cyan-400 bg-cyan-400/10 shadow-[0_0_30px_-8px_rgba(34,211,238,.7)]' : on ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-slate-800 opacity-60'}`}>
                <Icon size={26} className={on ? 'text-cyan-300' : 'text-slate-600'} />
                <span className={`flex-1 text-[24px] font-bold ${on ? 'text-white' : 'text-slate-500'}`}>{label}</span>
                <span className="code-font text-[16px] text-slate-500">{on ? `<${label.replace(/ /g, '')} />` : '—'}</span>
              </div>
            );
          })}
          <div className="mt-auto grid grid-cols-[1fr_auto] gap-2">
            <button type="button" onClick={() => setManual(Math.min(added + 1, 7))} disabled={added >= 7} className="btn btn-primary py-3 text-[20px] disabled:opacity-40"><Plus size={22} /> Add next section</button>
            <button type="button" onClick={() => setManual(Math.max(added - 1, 0))} disabled={added <= 0} className="btn btn-ghost px-4 py-3 disabled:opacity-40" title="Remove last section"><Undo2 size={20} /></button>
          </div>
          <button type="button" onClick={() => openLab('builder')} className="btn btn-ghost py-3 text-[20px]"><Blocks size={22} /> Open full Website Builder</button>
        </div>
        <div className="min-h-0">
          <BrowserWindow url="nova.dev" className="h-full" actions={<span className="code-font text-[15px] text-cyan-300">{2 + added} sections</span>}>
            <SiteViewport scrollRef={scrollRef} width={1210} height={598} virtualWidth={1280}>
              <MiniSite site={site} width={1280} visibleCount={2 + added} flashId={added > 0 ? site.sections[1 + added].id : null} />
            </SiteViewport>
          </BrowserWindow>
        </div>
      </div>
    </SlideFrame>
  );
}
