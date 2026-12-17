import { useState, type ReactNode } from 'react';
import { CheckCircle2, ChevronDown, Heart, Menu, X } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

function Tile({ n, title, code, children, step }: { n: number; title: string; code: string; children: ReactNode; step: number }) {
  return (
    <div data-step={step} data-anim="pop" className="card flex min-h-0 flex-col p-5" data-interactive>
      <div className="flex items-center gap-3">
        <span className="code-font flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/20 text-[17px] font-bold text-pink-300">{n}</span>
        <span className="text-[25px] font-bold text-white">{title}</span>
      </div>
      <div className="relative my-3 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-white text-slate-900">{children}</div>
      <div className="code-font truncate text-[15.5px] text-cyan-300">{code}</div>
    </div>
  );
}

function LikeDemo() {
  const [n, setN] = useState(0);
  const [liked, setLiked] = useState(false);
  return (
    <button type="button" onClick={() => { setN((x) => x + 1); setLiked(true); }} className="flex items-center gap-3 rounded-2xl bg-pink-500 px-7 py-4 text-[24px] font-bold text-white shadow-lg transition active:scale-90">
      <Heart size={28} className={liked ? 'fill-white' : ''} /> {n} {n === 1 ? 'like' : 'likes'}
    </button>
  );
}

function MobileNavDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="h-[200px] w-[230px] overflow-hidden rounded-2xl border-4 border-slate-800 bg-slate-50">
      <div className="flex items-center justify-between bg-slate-900 px-3 py-2 text-white">
        <b className="text-[16px]">Shop</b>
        <button type="button" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)} className="rounded p-1 hover:bg-white/10">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <div className="flex flex-col text-[16px] font-semibold transition-all duration-300" style={{ maxHeight: open ? 200 : 0, overflow: 'hidden' }}>
        {['Home', 'Products', 'Contact'].map((l) => <span key={l} className="border-b border-slate-200 px-3 py-2">{l}</span>)}
      </div>
      {!open && <div className="p-3 text-[14px] text-slate-500">Tap ☰ to open the menu</div>}
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-blue-600 px-6 py-3 text-[21px] font-bold text-white">Open modal</button>
      {open && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50" onClick={() => setOpen(false)}>
          <div className="w-[300px] rounded-2xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><b className="text-[20px]">Special offer 🎉</b><button type="button" aria-label="Close" onClick={() => setOpen(false)}><X size={20} /></button></div>
            <p className="mt-2 text-[16px] text-slate-600">Get 20% off your first order.</p>
            <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-[16px] font-bold text-white">Got it</button>
          </div>
        </div>
      )}
    </>
  );
}

function FormDemo() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    if (!name.trim()) er.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Enter a valid email';
    setErrors(er);
    setOk(Object.keys(er).length === 0);
  };
  if (ok) return <div className="flex flex-col items-center gap-2 text-[20px] font-bold text-emerald-600"><CheckCircle2 size={40} /> Thanks, {name}!<button type="button" className="text-[15px] font-normal text-slate-500 underline" onClick={() => { setOk(false); setName(''); setEmail(''); }}>Reset</button></div>;
  return (
    <form onSubmit={submit} noValidate className="w-[300px] space-y-2 text-[16px]">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" className={`w-full rounded-lg border-2 px-3 py-1.5 outline-none ${errors.name ? 'border-red-400' : 'border-slate-300 focus:border-blue-500'}`} />
      {errors.name && <div className="text-[14px] text-red-500">{errors.name}</div>}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" className={`w-full rounded-lg border-2 px-3 py-1.5 outline-none ${errors.email ? 'border-red-400' : 'border-slate-300 focus:border-blue-500'}`} />
      {errors.email && <div className="text-[14px] text-red-500">{errors.email}</div>}
      <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-bold text-white">Subscribe</button>
    </form>
  );
}

function TabsDemo() {
  const tabs = { Overview: 'A smart watch for everyday health.', Specs: '1.4" display · 7-day battery · GPS', Reviews: '★★★★★ “Love the battery life!”' };
  const [tab, setTab] = useState<keyof typeof tabs>('Overview');
  return (
    <div className="w-[340px]">
      <div className="flex border-b-2 border-slate-200">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`-mb-[2px] flex-1 border-b-2 py-2 text-[17px] font-semibold ${tab === t ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'}`}>{t}</button>
        ))}
      </div>
      <div className="p-4 text-[18px]">{tabs[tab]}</div>
    </div>
  );
}

function AccordionDemo() {
  const items = [['Do you ship abroad?', 'Yes, to 30+ countries.'], ['Can I return items?', 'Within 14 days, free.'], ['Is checkout secure?', 'Yes, payments are encrypted.']];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="w-[340px] space-y-1.5">
      {items.map(([q, a], i) => (
        <div key={q} className="rounded-lg border border-slate-200">
          <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between px-3 py-1.5 text-left text-[16px] font-semibold">
            {q}<ChevronDown size={18} className={`transition ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && <div className="px-3 pb-2 text-[15px] text-slate-600">{a}</div>}
        </div>
      ))}
    </div>
  );
}

export default function Slide19({ step, meta }: SlideProps) {
  return (
    <SlideFrame meta={meta} step={step} hook="HTML gives structure, CSS gives style — JavaScript makes it respond. Everything here is clickable.">
      <div className="grid h-full grid-cols-3 grid-rows-2 gap-5">
        <Tile n={1} step={1} title="Button click" code={'button.onclick = () => likes++'}><LikeDemo /></Tile>
        <Tile n={2} step={1} title="Mobile navigation" code={'menuBtn.onclick = () => menu.classList.toggle("open")'}><MobileNavDemo /></Tile>
        <Tile n={3} step={2} title="Modal" code={'openBtn.onclick = () => modal.showModal()'}><ModalDemo /></Tile>
        <Tile n={4} step={2} title="Form validation" code={'if (!email.includes("@")) showError()'}><FormDemo /></Tile>
        <Tile n={5} step={3} title="Tabs" code={'tab.onclick = () => showPanel(tab.id)'}><TabsDemo /></Tile>
        <Tile n={6} step={3} title="Accordion" code={'question.onclick = () => answer.hidden = !answer.hidden'}><AccordionDemo /></Tile>
      </div>
    </SlideFrame>
  );
}
