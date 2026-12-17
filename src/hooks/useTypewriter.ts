import { useEffect, useState } from 'react';
import { usePreview } from '../components/slide/SlideContext';
import { prefersReducedMotion } from '../utils/animationHelpers';

/**
 * Types `text` once `active` becomes true. Resets when `active` turns false,
 * so stepping backwards "un-types" the text. Thumbnails render instantly.
 */
export function useTypewriter(text: string, active: boolean, charsPerSecond = 60) {
  const preview = usePreview();
  const instant = preview || prefersReducedMotion();
  const [count, setCount] = useState(active && instant ? text.length : 0);

  useEffect(() => {
    if (!active) { setCount(0); return; }
    if (instant) { setCount(text.length); return; }
    setCount(0);
    const interval = 1000 / charsPerSecond;
    const chunk = Math.max(1, Math.round(charsPerSecond / 60));
    const id = window.setInterval(() => {
      setCount((c) => {
        const n = Math.min(text.length, c + chunk);
        if (n >= text.length) window.clearInterval(id);
        return n;
      });
    }, Math.max(16, interval * chunk));
    return () => window.clearInterval(id);
  }, [text, active, charsPerSecond, instant]);

  return { visible: text.slice(0, count), done: count >= text.length && active, count };
}
