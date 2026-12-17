import { Check, Loader2 } from 'lucide-react';
import { GENERATION_STAGES } from '../../data/promptTemplates';

export function GenerationProgress({ stage, details, big }: { stage: number; details: string[]; big?: boolean }) {
  // stage: -1 idle, 0..6 running stage index, 7 done
  const pct = stage < 0 ? 0 : Math.min(100, Math.round(((stage + (stage >= GENERATION_STAGES.length ? 0 : 0.5)) / GENERATION_STAGES.length) * 100));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[12px] font-semibold text-slate-400">
        <span>{stage < 0 ? 'Waiting for a prompt…' : stage >= GENERATION_STAGES.length ? 'Done' : 'Generating…'}</span>
        <span className="code-font">{stage >= GENERATION_STAGES.length ? 100 : pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 transition-all duration-500" style={{ width: `${stage >= GENERATION_STAGES.length ? 100 : pct}%` }} />
      </div>
      <ul className="space-y-1">
        {GENERATION_STAGES.map((s, i) => {
          const done = stage > i;
          const active = stage === i;
          return (
            <li key={s.id} className={`flex items-start gap-2 rounded-lg px-2 py-1 transition ${active ? 'bg-blue-500/10' : ''}`}>
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${done ? 'bg-emerald-500 text-black' : active ? 'text-blue-300' : 'border border-slate-700 text-slate-600'}`}>
                {done ? <Check size={12} strokeWidth={3} /> : active ? <Loader2 size={14} className="animate-spin" /> : <span className="text-[10px]">{i + 1}</span>}
              </span>
              <div className="min-w-0">
                <div className={`${big ? 'text-[15px]' : 'text-[13px]'} font-semibold ${done || active ? 'text-white' : 'text-slate-500'}`}>{s.label}</div>
                {(done || active) && details[i] && <div className="code-font truncate text-[11px] text-slate-400">{details[i]}</div>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
