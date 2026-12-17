let ctx: AudioContext | null = null;
let enabled = false;

export const sound = {
  get enabled() { return enabled; },
  setEnabled(v: boolean) { enabled = v; },
  play(kind: 'step' | 'slide' | 'success' | 'click' = 'step') {
    if (!enabled) return;
    try {
      ctx = ctx || new AudioContext();
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const map = { step: [660, 0.05], slide: [440, 0.09], success: [880, 0.18], click: [520, 0.03] } as const;
      const [freq, dur] = map[kind];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      if (kind === 'success') osc.frequency.exponentialRampToValueAtTime(1320, t + dur);
      if (kind === 'slide') osc.frequency.exponentialRampToValueAtTime(660, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.1);
    } catch {
      /* audio unavailable */
    }
  },
};
