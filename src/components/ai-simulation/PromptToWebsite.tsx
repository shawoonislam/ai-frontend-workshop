import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Eye, Info, RotateCcw } from 'lucide-react';
import { detectTemplate, GENERATION_STAGES, promptTemplates } from '../../data/promptTemplates';
import { cloneTemplate, SECTION_LABELS, THEMES, type SiteTemplate } from '../../data/websiteTemplates';
import { siteToCode } from '../../utils/siteToCode';
import { BrowserWindow } from '../visuals/BrowserWindow';
import { CodeWindow } from '../visuals/CodeWindow';
import { DEVICE_WIDTH, MiniSite, type Device } from '../visuals/MiniSite';
import { DevicePreview, DeviceSwitcher } from '../builder/DevicePreview';
import { GenerationProgress } from './GenerationProgress';
import { PromptBuilder } from './PromptBuilder';
import { usePreview } from '../slide/SlideContext';

const STAGE_MS = [900, 900, 900, 1500, 900, 1300, 400];

/**
 * Prompt → website simulation. Entirely local and deterministic:
 * keyword matching picks a predefined layout, the stages are timed animations.
 */
export function PromptToWebsite({ initialCategory = 'agency' }: { initialCategory?: string }) {
  const preview = usePreview();
  const initial = promptTemplates.find((p) => p.id === initialCategory) ?? promptTemplates[1];
  const [prompt, setPrompt] = useState(initial.prompt);
  const [category, setCategory] = useState(initial.id);
  const [style, setStyle] = useState('auto');
  const [stage, setStage] = useState(-1);
  const [site, setSite] = useState<SiteTemplate | null>(null);
  const [device, setDevice] = useState<Device>('desktop');
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Thumbnails show a finished result instantly.
  useEffect(() => {
    if (preview) { setSite(cloneTemplate(initial.templateId)); setStage(GENERATION_STAGES.length); }
  }, [preview, initial.templateId]);

  const generate = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const tplId = detectTemplate(prompt, promptTemplates.find((p) => p.id === category)?.templateId ?? 'saas');
    const next = cloneTemplate(tplId, style === 'auto' ? undefined : style);
    setSite(next);
    setTab('preview');
    setDevice('desktop');
    setStage(0);
    let t = 0;
    STAGE_MS.forEach((ms, i) => {
      t += ms;
      timers.current.push(window.setTimeout(() => {
        setStage(i + 1);
        if (i + 1 === 3) setTab('code');
        if (i + 1 === 4) setTab('preview');
        if (i + 1 === 5) setDevice('mobile');
        if (i + 1 === 6) setDevice('desktop');
      }, t));
    });
  };

  const reset = () => { timers.current.forEach(clearTimeout); setStage(-1); setSite(null); setTab('preview'); setDevice('desktop'); };

  const details = useMemo(() => {
    if (!site) return [];
    const names = site.sections.map((s) => SECTION_LABELS[s.type]);
    return [
      `type: ${site.name.toLowerCase()} · audience inferred from prompt`,
      `sections: ${names.join(' → ')}`,
      `components: ${Array.from(new Set(site.sections.map((s) => s.type))).length} reusable blocks`,
      `writing HomePage.tsx (${siteToCode(site).split('\n').length} lines)`,
      `theme: ${site.theme.name} · radius ${site.theme.radius}px`,
      'breakpoints: 390 · 820 · 1280',
      `ready: ${site.url}`,
    ];
  }, [site]);

  const busy = stage >= 0 && stage < GENERATION_STAGES.length;
  const done = stage >= GENERATION_STAGES.length;
  // How much of the site is visible while generating
  const visibleCount = !site ? 0 : stage < 2 ? 0 : stage === 2 ? Math.ceil(site.sections.length / 2) : site.sections.length;
  const grayscale = stage >= 0 && stage < 4;

  return (
    <div className="grid h-full min-h-[520px] grid-cols-[340px_1fr] gap-4 text-white" data-interactive>
      <div className="scroll-thin flex min-h-0 flex-col gap-4 overflow-auto rounded-2xl border border-slate-800 bg-[#0d1322] p-4">
        <PromptBuilder
          prompt={prompt} onPrompt={setPrompt} category={category} onCategory={setCategory}
          style={style} onStyle={setStyle} onGenerate={generate} busy={busy}
        />
        <GenerationProgress stage={stage} details={details} />
        <div className="mt-auto flex items-start gap-2 rounded-lg bg-slate-800/50 p-2 text-[11px] leading-snug text-slate-400">
          <Info size={13} className="mt-0.5 shrink-0" /> Local educational simulation: predefined layouts are chosen by keywords. No AI service is called.
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex gap-1 rounded-xl border border-slate-700 bg-slate-900/80 p-1">
            {(['preview', 'code'] as const).map((t) => (
              <button key={t} type="button" disabled={!site} onClick={() => setTab(t)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold capitalize disabled:opacity-40 ${tab === t ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>
                {t === 'preview' ? <Eye size={15} /> : <Code2 size={15} />} {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <DeviceSwitcher device={device} onChange={setDevice} />
            <button type="button" onClick={reset} className="btn btn-ghost px-3 py-1.5 text-sm" title="Reset"><RotateCcw size={14} /></button>
          </div>
        </div>
        <BrowserWindow url={site ? `https://${site.url}` : 'about:blank'} className="min-h-0 flex-1">
          {!site ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-slate-500">
              <div className="grid grid-cols-3 gap-2 opacity-60">
                {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-10 w-20 rounded-lg border border-dashed border-slate-700" />)}
              </div>
              <div className="text-lg font-semibold">Your generated website will appear here</div>
              <div className="text-sm">Describe an idea, pick a category & style, then press Generate.</div>
            </div>
          ) : tab === 'code' ? (
            <CodeWindow code={siteToCode(site)} lang="tsx" filename="HomePage.tsx" typing={stage >= 3} cps={260} fontSize={14} className="h-full rounded-none border-0" />
          ) : (
            <div className="relative h-full bg-[#0a0f1c]">
              {stage >= 0 && stage < 2 && (
                <div className="absolute inset-0 z-10 space-y-4 p-6">
                  <div className="skeleton h-10 rounded-lg" />
                  <div className="grid grid-cols-2 gap-4"><div className="skeleton h-48 rounded-xl" /><div className="skeleton h-48 rounded-xl" /></div>
                  <div className="grid grid-cols-3 gap-4"><div className="skeleton h-28 rounded-xl" /><div className="skeleton h-28 rounded-xl" /><div className="skeleton h-28 rounded-xl" /></div>
                </div>
              )}
              <div className="h-full transition-[filter] duration-700" style={{ filter: grayscale ? 'grayscale(1) brightness(.8)' : 'none' }}>
                <DevicePreview device={device}>
                  <MiniSite site={site} width={DEVICE_WIDTH[device]} visibleCount={visibleCount} />
                </DevicePreview>
              </div>
              {done && (
                <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-bold text-black shadow-lg">✓ Generated · {THEMES[site.theme.id]?.name ?? site.theme.name}</div>
              )}
            </div>
          )}
        </BrowserWindow>
      </div>
    </div>
  );
}
