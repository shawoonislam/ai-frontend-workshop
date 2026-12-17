import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface WorkflowNode { id: string; label: string; icon: LucideIcon; color?: string; sub?: string }

/**
 * Horizontal pipeline of nodes with animated connectors.
 * Nodes up to `reached` are lit; `active` is emphasised; nodes are clickable when `onSelect` is given.
 * Each node gets data-step from `stepOf` so the slide timeline can reveal them.
 */
export function WorkflowDiagram({ nodes, reached, active, onSelect, stepOf, size = 120, gap = 40, badge }: {
  nodes: WorkflowNode[]; reached: number; active?: number; onSelect?: (i: number) => void;
  stepOf?: (i: number) => number | undefined; size?: number; gap?: number; badge?: (i: number) => ReactNode;
}) {
  return (
    <div className="flex items-start justify-center" style={{ gap: 0 }}>
      {nodes.map((n, i) => {
        const lit = i <= reached;
        const isActive = active === i;
        const Icon = n.icon;
        const color = n.color ?? '#3b82f6';
        const st = stepOf?.(i);
        return (
          <div key={n.id} className="flex items-start" data-step={st} data-anim="pop">
            {i > 0 && (
              <div className="relative mt-[calc(var(--s)/2)] h-[4px] overflow-hidden rounded-full bg-slate-700/60" style={{ width: gap, ['--s' as string]: `${size}px` }}>
                <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-700" style={{ width: lit ? '100%' : '0%', background: `linear-gradient(90deg, ${nodes[i - 1].color ?? '#3b82f6'}, ${color})` }} />
              </div>
            )}
            <button
              type="button"
              disabled={!onSelect}
              onClick={() => onSelect?.(i)}
              className="group flex flex-col items-center gap-3 disabled:cursor-default"
              style={{ width: size + 30 }}
            >
              <div
                className="relative flex items-center justify-center rounded-3xl border-2 transition-all duration-500"
                style={{
                  width: size, height: size,
                  borderColor: lit ? color : 'rgba(100,116,139,.35)',
                  background: lit ? `linear-gradient(160deg, ${color}33, rgba(17,24,39,.9))` : 'rgba(17,24,39,.7)',
                  boxShadow: isActive ? `0 0 0 6px ${color}33, 0 20px 50px -15px ${color}` : lit ? `0 15px 40px -20px ${color}` : 'none',
                  transform: isActive ? 'translateY(-6px) scale(1.06)' : undefined,
                }}
              >
                <Icon size={size * 0.42} color={lit ? color : '#64748b'} strokeWidth={1.8} />
                {badge && <span className="absolute -top-10 left-1/2 -translate-x-1/2">{badge(i)}</span>}
                <span className="code-font absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-slate-600 bg-[#0b1020] text-[14px] text-slate-300">{i + 1}</span>
              </div>
              <div className={`text-center text-[21px] font-bold leading-tight ${lit ? 'text-white' : 'text-slate-500'}`}>{n.label}</div>
              {n.sub && <div className="-mt-2 text-center text-[16px] text-slate-400">{n.sub}</div>}
            </button>
          </div>
        );
      })}
    </div>
  );
}
