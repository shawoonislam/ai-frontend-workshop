import type { ArtKey, SiteTheme } from '../../data/websiteTemplates';

/** Local SVG illustrations so the workshop never depends on remote images. */
export function HeroArt({ art, theme, height = 300 }: { art: ArtKey; theme: SiteTheme; height?: number }) {
  const a = theme.accent;
  const b = theme.accent2;
  const s = theme.surface;
  const t = theme.text;
  const gid = `g-${art}-${theme.id}`;
  return (
    <svg viewBox="0 0 400 300" width="100%" height={height} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <circle cx="300" cy="80" r="70" fill={b} opacity="0.18" />
      <circle cx="90" cy="230" r="60" fill={a} opacity="0.15" />
      {art === 'dashboard' && (
        <g>
          <rect x="40" y="40" width="320" height="220" rx="16" fill={s} stroke={a} strokeOpacity=".4" />
          <rect x="60" y="62" width="90" height="10" rx="5" fill={t} opacity=".7" />
          <rect x="60" y="90" width="80" height="50" rx="10" fill={`url(#${gid})`} />
          <rect x="155" y="90" width="80" height="50" rx="10" fill={a} opacity=".35" />
          <rect x="250" y="90" width="90" height="50" rx="10" fill={b} opacity=".35" />
          <polyline points="62,230 110,200 150,212 200,170 250,185 300,150 338,160" fill="none" stroke={`url(#${gid})`} strokeWidth="5" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={70 + i * 45} y={240 - (i % 3) * 8} width="18" height="2" fill={t} opacity=".15" />)}
        </g>
      )}
      {art === 'food' && (
        <g>
          <circle cx="200" cy="155" r="110" fill={s} stroke={a} strokeOpacity=".5" strokeWidth="3" />
          <circle cx="200" cy="155" r="82" fill={`url(#${gid})`} opacity=".9" />
          <circle cx="170" cy="135" r="16" fill="#fff7ed" opacity=".9" />
          <circle cx="225" cy="130" r="12" fill="#84cc16" />
          <circle cx="215" cy="180" r="18" fill="#7c2d12" opacity=".8" />
          <circle cx="180" cy="185" r="10" fill="#84cc16" />
          <path d="M80 60 v80 M70 60 v30 a10 10 0 0 0 20 0 v-30" stroke={t} strokeOpacity=".5" strokeWidth="4" fill="none" />
          <path d="M330 60 c20 20 20 50 0 70 v40" stroke={t} strokeOpacity=".5" strokeWidth="4" fill="none" />
        </g>
      )}
      {art === 'product' && (
        <g>
          <rect x="110" y="40" width="180" height="220" rx="24" fill={s} />
          <path d="M150 100 l25-28 h50 l25 28 l-20 16 v110 h-60 v-110 z" fill={`url(#${gid})`} />
          <rect x="220" y="210" width="110" height="44" rx="22" fill={t} />
          <text x="275" y="238" textAnchor="middle" fontSize="16" fontWeight="700" fill={theme.bg}>$48</text>
          <circle cx="120" cy="60" r="14" fill={b} />
        </g>
      )}
      {art === 'portrait' && (
        <g>
          <rect x="120" y="30" width="180" height="230" rx="90" fill={`url(#${gid})`} opacity=".9" />
          <circle cx="210" cy="115" r="42" fill={s} />
          <path d="M140 250 c10-60 130-60 140 0" fill={s} />
          <rect x="40" y="190" width="120" height="56" rx="14" fill={s} stroke={a} strokeOpacity=".5" />
          <rect x="54" y="204" width="60" height="8" rx="4" fill={t} opacity=".7" />
          <rect x="54" y="222" width="90" height="8" rx="4" fill={t} opacity=".3" />
          <rect x="280" y="50" width="90" height="40" rx="12" fill={s} stroke={b} strokeOpacity=".6" />
          <circle cx="300" cy="70" r="8" fill={b} />
        </g>
      )}
      {art === 'book' && (
        <g>
          <path d="M60 80 q70 -30 140 0 v170 q-70 -30 -140 0z" fill={`url(#${gid})`} />
          <path d="M200 80 q70 -30 140 0 v170 q-70 -30 -140 0z" fill={s} stroke={a} strokeOpacity=".5" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="225" y={110 + i * 26} width={80 - i * 10} height="7" rx="3" fill={t} opacity=".35" />)}
          <circle cx="320" cy="50" r="18" fill="#facc15" />
          <path d="M310 50 l8 8 l14 -16" stroke={theme.bg} strokeWidth="4" fill="none" />
        </g>
      )}
      {art === 'fitness' && (
        <g>
          <rect x="70" y="130" width="260" height="30" rx="8" fill={s} />
          <rect x="50" y="95" width="40" height="100" rx="10" fill={`url(#${gid})`} />
          <rect x="310" y="95" width="40" height="100" rx="10" fill={`url(#${gid})`} />
          <rect x="20" y="115" width="30" height="60" rx="8" fill={a} opacity=".6" />
          <rect x="350" y="115" width="30" height="60" rx="8" fill={a} opacity=".6" />
          <path d="M110 250 l40 -40 l30 25 l50 -60 l60 40" stroke={b} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {art === 'coffee' && (
        <g>
          <path d="M120 120 h150 v80 a60 60 0 0 1 -60 60 h-30 a60 60 0 0 1 -60 -60z" fill={`url(#${gid})`} />
          <path d="M270 140 h20 a25 25 0 0 1 0 50 h-20" stroke={a} strokeWidth="10" fill="none" />
          <path d="M160 100 q10 -20 0 -40 M195 100 q10 -20 0 -40 M230 100 q10 -20 0 -40" stroke={t} strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="70" cy="80" r="16" fill={b} /><circle cx="86" cy="64" r="12" fill={b} opacity=".7" /><circle cx="56" cy="62" r="10" fill={b} opacity=".6" />
        </g>
      )}
      {art === 'house' && (
        <g>
          <path d="M80 150 l120 -90 l120 90" stroke={`url(#${gid})`} strokeWidth="14" fill="none" strokeLinejoin="round" />
          <rect x="105" y="145" width="190" height="120" rx="8" fill={s} />
          <rect x="180" y="195" width="40" height="70" rx="4" fill={`url(#${gid})`} />
          <rect x="125" y="170" width="38" height="34" rx="4" fill={b} opacity=".5" />
          <rect x="237" y="170" width="38" height="34" rx="4" fill={b} opacity=".5" />
          <circle cx="330" cy="230" r="28" fill="#22c55e" opacity=".7" />
        </g>
      )}
      {art === 'megaphone' && (
        <g>
          <path d="M90 130 l150 -70 v180 l-150 -70z" fill={`url(#${gid})`} />
          <rect x="60" y="125" width="40" height="50" rx="10" fill={s} />
          <path d="M270 110 q30 40 0 80 M300 90 q50 60 0 120" stroke={b} strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="100" y="180" width="26" height="60" rx="8" fill={s} />
        </g>
      )}
    </svg>
  );
}
