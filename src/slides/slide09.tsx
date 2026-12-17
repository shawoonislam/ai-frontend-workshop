import { useEffect, useState } from 'react';
import { Bot, MousePointer2, Send, Sparkles, Upload } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

type Visual = 'chat' | 'chat2' | 'cursor' | 'copilot' | 'v0' | 'figma' | 'framer';
const TOOLS: { name: string; mono: string; color: string; job: string; stage: string; desc: string; visual: Visual; group: number }[] = [
  { name: 'ChatGPT', mono: 'GPT', color: '#10b981', job: 'Planning · explaining · ideation', stage: 'Plan', desc: 'A conversational assistant for brainstorming ideas, planning pages, explaining concepts and talking through problems.', visual: 'chat', group: 1 },
  { name: 'Claude', mono: 'Cl', color: '#f97316', job: 'Reasoning · code generation', stage: 'Plan + Code', desc: 'An AI assistant for reasoning through requirements, writing and reviewing code, and working with long documents.', visual: 'chat2', group: 1 },
  { name: 'Cursor', mono: 'Cu', color: '#e2e8f0', job: 'AI-assisted code editor', stage: 'Code', desc: 'A code editor with AI built in: chat about your project, ask for edits across files, review the changes.', visual: 'cursor', group: 2 },
  { name: 'GitHub Copilot', mono: 'Co', color: '#a78bfa', job: 'Assistant inside your editor', stage: 'Code', desc: 'Suggests code as you type and answers questions inside editors such as VS Code and JetBrains IDEs.', visual: 'copilot', group: 2 },
  { name: 'v0', mono: 'v0', color: '#f8fafc', job: 'AI-powered UI generation', stage: 'Generate UI', desc: 'Describe an interface and get React + Tailwind UI you can iterate on and copy into a project.', visual: 'v0', group: 3 },
  { name: 'Figma', mono: 'Fi', color: '#f472b6', job: 'Interface design & collaboration', stage: 'Design', desc: 'Design screens, build prototypes and collaborate with your team in real time before writing code.', visual: 'figma', group: 3 },
  { name: 'Framer', mono: 'Fr', color: '#38bdf8', job: 'Visual site building & publishing', stage: 'Publish', desc: 'Build websites visually on a canvas and publish them — great for marketing and portfolio sites.', visual: 'framer', group: 3 },
];

