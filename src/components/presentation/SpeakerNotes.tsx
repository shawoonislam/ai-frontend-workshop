import { AnimatePresence, motion } from 'framer-motion';
import { StickyNote } from 'lucide-react';
import { slides } from '../../data/slides';

export function SpeakerNotesBody({ slide, large }: { slide: number; large?: boolean }) {
  const m = slides[slide];
  return (
    <div className="space-y-3">
      <p className={`${large ? 'text-[22px]' : 'text-[17px]'} leading-relaxed text-slate-200`}>{m.notes}</p>
      {m.notesBn && <p className={`font-bn ${large ? 'text-[21px]' : 'text-[16px]'} leading-relaxed text-violet-300`}>{m.notesBn}</p>}
      <p className={`${large ? 'text-[18px]' : 'text-[14px]'} text-cyan-300`}>Closing question: “{m.question}”</p>
    </div>
  );
}

export function SpeakerNotes({ open, slide, step }: { open: boolean; slide: number; step: number }) {
  const m = slides[slide];
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-interactive
          className="glass absolute left-4 top-4 z-40 w-[440px] max-w-[45vw] rounded-2xl p-5 shadow-2xl"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            <span className="flex items-center gap-2"><StickyNote size={14} /> Speaker notes · Slide {m.id}</span>
            <span className="code-font text-slate-400">step {step}/{m.steps}</span>
          </div>
          <SpeakerNotesBody slide={slide} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
