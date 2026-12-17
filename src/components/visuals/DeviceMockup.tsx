import type { ReactNode } from 'react';
import type { Device } from './MiniSite';

/** A device frame. `screenWidth/Height` are the display size of the screen in stage px. */
export function DeviceMockup({ device, children, screenWidth, screenHeight }: {
  device: Device; children: ReactNode; screenWidth: number; screenHeight: number;
}) {
  if (device === 'desktop') {
    return (
      <div className="flex flex-col items-center">
        <div className="rounded-[18px] border-[10px] border-[#1e263a] bg-black shadow-2xl" style={{ width: screenWidth + 20 }}>
          <div className="overflow-hidden rounded-md" style={{ height: screenHeight }}>{children}</div>
        </div>
        <div className="h-8 w-28 bg-gradient-to-b from-[#1e263a] to-[#111827]" />
        <div className="h-2.5 w-64 rounded-full bg-[#1e263a]" />
      </div>
    );
  }
  const pad = device === 'tablet' ? 16 : 12;
  return (
    <div className="relative rounded-[36px] border border-slate-600/50 bg-[#1e263a] shadow-2xl" style={{ padding: pad, width: screenWidth + pad * 2 }}>
      {device === 'mobile' && <div className="absolute left-1/2 top-[3px] z-10 h-[6px] w-[64px] -translate-x-1/2 rounded-full bg-black/80" />}
      <div className="overflow-hidden rounded-[24px] bg-black" style={{ height: screenHeight }}>{children}</div>
    </div>
  );
}
