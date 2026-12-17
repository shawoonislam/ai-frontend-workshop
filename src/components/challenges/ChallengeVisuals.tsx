import { Mail, TriangleAlert } from 'lucide-react';
import { cloneTemplate } from '../../data/websiteTemplates';
import { MiniSite, SiteViewport } from '../visuals/MiniSite';

/** Before / after visuals for each audience challenge. */
export function ChallengeVisual({ id, solved }: { id: string; solved: boolean }) {
  switch (id) {
    case 'portfolio':
      return solved ? (
        <SiteViewport width={520} height={320} virtualWidth={1280} className="rounded-xl border border-slate-700">
          <MiniSite site={cloneTemplate('portfolio')} width={1280} />
        </SiteViewport>
      ) : (
        <div className="flex h-[320px] w-[520px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-700 text-slate-500">
          <span className="text-4xl">?</span> An empty page… what goes here?
        </div>
      );
    case 'bad-design':
      return solved ? (
        <div className="flex h-[320px] w-[520px] flex-col items-center justify-center gap-4 rounded-xl bg-white p-8 text-center text-slate-900">
          <div className="text-xs font-bold uppercase tracking-widest text-blue-600">Fresh Bakery</div>
          <div className="text-3xl font-extrabold leading-tight">Warm bread, baked every morning.</div>
          <div className="text-slate-500">Order before 10am for same-day pickup.</div>
          <span className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white">Order now</span>
        </div>
      ) : (
        <div className="relative h-[320px] w-[520px] overflow-hidden rounded-xl p-4" style={{ background: '#ff00ff', fontFamily: '"Comic Sans MS", cursive' }}>
          <div style={{ color: '#ffff00', fontSize: 34, textAlign: 'right', fontFamily: 'Impact' }}>WELCOME TO MY BAKERY!!!</div>
          <div style={{ color: '#ff66ff', fontSize: 15, marginTop: 6, fontFamily: 'Times New Roman' }}>we sell bread and cakes and cookies and also other things please call us or email or visit</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['BUY', 'CLICK HERE', 'Order!!', 'Call', 'MORE'].map((b, i) => (
              <span key={b} style={{ background: ['#00ff00', '#ff0000', '#0000ff', '#ffa500', '#00ffff'][i], color: i === 2 ? '#0000aa' : '#ffff00', padding: '6px 10px', fontSize: 12 + i * 3, transform: `rotate(${i * 3 - 6}deg)` }}>{b}</span>
            ))}
          </div>
          <div style={{ color: '#ffccff', fontSize: 11, marginTop: 30 }}>Light pink text on magenta is very hard to read…</div>
        </div>
      );
    case 'responsive':
      return (
        <div className="flex items-end gap-6">
          <div className="rounded-[26px] border-[7px] border-[#1e263a] bg-white" style={{ width: 210, height: 320, overflow: solved ? 'auto' : 'hidden' }}>
            {solved ? (
              <div className="space-y-2 p-3 text-slate-900">
                <div className="flex items-center justify-between text-sm font-bold">Studio <span className="rounded border px-1.5">☰</span></div>
                <div className="text-lg font-extrabold leading-tight">Designs that work everywhere</div>
                {['Design', 'Build', 'Launch'].map((c) => <div key={c} className="rounded-lg bg-blue-50 p-2 text-xs font-semibold">{c}<div className="font-normal text-slate-500">Full-width card on mobile</div></div>)}
              </div>
            ) : (
              <div className="p-3 text-slate-900" style={{ width: 520 }}>
                <div className="flex gap-6 text-sm font-bold">Studio <span>Home</span><span>Services</span><span>Portfolio</span><span>Contact</span></div>
                <div className="mt-2 text-3xl font-extrabold">Designs that work everywhere</div>
                <div className="mt-2 grid grid-cols-3 gap-2">{['Design', 'Build', 'Launch'].map((c) => <div key={c} className="h-24 rounded bg-blue-100 p-2 text-xs">{c}</div>)}</div>
              </div>
            )}
          </div>
          <div className="code-font max-w-[260px] rounded-xl bg-[#0b1020] p-3 text-[12px] text-slate-300">
            {solved ? (
              <>.grid {'{'} grid-template-columns: repeat(3, 1fr); {'}'}<br /><span className="text-emerald-300">@media (max-width: 640px) {'{'}<br />&nbsp;&nbsp;.grid {'{'} grid-template-columns: 1fr; {'}'}<br />{'}'}</span></>
            ) : (
              <span className="text-red-300">.page {'{'} width: 1200px; {'}'}<br />.grid {'{'} grid-template-columns: 400px 400px 400px; {'}'}</span>
            )}
          </div>
        </div>
      );
    case 'prompt':
      return (
        <div className={`w-[560px] rounded-xl border p-5 ${solved ? 'border-emerald-400/50 bg-emerald-400/5' : 'border-red-400/40 bg-red-400/5'}`}>
          <div className={`mb-2 text-xs font-bold uppercase tracking-widest ${solved ? 'text-emerald-300' : 'text-red-300'}`}>{solved ? 'Strong prompt' : 'Weak prompt'}</div>
          <div className="code-font text-[15px] leading-relaxed text-slate-100">
            {solved ? 'Create a responsive landing page for a handmade jewelry shop… navbar, hero, 6 product cards, reviews, FAQ, footer… elegant light theme, gold accent, mobile-first, React + Tailwind.' : 'make a website for my shop'}
          </div>
        </div>
      );
    case 'bug':
      return (
        <div className="flex items-center gap-6">
          <div className="overflow-visible rounded-[26px] border-[7px] border-[#1e263a] bg-slate-100 p-3" style={{ width: 230 }}>
            <div className="rounded-xl bg-white p-3 text-slate-900 shadow" style={{ overflow: 'visible' }}>
              <div className="flex items-center gap-1 text-sm font-bold"><Mail size={14} /> Newsletter</div>
              <div className="mt-2 flex gap-2" style={{ flexWrap: solved ? 'wrap' : 'nowrap' }}>
                <input readOnly value="you@email.com" className="rounded border border-slate-300 px-2 py-1 text-xs" style={{ width: solved ? '100%' : 260, minWidth: 0 }} />
                <span className={`rounded px-2 py-1 text-xs font-bold text-white ${solved ? 'w-full bg-blue-600 text-center' : 'bg-red-500'}`}>Subscribe</span>
              </div>
            </div>
          </div>
          <div className="code-font rounded-xl bg-[#0b1020] p-3 text-[13px]">
            {solved ? <span className="text-emerald-300">input {'{'} width: 100%; min-width: 0; {'}'}<br />.row {'{'} flex-wrap: wrap; {'}'}</span> : <span className="flex items-center gap-1 text-red-300"><TriangleAlert size={14} /> input {'{'} width: 420px; {'}'}</span>}
          </div>
        </div>
      );
    default:
      return null;
  }
}
