import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleQuestion } from 'lucide-react';
import { slides } from '../../data/slides';

export function QuestionOverlay({ open, slide, onClose }: { open: boolean; slide: number; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-interactive
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060c]/85 p-10 backdrop-blur-lg"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div initial={{ scale: 0.8, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }} className="max-w-5xl text-center">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-cyan-400/15 text-cyan-300 anim-glow">
              <MessageCircleQuestion size={56} />
            </div>
            <div className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">Question for the audience</div>
            <div className="text-[clamp(28px,4.5vw,64px)] font-extrabold leading-tight text-white">{slides[slide].question}</div>
            <div className="mt-10 text-sm text-slate-500">Click or press Esc to close</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
