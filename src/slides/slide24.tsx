import { useEffect, useState } from 'react';
import { BarChart3, Building2, Check, Copy, Rocket, ShoppingBag, UserRound } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const PROJECTS = [
  { title: 'Personal Portfolio', icon: UserRound, color: '#3b82f6', desc: 'Show who you are, what you\'ve built and how to contact you. Your most important first project.', features: ['About & skills', 'Project case studies', 'Contact form', 'Dark/light mode'], tech: ['HTML/CSS', 'React', 'Tailwind', 'Vercel'], prompt: 'Create a responsive personal portfolio for a junior frontend developer with hero, skills, 3 project cards with links, testimonials and a validated contact form. Clean dark theme, React + Tailwind.' },
  { title: 'Business Landing Page', icon: Building2, color: '#8b5cf6', desc: 'One page that explains a business and turns visitors into calls, bookings or messages.', features: ['Hero with clear CTA', 'Services', 'Reviews', 'Map & opening hours'], tech: ['React', 'Tailwind', 'Forms', 'Netlify'], prompt: 'Build a landing page for a local dental clinic: hero with "Book appointment" button, services grid, doctor profiles, patient reviews, FAQ and map. Calm light theme, mobile-first.' },
  { title: 'E-commerce Store', icon: ShoppingBag, color: '#f472b6', desc: 'Product listings, filters and a cart. Great practice for state and data handling.', features: ['Product grid & filters', 'Product page', 'Cart with totals', 'Checkout UI'], tech: ['React', 'State management', 'Mock API', 'Tailwind'], prompt: 'Create an e-commerce storefront for handmade bags: product grid with category filters, product detail page, cart drawer with quantity controls and totals. Elegant light theme, React + TypeScript.' },
  { title: 'Admin Dashboard', icon: BarChart3, color: '#22d3ee', desc: 'Tables, charts and forms behind a login — the kind of UI many companies need.', features: ['Sidebar navigation', 'KPI cards & charts', 'Data table with search', 'Settings forms'], tech: ['React', 'Charts library', 'Next.js', 'API integration'], prompt: 'Build an admin dashboard for a small online shop: sidebar, KPI cards, sales line chart, orders table with search and status badges, settings page. Dark theme, React + Tailwind.' },
  { title: 'SaaS Website', icon: Rocket, color: '#34d399', desc: 'A product marketing site with features, pricing and sign-up — the classic startup homepage.', features: ['Feature sections', 'Pricing toggle', 'FAQ accordion', 'Sign-up flow UI'], tech: ['Next.js', 'Tailwind', 'Animation', 'Vercel'], prompt: 'Create a SaaS landing page for a note-taking app: hero with product screenshot, 3 feature sections, monthly/yearly pricing toggle, FAQ accordion and sign-up CTA. Modern, minimal, Next.js + Tailwind.' },
];

export default function Slide24({ step, meta }: SlideProps) {
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCopied(false), [sel]);
  useEffect(() => setSel(0), [step]);
  const p = PROJECTS[sel];
  return (
    <SlideFrame meta={meta} step={step} hook="Five real projects that build real skills. Click one to open its blueprint.">
      <div className="flex h-full flex-col gap-6">
        <div className="grid grid-cols-5 gap-4">
          {PROJECTS.map(({ title, icon: Icon, color }, i) => (
            <button key={title} type="button" data-step={1} data-anim="pop" onClick={() => setSel(i)} className="card card-hover flex flex-col items-center gap-3 p-5 text-center" style={{ borderColor: sel === i ? color : undefined, boxShadow: sel === i ? `0 20px 50px -20px ${color}` : undefined }}>
              <span className="code-font text-[16px] text-slate-500">0{i + 1}</span>
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: `${color}22`, color }}><Icon size={34} /></span>
              <span className="text-[24px] font-bold leading-tight text-white">{title}</span>
            </button>
          ))}
        </div>
        <div data-step={2} data-anim="up" className="card grid min-h-0 flex-1 grid-cols-[1fr_1fr_1.25fr] gap-8 p-7" style={{ borderColor: `${p.color}66` }}>
          <div>
            <div className="text-[16px] font-bold uppercase tracking-[0.2em]" style={{ color: p.color }}>Project</div>
            <div className="text-[36px] font-black text-white">{p.title}</div>
            <p className="mt-2 text-[22px] leading-snug text-slate-300">{p.desc}</p>
          </div>
          <div className="space-y-4">
            <div>
              <div className="mb-2 text-[16px] font-bold uppercase tracking-[0.2em] text-slate-400">Key features</div>
              {p.features.map((f) => <div key={f} className="flex items-center gap-2 py-0.5 text-[21px] text-slate-100"><Check size={20} style={{ color: p.color }} /> {f}</div>)}
            </div>
            <div>
              <div className="mb-2 text-[16px] font-bold uppercase tracking-[0.2em] text-slate-400">Suggested tech</div>
              <div className="flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip text-[17px] text-slate-200">{t}</span>)}</div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="text-[16px] font-bold uppercase tracking-[0.2em] text-cyan-300">Example AI prompt</div>
            <div className="code-font flex-1 rounded-2xl bg-[#0b1020] p-5 text-[18.5px] leading-relaxed text-cyan-100">{p.prompt}</div>
            <button type="button" onClick={() => navigator.clipboard?.writeText(p.prompt).then(() => setCopied(true)).catch(() => {})} className="btn btn-ghost py-2.5 text-[18px]"><Copy size={18} /> {copied ? 'Copied!' : 'Copy prompt'}</button>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
