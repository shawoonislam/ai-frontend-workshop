import { Bot, Bug, Copy, Hand, Keyboard, Rocket, Sparkles, UserCheck, Wrench, Zap } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { ComparisonView } from '../components/visuals/ComparisonView';
import type { SlideProps } from './types';

const TRAD = [
  { icon: Keyboard, text: 'Manual coding, line by line' },
  { icon: Copy, text: 'Manual component creation' },
  { icon: Bug, text: 'Manual debugging' },
  { icon: Wrench, text: 'More repetitive work' },
];
const AI = [
  { icon: Sparkles, text: 'Prompt-based development' },
  { icon: Bot, text: 'AI-assisted code generation' },
  { icon: Zap, text: 'Faster debugging' },
  { icon: Rocket, text: 'Rapid prototyping' },
  { icon: UserCheck, text: 'Human review and refinement', key: true },
];

export default function Slide04({ step, meta }: SlideProps) {
  const race = step >= 3;
  return (
    <SlideFrame meta={meta} step={step} hook="Same goal, a different workflow. Here's what changes when AI joins the team.">
      <div className="flex h-full flex-col gap-6">
        <div className="min-h-0 flex-1">
          <ComparisonView
            leftStep={1}
            rightStep={2}
            vsStep={2}
            left={
              <div className="card h-full p-7">
                <div className="flex items-center gap-3 text-[30px] font-extrabold text-slate-200"><Hand size={34} className="text-slate-400" /> Traditional</div>
                <div className="mt-5 space-y-3">
                  {TRAD.map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-4 rounded-2xl border border-slate-700/60 bg-slate-800/40 px-5 py-3.5 text-[24px] text-slate-300">
                      <Icon size={26} className="text-slate-500" /> {text}
                    </div>
                  ))}
                </div>
              </div>
            }
            right={
              <div className="glow-border h-full rounded-[20px] bg-gradient-to-b from-blue-500/10 to-violet-500/10 p-7">
                <div className="flex items-center gap-3 text-[30px] font-extrabold text-white"><Sparkles size={34} className="text-cyan-300" /> AI-Powered</div>
                <div className="mt-5 space-y-2.5">
                  {AI.map(({ icon: Icon, text, key }) => (
                    <div
                      key={text}
                      className={`flex items-center gap-4 rounded-2xl border px-5 py-3 text-[24px] transition-all duration-500 ${key && step >= 4 ? 'scale-[1.04] border-amber-300 bg-amber-300/15 text-white shadow-[0_0_40px_rgba(252,211,77,.35)]' : 'border-blue-400/30 bg-blue-500/10 text-slate-100'}`}
                    >
                      <Icon size={26} className={key && step >= 4 ? 'text-amber-300' : 'text-cyan-300'} /> {text}
                      {key && step >= 4 && <span className="ml-auto rounded-full bg-amber-300 px-3 py-0.5 text-[15px] font-bold text-black">Most important</span>}
                    </div>
                  ))}
                </div>
              </div>
            }
          />
        </div>
        <div data-step={3} data-anim="up" className="card px-7 py-5">
          <div className="mb-3 flex items-center justify-between text-[18px] font-semibold text-slate-400">
            <span>Race to a first working draft of a landing page</span>
            <span className="rounded-full bg-slate-800 px-3 py-0.5 text-[14px]">Illustrative only — not a benchmark</span>
          </div>
          {[
            { label: 'Traditional', color: 'from-slate-500 to-slate-400', dur: '7s' },
            { label: 'AI-assisted', color: 'from-blue-500 via-violet-500 to-cyan-400', dur: '1.8s' },
          ].map((r) => (
            <div key={r.label} className="mt-2 flex items-center gap-5">
              <span className="w-[170px] text-[21px] font-bold text-slate-200">{r.label}</span>
              <div className="h-5 flex-1 overflow-hidden rounded-full bg-slate-800">
                <div className={`h-full rounded-full bg-gradient-to-r ${r.color}`} style={{ width: race ? '100%' : '0%', transition: `width ${race ? r.dur : '0.3s'} ease-out` }} />
              </div>
            </div>
          ))}
          <div className="mt-3 text-[19px] text-slate-400">…and in both cases, a developer still reviews, adapts and improves the result.</div>
        </div>
      </div>
    </SlideFrame>
  );
}
