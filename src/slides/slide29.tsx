import { useEffect, useState } from 'react';
import { CalendarDays, Check, Rocket } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const WEEKS = [
  { title: 'Fundamentals', sub: 'HTML, CSS, JavaScript', color: '#fb923c', tasks: ['Build a page with headings, lists, images and links', 'Style it: colors, fonts, spacing, Flexbox', 'Add a button that changes text with JavaScript', 'Ask AI to explain one thing you didn\'t understand each day'] },
  { title: 'Responsive UI', sub: 'Small projects', color: '#facc15', tasks: ['Make your page work on mobile with media queries', 'Build a responsive card grid', 'Create a to-do list or quiz app', 'Put your code on GitHub'] },
  { title: 'React + AI', sub: 'Components & assistants', color: '#22d3ee', tasks: ['Set up a React project with Vite', 'Turn your page into reusable components', 'Use an AI assistant to generate a component — then review it', 'Fetch data from a public API'] },
  { title: 'Ship It', sub: 'Build & deploy one project', color: '#34d399', tasks: ['Pick one project idea from today', 'Write a clear prompt and plan the sections', 'Build, test on mobile, fix bugs', 'Deploy it and share the link 🎉'] },
];

export default function Slide29({ step, meta }: SlideProps) {
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => setSel(null), [step]);
  const revealed = Math.min(step, 4);
  const active = sel ?? Math.max(0, revealed - 1);
  const w = WEEKS[active];
  return (
    <SlideFrame meta={meta} step={step} hook="Thirty days. Four milestones. One live website at the end." bn="৩০ দিনে আপনার প্রথম ওয়েবসাইট — প্রতিদিন একটু একটু করে।">
      <div className="flex h-full flex-col gap-6">
        <div className="grid grid-cols-[repeat(30,1fr)] gap-1.5">
          {Array.from({ length: 30 }).map((_, d) => {
            const wk = Math.min(Math.floor(d / 7.5), 3);
            const on = wk < revealed;
            return (
              <div key={d} className="flex h-9 items-center justify-center rounded-md text-[13px] font-bold transition-all duration-500" style={{ background: on ? `${WEEKS[wk].color}${wk === active ? 'cc' : '55'}` : 'rgba(51,65,85,.35)', color: on ? '#0b1020' : '#475569', transitionDelay: `${(d % 8) * 30}ms` }}>
                {d + 1}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {WEEKS.map((wk, i) => (
            <button key={wk.title} type="button" data-step={i + 1} data-anim="pop" onClick={() => setSel(i)} className="relative flex flex-col items-start gap-1 rounded-2xl border-2 p-5 text-left transition" style={{ borderColor: active === i ? wk.color : '#334155', background: active === i ? `${wk.color}1f` : 'rgba(17,24,39,.6)' }}>
              <span className="flex items-center gap-2 text-[17px] font-bold uppercase tracking-[0.2em]" style={{ color: wk.color }}><CalendarDays size={18} /> Week {i + 1}</span>
              <span className="text-[30px] font-extrabold text-white">{wk.title}</span>
              <span className="text-[19px] text-slate-400">{wk.sub}</span>
              {i === 3 && <Rocket size={30} className="absolute right-5 top-5" style={{ color: wk.color }} />}
            </button>
          ))}
        </div>
        <div data-step={1} data-anim="up" className="card grid min-h-0 flex-1 grid-cols-2 content-center gap-x-6 gap-y-5 p-6" style={{ borderColor: `${w.color}66` }}>
          {w.tasks.map((t) => {
            const key = `${active}-${t}`;
            return (
              <button key={key} type="button" onClick={() => setDone((d) => ({ ...d, [key]: !d[key] }))} className="flex items-center gap-4 rounded-xl px-3 py-2 text-left hover:bg-white/5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2" style={{ borderColor: w.color, background: done[key] ? w.color : 'transparent' }}>{done[key] && <Check size={20} className="text-black" strokeWidth={3} />}</span>
                <span className={`text-[22px] ${done[key] ? 'text-slate-500 line-through' : 'text-white'}`}>{t}</span>
              </button>
            );
          })}
        </div>
      </div>
    </SlideFrame>
  );
}
