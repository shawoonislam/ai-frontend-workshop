import type { ReactNode } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { DEVICE_WIDTH, SiteViewport, type Device } from '../visuals/MiniSite';
import { useElementSize } from '../../hooks/useElementSize';

export function DeviceSwitcher({ device, onChange, size = 'md' }: { device: Device; onChange: (d: Device) => void; size?: 'md' | 'lg' }) {
  const items: [Device, typeof Monitor, string][] = [['desktop', Monitor, 'Desktop'], ['tablet', Tablet, 'Tablet'], ['mobile', Smartphone, 'Mobile']];
  return (
    <div className="inline-flex gap-1 rounded-xl border border-slate-700 bg-slate-900/80 p-1" data-interactive>
      {items.map(([d, Icon, label]) => (
        <button
          key={d}
          type="button"
          onClick={() => onChange(d)}
          className={`flex items-center gap-2 rounded-lg font-semibold transition ${size === 'lg' ? 'px-5 py-2.5 text-[20px]' : 'px-3 py-1.5 text-sm'} ${device === d ? 'bg-blue-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        >
          <Icon size={size === 'lg' ? 22 : 16} /> {label}
        </button>
      ))}
    </div>
  );
}

/**
 * Fills its parent; shows `children` (a site) inside a virtual viewport sized for the chosen device.
 * Desktop uses the full width; tablet/mobile render a narrower centred screen.
 */
export function DevicePreview({ device, children, className = '' }: { device: Device; children: ReactNode; className?: string }) {
  const [ref, size] = useElementSize<HTMLDivElement>();
  const vw = DEVICE_WIDTH[device];
  const maxW = size.width - 24;
  const maxH = size.height - 24;
  let w = maxW;
  if (device === 'tablet') w = Math.min(maxW, maxH * 0.72);
  if (device === 'mobile') w = Math.min(maxW, maxH * 0.48);
  return (
    <div ref={ref} className={`flex h-full w-full items-center justify-center ${className}`}>
      {size.width > 0 && (
        <div
          className={`overflow-hidden bg-black shadow-2xl transition-all duration-500 ${device === 'desktop' ? 'rounded-xl border border-slate-700' : 'rounded-[28px] border-[8px] border-[#1e263a]'}`}
          style={{ width: w, height: maxH }}
        >
          <SiteViewport width={w - (device === 'desktop' ? 2 : 16)} height={maxH - (device === 'desktop' ? 2 : 16)} virtualWidth={vw}>
            {children}
          </SiteViewport>
        </div>
      )}
    </div>
  );
}
