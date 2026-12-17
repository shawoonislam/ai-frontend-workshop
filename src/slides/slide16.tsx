import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Eye, Monitor, Smartphone, Sparkles } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { CodeWindow } from '../components/visuals/CodeWindow';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { NavbarDemo } from '../components/visuals/NavbarDemo';
import { navbarSteps, newLines } from '../data/mockCode';
import type { SlideProps } from './types';

export default function Slide16({ step, meta }: SlideProps) {
  const [manual, setManual] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => { setManual(null); setMobile(false); }, [step]);
  const sub = manual ?? Math.min(step, 6);
  const idx = Math.max(sub - 1, 0);
  const code = navbarSteps[idx].code;
  const highlight = sub === 0 || sub >= 6 ? [] : idx === 0 ? code.split('\n').map((_, i) => i + 1) : newLines(navbarSteps[idx - 1].code, code);
  const isMobile = mobile || (manual === null && step === 5);

  return (
    <SlideFrame meta={meta} step={step} hook="Six small steps — code on the left, the real component on the right.">
      <div className="grid h-full grid-cols-[400px_minmax(0,1fr)_640px] gap-7">
        <div className="flex flex-col gap-2.5">
          {navbarSteps.map((s, i) => {
            const done = sub > i;
            const active = sub === i + 1;
            return (
              <button key={s.label} type="button" onClick={() => setManual(i + 1)} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${active ? 'border-cyan-400 bg-cyan-400/10' : done ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-slate-800'}`}>
                {done ? <CheckCircle2 size={26} className="shrink-0 text-emerald-400" /> : <Circle size={26} className="shrink-0 text-slate-600" />}
                <span className="code-font text-[17px] text-slate-500">{i + 1}</span>
                <span className={`text-[22px] font-semibold ${done || active ? 'text-white' : 'text-slate-500'}`}>{s.label}</span>
              </button>
            );
          })}
          <div className="mt-auto flex gap-2">
            <button type="button" onClick={() => setManual(Math.min(sub + 1, 6))} disabled={sub >= 6} className="btn btn-primary flex-1 py-3 text-[19px] disabled:opacity-40"><Sparkles size={20} /> Generate Component</button>
            <button type="button" onClick={() => setMobile((m) => !m)} className="btn btn-ghost px-4 py-3 text-[19px]"><Eye size={20} /> Preview</button>
          </div>
        </div>
        <div className="min-h-0">
          {sub === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-700 text-[24px] text-slate-500">
              <Sparkles size={40} className="text-cyan-400" /> Navbar.tsx is empty.<span className="text-[19px]">Click → or “Generate Component”.</span>
            </div>
          ) : (
            <CodeWindow code={code} lang="tsx" filename="Navbar.tsx" fontSize={16} highlightLines={highlight} className="h-full" />
          )}
        </div>
        <div className="flex min-h-0 flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-bold uppercase tracking-[0.2em] text-slate-400">Live result</span>
            <div className="flex gap-1 rounded-xl border border-slate-700 bg-slate-900 p-1">
              <button type="button" onClick={() => setMobile(false)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[17px] ${!isMobile ? 'bg-blue-500 text-white' : 'text-slate-400'}`}><Monitor size={17} /> Desktop</button>
              <button type="button" onClick={() => setMobile(true)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[17px] ${isMobile ? 'bg-blue-500 text-white' : 'text-slate-400'}`}><Smartphone size={17} /> Mobile</button>
            </div>
          </div>
          <BrowserWindow url="localhost:5173" className={`min-h-0 flex-1 ${sub >= 6 ? 'ring-4 ring-emerald-400/50' : ''}`} bodyClassName="bg-[#060912] flex items-start justify-center p-5">
            {sub === 0 ? <div className="m-auto text-[20px] text-slate-600">Nothing rendered yet</div> : (
              <div className="overflow-hidden rounded-lg border border-slate-700 transition-all duration-500" style={{ width: isMobile ? 330 : 590 }}>
                <NavbarDemo level={idx} mobile={isMobile} scale={1.1} />
                <div className="space-y-3 bg-[#0b1020] p-5">
                  <div className="h-6 w-3/4 rounded bg-slate-800" /><div className="h-4 w-1/2 rounded bg-slate-800" /><div className="h-24 rounded-xl bg-slate-800/70" />
                </div>
              </div>
            )}
          </BrowserWindow>
          <div className="text-[17px] text-slate-400">{sub >= 5 ? 'Switch to Mobile and tap ☰ — the menu really opens.' : 'Each step adds highlighted lines of code.'}</div>
        </div>
      </div>
    </SlideFrame>
  );
}
