import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, FileCode2, FileText, Folder, Info, Play, RotateCcw, Sparkles, TriangleAlert, Wand2, X } from 'lucide-react';
import { CART_ERROR, CART_FIXED, editorFiles, NAVBAR_FINAL } from '../../data/mockCode';
import { useTypewriter } from '../../hooks/useTypewriter';
import { CodeLines } from '../visuals/CodeWindow';
import { AIChatPanel, type ChatMessage } from './AIChatPanel';
import { CodePreview } from './CodePreview';

const NAV_PATH = 'src/components/Navbar.tsx';
const CART_PATH = 'src/cart.js';
const NAV_PROMPT = 'Create a reusable Navbar component with a responsive mobile menu.';

type BugState = 'idle' | 'error' | 'fixing' | 'fixed';

/**
 * VS Code / Cursor-inspired workspace. Clearly a local educational simulation:
 * the "AI" replies are scripted and deterministic.
 * `stage` (optional, controlled by a slide): 0 idle · 1 prompt · 2 AI writes Navbar · 3 preview · 4 explanation
 */
export function CodeEditor({ stage: stageProp, big }: { stage?: number; big?: boolean }) {
  const [stage, setStage] = useState(stageProp ?? 0);
  const [active, setActive] = useState(NAV_PATH);
  const [tabs, setTabs] = useState<string[]>(['src/App.tsx', NAV_PATH]);
  const [bug, setBug] = useState<BugState>('idle');
  const [extra, setExtra] = useState<ChatMessage[]>([]);
  const timers = useRef<number[]>([]);
  const codeScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Controlled by slide steps
  useEffect(() => {
    if (stageProp === undefined) return;
    setStage(stageProp);
    if (stageProp >= 2) openFile(NAV_PATH);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageProp]);

  const openFile = useCallback((path: string) => {
    setActive(path);
    setTabs((t) => (t.includes(path) ? t : [...t, path]));
  }, []);

  const closeTab = (path: string) => {
    setTabs((t) => {
      const next = t.filter((p) => p !== path);
      if (active === path) setActive(next[next.length - 1] ?? '');
      return next;
    });
  };

  const navTyping = useTypewriter(NAVBAR_FINAL, stage >= 2, big ? 140 : 160);
  const cartTyping = useTypewriter(CART_FIXED, bug === 'fixing' || bug === 'fixed', 400);

  const runNavbarSequence = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStage(1);
    const t = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    t(900, () => { setStage(2); openFile(NAV_PATH); });
    t(900 + (NAVBAR_FINAL.length / 160) * 1000 + 400, () => setStage(3));
    t(900 + (NAVBAR_FINAL.length / 160) * 1000 + 1600, () => setStage(4));
  };

  const runCart = () => {
    openFile(CART_PATH);
    if (bug === 'fixed') {
      push({ role: 'ai', content: 'cart.js runs without errors. Click “Add to cart” in the preview to test it.' });
      return;
    }
    setBug('error');
    push({ role: 'ai', content: <span>I found an error in <b>cart.js</b> line 6: <code className="text-red-300">count</code> is declared with <code>const</code> but reassigned. Want me to fix it?</span> });
  };

  const fixCart = () => {
    setBug('fixing');
    push({ role: 'ai', content: <span>Fix: change <code>const count = 0</code> to <code>let count = 0</code> (line 3), because the value changes on every click. <b>Please review and test this change.</b></span> });
    timers.current.push(window.setTimeout(() => setBug('fixed'), 900));
  };

  const push = (m: Omit<ChatMessage, 'id'>) => setExtra((e) => [...e, { ...m, id: `${Date.now()}-${Math.random()}` }]);

  const onSend = (text: string) => {
    const t = text.toLowerCase();
    push({ role: 'user', content: text });
    if (t.includes('nav')) { runNavbarSequence(); return; }
    if (t.includes('bug') || t.includes('error') || t.includes('fix') || t.includes('cart')) { runCart(); return; }
    if (t.includes('explain')) { if (stage >= 2) setStage(4); else push({ role: 'ai', content: 'Generate the Navbar first, then I can explain it line by line.' }); return; }
    push({ role: 'ai', content: 'In this local simulation I can: create a Navbar, explain the generated code, or find bugs in cart.js.' });
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setStage(stageProp ?? 0); setBug('idle'); setExtra([]); setActive(NAV_PATH); setTabs(['src/App.tsx', NAV_PATH]);
  };

  const stageMessages: ChatMessage[] = useMemo(() => {
    const m: ChatMessage[] = [];
    if (stage >= 1) m.push({ id: 's1', role: 'user', content: NAV_PROMPT });
    if (stage === 1) m.push({ id: 's1t', role: 'ai', content: '', thinking: true });
    if (stage >= 2) m.push({ id: 's2', role: 'ai', content: <span>Sure! I created <b>Navbar.tsx</b>: a logo, links from an array, a CTA button and a mobile menu toggled with <code>useState</code>.</span> });
    if (stage >= 3) m.push({ id: 's3', role: 'ai', content: 'Preview is running. Switch the preview to mobile and tap ☰ to test the menu.' });
    if (stage >= 4) m.push({
      id: 's4', role: 'ai', content: (
        <div className="space-y-1">
          <div className="font-semibold text-white">How it works:</div>
          <div>• <code>useState(false)</code> remembers if the menu is open.</div>
          <div>• <code>links.map()</code> renders one &lt;li&gt; per link — easy to edit.</div>
          <div>• The ☰ button flips <code>open</code>; CSS shows the menu on small screens.</div>
        </div>
      ),
    });
    return m;
  }, [stage]);

  const file = editorFiles.find((f) => f.path === active);
  let code = file?.code ?? '';
  let highlight: number[] = [];
  let errors: number[] = [];
  let caret = false;
  if (active === NAV_PATH) {
    code = stage >= 2 ? navTyping.visible : '// Empty file — ask the AI assistant to create the Navbar.';
    caret = stage >= 2 && !navTyping.done;
    if (stage >= 2 && navTyping.done && stage < 4) highlight = code.split('\n').map((_, i) => i + 1);
  }
  if (active === CART_PATH) {
    if (bug === 'fixing' || bug === 'fixed') { code = cartTyping.visible; highlight = [3]; }
    if (bug === 'error') errors = [3, 6];
  }

  // Keep the cursor in view while the assistant is typing.
  useEffect(() => {
    if (caret && codeScrollRef.current) codeScrollRef.current.scrollTop = codeScrollRef.current.scrollHeight;
  }, [code, caret]);

  const previewKind = active === CART_PATH ? 'cart' : stage >= 3 ? 'navbar' : 'empty';
  const fs = big ? 15 : 13;

  const tree: { folder?: string; files: string[] }[] = [
    { files: ['index.html'] },
    { folder: 'src', files: ['src/App.tsx', 'src/styles.css', CART_PATH] },
    { folder: 'src/components', files: ['src/components/Hero.tsx', NAV_PATH] },
  ];

  return (
    <div className="flex h-full min-h-[520px] flex-col gap-2 text-white" data-interactive>
      <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0d1322] px-3 py-1.5">
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-bold">nova-landing</span>
          <span className="text-slate-500">— AI workspace</span>
          <span className="flex items-center gap-1 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300"><Info size={10} /> Local simulation · no real AI model</span>
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={runNavbarSequence} className="btn btn-primary px-3 py-1 text-[12px]"><Sparkles size={13} /> Generate Navbar</button>
          <button type="button" onClick={runCart} className="btn btn-ghost px-3 py-1 text-[12px]"><Play size={13} /> Run cart.js</button>
          <button type="button" onClick={reset} className="btn btn-ghost px-2 py-1 text-[12px]" title="Reset workspace"><RotateCcw size={13} /></button>
        </div>
      </div>
      <div className={`grid min-h-0 flex-1 gap-2 ${big ? 'grid-cols-[210px_1fr_380px]' : 'grid-cols-[170px_1fr_300px]'}`}>
        {/* Explorer */}
        <div className="scroll-thin min-h-0 overflow-auto rounded-xl border border-slate-800 bg-[#0b1020] p-2">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Explorer</div>
          {tree.map((g) => (
            <div key={g.folder ?? 'root'} className="mb-1">
              {g.folder && <div className={`flex items-center gap-1 ${big ? 'text-[14px]' : 'text-[12px]'} text-slate-400`}><ChevronDown size={12} /><Folder size={13} className="text-sky-400" /> {g.folder.split('/').pop()}</div>}
              {g.files.map((p) => {
                const f = editorFiles.find((x) => x.path === p)!;
                return (
                  <button key={p} type="button" onClick={() => openFile(p)} className={`flex w-full items-center gap-1.5 rounded px-1.5 py-0.5 ${g.folder ? 'pl-5' : ''} text-left ${big ? 'text-[14px]' : 'text-[12px]'} ${active === p ? 'bg-blue-500/20 text-white' : 'text-slate-300 hover:bg-white/5'}`}>
                    {f.lang === 'html' || f.lang === 'css' ? <FileText size={13} className={f.lang === 'css' ? 'text-sky-300' : 'text-orange-300'} /> : <FileCode2 size={13} className={f.lang === 'js' ? 'text-yellow-300' : 'text-cyan-300'} />}
                    {f.name}
                    {p === CART_PATH && bug === 'error' && <span className="ml-auto h-2 w-2 rounded-full bg-red-500" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        {/* Editor + preview */}
        <div className="flex min-h-0 flex-col gap-2">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0b1020]">
            <div className="no-scrollbar flex overflow-x-auto border-b border-slate-800 bg-[#0d1322]">
              {tabs.map((p) => {
                const f = editorFiles.find((x) => x.path === p)!;
                return (
                  <div key={p} className={`flex shrink-0 items-center gap-1.5 border-r border-slate-800 px-3 py-1.5 ${big ? 'text-[14px]' : 'text-[12px]'} ${active === p ? 'bg-[#0b1020] text-white' : 'text-slate-400'}`}>
                    <button type="button" onClick={() => setActive(p)}>{f.name}</button>
                    <button type="button" onClick={() => closeTab(p)} aria-label={`Close ${f.name}`} className="rounded p-0.5 text-slate-500 hover:bg-white/10"><X size={11} /></button>
                  </div>
                );
              })}
            </div>
            <div ref={codeScrollRef} className="scroll-thin min-h-0 flex-1 overflow-auto py-2 pr-3">
              {file ? <CodeLines code={code} lang={file.lang} fontSize={fs} highlightLines={highlight} errorLines={errors} showCaret={caret} /> : <div className="p-4 text-sm text-slate-500">Open a file from the explorer.</div>}
            </div>
            {bug === 'error' && active === CART_PATH && (
              <div className="flex items-center gap-2 border-t border-red-500/30 bg-red-500/10 px-3 py-1.5 text-[12px] text-red-200">
                <TriangleAlert size={14} /> <span className="code-font">{CART_ERROR}</span>
                <button type="button" onClick={fixCart} className="btn ml-auto bg-violet-500 px-2.5 py-1 text-[11px] text-white"><Wand2 size={12} /> Fix with AI</button>
              </div>
            )}
          </div>
          <div className={big ? 'h-[170px]' : 'h-[150px]'}>
            <CodePreview kind={previewKind} navbarLevel={5} cartFixed={bug === 'fixed'} onCartError={() => { if (bug === 'idle') runCart(); }} big={big} />
          </div>
        </div>
        {/* AI panel */}
        <div className="min-h-0">
          <AIChatPanel
            big={big}
            messages={[...stageMessages, ...extra]}
            onSend={onSend}
            suggestions={[
              { label: 'Create Navbar', onClick: () => { runNavbarSequence(); } },
              { label: 'Explain code', onClick: () => onSend('Explain this code') },
              { label: 'Find bugs', onClick: () => onSend('Find bugs in cart.js') },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
