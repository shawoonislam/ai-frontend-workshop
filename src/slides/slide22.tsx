import { useEffect, useMemo, useRef, useState } from 'react';
import { Accessibility, CheckCircle2, Compass, Gauge, LayoutDashboard, Loader2, Play, TextCursorInput, TriangleAlert, Type } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { MiniSite, SiteViewport } from '../components/visuals/MiniSite';
import { cloneTemplate } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', w: 1440 },
  { id: 'laptop', label: 'Laptop', w: 1280 },
  { id: 'tablet', label: 'Tablet', w: 768 },
  { id: 'mobile', label: 'Mobile', w: 390 },
] as const;
type VP = (typeof VIEWPORTS)[number]['id'];

const CHECKS = [
  { id: 'layout', label: 'Layout', icon: LayoutDashboard },
  { id: 'type', label: 'Typography', icon: Type },
  { id: 'a11y', label: 'Accessibility', icon: Accessibility },
  { id: 'perf', label: 'Performance', icon: Gauge },
  { id: 'nav', label: 'Navigation', icon: Compass },
  { id: 'form', label: 'Form behavior', icon: TextCursorInput },
];

// Deterministic, illustrative results for this demo site.
const RESULTS: Record<VP, Record<string, [boolean, string]>> = {
  desktop: { layout: [true, 'Grid aligned, no overflow'], type: [true, 'Line length readable'], a11y: [true, 'Headings in order, alt text present'], perf: [false, 'Hero image could be compressed'], nav: [true, 'All links reachable'], form: [true, 'Errors announced to screen readers'] },
  laptop: { layout: [true, 'No horizontal scroll'], type: [true, 'Comfortable font sizes'], a11y: [true, 'Focus outlines visible'], perf: [false, 'Hero image could be compressed'], nav: [true, 'Keyboard navigation works'], form: [true, 'Validation messages shown'] },
  tablet: { layout: [true, 'Columns collapse to 2'], type: [true, 'Headings scale down'], a11y: [true, 'Contrast passes'], perf: [true, 'Images sized for tablet'], nav: [true, 'Links fit on one row'], form: [true, 'Inputs full width'] },
  mobile: { layout: [true, 'Single column, no overflow'], type: [true, 'Base text 16px'], a11y: [true, 'Contrast passes'], perf: [true, 'Lazy-loaded images'], nav: [false, 'Menu button tap target too small (aim for ≥ 44px)'], form: [true, 'Correct keyboard for email field'] },
};

export default function Slide22({ step, meta }: SlideProps) {
  const site = useMemo(() => cloneTemplate('education'), []);
  const [manualVp, setManualVp] = useState<VP | null>(null);
  const [progress, setProgress] = useState(-1); // -1 not run, 0..6
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const vp: VP = manualVp ?? (step >= 2 ? 'mobile' : 'desktop');
  const v = VIEWPORTS.find((x) => x.id === vp)!;

  const run = () => {
    timers.current.forEach(clearTimeout);
    setProgress(0);
    timers.current = CHECKS.map((_, i) => window.setTimeout(() => setProgress(i + 1), (i + 1) * 450));
  };
  useEffect(() => { setManualVp(null); if (step >= 3) run(); else { timers.current.forEach(clearTimeout); setProgress(-1); } }, [step]);

  const displayW = vp === 'mobile' ? 300 : vp === 'tablet' ? 520 : 1000;
  const passed = progress >= 0 ? CHECKS.slice(0, progress).filter((c) => RESULTS[vp][c.id][0]).length : 0;

  return (
    <SlideFrame meta={meta} step={step} hook="Before publishing, test every screen size and the basics of quality.">
      <div data-step={1} data-anim="scale" className="grid h-full grid-cols-[1fr_560px] gap-7">
        <div className="card flex min-h-0 flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {VIEWPORTS.map((x) => (
                <button key={x.id} type="button" onClick={() => { setManualVp(x.id); setProgress(-1); }} className={`rounded-xl border-2 px-4 py-2 text-[19px] font-semibold ${vp === x.id ? 'border-blue-400 bg-blue-500/20 text-white' : 'border-slate-700 text-slate-400'}`}>
                  {x.label} <span className="code-font text-[15px] opacity-70">{x.w}</span>
                </button>
              ))}
            </div>
            <span className="code-font text-[18px] text-cyan-300">{v.w} × auto</span>
          </div>
          <div className="flex min-h-0 flex-1 items-start justify-center rounded-xl bg-[repeating-conic-gradient(#0f172a_0%_25%,#111a2e_0%_50%)] bg-[length:24px_24px] p-3">
            <div className="overflow-hidden rounded-lg border-2 border-slate-600 shadow-2xl transition-all duration-500" style={{ width: displayW }}>
              <SiteViewport width={displayW} height={500} virtualWidth={v.w}>
                <MiniSite site={site} width={v.w} />
              </SiteViewport>
            </div>
          </div>
        </div>
        <div className="card flex min-h-0 flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <div className="text-[24px] font-bold text-white">Quality checks</div>
            <button type="button" onClick={run} className="btn btn-primary px-5 py-2.5 text-[18px]"><Play size={18} /> Run checks</button>
          </div>
          {CHECKS.map((c, i) => {
            const Icon = c.icon;
            const state = progress < 0 || progress < i ? 'idle' : progress === i ? 'running' : RESULTS[vp][c.id][0] ? 'pass' : 'warn';
            return (
              <div key={c.id} className={`flex items-start gap-3 rounded-xl border px-4 py-2.5 transition ${state === 'pass' ? 'border-emerald-500/40 bg-emerald-500/5' : state === 'warn' ? 'border-amber-400/50 bg-amber-400/10' : 'border-slate-800'}`}>
                <Icon size={22} className="mt-0.5 shrink-0 text-slate-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-[20px] font-semibold text-white">{c.label}</div>
                  {(state === 'pass' || state === 'warn') && <div className={`text-[16px] ${state === 'warn' ? 'text-amber-200' : 'text-slate-400'}`}>{RESULTS[vp][c.id][1]}</div>}
                </div>
                {state === 'running' && <Loader2 size={22} className="animate-spin text-cyan-300" />}
                {state === 'pass' && <CheckCircle2 size={22} className="text-emerald-400" />}
                {state === 'warn' && <TriangleAlert size={22} className="text-amber-300" />}
              </div>
            );
          })}
          <div className="mt-auto text-[16px] text-slate-400">
            {progress >= CHECKS.length ? `${passed}/${CHECKS.length} passed on ${v.label}. Warnings = things to fix before launch.` : 'Simulated checks for this demo site.'}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
