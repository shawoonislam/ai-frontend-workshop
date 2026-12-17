import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft, ChevronRight, FlaskConical, HelpCircle, LayoutGrid, Maximize, MessageCircleQuestion, Minimize,
  Monitor, Pause, Play, RotateCcw, SkipBack, StickyNote, Trophy, Volume2, VolumeX,
} from 'lucide-react';
import { slides } from '../../data/slides';
import { formatTime } from '../../hooks/useTimer';

export interface Commands {
  next: () => void; prev: () => void; overview: () => void; presenter: () => void; notes: () => void; replay: () => void;
  restart: () => void; fullscreen: () => void; help: () => void; question: () => void; sound: () => void; labs: () => void;
  challenges: () => void; timer: () => void;
}

function IconBtn({ onClick, label, kbd, children, active }: { onClick: () => void; label: string; kbd?: string; children: React.ReactNode; active?: boolean }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); (e.currentTarget as HTMLButtonElement).blur(); }}
      title={kbd ? `${label} (${kbd})` : label}
      aria-label={label}
      className={`group relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white ${active ? 'bg-blue-500/25 text-white' : ''}`}
    >
      {children}
    </button>
  );
}

export function SlideControls({ slide, step, cmd, elapsed, running, soundOn, notesOpen, isFullscreen }: {
  slide: number; step: number; cmd: Commands; elapsed: number; running: boolean; soundOn: boolean; notesOpen: boolean; isFullscreen: boolean;
}) {
  const meta = slides[slide];
  const [visible, setVisible] = useState(true);
  const hideRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const show = () => {
      setVisible(true);
      window.clearTimeout(hideRef.current);
      hideRef.current = window.setTimeout(() => setVisible(false), 3000);
    };
    show();
    window.addEventListener('mousemove', show);
    return () => { window.removeEventListener('mousemove', show); window.clearTimeout(hideRef.current); };
  }, []);

  return (
    <div
      className={`absolute bottom-4 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ${visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      onMouseEnter={() => { window.clearTimeout(hideRef.current); setVisible(true); }}
    >
      <div className="glass flex items-center gap-1 rounded-2xl px-2 py-1.5 shadow-2xl">
        <IconBtn onClick={cmd.prev} label="Previous step" kbd="←"><ChevronLeft size={20} /></IconBtn>
        <div className="flex min-w-[150px] flex-col items-center px-2">
          <div className="code-font text-[13px] text-slate-200">
            Slide {slide + 1}/{slides.length}
          </div>
          <div className="mt-1 flex gap-1">
            {Array.from({ length: meta.steps + 1 }).map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i <= step ? 'w-4 bg-cyan-400' : 'w-1.5 bg-slate-600'}`} />
            ))}
          </div>
        </div>
        <IconBtn onClick={cmd.next} label="Next step" kbd="→ / Space"><ChevronRight size={20} /></IconBtn>
        <span className="mx-1 h-6 w-px bg-white/10" />
        <button type="button" onClick={(e) => { e.stopPropagation(); cmd.timer(); }} title="Pause / resume timer (T)" className="code-font flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[13px] text-slate-300 hover:bg-white/10">
          {running ? <Pause size={14} /> : <Play size={14} />} {formatTime(elapsed)}
        </button>
        <span className="mx-1 h-6 w-px bg-white/10" />
        <IconBtn onClick={cmd.replay} label="Replay slide" kbd="R"><RotateCcw size={18} /></IconBtn>
        <IconBtn onClick={cmd.restart} label="Restart presentation" kbd="Shift+R"><SkipBack size={18} /></IconBtn>
        <IconBtn onClick={cmd.question} label="Show audience question" kbd="Q"><MessageCircleQuestion size={18} /></IconBtn>
        <IconBtn onClick={cmd.notes} label="Speaker notes" kbd="N" active={notesOpen}><StickyNote size={18} /></IconBtn>
        <IconBtn onClick={cmd.overview} label="Slide overview" kbd="O"><LayoutGrid size={18} /></IconBtn>
        <IconBtn onClick={cmd.presenter} label="Presenter mode" kbd="P"><Monitor size={18} /></IconBtn>
        <IconBtn onClick={cmd.labs} label="Demo lab" kbd="L"><FlaskConical size={18} /></IconBtn>
        <IconBtn onClick={cmd.challenges} label="Audience challenges" kbd="C"><Trophy size={18} /></IconBtn>
        <IconBtn onClick={cmd.sound} label={soundOn ? 'Mute sound effects' : 'Enable sound effects'} kbd="M" active={soundOn}>
          {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </IconBtn>
        <IconBtn onClick={cmd.fullscreen} label="Fullscreen" kbd="F">{isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</IconBtn>
        <IconBtn onClick={cmd.help} label="Keyboard shortcuts" kbd="H / ?"><HelpCircle size={18} /></IconBtn>
      </div>
    </div>
  );
}
