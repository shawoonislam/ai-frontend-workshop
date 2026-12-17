import { useEffect, useState } from 'react';
import { Copy, Wand2 } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const PARTS: { name: string; color: string; options: string[] }[] = [
  { name: 'Role', color: '#60a5fa', options: ['Act as a senior frontend developer and UI designer.', 'Act as a React expert who writes clean, accessible code.', 'Act as a UX-focused web designer.'] },
  { name: 'Project type', color: '#a78bfa', options: ['Build a landing page for a local bakery.', 'Build a portfolio website for a photographer.', 'Build a SaaS homepage for a task-management app.'] },
  { name: 'Target audience', color: '#f472b6', options: ['The audience is young professionals in Dhaka.', 'The audience is small business owners.', 'The audience is university students.'] },
  { name: 'Design direction', color: '#fb923c', options: ['Use a warm, elegant style with cream and brown tones.', 'Use a dark, modern theme with neon accents.', 'Use a minimal, clean light theme.'] },
  { name: 'Required sections', color: '#facc15', options: ['Include navbar, hero, featured products, testimonials, FAQ and footer.', 'Include hero, gallery, services, contact form and footer.', 'Include hero, features, pricing, FAQ and footer.'] },
  { name: 'Functional requirements', color: '#34d399', options: ['Add a working mobile menu and a contact form with validation.', 'Add an image lightbox and smooth scrolling.', 'Add a monthly/yearly pricing toggle and an FAQ accordion.'] },
  { name: 'Responsive behavior', color: '#22d3ee', options: ['Design mobile-first; stack columns on small screens.', 'It must look great at 390px, 768px and 1440px.', 'Use a fluid grid that adapts from 1 to 3 columns.'] },
  { name: 'Technical requirements', color: '#e879f9', options: ['Use React, TypeScript and Tailwind CSS with reusable components.', 'Use semantic HTML, modern CSS and vanilla JavaScript.', 'Use Next.js with Tailwind CSS and optimised images.'] },
];

export default function Slide12({ step, meta }: SlideProps) {
  const [choice, setChoice] = useState<number[]>(() => PARTS.map(() => 0));
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setGenerated(step >= 3), [step]);
  const full = PARTS.map((p, i) => p.options[choice[i]]);
  return (
    <SlideFrame meta={meta} step={step} hook="Eight building blocks turn a vague wish into a buildable brief. Click options to change the example.">
      <div className="grid h-full grid-cols-[1080px_1fr] gap-8">
        <div className="grid grid-cols-2 content-start gap-3">
          {PARTS.map((p, i) => (
            <div key={p.name} data-step={i < 4 ? 1 : 2} data-anim="pop" className="rounded-2xl border-2 bg-slate-900/50 p-3" style={{ borderColor: `${p.color}66` }}>
              <div className="mb-1.5 flex items-center gap-2">
                <span className="code-font flex h-8 w-8 items-center justify-center rounded-lg text-[17px] font-bold text-black" style={{ background: p.color }}>{i + 1}</span>
                <span className="text-[22px] font-bold text-white">{p.name}</span>
              </div>
              <div className="flex flex-col gap-1">
                {p.options.map((o, j) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setChoice((c) => c.map((v, k) => (k === i ? j : v)))}
                    className={`truncate rounded-lg px-2.5 py-0.5 text-left text-[15.5px] transition ${choice[i] === j ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    style={{ background: choice[i] === j ? `${p.color}2e` : 'transparent' }}
                    title={o}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div data-step={1} data-anim="right" className="card flex min-h-0 flex-col gap-4 p-6">
          <button type="button" onClick={() => setGenerated(true)} className="btn btn-primary py-3.5 text-[22px]"><Wand2 size={24} /> Generate Example Prompt</button>
          <div className="min-h-0 flex-1 overflow-auto rounded-2xl bg-[#0b1020] p-5 scroll-thin">
            {generated ? (
              <p className="text-[20.5px] leading-relaxed">
                {full.map((t, i) => <span key={i} style={{ color: PARTS[i].color }}>{t} </span>)}
              </p>
            ) : (
              <div className="flex h-full items-center justify-center text-center text-[20px] text-slate-500">Choose options on the left,<br />then generate the full prompt.</div>
            )}
          </div>
          {generated && (
            <button type="button" onClick={() => { navigator.clipboard?.writeText(full.join(' ')).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }} className="btn btn-ghost py-2 text-[18px]">
              <Copy size={18} /> {copied ? 'Copied!' : 'Copy prompt'}
            </button>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
