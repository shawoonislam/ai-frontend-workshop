import { useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/animationHelpers';
import { hiddenVars, shownVars } from '../utils/animationHelpers';

/**
 * Builds one GSAP timeline per slide from declarative markup:
 *   data-step="n"       -> element is revealed at step n
 *   data-hide-step="n"  -> element is hidden again at step n
 *   data-anim="up|down|left|right|scale|pop|fade|blur|draw"
 * Every step gets a label (`step-n`). Changing `step` tweens the timeline
 * forward or backward to that label, so "previous" truly reverses animations.
 */
export function useAnimationSteps(root: RefObject<HTMLElement | null>, step: number, instant = false) {
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRef = useRef(true);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-step],[data-hide-step]'));
      let maxStep = 0;
      nodes.forEach((n) => {
        maxStep = Math.max(maxStep, Number(n.dataset.step || 0), Number(n.dataset.hideStep || 0));
        if (n.dataset.step) gsap.set(n, hiddenVars(n));
      });
      tl.addLabel('step-0', 0);
      let cursor = 0;
      for (let s = 1; s <= maxStep; s++) {
        const shows = nodes.filter((n) => Number(n.dataset.step) === s);
        const hides = nodes.filter((n) => Number(n.dataset.hideStep) === s);
        let end = cursor;
        hides.forEach((n) => {
          tl.to(n, { autoAlpha: 0, scale: 0.96, duration: 0.35, ease: 'power2.in' }, cursor);
          end = Math.max(end, cursor + 0.35);
        });
        const start = hides.length ? cursor + 0.2 : cursor;
        shows.forEach((n, i) => {
          const delay = Number(n.dataset.delay || 0);
          const at = start + i * 0.07 + delay;
          const dur = n.dataset.anim === 'draw' ? 1.1 : 0.7;
          tl.to(n, { ...shownVars(n), duration: dur }, at);
          end = Math.max(end, at + dur);
        });
        cursor = Math.max(end, cursor + 0.01);
        tl.addLabel(`step-${s}`, cursor);
      }
      tlRef.current = tl;
    }, el);
    firstRef.current = true;
    return () => {
      tweenRef.current?.kill();
      ctx.revert();
      tlRef.current = null;
    };
  }, [root]);

  useLayoutEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    const label = `step-${Math.min(step, maxLabel(tl))}`;
    tweenRef.current?.kill();
    if (firstRef.current || instant || prefersReducedMotion()) {
      tl.seek(label, false);
      firstRef.current = false;
      return;
    }
    tweenRef.current = tl.tweenTo(label, { ease: 'none' });
  }, [step, instant]);
}

function maxLabel(tl: gsap.core.Timeline) {
  let max = 0;
  Object.keys(tl.labels).forEach((k) => {
    const n = Number(k.replace('step-', ''));
    if (!Number.isNaN(n)) max = Math.max(max, n);
  });
  return max;
}
