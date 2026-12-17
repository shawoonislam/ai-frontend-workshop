import { useEffect, useRef } from 'react';
import { isTypingTarget } from '../utils/presentationHelpers';

export type KeyHandlers = Partial<Record<
  'next' | 'prev' | 'first' | 'last' | 'fullscreen' | 'overview' | 'presenter' | 'notes' | 'replay' | 'restart'
  | 'black' | 'escape' | 'help' | 'question' | 'sound' | 'labs' | 'challenges' | 'timer',
  () => void
>>;

/**
 * One key = one action. Shortcuts are ignored while typing in form fields
 * (Escape still works so the presenter can always leave an input).
 */
export function useKeyboardNavigation(handlers: KeyHandlers, enabled = true) {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const h = ref.current;
      if (e.key === 'Escape') {
        if (isTypingTarget(e.target)) (e.target as HTMLElement).blur();
        h.escape?.();
        return;
      }
      if (isTypingTarget(e.target)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      let action: keyof KeyHandlers | null = null;
      switch (e.key) {
        case 'ArrowRight': case ' ': case 'PageDown': action = 'next'; break;
        case 'ArrowLeft': case 'PageUp': action = 'prev'; break;
        case 'Home': action = 'first'; break;
        case 'End': action = 'last'; break;
        case 'f': case 'F': action = 'fullscreen'; break;
        case 'o': case 'O': action = 'overview'; break;
        case 'p': case 'P': action = 'presenter'; break;
        case 'n': case 'N': action = 'notes'; break;
        case 'r': action = 'replay'; break;
        case 'R': action = 'restart'; break;
        case 'b': case 'B': case '.': action = 'black'; break;
        case 'h': case 'H': case '?': action = 'help'; break;
        case 'q': case 'Q': action = 'question'; break;
        case 'm': case 'M': action = 'sound'; break;
        case 'l': case 'L': action = 'labs'; break;
        case 'c': case 'C': action = 'challenges'; break;
        case 't': case 'T': action = 'timer'; break;
      }
      if (action && h[action]) {
        e.preventDefault();
        // Prevent a focused button from also being "clicked" by Space.
        if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
          document.activeElement.blur();
        }
        h[action]!();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}
