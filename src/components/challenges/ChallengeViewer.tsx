import { useState } from 'react';
import { CheckCircle2, Lightbulb, MessageSquarePlus, RotateCcw, Trophy, Users, X } from 'lucide-react';
import { challenges } from '../../data/challenges';
import { ChallengeVisual } from './ChallengeVisuals';

/** Audience challenges: problem → hints → audience answers → suggested solution → visual result. */
export function ChallengeViewer({ initial = 0 }: { initial?: number }) {
  const [index, setIndex] = useState(initial);
  const [hints, setHints] = useState(0);
  const [solved, setSolved] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [draft, setDraft] = useState('');
  const c = challenges[index];
  const list = answers[c.id] ?? [];

  const select = (i: number) => { setIndex(i); setHints(0); setSolved(false); setDraft(''); };

  return (
    <div className="grid h-full min-h-[540px] grid-cols-[230px_1fr] gap-4 text-white" data-interactive>
      <div className="space-y-1.5">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300"><Trophy size={13} /> Challenges</div>
        {challenges.map((ch, i) => (
          <button key={ch.id} type="button" onClick={() => select(i)} className={`flex w-full items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition ${i === index ? 'border-amber-400 bg-amber-400/10 text-white' : 'border-slate-800 text-slate-300 hover:border-slate-600'}`}>
            <span className="code-font text-amber-300">{i + 1}</span> {ch.title}
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-col gap-4 overflow-auto rounded-2xl border border-slate-800 bg-[#0d1322] p-5 scroll-thin">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">Challenge {index + 1}</div>
          <h3 className="mt-1 text-2xl font-extrabold">{c.title}</h3>
          <p className="mt-2 text-[15px] text-slate-300">{c.problem}</p>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <ChallengeVisual id={c.id} solved={solved} />
          <div className="min-w-[260px] flex-1 space-y-3">
            <div className="space-y-1.5">
              {c.hints.map((h, i) => (
                <div key={h} className={`flex items-start gap-2 rounded-lg px-3 py-2 text-[13px] transition ${i < hints ? 'bg-amber-400/10 text-amber-100' : 'bg-slate-800/40 text-slate-600'}`}>
                  <Lightbulb size={14} className="mt-0.5 shrink-0" /> {i < hints ? h : `Hint ${i + 1} hidden`}
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-slate-800 p-3">
              <div className="mb-2 flex items-center gap-2 text-[12px] font-bold text-cyan-300"><Users size={14} /> Audience answers</div>
              <form className="flex gap-1.5" onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; setAnswers((a) => ({ ...a, [c.id]: [...list, draft.trim()] })); setDraft(''); }}>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a suggestion from the room…" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-[13px] outline-none focus:border-cyan-400" />
                <button type="submit" className="btn btn-ghost px-2.5 py-1.5 text-[12px]"><MessageSquarePlus size={14} /> Add</button>
              </form>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {list.map((a, i) => (
                  <span key={i} className="flex items-center gap-1 rounded-full bg-cyan-400/10 px-2.5 py-1 text-[12px] text-cyan-100">
                    {a}
                    <button type="button" aria-label="Remove answer" onClick={() => setAnswers((x) => ({ ...x, [c.id]: list.filter((_, j) => j !== i) }))}><X size={11} /></button>
                  </span>
                ))}
                {list.length === 0 && <span className="text-[12px] text-slate-500">No answers yet.</span>}
              </div>
            </div>
          </div>
        </div>
        {solved && (
          <div className="rounded-xl border border-emerald-400/40 bg-emerald-400/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-300"><CheckCircle2 size={16} /> {c.solutionTitle}</div>
            <ul className="grid gap-1.5 text-[14px] text-slate-200 md:grid-cols-2">
              {c.solution.map((s) => <li key={s} className="flex gap-2"><span className="text-emerald-400">✓</span>{s}</li>)}
            </ul>
          </div>
        )}
        <div className="mt-auto flex flex-wrap gap-2">
          <button type="button" disabled={hints >= c.hints.length} onClick={() => setHints((h) => h + 1)} className="btn btn-ghost px-4 py-2 text-sm disabled:opacity-40"><Lightbulb size={15} /> Reveal hint ({hints}/{c.hints.length})</button>
          <button type="button" onClick={() => setSolved((s) => !s)} className="btn btn-primary px-4 py-2 text-sm"><CheckCircle2 size={15} /> {solved ? 'Show problem again' : 'Reveal solution'}</button>
          <button type="button" onClick={() => { setHints(0); setSolved(false); }} className="btn btn-ghost px-3 py-2 text-sm"><RotateCcw size={14} /> Reset</button>
        </div>
      </div>
    </div>
  );
}
