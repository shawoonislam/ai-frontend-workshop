import { useEffect, useState } from 'react';
import { Accessibility, Boxes, CheckCircle2, ClipboardCheck, Lock, Palette, Puzzle, ShieldCheck, Gauge, TriangleAlert, Wand2 } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const ROLES = [
  { icon: ClipboardCheck, text: 'Understand requirements' },
  { icon: Palette, text: 'Make design decisions' },
  { icon: CheckCircle2, text: 'Review generated code' },
  { icon: Puzzle, text: 'Fix complex problems' },
  { icon: Boxes, text: 'Manage architecture' },
  { icon: Gauge, text: 'Accessibility & performance' },
  { icon: Lock, text: 'Secure, maintainable apps' },
];

const ISSUES = [
  { top: 40, label: 'Low contrast heading' },
  { top: 145, label: 'Input has no label' },
  { top: 245, label: 'Image missing alt text' },
  { top: 350, label: 'Breaks on mobile' },
];

export default function Slide05({ step, meta }: SlideProps) {
  const [manual, setManual] = useState<boolean | null>(null);
  useEffect(() => setManual(null), [step]);
  const reviewed = manual ?? step >= 3;
  const showIssues = step >= 2 && !reviewed;

  return (
    <SlideFrame meta={meta} step={step} hook="Myth-busting time.">
      <div className="grid h-full grid-cols-[1fr_760px] gap-12">
        <div className="flex flex-col gap-6">
          <div data-step={1} data-anim="left" className="relative rounded-3xl border border-red-400/30 bg-red-500/5 p-6">
            <span className="absolute -top-5 right-8 rotate-[8deg] rounded-xl border-4 border-red-400 px-5 py-1 text-[34px] font-black tracking-widest text-red-400">MYTH</span>
            <div className="text-[38px] font-extrabold leading-tight text-slate-300 line-through decoration-red-400/80 decoration-4">“AI will replace frontend developers.”</div>
            <div className="mt-2 text-[22px] text-slate-400">AI can generate code. But someone has to know <i>what</i> to build and <i>whether it's right</i>.</div>
          </div>
          <div data-step={4} data-anim="up">
            <div className="mb-3 text-[18px] font-bold uppercase tracking-[0.2em] text-cyan-300">What developers still do</div>
            <div className="grid grid-cols-2 gap-3">
              {ROLES.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 rounded-xl border border-slate-700/70 bg-slate-800/40 px-4 py-2.5 text-[21px] text-slate-100">
                  <Icon size={22} className="shrink-0 text-cyan-300" /> {text}
                </div>
              ))}
            </div>
          </div>
          <div data-step={5} data-anim="scale" className="mt-auto rounded-3xl bg-gradient-to-r from-blue-600/30 via-violet-600/30 to-cyan-500/30 p-6 text-[27px] font-bold leading-snug text-white">
            AI does not remove the need for developers. Developers who understand AI can work <span className="text-gradient">differently and more effectively.</span>
          </div>
        </div>

        <div data-step={1} data-anim="right" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 rounded-xl border border-slate-700 bg-slate-900 p-1" data-interactive>
              <button type="button" onClick={() => setManual(false)} className={`flex items-center gap-2 rounded-lg px-4 py-2 text-[18px] font-semibold ${!reviewed ? 'bg-violet-500 text-white' : 'text-slate-400'}`}><Wand2 size={18} /> AI draft</button>
              <button type="button" onClick={() => setManual(true)} className={`flex items-center gap-2 rounded-lg px-4 py-2 text-[18px] font-semibold ${reviewed ? 'bg-emerald-500 text-black' : 'text-slate-400'}`}><ShieldCheck size={18} /> Developer reviewed</button>
            </div>
            <span className={`text-[18px] font-bold ${reviewed ? 'text-emerald-300' : step >= 2 ? 'text-red-300' : 'text-slate-500'}`}>{reviewed ? '4 issues fixed' : step >= 2 ? '4 issues found' : 'Generated in seconds'}</span>
          </div>
          <div className="relative flex-1 overflow-visible">
            <div className="h-full rounded-3xl p-8 transition-all duration-700" style={{ background: reviewed ? '#ffffff' : '#f3f4f6' }}>
              <h3 className="m-0 text-[40px] font-extrabold transition-colors duration-700" style={{ color: reviewed ? '#0f172a' : '#d1d5db' }}>Join our newsletter</h3>
              <div className="mt-6">
                {reviewed && <label className="mb-1 block text-[18px] font-semibold text-slate-700">Email address</label>}
                <div className="rounded-xl border-2 px-4 py-3 text-[20px] text-slate-400" style={{ borderColor: reviewed ? '#3b82f6' : '#e5e7eb' }}>you@example.com</div>
              </div>
              <div className={`mt-6 flex items-center gap-4 ${reviewed ? '' : ''}`}>
                <div className="flex h-24 w-32 items-center justify-center rounded-xl bg-gradient-to-br from-blue-200 to-violet-200 text-[44px]">📬</div>
                <div className="text-[18px] text-slate-500">{reviewed ? 'alt="Envelope with a letter" ✓' : '<img src="mail.png">'}</div>
              </div>
              <div className="mt-6 flex gap-3" style={{ flexWrap: reviewed ? 'wrap' : 'nowrap' }}>
                <span className="whitespace-nowrap rounded-xl bg-blue-600 px-6 py-3 text-[20px] font-bold text-white" style={{ width: reviewed ? '100%' : 520, textAlign: 'center' }}>Subscribe</span>
              </div>
            </div>
            {ISSUES.map((i, idx) => (
              <div key={i.label} className="absolute -right-4 flex items-center gap-2 rounded-full bg-red-500 px-4 py-1.5 text-[17px] font-bold text-white shadow-lg transition-all duration-500" style={{ top: i.top, opacity: showIssues ? 1 : 0, transform: `translateX(${showIssues ? 0 : 30}px)`, transitionDelay: `${idx * 120}ms` }}>
                <TriangleAlert size={16} /> {i.label}
              </div>
            ))}
            {reviewed && (
              <div className="absolute -right-4 top-4 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-[17px] font-bold text-black shadow-lg">
                <Accessibility size={16} /> Accessible · Responsive
              </div>
            )}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