function ToolVisual({ v, color }: { v: Visual; color: string }) {
  if (v === 'chat' || v === 'chat2') {
    const q = v === 'chat' ? 'Plan the pages for a bakery website.' : 'Review this form component for accessibility.';
    const a = v === 'chat' ? ['1. Home – hero + best sellers', '2. Menu – categories & prices', '3. Order – pickup form', '4. Contact – map & hours'] : ['• Add a <label> for the email input', '• Button needs visible focus style', '• Error text should use aria-live'];
    return (
      <div className="space-y-3 text-[19px]">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-blue-500/25 px-4 py-2.5 text-blue-50">{q}</div>
        <div className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: `${color}33`, color }}><Bot size={20} /></span>
          <div className="space-y-1 rounded-2xl rounded-tl-sm bg-slate-800 px-4 py-2.5 text-slate-200">{a.map((l) => <div key={l}>{l}</div>)}</div></div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-slate-500">Message… <Send size={16} className="ml-auto" /></div>
      </div>
    );
  }
  if (v === 'cursor' || v === 'copilot') {
    return (
      <div className="code-font grid grid-cols-[1fr_auto] gap-3 text-[18px]">
        <div className="rounded-xl bg-[#0b1020] p-4 leading-relaxed">
          <div><span className="tok-kw">function</span> <span className="tok-fn">formatPrice</span>(amount) {'{'}</div>
          {v === 'copilot' ? (
            <div className="text-slate-500 italic">  return "$" + amount.toFixed(2);<span className="ml-2 rounded bg-slate-700 px-1.5 text-[13px] not-italic text-slate-300">Tab ↹ accept</span></div>
          ) : (
            <>
              <div className="bg-red-500/15 text-red-300">-  return "$" + amount;</div>
              <div className="bg-emerald-500/15 text-emerald-300">+  return "$" + amount.toFixed(2);</div>
            </>
          )}
          <div>{'}'}</div>
        </div>
        {v === 'cursor' && <div className="w-[200px] rounded-xl bg-slate-800 p-3 font-sans text-[15px] text-slate-200"><b>Chat</b><div className="mt-1 text-slate-400">“Always show 2 decimals.”</div><div className="mt-2 rounded bg-emerald-500/20 px-2 py-1 text-emerald-200">Accept edit ✓</div></div>}
      </div>
    );
  }
  if (v === 'v0') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-4 py-2.5 text-[18px] text-slate-300"><Sparkles size={18} className="text-cyan-300" /> A pricing section with 3 plans…</div>
        <div className="grid grid-cols-3 gap-3">
          {['Free', 'Pro', 'Team'].map((p, i) => (
            <div key={p} className={`rounded-xl border p-3 text-center ${i === 1 ? 'border-cyan-400 bg-cyan-400/10' : 'border-slate-700 bg-slate-800/60'}`}>
              <div className="text-[16px] text-slate-400">{p}</div><div className="text-[26px] font-black text-white">${[0, 19, 49][i]}</div><div className="mt-2 rounded-md bg-white/90 py-1 text-[14px] font-bold text-black">Choose</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (v === 'figma') {
    return (
      <div className="relative h-[220px] rounded-xl bg-[#1e1e1e] p-4">
        <div className="absolute left-5 top-5 h-[170px] w-[120px] rounded-lg border-2 border-pink-400 bg-white/95 p-2"><div className="h-3 w-12 rounded bg-slate-300" /><div className="mt-3 h-16 rounded bg-pink-200" /><div className="mt-2 h-3 w-16 rounded bg-slate-300" /></div>
        <div className="absolute left-[160px] top-5 h-[170px] w-[260px] rounded-lg bg-white/95 p-3"><div className="h-4 w-24 rounded bg-slate-300" /><div className="mt-3 grid grid-cols-2 gap-2"><div className="h-20 rounded bg-blue-200" /><div className="h-20 rounded bg-violet-200" /></div></div>
        <div className="absolute left-[250px] top-[120px] flex items-center gap-1"><MousePointer2 size={20} className="fill-pink-500 text-pink-500" /><span className="rounded bg-pink-500 px-1.5 text-[13px] text-white">Designer</span></div>
        <div className="absolute left-[110px] top-[60px] flex items-center gap-1"><MousePointer2 size={20} className="fill-cyan-400 text-cyan-400" /><span className="rounded bg-cyan-500 px-1.5 text-[13px] text-black">Developer</span></div>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-white/95 p-4 text-slate-900"><div className="text-[22px] font-extrabold">Studio Portfolio</div><div className="text-[15px] text-slate-500">Drag, drop, style visually</div></div>
      <div className="flex items-center gap-3"><span className="btn bg-sky-500 px-4 py-2 text-[17px] text-white"><Upload size={16} /> Publish</span><span className="code-font text-[16px] text-emerald-300">→ studio-portfolio.site ✓</span></div>
    </div>
  );
}

export default function Slide09({ step, meta }: SlideProps) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const defaultSel = step >= 3 ? 4 : step >= 2 ? 2 : 0;
  const sel = picked ?? defaultSel;
  const t = TOOLS[sel];
  return (
    <SlideFrame meta={meta} step={step} hook="Different tools, different jobs. Click a tool to see where it fits.">
      <div className="flex h-full flex-col gap-5">
        <div className="grid min-h-0 flex-1 grid-cols-[1000px_1fr] gap-8">
          <div className="grid grid-cols-4 content-start gap-4">
            {TOOLS.map((tool, i) => (
              <button
                key={tool.name}
                type="button"
                data-step={tool.group}
                data-anim="pop"
                onClick={() => setPicked(i)}
                className={`card card-hover flex flex-col items-start gap-3 p-5 text-left ${sel === i ? '!border-cyan-400 shadow-[0_0_40px_-10px_rgba(34,211,238,.7)]' : ''}`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-[22px] font-black" style={{ background: `${tool.color}22`, color: tool.color, border: `1px solid ${tool.color}55` }}>{tool.mono}</span>
                <div className="text-[25px] font-extrabold leading-tight text-white">{tool.name}</div>
                <div className="text-[17px] leading-snug text-slate-400">{tool.job}</div>
              </button>
            ))}
          </div>
          <div data-step={1} data-anim="right" className="card flex flex-col gap-4 p-7">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl text-[26px] font-black" style={{ background: `${t.color}22`, color: t.color }}>{t.mono}</span>
              <div>
                <div className="text-[36px] font-black text-white">{t.name}</div>
                <div className="chip mt-1 text-[16px] text-cyan-300">Workflow stage: {t.stage}</div>
              </div>
            </div>
            <p className="text-[22px] leading-snug text-slate-300">{t.desc}</p>
            <div className="mt-auto"><ToolVisual v={t.visual} color={t.color} /></div>
          </div>
        </div>
        <div data-step={4} data-anim="up" className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 px-6 py-3">
          {[['Plan', 'ChatGPT · Claude'], ['Design', 'Figma'], ['Generate UI', 'v0'], ['Code', 'Cursor · Copilot · Claude'], ['Publish', 'Framer · hosting']].map(([s, tools], i, arr) => (
            <div key={s} className="flex items-center gap-4">
              <div><div className="text-[22px] font-bold text-white">{s}</div><div className="text-[16px] text-slate-400">{tools}</div></div>
              {i < arr.length - 1 && <span className="text-[26px] text-slate-600">→</span>}
            </div>
          ))}
        </div>
        <div className="-mt-2 text-[15px] text-slate-500">Tool features change often — check each product's current documentation. Product names are trademarks of their respective owners.</div>
      </div>
    </SlideFrame>
  );
}
