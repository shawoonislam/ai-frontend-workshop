import { ArrowDown, Lightbulb, Sparkles } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { TypedText } from '../components/slide/TypedText';
import { QuestionCard } from '../components/slide/QuestionCard';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { MiniSite, SiteViewport } from '../components/visuals/MiniSite';
import { cloneTemplate } from '../data/websiteTemplates';
import { useMemo } from 'react';
import type { SlideProps } from './types';

const PROMPT = 'Create a cozy, responsive website for “Brew & Bloom” café with a hero, favourite drinks and online ordering. Warm colours, mobile-first.';

export default function Slide01({ step, meta }: SlideProps) {
  const site = useMemo(() => cloneTemplate('cafe'), []);
  return (
    <SlideFrame meta={meta} step={step} bare>
      {/* step 0: blank stage with a subtle hint */}
      <div data-hide-step={1} className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-600">
          <span className="h-6 w-[3px] animate-pulse bg-cyan-400/70" />
          <span className="text-[18px] tracking-[0.3em] uppercase">press → to begin</span>
        </div>
      </div>

      <p data-step={1} data-anim="down" className="absolute left-0 right-0 top-[70px] text-center text-[40px] font-semibold text-slate-200">
        What if you could build a professional website <span className="text-gradient">without writing every line of code manually?</span>
      </p>

      {/* Left column: idea → prompt, later replaced by the title */}
      <div className="absolute left-[100px] top-[230px] w-[680px]">
        <div data-step={1} data-hide-step={4} data-anim="pop" className="flex items-start gap-5 rounded-[28px] border border-amber-300/40 bg-amber-300/10 p-7 anim-float">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-300/20 text-amber-300"><Lightbulb size={36} /></div>
          <div>
            <div className="text-[16px] font-bold uppercase tracking-[0.2em] text-amber-300">The idea</div>
            <div className="mt-1 text-[32px] font-semibold leading-tight text-white">“I want a website for my coffee shop.”</div>
          </div>
        </div>
        <div data-step={2} data-hide-step={4} data-anim="fade" className="my-4 flex justify-center text-slate-500"><ArrowDown size={36} /></div>
        <div data-step={2} data-hide-step={4} data-anim="up" className="glow-border rounded-[28px] bg-[#0d1322] p-7">
          <div className="mb-3 flex items-center gap-2 text-[16px] font-bold uppercase tracking-[0.2em] text-cyan-300"><Sparkles size={20} /> AI prompt</div>
          <div className="code-font min-h-[150px] text-[23px] leading-relaxed text-slate-100">
            <TypedText text={PROMPT} active={step >= 2} cps={70} />
          </div>
        </div>
        <div data-step={4} data-anim="blur" className="absolute left-0 top-[10px] w-[700px]">
          <div className="chip mb-6 text-cyan-300"><Sparkles size={18} /> Interactive Workshop · 2026</div>
          <h1 className="text-[92px] font-black leading-[0.98] tracking-tight text-white">
            AI-POWERED<br /><span className="text-gradient">FRONTEND</span><br />DEVELOPMENT
          </h1>
          <p className="mt-6 text-[32px] font-semibold text-slate-200">From Idea to Interactive Website</p>
          <p className="text-[26px] text-slate-400">Build faster with AI — and stay the one in control.</p>
          <p className="font-bn mt-3 text-[24px] text-violet-300">আইডিয়া থেকে ওয়েবসাইট — AI-এর সাহায্যে আরও দ্রুত</p>
        </div>
      </div>

      {/* Right: wireframe then real site */}
      <div className="absolute right-[100px] top-[230px] h-[600px] w-[960px]">
        <div data-step={3} data-hide-step={4} data-anim="scale" className="absolute inset-0">
          <BrowserWindow url="generating layout…" className="h-full">
            <div className="space-y-5 p-8">
              <div className="flex items-center justify-between"><div className="skeleton h-8 w-40 rounded-lg" /><div className="flex gap-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-6 w-20 rounded" />)}</div></div>
              <div className="grid grid-cols-2 gap-6"><div className="space-y-4"><div className="skeleton h-14 rounded-lg" /><div className="skeleton h-14 w-4/5 rounded-lg" /><div className="skeleton h-6 w-3/5 rounded" /><div className="skeleton h-12 w-48 rounded-xl" /></div><div className="skeleton h-64 rounded-2xl" /></div>
              <div className="grid grid-cols-3 gap-5">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-32 rounded-xl" />)}</div>
            </div>
          </BrowserWindow>
        </div>
        <div data-step={4} data-anim="scale" className="absolute inset-0">
          <BrowserWindow url="https://brewandbloom.cafe" className="h-full">
            <SiteViewport width={958} height={548} virtualWidth={1280}>
              <MiniSite site={site} width={1280} />
            </SiteViewport>
          </BrowserWindow>
          <div className="absolute -bottom-12 -right-10 w-[230px] rounded-[34px] border border-slate-600/60 bg-[#1e263a] p-[10px] shadow-2xl">
            <div className="overflow-hidden rounded-[26px]">
              <SiteViewport width={210} height={400} virtualWidth={390} className="no-scrollbar">
                <MiniSite site={site} width={390} />
              </SiteViewport>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[40px] left-[100px] right-[100px]">
        <QuestionCard question={meta.question} step={meta.steps} />
      </div>
    </SlideFrame>
  );
}
