import { useEffect, useState } from 'react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { CodeLines } from '../components/visuals/CodeWindow';
import type { Lang } from '../utils/highlight';
import type { SlideProps } from './types';

const LAYERS: { name: string; role: string; color: string; desc: string; code: string; lang: Lang }[] = [
  { name: 'HTML', role: 'Structure', color: '#fb923c', desc: 'The skeleton: headings, text, images, buttons. It says WHAT is on the page.', code: '<button>Buy now</button>', lang: 'html' },
  { name: 'CSS', role: 'Styling', color: '#38bdf8', desc: 'The look: colors, fonts, spacing and layout. It says HOW it looks.', code: '.btn {\n  background: #3b82f6;\n  border-radius: 12px;\n}', lang: 'css' },
  { name: 'JavaScript', role: 'Interaction', color: '#facc15', desc: 'The behaviour: clicks, forms, animations, data. It makes the page DO things.', code: 'btn.onclick = () => {\n  count = count + 1;\n};', lang: 'js' },
  { name: 'React', role: 'Component-based UI', color: '#22d3ee', desc: 'Build UIs from reusable components. Write a Button once, use it everywhere.', code: 'function Button({ label }) {\n  return <button className="btn">{label}</button>;\n}', lang: 'tsx' },
  { name: 'Next.js', role: 'Modern React framework', color: '#e2e8f0', desc: 'React plus routing, server rendering and optimisation — ready for production.', code: 'app/page.tsx        →  /\napp/about/page.tsx  →  /about', lang: 'text' },
];

function LiveExample({ i }: { i: number }) {
  const [count, setCount] = useState(0);
  const [route, setRoute] = useState('/');
  if (i === 0) return <button type="button" style={{ all: 'revert', fontSize: 22 }} data-interactive>Buy now</button>;
  if (i === 1) return <span className="rounded-xl bg-blue-500 px-7 py-3 text-[22px] font-bold text-white shadow-lg">Buy now</span>;
  if (i === 2) return (
    <button type="button" data-interactive onClick={() => setCount((c) => c + 1)} className="rounded-xl bg-blue-500 px-7 py-3 text-[22px] font-bold text-white shadow-lg transition active:scale-95">
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  );
  if (i === 3) return (
    <div className="flex gap-3">
      {['Buy', 'Save', 'Share'].map((l) => <span key={l} className="rounded-xl bg-cyan-500 px-5 py-2.5 text-[20px] font-bold text-black">{l}</span>)}
    </div>
  );
  return (
    <div className="w-full rounded-xl border border-slate-600 bg-white text-slate-900" data-interactive>
      <div className="flex gap-2 border-b px-3 py-2 text-[16px]">
        {['/', '/about'].map((r) => (
          <button key={r} type="button" onClick={() => setRoute(r)} className={`rounded px-2 font-mono ${route === r ? 'bg-slate-900 text-white' : 'text-slate-500'}`}>{r}</button>
        ))}
      </div>
      <div className="p-4 text-[20px] font-bold">{route === '/' ? 'Home page' : 'About us page'}</div>
    </div>
  );
}

export default function Slide06({ step, meta }: SlideProps) {
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [step]);
  const sel = picked ?? Math.max(0, Math.min(step, 5) - 1);
  const L = LAYERS[sel];
  return (
    <SlideFrame meta={meta} step={step} hook="Five layers work together. Click any layer to see its job.">
      <div className="grid h-full grid-cols-[860px_1fr] gap-12">
        <div className="flex flex-col-reverse justify-center gap-3" style={{ perspective: 1200 }}>
          {LAYERS.map((l, i) => (
            <button
              key={l.name}
              type="button"
              data-step={i + 1}
              data-anim="down"
              onClick={() => setPicked(i)}
              className="flex items-center justify-between rounded-2xl border-2 px-8 py-[18px] text-left transition-all duration-300"
              style={{
                borderColor: sel === i ? l.color : `${l.color}55`,
                background: sel === i ? `linear-gradient(90deg, ${l.color}40, ${l.color}10)` : `${l.color}12`,
                transform: `rotateX(14deg) translateX(${sel === i ? 24 : 0}px)`,
                marginLeft: (4 - i) * 14, marginRight: (4 - i) * 14,
                boxShadow: sel === i ? `0 20px 50px -20px ${l.color}` : 'none',
              }}
            >
              <span className="text-[36px] font-extrabold text-white">{l.name}</span>
              <span className="text-[24px] font-semibold" style={{ color: l.color }}>{l.role}</span>
            </button>
          ))}
        </div>
        <div data-step={1} data-anim="right" className="card flex flex-col gap-5 p-8" style={{ borderColor: `${L.color}66` }}>
          <div>
            <div className="text-[18px] font-bold uppercase tracking-[0.2em]" style={{ color: L.color }}>{L.role}</div>
            <div className="text-[52px] font-black text-white">{L.name}</div>
            <p className="mt-2 text-[26px] leading-snug text-slate-300">{L.desc}</p>
          </div>
          <div className="rounded-2xl bg-[#0b1020] p-5"><CodeLines code={L.code} lang={L.lang} fontSize={22} /></div>
          <div className="flex min-h-[120px] flex-1 items-center justify-center rounded-2xl border border-dashed border-slate-600 bg-slate-900/50 p-5">
            <LiveExample key={sel} i={sel} />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
