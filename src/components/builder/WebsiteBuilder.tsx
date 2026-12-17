import { useCallback, useState } from 'react';
import { Blocks, RotateCcw } from 'lucide-react';
import { cloneTemplate, defaultSection, newId, THEMES, type SectionType, type SiteSection, type SiteTemplate } from '../../data/websiteTemplates';
import type { Device } from '../visuals/MiniSite';
import { ComponentLibrary } from './ComponentLibrary';
import { WebsiteCanvas } from './WebsiteCanvas';
import { PropertiesPanel } from './PropertiesPanel';
import { DeviceSwitcher } from './DevicePreview';

function starter(): SiteTemplate {
  const base = cloneTemplate('saas', 'midnight');
  return {
    ...base, brand: 'MyBrand', url: 'mybrand.site', name: 'My Website',
    sections: [defaultSection('navbar'), defaultSection('hero')],
  };
}

/** A genuinely working, local website builder: add, select, edit, theme, reorder, remove, preview. */
export function WebsiteBuilder() {
  const [site, setSite] = useState<SiteTemplate>(starter);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [device, setDevice] = useState<Device>('desktop');
  const [flashId, setFlashId] = useState<string | null>(null);

  const setSections = (fn: (s: SiteSection[]) => SiteSection[]) => setSite((cur) => ({ ...cur, sections: fn(cur.sections) }));

  const add = useCallback((type: SectionType) => {
    const sec = defaultSection(type);
    if (type === 'navbar' || type === 'footer') { sec.title = site.brand; }
    setSections((secs) => {
      if (type === 'navbar') return [sec, ...secs];
      const footerIdx = secs.findIndex((s) => s.type === 'footer');
      if (type !== 'footer' && footerIdx >= 0) return [...secs.slice(0, footerIdx), sec, ...secs.slice(footerIdx)];
      return [...secs, sec];
    });
    setSelectedId(sec.id);
    setFlashId(sec.id);
    window.setTimeout(() => setFlashId((f) => (f === sec.id ? null : f)), 1200);
  }, [site.brand]);

  const update = (patch: Partial<SiteSection>) => {
    if (!selectedId) return;
    setSections((secs) => secs.map((s) => (s.id === selectedId ? { ...s, ...patch } : s)));
  };
  const remove = (id: string) => { setSections((secs) => secs.filter((s) => s.id !== id)); if (selectedId === id) setSelectedId(null); };
  const move = (dir: -1 | 1) => setSections((secs) => {
    const i = secs.findIndex((s) => s.id === selectedId);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= secs.length) return secs;
    const copy = [...secs];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    return copy;
  });
  const reorder = (from: number, to: number) => setSections((secs) => {
    const copy = [...secs];
    const [m] = copy.splice(from, 1);
    copy.splice(to, 0, m);
    return copy;
  });
  const duplicate = () => setSections((secs) => {
    const i = secs.findIndex((s) => s.id === selectedId);
    if (i < 0) return secs;
    const clone = { ...secs[i], id: newId(secs[i].type), items: secs[i].items?.map((x) => ({ ...x })) };
    return [...secs.slice(0, i + 1), clone, ...secs.slice(i + 1)];
  });
  const reset = () => { setSite(starter()); setSelectedId(null); setDevice('desktop'); };

  const selected = site.sections.find((s) => s.id === selectedId) ?? null;

  return (
    <div className="flex h-full min-h-[560px] flex-col gap-3 text-white" data-interactive>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[15px] font-bold">
          <Blocks size={18} className="text-blue-400" /> Website Builder
          <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">Live local simulation</span>
        </div>
        <div className="flex items-center gap-2">
          <DeviceSwitcher device={device} onChange={setDevice} />
          <button type="button" onClick={reset} className="btn btn-ghost px-3 py-1.5 text-sm"><RotateCcw size={14} /> Reset</button>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[220px_1fr_260px] gap-3">
        <div className="min-h-0 rounded-2xl border border-slate-800 bg-[#0d1322] p-3">
          <ComponentLibrary sections={site.sections} selectedId={selectedId} onAdd={add} onSelect={setSelectedId} onReorder={reorder} onRemove={remove} />
        </div>
        <div className="min-h-0">
          <WebsiteCanvas site={site} device={device} selectedId={selectedId} onSelect={setSelectedId} flashId={flashId} />
        </div>
        <div className="min-h-0 rounded-2xl border border-slate-800 bg-[#0d1322] p-3">
          <PropertiesPanel
            site={site}
            section={selected}
            onChange={update}
            onRemove={() => selectedId && remove(selectedId)}
            onMove={move}
            onDuplicate={duplicate}
            onTheme={(id) => setSite((s) => ({ ...s, theme: THEMES[id] }))}
            onBrand={(b) => setSite((s) => ({ ...s, brand: b, sections: s.sections.map((x) => (x.type === 'navbar' || x.type === 'footer' ? { ...x, title: b } : x)) }))}
            onDeselect={() => setSelectedId(null)}
          />
        </div>
      </div>
    </div>
  );
}
