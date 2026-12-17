import { Sparkles, Wand2 } from 'lucide-react';
import { promptTemplates, STYLE_OPTIONS } from '../../data/promptTemplates';

export function PromptBuilder({ prompt, onPrompt, category, onCategory, style, onStyle, onGenerate, busy }: {
  prompt: string; onPrompt: (v: string) => void; category: string; onCategory: (id: string) => void;
  style: string; onStyle: (id: string) => void; onGenerate: () => void; busy: boolean;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label htmlFor="idea" className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
          <Sparkles size={12} className="text-cyan-300" /> 1 · Your website idea
        </label>
        <textarea
          id="idea"
          rows={3}
          value={prompt}
          onChange={(e) => onPrompt(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) onGenerate(); }}
          className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-[14px] leading-snug text-white outline-none focus:border-cyan-400"
          placeholder="Describe the website you want…"
        />
      </div>
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">2 · Category</div>
        <div className="flex flex-wrap gap-1.5">
          {promptTemplates.map((p) => (
            <button key={p.id} type="button" onClick={() => { onCategory(p.id); onPrompt(p.prompt); }} className={`rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition ${category === p.id ? 'border-cyan-400 bg-cyan-400/15 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">3 · Design style</div>
        <div className="flex flex-wrap gap-1.5">
          {STYLE_OPTIONS.map((s) => (
            <button key={s.id} type="button" onClick={() => onStyle(s.id)} className={`rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition ${style === s.id ? 'border-violet-400 bg-violet-400/15 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <button type="button" disabled={busy || !prompt.trim()} onClick={onGenerate} className="btn btn-primary w-full py-2.5 text-[15px] disabled:opacity-50">
        <Wand2 size={17} /> {busy ? 'Generating…' : 'Generate website'}
      </button>
    </div>
  );
}
