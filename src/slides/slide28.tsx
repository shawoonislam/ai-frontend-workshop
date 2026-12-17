import { useEffect, useState } from 'react';
import { Bot, BrainCircuit, Flag } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const LEVELS = [
  { n: 1, skills: ['HTML', 'CSS', 'Basic JavaScript'], ai: 'Ask AI to explain tags and errors in simple words.', practice: 'A personal profile page', color: '#fb923c' },
  { n: 2, skills: ['Responsive Design', 'Git & GitHub', 'JavaScript Projects'], ai: 'Ask AI to review your layout for mobile issues.', practice: 'Quiz app, to-do list, landing page', color: '#facc15' },
  { n: 3, skills: ['React', 'Components', 'State Management', 'API Integration'], ai: 'Ask AI to quiz you on props vs state.', practice: 'Weather app with a real API', color: '#22d3ee' },
  { n: 4, skills: ['Next.js', 'Advanced UI', 'Animation', 'Performance', 'Deployment'], ai: 'Use AI to profile and suggest performance fixes.', practice: 'A multi-page Next.js site', color: '#a78bfa' },
  { n: 5, skills: ['AI Coding Tools', 'Prompt Engineering', 'Project Architecture', 'Testing & Code Review'], ai: 'Pair with AI daily — and review every line.', practice: 'A complete client-style project', color: '#34d399' },
];

export default function Slide28({ step, meta }: SlideProps) {
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => setSel(null), [step]);
  const active = sel ?? Math.max(0, Math.min(step, 5) - 1);
  return (
    <SlideFrame meta={meta} step={step} hook="A roadmap in five levels. Click a level to see how AI can support it.">
      <div className="flex h-full flex-col gap-5">
        <div className="grid min-h-0 flex-1 grid-cols-5 items-end gap-4">
          {LEVELS.map((l, i) => (
            <button
              key={l.n}
              type="button"
              data-step={i + 1}
              data-anim="up"
              onClick={() => setSel(i)}
              className="flex flex-col gap-3 rounded-3xl border-2 p-5 text-left transition-all duration-300"
              style={{ minHeight: `${58 + i * 10}%`, borderColor: active === i ? l.color : `${l.color}44`, background: active === i ? `linear-gradient(180deg, ${l.color}2a, rgba(17,24,39,.8))` : 'rgba(17,24,39,.6)', boxShadow: active === i ? `0 25px 60px -25px ${l.color}` : 'none' }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-[24px] font-black text-black" style={{ background: l.color }}>{l.n}</span>
                <span className="text-[24px] font-extrabold text-white">Level {l.n}</span>
                {l.n === 5 && <Flag size={24} style={{ color: l.color }} />}
              </div>
              <div className="flex flex-col gap-1.5">
                {l.skills.map((s) => <span key={s} className="rounded-lg bg-white/5 px-3 py-1.5 text-[19px] font-semibold text-slate-100">{s}</span>)}
              </div>
              <div className={`mt-auto rounded-xl border border-violet-400/30 bg-violet-500/10 p-3 text-[16.5px] leading-snug text-violet-100 transition-opacity ${active === i ? 'opacity-100' : 'opacity-40'}`}>
                <div className="mb-1 flex items-center gap-1.5 font-bold text-violet-300"><Bot size={16} /> With AI</div>{l.ai}
              </div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-6">
          <div data-step={1} data-anim="fade" className="text-[21px] text-slate-300">
            <span className="font-bold text-white">Practice project at level {active + 1}:</span> {LEVELS[active].practice}
          </div>
          <div data-step={6} data-anim="pop" className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600/40 to-blue-600/40 px-6 py-3 text-[23px] font-bold text-white">
            <BrainCircuit size={28} /> AI should support learning — not replace understanding.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
