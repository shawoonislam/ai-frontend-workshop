import { useEffect, useState } from 'react';
import { LayoutPanelTop, Plus, Puzzle, RectangleHorizontal, ShoppingBag, Sparkles, PanelBottom, X } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { CodeLines } from '../components/visuals/CodeWindow';
import type { SlideProps } from './types';

const COMPS = [
  { key: 'Navbar', icon: LayoutPanelTop, color: '#3b82f6' },
  { key: 'Hero', icon: Sparkles, color: '#8b5cf6' },
  { key: 'Button', icon: RectangleHorizontal, color: '#22d3ee' },
  { key: 'ProductCard', icon: ShoppingBag, color: '#f472b6' },
  { key: 'Footer', icon: PanelBottom, color: '#34d399' },
];
const PRODUCTS = [{ n: 'Sneakers', p: '$65', e: '👟' }, { n: 'Backpack', p: '$49', e: '🎒' }, { n: 'Watch', p: '$120', e: '⌚' }];
// step → which components are present
const FROM_STEP = (s: number) => [s >= 2, s >= 3, s >= 3, s >= 4, s >= 5];

export default function Slide07({ step, meta }: SlideProps) {
  const [manual, setManual] = useState<boolean[] | null>(null);
  useEffect(() => setManual(null), [step]);
  const on = manual ?? FROM_STEP(step);
  const toggle = (i: number) => setManual(on.map((v, j) => (j === i ? !v : v)));
  const addNext = () => { const i = on.findIndex((v) => !v); if (i >= 0) toggle(i); };
  const Btn = ({ children }: { children: string }) => <span className="inline-block rounded-lg bg-cyan-400 px-4 py-1.5 text-[15px] font-bold text-black ring-2 ring-cyan-200/0">{children}</span>;

  const code = [
    'function HomePage() {',
    '  return (',
    '    <>',
    on[0] ? '      <Navbar />' : null,
    on[1] ? '      <Hero cta={<Button />} />' : null,
    ...(on[3] ? PRODUCTS.map((p) => `      <ProductCard name="${p.n}" price="${p.p}" />`) : []),
    on[4] ? '      <Footer />' : null,
    '    </>',
    '  );',
    '}',
  ].filter(Boolean).join('\n');

  return (
    <SlideFrame meta={meta} step={step} hook="Components are like LEGO bricks: build once, reuse everywhere." bn="একবার বানাও, বারবার ব্যবহার করো।">
      <div className="grid h-full grid-cols-[330px_1fr_560px] gap-7">
        <div data-step={1} data-anim="left" className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[18px] font-bold uppercase tracking-[0.2em] text-slate-400"><Puzzle size={20} /> Components</div>
          {COMPS.map((c, i) => {
            const Icon = c.icon;
            return (
              <button key={c.key} type="button" onClick={() => toggle(i)} className="flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition" style={{ borderColor: on[i] ? c.color : '#334155', background: on[i] ? `${c.color}1f` : 'transparent' }}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${c.color}30`, color: c.color }}><Icon size={24} /></span>
                <span className="flex-1 text-[23px] font-bold text-white">{c.key}</span>
                {on[i] ? <X size={20} className="text-slate-400" /> : <Plus size={20} className="text-slate-400" />}
              </button>
            );
          })}
          <button type="button" onClick={addNext} disabled={on.every(Boolean)} className="btn btn-primary mt-1 py-3 text-[21px] disabled:opacity-40"><Plus size={22} /> Add Component</button>
        </div>
        <div data-step={1} data-anim="up" className="min-h-0">
          <BrowserWindow url="mystore.com" className="h-full" bodyClassName="bg-white overflow-auto">
            <div className="text-slate-900">
              {!on.some(Boolean) && <div className="flex h-[480px] items-center justify-center text-[24px] text-slate-400">Empty page — add components →</div>}
              {on[0] && <div className="flex items-center justify-between border-b-4 border-blue-400 bg-blue-50 px-6 py-3"><b className="text-[20px]">MyStore</b><span className="flex gap-5 text-[16px] text-slate-600"><span>Shop</span><span>About</span><span>Contact</span></span></div>}
              {on[1] && <div className="border-b-4 border-violet-400 bg-gradient-to-r from-violet-100 to-blue-100 px-6 py-7"><div className="text-[30px] font-extrabold">Summer collection is here</div><div className="mt-1 text-[17px] text-slate-600">Fresh styles for every day.</div><div className="mt-3">{on[2] ? <Btn>Shop now</Btn> : <span className="text-[15px] text-slate-400">[button missing]</span>}</div></div>}
              {on[3] && (
                <div className="grid grid-cols-3 gap-4 border-b-4 border-pink-400 p-5">
                  {PRODUCTS.map((p) => (
                    <div key={p.n} className="relative rounded-xl border border-pink-200 bg-pink-50 p-3 text-center">
                      <span className="absolute -top-2 right-2 rounded-full bg-pink-500 px-2 text-[11px] font-bold text-white">ProductCard</span>
                      <div className="text-[44px]">{p.e}</div>
                      <div className="text-[18px] font-bold">{p.n}</div>
                      <div className="text-[16px] font-semibold text-pink-600">{p.p}</div>
                      {on[2] && <div className="mt-2"><Btn>Add to cart</Btn></div>}
                    </div>
                  ))}
                </div>
              )}
              {on[4] && <div className="flex justify-between border-t-4 border-emerald-400 bg-emerald-50 px-6 py-4 text-[15px] text-slate-600"><span>© 2026 MyStore</span><span>Privacy · Terms</span></div>}
            </div>
          </BrowserWindow>
        </div>
        <div data-step={1} data-anim="right" className="flex min-h-0 flex-col gap-4">
          <div className="card scroll-thin min-h-0 flex-1 overflow-auto p-5">
            <div className="code-font mb-2 text-[15px] text-slate-500">HomePage.tsx</div>
            <CodeLines code={code} lang="tsx" fontSize={15} />
          </div>
          <div data-step={4} data-anim="pop" className="rounded-2xl border border-pink-400/40 bg-pink-500/10 p-4 text-[21px] leading-snug text-pink-100">
            <b className="text-white">One</b> &lt;ProductCard /&gt; definition → used <b className="text-white">3 times</b> with different data. Fix it once, it's fixed everywhere.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
