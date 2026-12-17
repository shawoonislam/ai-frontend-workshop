import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bot, Bug, Check, CheckCircle2, Code2, Eye, ImageOff, Loader2, Menu, ShieldAlert, TriangleAlert, Wand2, X } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { CodeLines } from '../components/visuals/CodeWindow';
import type { Lang } from '../utils/highlight';
import type { SlideProps } from './types';

interface BugCase {
  id: string; title: string; error: string; analysis: string; fix: string; lang: Lang; before: string; after: string;
  Broken: () => ReactNode; Fixed: () => ReactNode;
}

function SubscribeBtn({ works }: { works: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-[24px] font-bold">Get weekly tips</div>
      <button type="button" onClick={() => works && setDone(true)} className="rounded-xl bg-blue-600 px-7 py-3 text-[20px] font-bold text-white">{done ? 'Subscribed ✓' : 'Subscribe'}</button>
      <div className="text-[15px] text-slate-500">{works ? 'Click it — it works now.' : 'Click it… nothing happens.'}</div>
    </div>
  );
}

function MenuDemo({ works }: { works: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-[320px] overflow-hidden rounded-xl border border-slate-300">
      <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 text-white"><b>Studio</b><button type="button" aria-label="Menu" onClick={() => works && setOpen((o) => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button></div>
      {open && <div className="space-y-1 p-3 text-[17px] font-semibold"><div>Home</div><div>Work</div><div>Contact</div></div>}
      {!open && <div className="p-3 text-[15px] text-slate-500">{works ? 'Tap ☰ — menu opens.' : 'Tap ☰ — console shows an error.'}</div>}
    </div>
  );
}

const BUGS: BugCase[] = [
  {
    id: 'button', title: 'Button not working', error: 'Nothing happens on click (no error shown)',
    analysis: 'onclick="subscribe" only names the function — it never calls it.', fix: 'Call the function: subscribe()', lang: 'html',
    before: '<button onclick="subscribe">Subscribe</button>', after: '<button onclick="subscribe()">Subscribe</button>',
    Broken: () => <SubscribeBtn works={false} />, Fixed: () => <SubscribeBtn works />,
  },
  {
    id: 'overflow', title: 'Layout overflow', error: 'Cards spill outside the screen; horizontal scrollbar',
    analysis: 'The row has a fixed width of 1400px and never wraps.', fix: 'Use width: 100% and let items wrap', lang: 'css',
    before: '.cards {\n  display: flex;\n  width: 1400px;\n}', after: '.cards {\n  display: flex;\n  flex-wrap: wrap;\n  width: 100%;\n}',
    Broken: () => <div className="w-full overflow-hidden"><div className="flex gap-3" style={{ width: 900 }}>{[1, 2, 3, 4].map((i) => <div key={i} className="h-28 w-[210px] shrink-0 rounded-xl bg-violet-200 p-3 text-[17px] font-bold">Card {i}</div>)}</div><div className="mt-2 text-[15px] text-red-500">→ cards 3 & 4 are cut off</div></div>,
    Fixed: () => <div className="flex w-full flex-wrap gap-3">{[1, 2, 3, 4].map((i) => <div key={i} className="h-20 min-w-[150px] flex-1 rounded-xl bg-violet-200 p-3 text-[17px] font-bold">Card {i}</div>)}</div>,
  },
  {
    id: 'image', title: 'Missing image', error: 'GET /images/hero.jpg 404 (Not Found)',
    analysis: 'The path points to a folder that does not exist, and the image has no alt text.', fix: 'Correct the path and add descriptive alt text', lang: 'html',
    before: '<img src="/images/hero.jpg">', after: '<img src="/assets/hero.jpg"\n     alt="Team planning a website">',
    Broken: () => <div className="flex h-40 w-[320px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-slate-400"><ImageOff size={44} /> broken image</div>,
    Fixed: () => <div className="flex h-40 w-[320px] items-center justify-center rounded-xl bg-gradient-to-br from-sky-300 via-violet-300 to-pink-300 text-[56px]">👩‍💻🧑‍🎨</div>,
  },
  {
    id: 'js', title: 'JavaScript error', error: "Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')",
    analysis: 'getElementById("menu-btn") returns null — the button\'s id is "menuBtn".', fix: 'Use the id that exists in the HTML', lang: 'js',
    before: 'const btn = document.getElementById("menu-btn");\nbtn.addEventListener("click", toggleMenu);', after: 'const btn = document.getElementById("menuBtn");\nbtn.addEventListener("click", toggleMenu);',
    Broken: () => <MenuDemo works={false} />, Fixed: () => <MenuDemo works />,
  },
];

const PIPE = [
  { label: 'Error', icon: Bug },
  { label: 'AI analysis', icon: Bot },
  { label: 'Suggested fix', icon: Wand2 },
  { label: 'Updated code', icon: Code2 },
  { label: 'Working preview', icon: Eye },
];

