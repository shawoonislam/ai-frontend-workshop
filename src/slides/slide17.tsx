import { useState } from 'react';
import { Palette, Sparkles, Type } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { TypedText } from '../components/slide/TypedText';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { HeroArt } from '../components/visuals/HeroArt';
import { THEMES } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const THEME_OPTIONS = [
  { id: 'ocean', name: 'Ocean', bg: '#061226', a: '#0ea5e9', b: '#22d3ee', text: '#f0f9ff', muted: '#93c5fd' },
  { id: 'sunset', name: 'Sunset', bg: '#1c0b06', a: '#f97316', b: '#f43f5e', text: '#fff7ed', muted: '#fdba74' },
  { id: 'forest', name: 'Forest', bg: '#04140c', a: '#22c55e', b: '#a3e635', text: '#f0fdf4', muted: '#86efac' },
  { id: 'neon', name: 'Neon', bg: '#0a0014', a: '#a855f7', b: '#ec4899', text: '#ffffff', muted: '#d8b4fe' },
  { id: 'light', name: 'Light', bg: '#ffffff', a: '#2563eb', b: '#7c3aed', text: '#0f172a', muted: '#64748b' },
];

const PROMPT = 'Generate a hero section for “Wanderly”, a travel startup: bold heading, short description, two CTA buttons, an illustration and a soft glowing background.';

const input = 'w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-[20px] text-white outline-none focus:border-cyan-400';

export default function Slide17({ step, meta }: SlideProps) {
  const [heading, setHeading] = useState('Explore the world, one story at a time.');
  const [desc, setDesc] = useState('Plan trips with friends, discover hidden places and book everything in one simple app.');
  const [cta, setCta] = useState('Start exploring');
  const [themeId, setThemeId] = useState('ocean');
  const t = THEME_OPTIONS.find((x) => x.id === themeId)!;
  const art = { ...THEMES.midnight, id: `hero-${t.id}`, accent: t.a, accent2: t.b, surface: t.id === 'light' ? '#eef2ff' : '#ffffff18', text: t.text };

  return (
    <SlideFrame meta={meta} step={step} hook="First impressions happen in seconds. Edit the hero and watch it update live.">
      <div className="grid h-full grid-cols-[640px_1fr] gap-10">
        <div className="flex flex-col gap-5">
          <div data-step={1} data-anim="left" className="glow-border rounded-2xl bg-[#0d1322] p-5">
            <div className="mb-2 flex items-center gap-2 text-[16px] font-bold uppercase tracking-[0.2em] text-cyan-300"><Sparkles size={18} /> Prompt</div>
            <div className="code-font min-h-[96px] text-[18.5px] leading-snug text-slate-100"><TypedText text={PROMPT} active={step >= 1} cps={90} /></div>
          </div>
          <div data-step={3} data-anim="up" className="card flex flex-col gap-2 p-4" data-interactive>
            <label className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400"><Type size={14} className="mr-1 inline" /> Heading</label>
            <input className={input} value={heading} onChange={(e) => setHeading(e.target.value)} />
            <label className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">Description</label>
            <textarea rows={2} className={`${input} resize-none`} value={desc} onChange={(e) => setDesc(e.target.value)} />
            <label className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">Button text</label>
            <input className={input} value={cta} onChange={(e) => setCta(e.target.value)} />
            <label className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400"><Palette size={14} className="mr-1 inline" /> Theme</label>
            <div className="flex gap-2">
              {THEME_OPTIONS.map((o) => (
                <button key={o.id} type="button" onClick={() => setThemeId(o.id)} className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 py-2 text-[17px] font-semibold ${themeId === o.id ? 'border-white text-white' : 'border-slate-700 text-slate-400'}`}>
                  <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${o.a}, ${o.b})` }} /> {o.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div data-step={2} data-anim="blur" className="min-h-0">
          <BrowserWindow url="wanderly.travel" className="h-full">
            <div className="relative h-full overflow-hidden transition-colors duration-500" style={{ background: t.bg, color: t.text }}>
              <div className="absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full blur-3xl transition-colors duration-500 anim-drift" style={{ background: `${t.a}55` }} />
              <div className="absolute -bottom-32 left-10 h-[360px] w-[360px] rounded-full blur-3xl transition-colors duration-500" style={{ background: `${t.b}40` }} />
              <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: `linear-gradient(${t.text} 1px, transparent 1px), linear-gradient(90deg, ${t.text} 1px, transparent 1px)`, backgroundSize: '48px 48px' }} />
              <div className="relative flex items-center justify-between px-10 py-6 text-[18px]">
                <b className="text-[24px]">Wanderly</b>
                <span className="flex gap-7" style={{ color: t.muted }}><span>Destinations</span><span>Plans</span><span>Stories</span></span>
              </div>
              <div className="relative grid grid-cols-[1.15fr_.85fr] items-center gap-6 px-10 pt-8">
                <div>
                  <h2 className="m-0 text-[58px] font-black leading-[1.04] tracking-tight">{heading || ' '}</h2>
                  <p className="mt-5 text-[22px] leading-relaxed" style={{ color: t.muted }}>{desc}</p>
                  <div className="mt-8 flex gap-4">
                    <span className="rounded-2xl px-7 py-4 text-[20px] font-bold text-white shadow-xl" style={{ background: `linear-gradient(120deg, ${t.a}, ${t.b})` }}>{cta || ' '}</span>
                    <span className="rounded-2xl border-2 px-7 py-4 text-[20px] font-bold" style={{ borderColor: `${t.muted}66` }}>Watch video</span>
                  </div>
                </div>
                <HeroArt art="portrait" theme={art} height={380} />
              </div>
            </div>
          </BrowserWindow>
        </div>
      </div>
    </SlideFrame>
  );
}
