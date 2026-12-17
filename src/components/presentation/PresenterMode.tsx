import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, RotateCcw, TimerReset, X } from 'lucide-react';
import { SECTIONS, slides } from '../../data/slides';
import { formatTime } from '../../hooks/useTimer';
import type { PresentationApi } from '../../hooks/usePresentation';
import { SlideThumb } from './SlideRenderer';
import { SpeakerNotesBody } from './SpeakerNotes';

interface TimerApi { elapsed: number; running: boolean; toggle: () => void; reset: () => void }

/** Presenter dashboard. Used both as an in-window overlay and as a separate synced window. */
export function PresenterView({ api, timer, onClose, onOpenWindow, standalone }: {
  api: PresentationApi; timer: TimerApi; onClose?: () => void; onOpenWindow?: () => void; standalone?: boolean;
}) {
  const { state, next, prev, replay, goto } = api;
  const meta = slides[state.slide];
  const nextIndex = state.slide + 1 < slides.length ? state.slide + 1 : null;
  const clock = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="flex h-full w-full flex-col gap-4 bg-[#070a12] p-5 text-white" data-interactive>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-blue-500/20 px-3 py-1 text-sm font-bold text-blue-300">PRESENTER</span>
          <span className="text-sm font-semibold" style={{ color: SECTIONS[meta.section].color }}>Section {meta.section} · {SECTIONS[meta.section].name}</span>
        </div>
        <div className="flex items-center gap-2">
          {onOpenWindow && (
            <button type="button" onClick={onOpenWindow} className="btn btn-ghost px-3 py-2 text-sm"><ExternalLink size={16} /> Open in separate window</button>
          )}
          {onClose && (
            <button type="button" onClick={onClose} className="btn btn-ghost px-3 py-2 text-sm"><X size={16} /> Close (Esc)</button>
          )}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-5">
        <div className="flex min-h-0 flex-col gap-3">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Current — slide {meta.id}: {meta.title}</div>
          <div className="overflow-hidden rounded-xl border-2 border-cyan-400/60">
            <SlideThumb index={state.slide} step={state.step} />
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={prev} className="btn btn-ghost px-5 py-3"><ChevronLeft size={20} /> Prev</button>
            <button type="button" onClick={next} className="btn btn-primary flex-1 px-5 py-3 text-lg">Next <ChevronRight size={20} /></button>
            <button type="button" onClick={replay} className="btn btn-ghost px-4 py-3" title="Replay slide"><RotateCcw size={18} /></button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Animation step</span>
            {Array.from({ length: meta.steps + 1 }).map((_, i) => (
              <button key={i} type="button" onClick={() => goto(state.slide, i)} className={`code-font h-8 min-w-8 rounded-md px-2 text-sm ${i === state.step ? 'bg-cyan-500 text-black' : i < state.step ? 'bg-cyan-500/25 text-cyan-200' : 'bg-slate-800 text-slate-400'}`}>
                {i}
              </button>
            ))}
            <span className="ml-1 text-sm text-slate-500">{state.step === meta.steps ? '→ next click changes slide' : ''}</span>
          </div>
        </div>

        <div className="flex min-h-0 flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#0d1322] p-3">
              <div className="text-xs uppercase tracking-widest text-slate-500">Elapsed</div>
              <div className="code-font text-4xl font-bold text-white">{formatTime(timer.elapsed)}</div>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={timer.toggle} className="btn btn-ghost px-2 py-1 text-xs">{timer.running ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Resume</>}</button>
                <button type="button" onClick={timer.reset} className="btn btn-ghost px-2 py-1 text-xs"><TimerReset size={12} /> Reset</button>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0d1322] p-3">
              <div className="text-xs uppercase tracking-widest text-slate-500">Progress</div>
              <div className="code-font text-4xl font-bold text-white">{meta.id}<span className="text-xl text-slate-500">/{slides.length}</span></div>
              <div className="mt-1 text-sm text-slate-400">Clock {clock}</div>
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Next slide</div>
            {nextIndex !== null ? (
              <div className="overflow-hidden rounded-xl border border-slate-700 opacity-90">
                <SlideThumb index={nextIndex} step={0} />
                <div className="bg-[#111827] px-3 py-1.5 text-sm text-slate-300">{slides[nextIndex].id}. {slides[nextIndex].title}</div>
              </div>
            ) : <div className="rounded-xl border border-slate-800 p-6 text-center text-slate-500">End of presentation</div>}
          </div>
          <div className="min-h-0 flex-1 overflow-auto rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 scroll-thin">
            <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Speaker notes</div>
            <SpeakerNotesBody slide={state.slide} large={standalone} />
          </div>
        </div>
      </div>
    </div>
  );
}
