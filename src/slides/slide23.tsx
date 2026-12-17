import { useEffect, useRef, useState } from 'react';
import { Cloud, Code2, GitBranch, Globe, Hammer, PartyPopper, Rocket, Save, Server } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import type { SlideProps } from './types';

const STAGES = [
  { label: 'Code', icon: Code2, color: '#3b82f6' },
  { label: 'Git', icon: GitBranch, color: '#f97316' },
  { label: 'Build', icon: Hammer, color: '#a78bfa' },
  { label: 'Hosting', icon: Server, color: '#22d3ee' },
  { label: 'Live', icon: Globe, color: '#34d399' },
];

const LOG: [string, number, string][] = [
  ['$ git add .', 1, 'cmd'],
  ['$ git commit -m "First version of my website"', 1, 'cmd'],
  ['[main 3f2a1c9] First version of my website', 1, 'out'],
  ['$ git push origin main', 1, 'cmd'],
  ['→ pushed to github.com/you/my-first-site', 2, 'ok'],
  ['Hosting detected a new commit (e.g. Vercel or Netlify)', 3, 'out'],
  ['$ npm run build', 3, 'cmd'],
  ['✓ build finished — files ready in /dist', 3, 'ok'],
  ['Uploading files to the hosting network…', 4, 'out'],
  ['✓ Live at https://my-first-site.example.app', 5, 'ok'],
];

const EXPLAIN = [
  { icon: Save, title: 'Git', text: 'Save points for your code. Go back in time if something breaks.' },
  { icon: Cloud, title: 'GitHub', text: 'An online home for your Git project — share it and collaborate.' },
  { icon: Server, title: 'Hosting', text: 'Computers that serve your site to visitors, e.g. Vercel or Netlify.' },
];

export default function Slide23({ step, meta }: SlideProps) {
  const [lines, setLines] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const deploy = () => {
    timers.current.forEach(clearTimeout);
    setLines(0);
    timers.current = LOG.map((_, i) => window.setTimeout(() => setLines(i + 1), 350 + i * 420));
  };
  useEffect(() => { if (step >= 3) deploy(); else { timers.current.forEach(clearTimeout); setLines(0); } }, [step]);
  const stage = lines === 0 ? 0 : LOG[lines - 1][1];
  const live = lines >= LOG.length;

  return (
    <SlideFrame meta={meta} step={step} hook="From your laptop to the whole internet in a few steps.">
      <div className="flex h-full flex-col gap-5">
        <div data-step={2} data-anim="down" className="flex items-center justify-center gap-3">
          {STAGES.map(({ label, icon: Icon, color }, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-2xl border-2 px-5 py-2.5 text-[22px] font-bold transition-all duration-500" style={{ borderColor: stage >= i + 1 ? color : '#334155', background: stage >= i + 1 ? `${color}22` : 'transparent', color: stage >= i + 1 ? 'white' : '#64748b' }}>
                <Icon size={24} color={stage >= i + 1 ? color : '#64748b'} /> {label}
              </div>
              {i < STAGES.length - 1 && <span className={`text-[26px] ${stage > i + 1 ? 'text-white' : 'text-slate-700'}`}>→</span>}
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[440px_1fr_640px] gap-6">
          <div className="flex flex-col gap-3">
            {EXPLAIN.map(({ icon: Icon, title, text }) => (
              <div key={title} data-step={1} data-anim="left" className="card flex gap-4 p-5">
                <Icon size={30} className="shrink-0 text-cyan-300" />
                <div><div className="text-[25px] font-bold text-white">{title}</div><div className="text-[19px] leading-snug text-slate-300">{text}</div></div>
              </div>
            ))}
          </div>
          <div data-step={2} data-anim="up" className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#05070d]">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
              <span className="code-font text-[15px] text-slate-500">terminal — my-first-site (simulation)</span>
              <button type="button" onClick={deploy} className="btn btn-primary px-4 py-1.5 text-[17px]"><Rocket size={17} /> Deploy</button>
            </div>
            <div className="code-font min-h-0 flex-1 space-y-1.5 overflow-auto p-4 text-[17px]">
              {LOG.slice(0, lines).map(([t, , kind], i) => (
                <div key={i} className={kind === 'cmd' ? 'text-slate-100' : kind === 'ok' ? 'text-emerald-300' : 'text-slate-400'}>{t}</div>
              ))}
              {lines < LOG.length && <span className="caret" />}
            </div>
          </div>
          <div data-step={2} data-anim="right" className="relative min-h-0">
            <BrowserWindow url={live ? 'https://my-first-site.example.app' : 'about:blank'} className="h-full" bodyClassName={live ? 'bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-violet-500/20' : 'bg-[#0b1020]'}>
              {live ? (
                <div className="relative flex h-full flex-col items-center justify-center gap-3 overflow-hidden text-center">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span key={i} className="absolute top-0 h-3 w-2 rounded-sm" style={{ left: `${(i * 37) % 100}%`, background: ['#3b82f6', '#a78bfa', '#22d3ee', '#f472b6', '#facc15'][i % 5], animation: `confetti-fall ${2 + (i % 5) * 0.4}s ease-in ${(i % 7) * 0.15}s infinite` }} />
                  ))}
                  <PartyPopper size={64} className="text-amber-300" />
                  <div className="text-[44px] font-black text-white">Your website is live!</div>
                  <div className="code-font text-[18px] text-emerald-300">my-first-site.example.app</div>
                  <div className="text-[17px] text-slate-400">Share the link with anyone, anywhere.</div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-[22px] text-slate-500">{lines > 0 ? 'Deploying…' : 'Not deployed yet — press Deploy'}</div>
              )}
            </BrowserWindow>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
