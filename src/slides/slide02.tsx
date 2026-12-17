import { useEffect, useRef, useState } from 'react';
import { ChefHat, CheckCircle2, Database, MonitorSmartphone, Package, ShoppingCart, Utensils, Server } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import type { SlideProps } from './types';

const PARTS = [
  { key: 'frontend', title: 'Frontend', what: 'What users see and interact with', analogy: 'Dining area', icon: MonitorSmartphone, aIcon: Utensils, color: '#3b82f6' },
  { key: 'backend', title: 'Backend', what: 'Server-side logic that processes requests', analogy: 'Kitchen', icon: Server, aIcon: ChefHat, color: '#8b5cf6' },
  { key: 'database', title: 'Database', what: 'Where information is stored', analogy: 'Storage room', icon: Database, aIcon: Package, color: '#22d3ee' },
];

function Pipe({ active, reverse, color, label }: { active: boolean; reverse?: boolean; color: string; label: string }) {
  return (
    <div className="relative flex w-[120px] flex-col items-center justify-center gap-2">
      <div className="text-[15px] font-semibold text-slate-400">{label}</div>
      <div className="relative h-[6px] w-full overflow-hidden rounded-full bg-slate-700/60">
        {active && (
          <span
            className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full"
            style={{ background: color, boxShadow: `0 0 18px ${color}`, animation: `travel-x 1.1s linear infinite ${reverse ? 'reverse' : ''}` }}
          />
        )}
      </div>
      <div className="text-[20px]" style={{ color: active ? color : '#475569' }}>{reverse ? '←' : '→'}</div>
    </div>
  );
}

export default function Slide02({ step, meta }: SlideProps) {
  const [override, setOverride] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => { setOverride(null); timers.current.forEach(clearTimeout); }, [step]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const phase = override ?? Math.min(step, 4);

  const placeOrder = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [1, 2, 3, 4].map((p, i) => window.setTimeout(() => setOverride(p), i * 1100));
    setOverride(1);
  };

  const lit = (i: number) => phase >= i + 1 && (i === 0 || phase >= i + 1);

  return (
    <SlideFrame meta={meta} step={step} hook="A website is like a restaurant. Let's follow one order from your click to the kitchen and back." bn="ফ্রন্টএন্ড = ডাইনিং এরিয়া · ব্যাকএন্ড = রান্নাঘর · ডাটাবেস = স্টোররুম">
      <div className="flex h-full items-stretch gap-6">
        {/* The mock website (frontend) */}
        <div className="relative w-[640px] shrink-0 rounded-3xl transition-all duration-500" style={{ boxShadow: phase >= 1 ? '0 0 0 4px #3b82f6, 0 30px 80px -20px #3b82f6' : 'none' }}>
          <BrowserWindow url="shopeasy.store" className="h-full" bodyClassName="bg-white">
            <div className="flex h-full flex-col text-slate-900">
              <div className="flex items-center justify-between border-b px-6 py-4">
                <span className="text-[22px] font-extrabold">Shop<span className="text-blue-600">Easy</span></span>
                <span className="flex items-center gap-2 text-[17px] text-slate-500"><ShoppingCart size={20} /> Cart</span>
              </div>
              <div className="flex flex-1 items-center gap-6 p-6">
                <div className="flex h-[200px] w-[200px] items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 text-[90px]">🎧</div>
                <div className="flex-1">
                  <div className="text-[28px] font-bold">Wireless Headphones</div>
                  <div className="mt-1 text-[18px] text-slate-500">Noise cancelling · 30h battery</div>
                  <div className="mt-3 text-[30px] font-extrabold text-blue-600">$59</div>
                  <button data-interactive type="button" onClick={placeOrder} className="mt-4 rounded-xl bg-blue-600 px-6 py-3 text-[19px] font-bold text-white transition hover:bg-blue-700 active:scale-95">
                    Place order
                  </button>
                </div>
              </div>
              <div className={`mx-6 mb-6 flex items-center gap-3 rounded-xl px-5 py-4 text-[19px] font-semibold transition-all duration-500 ${phase >= 4 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                <CheckCircle2 size={24} /> {phase >= 4 ? 'Order confirmed! Arriving in 2 days.' : phase >= 2 ? 'Processing your order…' : 'Click “Place order” to start'}
              </div>
            </div>
          </BrowserWindow>
          <div className="absolute -top-4 left-6 rounded-full bg-blue-500 px-4 py-1 text-[16px] font-bold text-white" style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity .4s' }}>FRONTEND</div>
        </div>

        {/* Flow + analogy */}
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="flex items-center justify-between">
            {PARTS.map((p, i) => {
              const Icon = p.icon;
              const on = lit(i);
              return (
                <div key={p.key} className="flex items-center">
                  {i > 0 && <Pipe active={phase === i + 1} color={p.color} label={i === 1 ? 'request' : 'query'} />}
                  <div data-step={i + 1} data-anim="pop" className="flex w-[200px] flex-col items-center gap-3 rounded-3xl border-2 p-5 transition-all duration-500" style={{ borderColor: on ? p.color : '#334155', background: on ? `${p.color}1f` : 'rgba(17,24,39,.6)', boxShadow: on ? `0 20px 50px -20px ${p.color}` : 'none' }}>
                    <Icon size={52} color={on ? p.color : '#64748b'} />
                    <div className="text-[26px] font-extrabold text-white">{p.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div data-step={4} data-anim="fade" className="flex items-center gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/5 px-6 py-3 text-[21px] text-emerald-200">
            <span className="text-[28px]">⟵</span> Response returns to the frontend: <b className="text-white">“Order confirmed!”</b>
            {phase === 4 && <span className="ml-auto h-3 w-3 animate-ping rounded-full bg-emerald-400" />}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {PARTS.map((p, i) => {
              const AIcon = p.aIcon;
              return (
                <div key={p.key} data-step={i + 1} data-anim="up" className="card p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: `${p.color}26`, color: p.color }}><AIcon size={26} /></span>
                    <div>
                      <div className="text-[15px] font-bold uppercase tracking-widest" style={{ color: p.color }}>{p.title} =</div>
                      <div className="text-[25px] font-bold text-white">{p.analogy}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-[19px] leading-snug text-slate-300">{p.what}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
