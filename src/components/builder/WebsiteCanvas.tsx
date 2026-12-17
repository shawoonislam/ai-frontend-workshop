import { useEffect, useRef } from 'react';
import type { SiteTemplate } from '../../data/websiteTemplates';
import { DEVICE_WIDTH, MiniSite, type Device } from '../visuals/MiniSite';
import { DevicePreview } from './DevicePreview';

export function WebsiteCanvas({ site, device, selectedId, onSelect, flashId }: {
  site: SiteTemplate; device: Device; selectedId: string | null; onSelect: (id: string | null) => void; flashId: string | null;
}) {
  const refs = useRef(new Map<string, HTMLElement>());
  useEffect(() => {
    if (!flashId) return;
    refs.current.get(flashId)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [flashId]);
  return (
    <div className="h-full w-full rounded-2xl bg-[repeating-conic-gradient(#0f172a_0%_25%,#111a2e_0%_50%)] bg-[length:24px_24px]" onClick={() => onSelect(null)}>
      <DevicePreview device={device}>
        {site.sections.length === 0 ? (
          <div className="flex h-[600px] items-center justify-center text-2xl text-slate-500" style={{ background: site.theme.bg }}>Add components from the library →</div>
        ) : (
          <MiniSite
            site={site}
            width={DEVICE_WIDTH[device]}
            selectedId={selectedId}
            onSelect={(id) => onSelect(id)}
            flashId={flashId}
            outlineSections
            sectionRef={(id, el) => { if (el) refs.current.set(id, el); else refs.current.delete(id); }}
          />
        )}
      </DevicePreview>
    </div>
  );
}
