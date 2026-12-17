import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bot, Send, User } from 'lucide-react';

export interface ChatMessage { id: string; role: 'user' | 'ai'; content: ReactNode; thinking?: boolean }

export function AIChatPanel({ messages, onSend, suggestions, title = 'AI Assistant', big }: {
  messages: ChatMessage[]; onSend?: (text: string) => void; suggestions?: { label: string; onClick: () => void }[]; title?: string; big?: boolean;
}) {
  const [text, setText] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' }); }, [messages]);
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0b1020]">
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-cyan-400"><Bot size={14} /></span>
        <span className={`${big ? 'text-[15px]' : 'text-[13px]'} font-bold`}>{title}</span>
        <span className="ml-auto rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">simulated</span>
      </div>
      <div ref={bodyRef} className="scroll-thin min-h-0 flex-1 space-y-2.5 overflow-auto p-3">
        {messages.length === 0 && <div className={`${big ? 'text-[14px]' : 'text-[12px]'} text-slate-500`}>Ask the assistant to build, explain or fix code.</div>}
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${m.role === 'user' ? 'bg-blue-500/30 text-blue-200' : 'bg-violet-500/30 text-violet-200'}`}>
              {m.role === 'user' ? <User size={13} /> : <Bot size={13} />}
            </span>
            <div className={`${big ? 'text-[14px]' : 'text-[12.5px]'} max-w-[85%] rounded-xl px-3 py-2 leading-snug ${m.role === 'user' ? 'bg-blue-500/20 text-blue-50' : 'bg-slate-800/80 text-slate-200'}`}>
              {m.thinking ? <span className="inline-flex gap-1"><Dot d={0} /><Dot d={150} /><Dot d={300} /></span> : m.content}
            </div>
          </div>
        ))}
      </div>
      {suggestions && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1 border-t border-slate-800 px-2 pt-2">
          {suggestions.map((s) => (
            <button key={s.label} type="button" onClick={s.onClick} className="rounded-md border border-slate-700 px-2 py-0.5 text-[11px] text-slate-300 hover:border-violet-400 hover:text-white">{s.label}</button>
          ))}
        </div>
      )}
      {onSend && (
        <form className="flex gap-1.5 p-2" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { onSend(text.trim()); setText(''); } }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask the assistant…" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-[12px] text-white outline-none focus:border-violet-400" />
          <button type="submit" className="rounded-lg bg-violet-500 px-2.5 text-white" aria-label="Send"><Send size={14} /></button>
        </form>
      )}
    </div>
  );
}

function Dot({ d }: { d: number }) {
  return <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />;
}
