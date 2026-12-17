import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { slides } from '../../data/slides';
import { slideComponents } from '../../slides';
import { SlideContext, type LabTab } from '../slide/SlideContext';
import { ScaledStage } from './ScaledStage';
import { useMemo } from 'react';

export function SlideRenderer({ slide, step, nonce, openLab, onStageClick }: {
  slide: number; step: number; nonce: number; openLab: (t: LabTab) => void; onStageClick?: (e: React.MouseEvent) => void;
}) {
  const Comp = slideComponents[slide];
  const reduce = useReducedMotion();
  const ctx = useMemo(() => ({ preview: false, openLab }), [openLab]);
  return (
    <SlideContext.Provider value={ctx}>
      <ScaledStage onClick={onStageClick}>
        <AnimatePresence initial={false}>
          <motion.div
            key={`${slide}-${nonce}`}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: 'blur(6px)' }}
            transition={{ duration: reduce ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Comp step={step} meta={slides[slide]} />
          </motion.div>
        </AnimatePresence>
      </ScaledStage>
    </SlideContext.Provider>
  );
}

const previewCtx = { preview: true, openLab: () => {} };

/** Non-interactive miniature of a slide (overview, presenter "next" preview). */
export function SlideThumb({ index, step, className = '' }: { index: number; step?: number; className?: string }) {
  const Comp = slideComponents[index];
  const meta = slides[index];
  return (
    <SlideContext.Provider value={previewCtx}>
      <div className={`pointer-events-none relative aspect-video select-none overflow-hidden ${className}`} aria-hidden>
        <ScaledStage>
          <Comp step={step ?? meta.steps} meta={meta} />
        </ScaledStage>
      </div>
    </SlideContext.Provider>
  );
}
