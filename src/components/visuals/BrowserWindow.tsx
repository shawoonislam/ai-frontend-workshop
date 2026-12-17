import type { ReactNode } from 'react';
import { Lock, RotateCw } from 'lucide-react';

export function BrowserWindow({ url = 'localhost:5173', children, className = '', bodyClassName = '', actions }: {
  url?: string; children: ReactNode; className?: string; bodyClassName?: string; actions?: ReactNode;
}) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0d1322] shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] ${className}`}>
      <div className="flex shrink-0 items-center gap-3 border-b border-slate-700/60 bg-[#151d30] px-4 py-2.5">
        <div className="flex gap-2">
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
        </div>
        <RotateCw size={15} className="text-slate-500" />
        <div className="flex flex-1 items-center gap-2 truncate rounded-lg bg-[#0b1120] px-3 py-1.5 text-[15px] text-slate-400">
          <Lock size={13} className="text-emerald-400" /> {url}
        </div>
        {actions}
      </div>
      <div className={`relative min-h-0 flex-1 ${bodyClassName}`}>{children}</div>
    </div>
  );
}
