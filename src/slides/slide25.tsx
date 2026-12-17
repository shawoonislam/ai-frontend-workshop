import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Building2, GraduationCap, Home, LayoutDashboard, ShoppingBag, Utensils } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { MiniSite, SiteViewport } from '../components/visuals/MiniSite';
import { cloneTemplate } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const CASES = [
  { name: 'Restaurant', icon: Utensils, tpl: 'restaurant', problem: 'Phone lines are busy at dinner time; orders get mixed up.', solution: 'Online menu with ordering and table reservations.', value: 'Customers can order any time; staff spend less time on the phone.' },
  { name: 'School', icon: GraduationCap, tpl: 'education', problem: 'Parents queue at the office for admission forms and information.', solution: 'Admission website with programs, FAQs and an online application.', value: 'Parents get answers 24/7; the office processes applications faster.' },
  { name: 'Real estate', icon: Home, tpl: 'realestate', problem: 'Buyers can\'t see available properties without calling agents.', solution: 'Searchable property listings with photos and enquiry forms.', value: 'Better-qualified leads; agents focus on serious buyers.' },
  { name: 'E-commerce', icon: ShoppingBag, tpl: 'ecommerce', problem: 'Products are managed in spreadsheets and sold only on social media.', solution: 'Store with product pages, cart and an admin product manager.', value: 'One place to sell and manage stock; a more professional brand.' },
  { name: 'Startup', icon: LayoutDashboard, tpl: 'saas', problem: 'The team cannot see how customers use their product.', solution: 'SaaS dashboard with charts, filters and team access.', value: 'Decisions based on data instead of guesses.' },
];

export default function Slide25({ step, meta }: SlideProps) {
  const [sel, setSel] = useState(0);
  useEffect(() => setSel(0), [step]);
  const c = CASES[sel];
  const site = useMemo(() => cloneTemplate(c.tpl), [c.tpl]);
  const cards = [
    { k: 'Problem', v: c.problem, color: '#f87171' },
    { k: 'Solution', v: c.solution, color: '#60a5fa' },
    { k: 'Website', v: null, color: '#a78bfa' },
    { k: 'Business value', v: c.value, color: '#34d399' },
  ];
  return (
    <SlideFrame meta={meta} step={step} hook="Nobody pays for “some HTML”. They pay to make a problem go away.">
      <div className="flex h-full flex-col gap-6">
        <div data-step={1} data-anim="up" className="flex items-center gap-6">
          <div className="flex gap-2">{['HTML', 'CSS', 'React'].map((t) => <span key={t} className="chip text-[22px] text-slate-500 line-through decoration-red-400 decoration-2">{t}</span>)}</div>
          <ArrowRight size={32} className="text-slate-500" />
          <div className="text-[34px] font-extrabold text-white">Clients buy <span className="text-gradient">solutions to problems.</span></div>
        </div>
        <div data-step={2} data-anim="fade" className="flex gap-2">
          {CASES.map(({ name, icon: Icon }, i) => (
            <button key={name} type="button" onClick={() => setSel(i)} className={`flex items-center gap-2 rounded-xl border-2 px-5 py-2.5 text-[21px] font-semibold transition ${sel === i ? 'border-emerald-400 bg-emerald-400/10 text-white' : 'border-slate-700 text-slate-400 hover:text-white'}`}>
              <Icon size={22} /> {name}
            </button>
          ))}
          <span className="ml-auto flex items-center gap-2 text-[17px] text-slate-500"><Building2 size={18} /> click a business</span>
        </div>
        <div data-step={2} data-anim="up" className="grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr_auto_1.35fr_auto_1fr] items-stretch gap-3">
          {cards.map((card, i) => (
            <div key={card.k} className="contents">
              <div className="card flex flex-col gap-3 p-6" style={{ borderColor: `${card.color}66` }}>
                <div className="text-[17px] font-bold uppercase tracking-[0.2em]" style={{ color: card.color }}>{card.k}</div>
                {card.v ? <div key={c.name + card.k} className="text-[24px] font-semibold leading-snug text-white">{card.v}</div> : (
                  <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-700">
                    <SiteViewport width={420} height={340} virtualWidth={1280} className="no-scrollbar"><MiniSite site={site} width={1280} /></SiteViewport>
                  </div>
                )}
              </div>
              {i < cards.length - 1 && <div className="flex items-center text-slate-500"><ArrowRight size={34} /></div>}
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
