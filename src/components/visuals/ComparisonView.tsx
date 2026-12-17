import type { ReactNode } from 'react';

/** Two-column before/after or A/B layout with a VS divider. */
export function ComparisonView({ left, right, leftStep, rightStep, vsStep, leftClass = '', rightClass = '' }: {
  left: ReactNode; right: ReactNode; leftStep?: number; rightStep?: number; vsStep?: number; leftClass?: string; rightClass?: string;
}) {
  return (
    <div className="relative grid h-full grid-cols-2 gap-14">
      <div data-step={leftStep} data-anim="left" className={`min-h-0 ${leftClass}`}>{left}</div>
      <div data-step={rightStep} data-anim="right" className={`min-h-0 ${rightClass}`}>{right}</div>
      <div data-step={vsStep} data-anim="pop" className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-violet-400/60 bg-[#0b1020] text-[26px] font-black text-violet-300 shadow-[0_0_40px_rgba(139,92,246,.5)]">
        VS
      </div>
    </div>
  );
}
