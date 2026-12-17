import type { ReactNode } from 'react';

/** Renders lab-sized UI (designed for a normal browser window) enlarged inside a 1920×1080 slide. */
export function Zoomed({ zoom, width, height, children, className = '' }: { zoom: number; width: number; height: number; children: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ width, height }}>
      <div style={{ zoom, width: width / zoom, height: height / zoom }}>{children}</div>
    </div>
  );
}
