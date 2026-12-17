import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/** Fits a 1920×1080 canvas into its parent, letterboxed, keeping 16:9. */
export function ScaledStage({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: (e: React.MouseEvent) => void }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 0, x: 0, y: 0 });

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const measure = () => {
      const { width, height } = host.getBoundingClientRect();
      const scale = Math.min(width / 1920, height / 1080);
      setBox({ scale, x: (width - 1920 * scale) / 2, y: (height - 1080 * scale) / 2 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={hostRef} className={`relative h-full w-full overflow-hidden ${className}`} onClick={onClick}>
      {box.scale > 0 && (
        <div className="stage-canvas" style={{ transform: `translate(${box.x}px, ${box.y}px) scale(${box.scale})` }}>
          {children}
        </div>
      )}
    </div>
  );
}
