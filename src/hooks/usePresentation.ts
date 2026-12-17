import { useCallback, useEffect, useReducer, useRef } from 'react';
import { slides } from '../data/slides';
import { clamp } from '../utils/presentationHelpers';
import { sound } from '../utils/sound';

/**
 * Slide navigation state is deliberately separate from animation-step state:
 * `slide` decides which slide is mounted, `step` drives that slide's timeline.
 */
export interface NavState {
  slide: number; // 0-based index
  step: number; // 0 .. slides[slide].steps
  nonce: number; // bump to force a fresh mount (replay)
}

type Action =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'goto'; slide: number; step?: number }
  | { type: 'replay' }
  | { type: 'set'; state: NavState };

const last = slides.length - 1;
const maxStep = (i: number) => slides[i].steps;

function reducer(s: NavState, a: Action): NavState {
  switch (a.type) {
    case 'next':
      if (s.step < maxStep(s.slide)) return { ...s, step: s.step + 1 };
      if (s.slide < last) return { ...s, slide: s.slide + 1, step: 0 };
      return s;
    case 'prev':
      if (s.step > 0) return { ...s, step: s.step - 1 };
      if (s.slide > 0) return { ...s, slide: s.slide - 1, step: maxStep(s.slide - 1) };
      return s;
    case 'goto': {
      const slide = clamp(a.slide, 0, last);
      return { ...s, slide, step: clamp(a.step ?? 0, 0, maxStep(slide)) };
    }
    case 'replay':
      return { ...s, step: 0, nonce: s.nonce + 1 };
    case 'set':
      return a.state;
  }
}

const CHANNEL = 'ai-frontend-workshop-sync';

function initialState(): NavState {
  const hash = Number(window.location.hash.replace('#', ''));
  const slide = Number.isFinite(hash) && hash >= 1 ? clamp(hash - 1, 0, last) : 0;
  return { slide, step: 0, nonce: 0 };
}

export function usePresentation() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const remoteRef = useRef(false);
  const prevRef = useRef(state);

  // Cross-window sync (presenter window <-> audience window).
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(CHANNEL);
    channelRef.current = ch;
    ch.onmessage = (e: MessageEvent) => {
      const msg = e.data;
      if (msg?.type === 'state') {
        remoteRef.current = true;
        dispatch({ type: 'set', state: msg.state });
      } else if (msg?.type === 'hello') {
        ch.postMessage({ type: 'state', state: prevRef.current });
      }
    };
    ch.postMessage({ type: 'hello' });
    return () => ch.close();
  }, []);

  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = state;
    if (window.location.hash !== `#${state.slide + 1}`) {
      history.replaceState(null, '', `#${state.slide + 1}`);
    }
    if (prev === state) return; // initial mount (and StrictMode re-run): nothing to broadcast
    if (remoteRef.current) {
      remoteRef.current = false;
      return;
    }
    if (prev.slide !== state.slide) sound.play('slide');
    else if (prev.step !== state.step) sound.play('step');
    channelRef.current?.postMessage({ type: 'state', state });
  }, [state]);

  const next = useCallback(() => dispatch({ type: 'next' }), []);
  const prev = useCallback(() => dispatch({ type: 'prev' }), []);
  const goto = useCallback((slide: number, step?: number) => dispatch({ type: 'goto', slide, step }), []);
  const first = useCallback(() => dispatch({ type: 'goto', slide: 0 }), []);
  const lastSlide = useCallback(() => dispatch({ type: 'goto', slide: last }), []);
  const replay = useCallback(() => dispatch({ type: 'replay' }), []);

  return { state, meta: slides[state.slide], next, prev, goto, first, last: lastSlide, replay, total: slides.length };
}

export type PresentationApi = ReturnType<typeof usePresentation>;
