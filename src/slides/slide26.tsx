import { Briefcase, Code2, FileCode2, Handshake, LayoutDashboard, Mail, MonitorSmartphone, Paintbrush, PenTool, RefreshCw, ShieldAlert, Wrench } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import type { SlideProps } from './types';

const PLATFORMS = [
  { mono: 'Up', name: 'Upwork', text: 'Project marketplace — clients post jobs, you send proposals.', color: '#22c55e' },
  { mono: 'Fv', name: 'Fiverr', text: 'Package your service as a “gig” clients can buy.', color: '#10b981' },
  { mono: 'in', name: 'LinkedIn', text: 'Professional profile, posts about your work, networking.', color: '#3b82f6' },
  { mono: <Mail size={22} />, name: 'Direct outreach', text: 'Offer a website improvement to local businesses.', color: '#f59e0b' },
  { mono: <Handshake size={22} />, name: 'Agency partnerships', text: 'Help agencies deliver projects as a frontend partner.', color: '#a78bfa' },
];

const SERVICES = [
  { icon: MonitorSmartphone, t: 'Landing page development' },
  { icon: Paintbrush, t: 'Website redesign' },
  { icon: RefreshCw, t: 'Responsive conversion' },
  { icon: Code2, t: 'React development' },
  { icon: FileCode2, t: 'Next.js development' },
  { icon: LayoutDashboard, t: 'Dashboard development' },
  { icon: PenTool, t: 'Figma-to-code implementation' },
  { icon: Wrench, t: 'Website maintenance' },
];

export default function Slide26({ step, meta }: SlideProps) {
  return (
    <SlideFrame meta={meta} step={step} hook="Where clients look for frontend help — and what you can offer them.">
      <div className="flex h-full flex-col gap-5">
        <div className="grid min-h-0 flex-1 grid-cols-[640px_1fr] gap-8">
          <div className="flex flex-col gap-3">
            <div className="text-[17px] font-bold uppercase tracking-[0.2em] text-slate-400">Where to find work</div>
            {PLATFORMS.map((p) => (
              <div key={p.name} data-step={1} data-anim="left" className="card flex items-center gap-4 px-5 py-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[19px] font-black" style={{ background: `${p.color}22`, color: p.color }}>{p.mono}</span>
                <div><div className="text-[23px] font-bold text-white">{p.name}</div><div className="text-[18px] leading-snug text-slate-400">{p.text}</div></div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="text-[17px] font-bold uppercase tracking-[0.2em] text-slate-400">Services you can offer</div>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map(({ icon: Icon, t }) => (
                <div key={t} data-step={2} data-anim="pop" className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/5 px-5 py-4">
                  <Icon size={28} className="shrink-0 text-emerald-300" />
                  <span className="text-[22px] font-semibold text-white">{t}</span>
                </div>
              ))}
            </div>
            <div data-step={3} data-anim="up" className="mt-auto flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-900/60 px-5 py-3">
              {['Build portfolio', 'Create profile', 'Send proposals', 'Deliver well', 'Earn reviews'].map((s, i, a) => (
                <div key={s} className="flex items-center gap-3"><span className="flex items-center gap-2 text-[20px] font-semibold text-white"><Briefcase size={18} className="text-cyan-300" />{s}</span>{i < a.length - 1 && <span className="text-slate-600">→</span>}</div>
              ))}
            </div>
          </div>
        </div>
        <div data-step={3} data-anim="up" className="flex items-center gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-5 py-3 text-[20px] text-amber-100">
          <ShieldAlert size={24} className="shrink-0 text-amber-300" /> No guaranteed income or clients. Results depend on your skills, portfolio, communication and consistency. Be wary of anyone who promises otherwise.
        </div>
      </div>
    </SlideFrame>
  );
}
