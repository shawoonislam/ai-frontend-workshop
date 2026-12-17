import { useEffect, useRef, type ReactNode } from 'react';
import { tokenLines, type Lang } from '../../utils/highlight';
import { useTypewriter } from '../../hooks/useTypewriter';

interface Props {
  code: string;
  lang: Lang;
  filename?: string;
  tabs?: ReactNode;
  fontSize?: number;
  className?: string;
  /** 1-based line numbers */
  highlightLines?: number[];
  errorLines?: number[];
  /** When defined, the code is typed out while `typing` is true. */
  typing?: boolean;
  cps?: number;
  autoScroll?: boolean;
  footer?: ReactNode;
}

export function CodeLines({ code, lang, fontSize = 18, highlightLines = [], errorLines = [], showCaret = false }: {
  code: string; lang: Lang; fontSize?: number; highlightLines?: number[]; errorLines?: number[]; showCaret?: boolean;
}) {
  const lines = tokenLines(code, lang);
  return (
    <pre className="code-font m-0 whitespace-pre" style={{ fontSize, lineHeight: 1.6 }}>
      {lines.map((toks, i) => {
        const n = i + 1;
        const hl = highlightLines.includes(n);
        const err = errorLines.includes(n);
        const isLast = i === lines.length - 1;
        return (
          <div key={i} className={`flex ${hl ? 'bg-emerald-400/10' : ''} ${err ? 'bg-red-500/15' : ''}`}>
            <span className={`w-[3.2em] shrink-0 select-none pr-4 text-right ${hl ? 'text-emerald-400' : err ? 'text-red-400' : 'text-slate-600'}`}>{n}</span>
            <span className={`${err ? 'underline decoration-red-500 decoration-wavy underline-offset-4' : ''} ${hl ? 'border-l-2 border-emerald-400 pl-2 -ml-[10px]' : ''}`}>
              {toks.length === 0 ? ' ' : toks.map((t, j) => <span key={j} className={t.cls}>{t.text}</span>)}
              {showCaret && isLast && <span className="caret" />}
            </span>
          </div>
        );
      })}
    </pre>
  );
}

export function CodeWindow({ code, lang, filename, tabs, fontSize = 18, className = '', highlightLines, errorLines, typing, cps = 90, autoScroll = true, footer }: Props) {
  const typed = useTypewriter(code, typing ?? true, cps);
  const shown = typing === undefined ? code : typed.visible;
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (autoScroll && typing && bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [shown, autoScroll, typing]);

  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0b1020] shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] ${className}`}>
      <div className="flex shrink-0 items-center gap-3 border-b border-slate-700/60 bg-[#121a2c] px-4 py-2.5">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        {tabs ?? (filename && <span className="code-font rounded-md bg-[#0b1020] px-3 py-1 text-[15px] text-slate-300">{filename}</span>)}
      </div>
      <div ref={bodyRef} className="scroll-thin min-h-0 flex-1 overflow-auto py-3 pr-4">
        <CodeLines code={shown} lang={lang} fontSize={fontSize} highlightLines={highlightLines} errorLines={errorLines} showCaret={typing === true && !typed.done} />
      </div>
      {footer}
    </div>
  );
}
