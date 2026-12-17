import { MessageCircleQuestion } from 'lucide-react';

export function QuestionCard({ question, step, className = '' }: { question: string; step: number; className?: string }) {
  return (
    <div data-step={step} data-anim="up" className={`flex items-center gap-5 rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-violet-500/15 px-7 py-4 shadow-[0_20px_60px_-25px_rgba(34,211,238,.7)] ${className}`}>
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300 anim-glow">
        <MessageCircleQuestion size={32} />
      </div>
      <div>
        <div className="text-[15px] font-bold uppercase tracking-[0.2em] text-cyan-300">Ask the audience</div>
        <div className="text-[30px] font-semibold leading-tight text-white">{question}</div>
      </div>
    </div>
  );
}