export default function Slide21({ step, meta }: SlideProps) {
  const [bugIdx, setBugIdx] = useState(0);
  const [phase, setPhase] = useState(0); // 0 broken · 1..4 pipeline · 4 fixed
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const bug = BUGS[bugIdx];
  const running = phase > 0 && phase < 4;

  const select = (i: number) => { timers.current.forEach(clearTimeout); setBugIdx(i); setPhase(0); };
  const askAI = () => {
    timers.current.forEach(clearTimeout);
    setPhase(1);
    timers.current = [2, 3, 4].map((p, i) => window.setTimeout(() => setPhase(p), (i + 1) * 1000));
  };
  const fixed = phase >= 4;

  return (
    <SlideFrame meta={meta} step={step} hook="Something's broken. Let's ask AI — and then check its work." bn="AI-এর কোড চোখ বন্ধ করে বিশ্বাস করবেন না — রিভিউ ও টেস্ট করুন।">
      <div className="flex h-full flex-col gap-4">
        <div data-step={1} data-anim="down" className="flex gap-2">
          {BUGS.map((b, i) => (
            <button key={b.id} type="button" onClick={() => select(i)} className={`flex items-center gap-2 rounded-xl border-2 px-5 py-2 text-[20px] font-semibold transition ${i === bugIdx ? 'border-red-400 bg-red-500/10 text-white' : 'border-slate-700 text-slate-400 hover:text-white'}`}>
              <Bug size={18} /> {b.title}
            </button>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_760px] gap-6">
          <div data-step={1} data-anim="left" className="flex min-h-0 flex-col gap-3">
            <BrowserWindow url="localhost:5173" className={`min-h-0 flex-1 transition ${fixed ? 'ring-4 ring-emerald-400/60' : 'ring-4 ring-red-400/40'}`} bodyClassName="bg-white text-slate-900 flex items-center justify-center p-6">
              {fixed ? <bug.Fixed key={`f-${bug.id}`} /> : <bug.Broken key={`b-${bug.id}`} />}
              <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[14px] font-bold ${fixed ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white'}`}>{fixed ? 'FIXED' : 'BROKEN'}</span>
            </BrowserWindow>
            <div className={`code-font flex items-center gap-2 rounded-xl px-4 py-2.5 text-[16px] ${fixed ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
              {fixed ? <CheckCircle2 size={18} /> : <TriangleAlert size={18} />} {fixed ? 'Console: no errors' : `Console: ${bug.error}`}
            </div>
          </div>
          <div data-step={2} data-anim="right" className="card flex min-h-0 flex-col gap-4 p-5">
            <div className="flex items-center justify-between">
              {PIPE.map(({ label, icon: Icon }, i) => {
                const done = phase > i || (fixed && i === 4);
                const active = phase === i && running;
                return (
                  <div key={label} className="flex flex-col items-center gap-1.5" style={{ width: 130 }}>
                    <span className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${done ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300' : active ? 'border-cyan-400 text-cyan-300' : i === 0 ? 'border-red-400 text-red-300' : 'border-slate-700 text-slate-600'}`}>
                      {active ? <Loader2 size={22} className="animate-spin" /> : done ? <Check size={22} /> : <Icon size={22} />}
                    </span>
                    <span className={`text-center text-[15px] font-semibold ${done || active ? 'text-white' : 'text-slate-500'}`}>{label}</span>
                  </div>
                );
              })}
            </div>
            <div className="space-y-2 text-[18px]">
              <div className={`flex gap-2 rounded-xl p-3 transition-opacity ${phase >= 2 ? 'bg-violet-500/10 opacity-100' : 'opacity-30'}`}><Bot size={20} className="shrink-0 text-violet-300" /><span><b className="text-white">Analysis:</b> {bug.analysis}</span></div>
              <div className={`flex gap-2 rounded-xl p-3 transition-opacity ${phase >= 3 ? 'bg-cyan-500/10 opacity-100' : 'opacity-30'}`}><Wand2 size={20} className="shrink-0 text-cyan-300" /><span><b className="text-white">Suggested fix:</b> {bug.fix}</span></div>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden rounded-xl bg-[#0b1020] p-3">
              <CodeLines code={phase >= 3 ? bug.after : bug.before} lang={bug.lang} fontSize={17} errorLines={phase >= 3 ? [] : [1]} highlightLines={phase >= 3 ? bug.after.split('\n').map((_, i) => i + 1) : []} />
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={askAI} disabled={running} className="btn btn-primary flex-1 py-3 text-[20px] disabled:opacity-50"><Wand2 size={20} /> {fixed ? 'Ask AI again' : 'Ask AI to Fix'}</button>
              <button type="button" onClick={() => { timers.current.forEach(clearTimeout); setPhase(0); }} className="btn btn-ghost px-4 py-3 text-[18px]">Reset</button>
            </div>
          </div>
        </div>
        <div data-step={3} data-anim="up" className="flex items-center gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-5 py-3 text-[21px] text-amber-100">
          <ShieldAlert size={26} className="shrink-0 text-amber-300" /> <span>AI suggestions can be wrong or incomplete. <b className="text-white">Read the change, understand it, and test it</b> before you ship.</span>
        </div>
      </div>
    </SlideFrame>
  );
}
