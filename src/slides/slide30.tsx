import { Hammer, Hourglass, Pause, PlayCircle, Rocket, Sparkles, Lightbulb, Wrench, FlaskConical } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { QuestionCard } from '../components/slide/QuestionCard';
import type { SlideProps } from './types';

export default function Slide30({ step, meta }: SlideProps) {
  return (
    <SlideFrame
      meta={meta}
      step={step}
      bare
      background={
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="absolute rounded-full bg-cyan-300 anim-drift" style={{ left: `${(i * 53) % 100}%`, top: `${(i * 31) % 100}%`, width: 2 + (i % 3), height: 2 + (i % 3), opacity: 0.15 + (i % 5) * 0.08, animationDelay: `${i * 0.3}s`, animationDuration: `${10 + (i % 6) * 2}s` }} />
          ))}
        </div>
      }
    >
      <div className="absolute left-0 right-0 top-[60px] text-center">
        <div className="text-[18px] font-bold uppercase tracking-[0.35em] text-emerald-300">Your next chapter</div>
        <h1 className="mt-2 text-[72px] font-black tracking-tight text-white">The Choice Is Yours</h1>
      </div>

      <div data-hide-step={3} className="absolute left-[100px] right-[100px] top-[260px] grid grid-cols-2 gap-16">
        <div data-step={1} data-anim="left" className="rounded-[32px] border-2 border-slate-700 bg-slate-900/60 p-10 grayscale">
          <div className="text-[22px] font-bold uppercase tracking-[0.3em] text-slate-500">Path A</div>
          <div className="mt-2 text-[44px] font-extrabold text-slate-300">Keep waiting</div>
          <div className="mt-8 space-y-4 text-[27px] text-slate-400">
            <div className="flex items-center gap-4"><PlayCircle size={32} /> Watch tutorials…</div>
            <div className="flex items-center gap-4"><Pause size={32} /> …wait for the “right time”…</div>
            <div className="flex items-center gap-4"><Hourglass size={32} /> …never build anything.</div>
          </div>
        </div>
        <div data-step={2} data-anim="right" className="glow-border rounded-[32px] bg-gradient-to-br from-blue-600/25 via-violet-600/20 to-cyan-500/20 p-10">
          <div className="text-[22px] font-bold uppercase tracking-[0.3em] text-cyan-300">Path B</div>
          <div className="mt-2 text-[44px] font-extrabold text-white">Start building</div>
          <div className="mt-8 grid grid-cols-2 gap-4 text-[26px] text-slate-100">
            <div className="flex items-center gap-3"><Lightbulb size={30} className="text-amber-300" /> Learn</div>
            <div className="flex items-center gap-3"><FlaskConical size={30} className="text-pink-300" /> Experiment</div>
            <div className="flex items-center gap-3"><Sparkles size={30} className="text-violet-300" /> Use AI</div>
            <div className="flex items-center gap-3"><Hammer size={30} className="text-cyan-300" /> Build projects</div>
            <div className="col-span-2 flex items-center gap-3"><Wrench size={30} className="text-emerald-300" /> Solve real problems</div>
          </div>
        </div>
      </div>

      <div data-step={3} data-anim="blur" className="absolute left-[160px] right-[160px] top-[250px] text-center">
        <p className="text-[46px] font-semibold leading-snug text-slate-100">
          AI gives you the <span className="text-gradient font-extrabold">tools</span>.<br />
          Your creativity gives them <span className="text-gradient font-extrabold">direction</span>.<br />
          Your skills turn ideas into <span className="text-gradient font-extrabold">reality</span>.
        </p>
        <p className="font-bn mt-4 text-[24px] text-violet-300">AI আপনাকে টুল দেয়। আপনার সৃজনশীলতা দেয় দিকনির্দেশনা। আপনার দক্ষতা আইডিয়াকে বাস্তবে রূপ দেয়।</p>
      </div>

      <div data-step={4} data-anim="scale" className="absolute left-0 right-0 top-[560px] text-center">
        <div className="text-[64px] font-black leading-none tracking-tight text-white">DON'T JUST USE THE INTERNET.</div>
        <div className="mt-3 flex items-center justify-center gap-5 text-[80px] font-black leading-none tracking-tight">
          <Rocket size={72} className="text-cyan-300" /><span className="text-gradient">START BUILDING IT.</span>
        </div>
      </div>

      <div className="absolute bottom-[40px] left-[200px] right-[200px]">
        <QuestionCard question={meta.question} step={meta.steps} />
      </div>
    </SlideFrame>
  );
}
