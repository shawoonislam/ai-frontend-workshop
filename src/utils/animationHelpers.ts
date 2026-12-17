export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function hiddenVars(n: HTMLElement): gsap.TweenVars {
  const anim = n.dataset.anim || 'up';
  switch (anim) {
    case 'left': return { autoAlpha: 0, x: -80 };
    case 'right': return { autoAlpha: 0, x: 80 };
    case 'down': return { autoAlpha: 0, y: -50 };
    case 'scale': return { autoAlpha: 0, scale: 0.85 };
    case 'pop': return { autoAlpha: 0, scale: 0.4 };
    case 'fade': return { autoAlpha: 0 };
    case 'blur': return { autoAlpha: 0, filter: 'blur(18px)', scale: 1.05 };
    case 'draw': {
      const path = n as unknown as SVGPathElement;
      const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 1000;
      return { autoAlpha: 1, strokeDasharray: len, strokeDashoffset: len };
    }
    default: return { autoAlpha: 0, y: 50 };
  }
}

export function shownVars(n: HTMLElement): gsap.TweenVars {
  const anim = n.dataset.anim || 'up';
  switch (anim) {
    case 'pop': return { autoAlpha: 1, scale: 1, ease: 'back.out(1.8)' };
    case 'blur': return { autoAlpha: 1, filter: 'blur(0px)', scale: 1, ease: 'power3.out' };
    case 'draw': return { strokeDashoffset: 0, ease: 'power2.inOut' };
    default: return { autoAlpha: 1, x: 0, y: 0, scale: 1, ease: 'power3.out' };
  }
}

/** Returns true if `step` has reached `n`. Tiny helper to keep slide JSX readable. */
export const at = (step: number, n: number) => step >= n;
