import { useEffect, useState } from 'react';
import { Bot, CheckCircle2, Code2, Eye, FlaskConical, Lightbulb, MessageSquareText, Rocket, User, Wand2 } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { WorkflowDiagram } from '../components/visuals/WorkflowDiagram';
import { CodeLines } from '../components/visuals/CodeWindow';
import type { SlideProps } from './types';

const NODES = [
  { id: 'idea', label: 'Idea', icon: Lightbulb, color: '#facc15' },
  { id: 'assistant', label: 'AI Assistant', icon: Bot, color: '#a78bfa' },
  { id: 'prompt', label: 'Prompt', icon: MessageSquareText, color: '#22d3ee' },
  { id: 'ui', label: 'UI Generation', icon: Wand2, color: '#f472b6' },
  { id: 'code', label: 'Code', icon: Code2, color: '#3b82f6' },
  { id: 'review', label: 'Review', icon: Eye, color: '#fb923c' },
  { id: 'test', label: 'Test', icon: FlaskConical, color: '#34d399' },
  { id: 'deploy', label: 'Deploy', icon: Rocket, color: '#60a5fa' },
];
const HUMAN = [0, 2, 5, 6];

const DETAILS: { text: string; demo: React.ReactNode }[] = [
  { text: 'Every project starts with a human problem: who is it for and what should it achieve?', demo: <div className="rotate-[-2deg] rounded-lg bg-yellow-200 p-4 text-[22px] font-semibold text-yellow-900 shadow-xl">“Help my aunt's bakery take pickup orders online.”</div> },
  { text: 'Brainstorm with an AI assistant: features, pages, questions you forgot to ask.', demo: <div className="space-y-2 text-[19px]"><div className="rounded-xl bg-blue-500/20 px-3 py-2">What pages does a bakery site need?</div><div className="rounded-xl bg-slate-800 px-3 py-2 text-slate-200">Home, Menu, Order, About, Contact…</div></div> },
  { text: 'Turn the plan into clear instructions: audience, sections, style, tech.', demo: <div className="code-font rounded-xl bg-[#0b1020] p-3 text-[17px] text-cyan-200">Create a warm, mobile-first landing page for a bakery with menu, order form and reviews. React + Tailwind.</div> },
  { text: 'Generate a first draft of the interface to react to — fast.', demo: <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-24 rounded-lg bg-gradient-to-br from-pink-400/40 to-violet-400/30" />)}<div className="col-span-3 h-6 rounded bg-slate-700" /></div> },
  { text: 'Bring it into a real codebase: components, state, data.', demo: <div className="rounded-xl bg-[#0b1020] p-3"><CodeLines code={'<OrderForm items={menu} onSubmit={placeOrder} />'} lang="tsx" fontSize={18} /></div> },
  { text: 'Read the code. Does it do what we need? Is it accessible, secure, maintainable?', demo: <div className="space-y-1.5 text-[19px]">{['Requirements met', 'Accessible labels', 'No secrets in code'].map((x) => <div key={x} className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={18} /> {x}</div>)}</div> },
  { text: 'Click through it on real devices; try to break it. Fix what you find.', demo: <div className="code-font space-y-1 text-[18px]"><div className="text-emerald-300">✓ order form validates email</div><div className="text-emerald-300">✓ menu works on mobile</div><div className="text-amber-300">! fix: button too small on phone</div></div> },
  { text: 'Publish so real people can use it — then keep improving.', demo: <div className="flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-[20px] text-emerald-200"><Rocket size={22} /> sweetcrumbs.example.app is live</div> },
];

export default function Slide10({ step, meta }: SlideProps) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const revealed = Math.min(step, 4) * 2 - 1;
  const sel = picked ?? Math.max(0, revealed);
  const d = DETAILS[sel];
  const n = NODES[sel];
  return (
    <SlideFrame meta={meta} step={step} hook="Idea → AI Assistant → Prompt → UI → Code → Review → Test → Deploy. Click any step.">
      <div className="flex h-full flex-col gap-8">
        <div className="pt-7">
          <WorkflowDiagram
            nodes={NODES} reached={revealed} active={sel} onSelect={setPicked} stepOf={(i) => Math.floor(i / 2) + 1} size={108} gap={44}
            badge={(i) => (
              <span className={`flex items-center gap-1 whitespace-nowrap rounded-full bg-amber-300 px-2.5 py-0.5 text-[14px] font-bold text-black transition-all duration-500 ${step >= 5 && HUMAN.includes(i) ? 'opacity-100' : 'opacity-0'}`}>
                <User size={13} /> Human
              </span>
            )}
          />
        </div>
        <div data-step={1} data-anim="up" className="card grid min-h-0 flex-1 grid-cols-[1fr_620px] items-center gap-10 p-8" style={{ borderColor: `${n.color}66` }}>
          <div>
            <div className="text-[18px] font-bold uppercase tracking-[0.2em]" style={{ color: n.color }}>Step {sel + 1}</div>
            <div className="text-[46px] font-black text-white">{n.label}</div>
            <p className="mt-2 text-[27px] leading-snug text-slate-300">{d.text}</p>
            {step >= 5 && (
              <p className="mt-4 text-[22px] text-amber-200">Human creativity and judgement matter most at <b>Idea, Prompt, Review and Test</b>.</p>
            )}
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6">{d.demo}</div>
        </div>
      </div>
    </SlideFrame>
  );
}
