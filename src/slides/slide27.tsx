import { useEffect, useState } from 'react';
import { Atom, Bot, Briefcase, Code2, Layers, LayoutTemplate, Lightbulb, Rocket, Sprout, Star, TrendingUp, UserCog } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const ROLES = [
  { icon: Code2, t: 'Frontend Developer', d: 'Builds the parts of apps people see and use.' },
  { icon: Atom, t: 'React Developer', d: 'Specialises in component-based React UIs.' },
  { icon: Layers, t: 'Next.js Developer', d: 'Builds fast, production React sites & apps.' },
  { icon: LayoutTemplate, t: 'UI Developer', d: 'Turns designs into pixel-careful interfaces.' },
  { icon: UserCog, t: 'Web Application Developer', d: 'Builds interactive apps with data & logic.' },
  { icon: Bot, t: 'AI-Assisted Frontend Dev', d: 'Uses AI tools to ship faster, with review.' },
  { icon: Briefcase, t: 'Freelance Web Developer', d: 'Builds sites for clients independently.' },
  { icon: Lightbulb, t: 'Product Builder', d: 'Designs, builds and launches own products.' },
];

const LEVELS = [
  { icon: Sprout, t: 'Beginner', d: 'Learn HTML, CSS and JavaScript basics. Copy small layouts, break things, fix them.', color: '#94a3b8' },
  { icon: Rocket, t: 'Project Builder', d: 'Build and deploy 3–5 real projects. Use AI to learn faster — not to skip understanding.', color: '#60a5fa' },
  { icon: Code2, t: 'Junior Developer', d: 'Work in a team: Git, code reviews, tickets, deadlines. Ask good questions.', color: '#a78bfa' },
  { icon: TrendingUp, t: 'Professional Developer', d: 'Own features end to end: architecture, performance, accessibility, testing.', color: '#22d3ee' },
  { icon: Star, t: 'Specialist / Entrepreneur', d: 'Go deep (e.g. design systems, performance) or build your own products/agency.', color: '#34d399' },
];

export default function Slide27({ step, meta }: SlideProps) {
  const [sel, setSel] = useState(1);
  useEffect(() => setSel(1), [step]);
  return (
    <SlideFrame meta={meta} step={step} hook="Many doors open from the same core skills.">
      <div className="flex h-full flex-col gap-6">
        <div className="grid grid-cols-4 gap-3">
          {ROLES.map(({ icon: Icon, t, d }) => (
            <div key={t} data-step={1} data-anim="pop" className="card flex items-start gap-3 p-4">
              <Icon size={26} className="mt-1 shrink-0 text-cyan-300" />
              <div><div className="text-[21px] font-bold leading-tight text-white">{t}</div><div className="text-[16.5px] leading-snug text-slate-400">{d}</div></div>
            </div>
          ))}
        </div>
        <div data-step={2} data-anim="up" className="grid min-h-0 flex-1 grid-cols-[1fr_520px] gap-8">
          <div className="flex items-end gap-3">
            {LEVELS.map(({ icon: Icon, t, color }, i) => (
              <button key={t} type="button" onClick={() => setSel(i)} className="flex flex-1 flex-col items-center justify-end gap-2 rounded-t-2xl border-2 border-b-0 p-3 transition-all duration-300" style={{ height: `${36 + i * 16}%`, borderColor: sel === i ? color : '#334155', background: sel === i ? `${color}26` : 'rgba(17,24,39,.6)' }}>
                <Icon size={30} color={color} />
                <span className="text-center text-[19px] font-bold leading-tight text-white">{t}</span>
                <span className="code-font text-[14px] text-slate-500">{i + 1}</span>
              </button>
            ))}
          </div>
          <div className="card flex flex-col justify-center gap-3 p-7" style={{ borderColor: `${LEVELS[sel].color}88` }}>
            <div className="text-[16px] font-bold uppercase tracking-[0.2em]" style={{ color: LEVELS[sel].color }}>Stage {sel + 1} of 5</div>
            <div className="text-[38px] font-black text-white">{LEVELS[sel].t}</div>
            <p className="text-[23px] leading-snug text-slate-300">{LEVELS[sel].d}</p>
            <p className="text-[16px] text-slate-500">Timelines differ for everyone. Progress comes from building consistently.</p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
