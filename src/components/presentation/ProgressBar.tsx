import { SECTIONS, slides } from '../../data/slides';

export function ProgressBar({ slide, step }: { slide: number; step: number }) {
  const meta = slides[slide];
  const frac = (slide + (meta.steps ? step / (meta.steps + 1) : 0)) / (slides.length - 1 || 1);
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[4px] bg-white/5">
      <div
        className="h-full transition-[width] duration-500 ease-out"
        style={{ width: `${Math.min(100, frac * 100)}%`, background: `linear-gradient(90deg, #3b82f6, #8b5cf6, ${SECTIONS[meta.section].color})`, boxShadow: '0 0 12px rgba(99,102,241,.8)' }}
      />
    </div>
  );
}
