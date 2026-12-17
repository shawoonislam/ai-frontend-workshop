import { useRef, type ReactNode } from 'react';
import { SECTIONS, slides, type SlideMeta } from '../../data/slides';
import { useAnimationSteps } from '../../hooks/useAnimationSteps';
import { QuestionCard } from './QuestionCard';
import { usePreview } from './SlideContext';

interface Props {
  meta: SlideMeta;
  step: number;
  hook?: ReactNode;
  bn?: string;
  children: ReactNode;
  compact?: boolean;
  /** Bare slides render their own full-bleed layout (title/question handled by the slide). */
  bare?: boolean;
  background?: ReactNode;
}

export function SlideFrame({ meta, step, hook, bn, children, compact, bare, background }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const preview = usePreview();
  useAnimationSteps(ref, step, preview);
  const section = SECTIONS[meta.section];

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div className="slide-bg" />
      <div className="slide-grid" />
      {background}
      {bare ? children : (
        <div className="relative flex h-full flex-col px-[80px] pb-[36px] pt-[44px]">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-[17px] font-semibold uppercase tracking-[0.22em]" style={{ color: section.color }}>
              <span className="h-[3px] w-10 rounded" style={{ background: section.color }} />
              Section {meta.section} · {section.name}
            </div>
            <div className="code-font text-[18px] text-slate-500">
              <span className="text-slate-200">{String(meta.id).padStart(2, '0')}</span> / {slides.length}
            </div>
          </header>
          <div className={compact ? 'mt-3 flex items-end gap-8' : 'mt-5'}>
            <h1 className={`${compact ? 'text-[48px]' : 'text-[64px]'} font-extrabold leading-[1.05] tracking-tight text-white`}>
              {meta.title}
            </h1>
            {hook && (
              <p className={`${compact ? 'pb-2 text-[24px]' : 'mt-3 text-[28px]'} max-w-[1500px] font-medium text-slate-300`}>{hook}</p>
            )}
          </div>
          {bn && <p className="font-bn mt-2 text-[22px] text-violet-300/90">{bn}</p>}
          <div className={`relative ${compact ? 'mt-5' : 'mt-7'} min-h-0 flex-1`}>{children}</div>
          <div className="relative mt-5 min-h-[96px] shrink-0">
            <QuestionCard question={meta.question} step={meta.steps} />
          </div>
        </div>
      )}
    </div>
  );
}
