import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

export function Overlay({ open, onClose, children, title, wide, className = '' }: {
  open: boolean; onClose: () => void; children: ReactNode; title?: ReactNode; wide?: boolean; className?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060c]/80 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          data-interactive
        >
          <motion.div
            className={`relative flex max-h-full flex-col overflow-hidden rounded-3xl border border-slate-700/70 bg-[#0b1020] shadow-2xl ${wide ? 'h-full w-full' : 'w-full max-w-4xl'} ${className}`}
            initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            {title && (
              <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-6 py-4">
                <div className="text-lg font-bold text-white">{title}</div>
                <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Close (Esc)" title="Close (Esc)">
                  <X size={20} />
                </button>
              </div>
            )}
            <div className="min-h-0 flex-1 overflow-auto scroll-thin">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
