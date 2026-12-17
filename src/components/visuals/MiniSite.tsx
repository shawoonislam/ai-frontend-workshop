import { useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, Menu, Quote, Star, X } from 'lucide-react';
import type { SiteSection, SiteTemplate, SiteTheme } from '../../data/websiteTemplates';
import { HeroArt } from './HeroArt';
import { ICONS } from './icons';

export type Device = 'desktop' | 'tablet' | 'mobile';
export const DEVICE_WIDTH: Record<Device, number> = { desktop: 1280, tablet: 820, mobile: 390 };

interface MiniSiteProps {
  site: SiteTemplate;
  /** Virtual viewport width in CSS px — drives the responsive layout. */
  width: number;
  visibleCount?: number;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  flashId?: string | null;
  sectionRef?: (id: string, el: HTMLElement | null) => void;
  outlineSections?: boolean;
}

/**
 * Renders a complete, real (DOM-based) website from template data.
 * The same renderer powers the prompt-to-website demo, the builder,
 * responsive previews and many slides.
 */
export function MiniSite({ site, width, visibleCount, selectedId, onSelect, flashId, sectionRef, outlineSections }: MiniSiteProps) {
  const t = site.theme;
  const bp = width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
  const sections = visibleCount == null ? site.sections : site.sections.slice(0, visibleCount);
  return (
    <div style={{ background: t.bg, color: t.text, fontFamily: t.font, width, minHeight: '100%' }}>
      {sections.map((s) => {
        const selected = selectedId === s.id;
        const flash = flashId === s.id;
        return (
          <div
            key={s.id}
            ref={(el) => sectionRef?.(s.id, el)}
            onClick={onSelect ? (e) => { e.stopPropagation(); onSelect(s.id); } : undefined}
            style={{
              position: 'relative',
              outline: selected ? `3px solid ${t.accent}` : outlineSections ? `1px dashed ${t.border}` : undefined,
              outlineOffset: -3,
              cursor: onSelect ? 'pointer' : undefined,
              boxShadow: flash ? `inset 0 0 0 3px ${t.accent2}` : undefined,
              transition: 'box-shadow .4s, outline-color .2s',
            }}
          >
            <SectionView s={s} t={t} bp={bp} art={site.art} />
            {selected && (
              <span style={{ position: 'absolute', top: 6, left: 6, background: t.accent, color: '#fff', fontSize: 12, fontWeight: 700, padding: '2px 8px', borderRadius: 6, zIndex: 5 }}>
                {s.type}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

type BP = 'mobile' | 'tablet' | 'desktop';

function Container({ children, pad, bp, style }: { children: ReactNode; pad?: number; bp: BP; style?: CSSProperties }) {
  const x = bp === 'mobile' ? 20 : bp === 'tablet' ? 36 : 64;
  return <div style={{ padding: `${pad ?? (bp === 'mobile' ? 40 : 64)}px ${x}px`, ...style }}>{children}</div>;
}

function H2({ children, t, bp, align }: { children: ReactNode; t: SiteTheme; bp: BP; align?: string }) {
  return <h2 style={{ fontSize: bp === 'mobile' ? 26 : 36, fontWeight: 800, margin: 0, letterSpacing: '-0.02em', textAlign: (align as CSSProperties['textAlign']) ?? 'center', color: t.text }}>{children}</h2>;
}

function Btn({ children, t, primary = true, small }: { children: ReactNode; t: SiteTheme; primary?: boolean; small?: boolean }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: small ? '8px 16px' : '13px 24px', borderRadius: t.radius,
      fontWeight: 700, fontSize: small ? 14 : 16, whiteSpace: 'nowrap',
      background: primary ? `linear-gradient(120deg, ${t.accent}, ${t.accent2})` : 'transparent',
      color: primary ? (t.accent === '#a3e635' ? '#0a0a0a' : '#fff') : t.text,
      border: primary ? 'none' : `1.5px solid ${t.border}`,
    }}>{children}</span>
  );
}

function cols(bp: BP, desktop: number) {
  return bp === 'mobile' ? 1 : bp === 'tablet' ? Math.min(2, desktop) : desktop;
}

export function SectionView({ s, t, bp, art }: { s: SiteSection; t: SiteTheme; bp: BP; art: SiteTemplate['art'] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const accent = s.accent ?? t.accent;
  const tc = { ...t, accent };
  const align = s.align ?? 'center';

  switch (s.type) {
    case 'navbar':
      return (
        <div style={{ borderBottom: `1px solid ${t.border}`, background: t.bg, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: bp === 'mobile' ? '14px 20px' : '18px 64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 20 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${accent}, ${t.accent2})` }} />
              {s.title}
            </div>
            {bp === 'mobile' ? (
              <button data-interactive onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }} style={{ background: 'transparent', border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, padding: 6, display: 'flex' }} aria-label="Toggle menu">
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: bp === 'tablet' ? 20 : 32, fontSize: 15, color: t.muted, fontWeight: 500 }}>
                {s.items?.map((i) => <span key={i.title}>{i.title}</span>)}
                {s.cta && <Btn t={tc} small>{s.cta}</Btn>}
              </div>
            )}
          </div>
          {bp === 'mobile' && menuOpen && (
            <div style={{ padding: '8px 20px 18px', display: 'flex', flexDirection: 'column', gap: 12, borderTop: `1px solid ${t.border}`, background: t.surface }}>
              {s.items?.map((i) => <span key={i.title} style={{ fontWeight: 600 }}>{i.title}</span>)}
              {s.cta && <Btn t={tc} small>{s.cta}</Btn>}
            </div>
          )}
        </div>
      );
    case 'hero': {
      const stacked = bp !== 'desktop';
      return (
        <Container bp={bp} pad={s.padding ?? (bp === 'mobile' ? 44 : 80)} style={{ background: `radial-gradient(800px 400px at 80% 0%, ${accent}22, transparent 60%)` }}>
          <div style={{ display: 'grid', gridTemplateColumns: stacked ? '1fr' : '1.1fr 0.9fr', gap: 40, alignItems: 'center' }}>
            <div style={{ textAlign: stacked ? 'center' : align === 'center' && !stacked ? 'left' : align }}>
              <span style={{ display: 'inline-block', padding: '6px 12px', borderRadius: 999, background: `${accent}22`, color: accent, fontSize: 13, fontWeight: 700, marginBottom: 18 }}>
                ✦ New in 2026
              </span>
              <h1 style={{ fontSize: bp === 'mobile' ? 34 : bp === 'tablet' ? 46 : 56, lineHeight: 1.08, fontWeight: 850 as unknown as number, margin: 0, letterSpacing: '-0.03em' }}>{s.title}</h1>
              <p style={{ fontSize: bp === 'mobile' ? 16 : 19, color: t.muted, marginTop: 18, lineHeight: 1.55, maxWidth: 560, marginInline: stacked ? 'auto' : undefined }}>{s.subtitle}</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap', justifyContent: stacked ? 'center' : 'flex-start' }}>
                {s.cta && <Btn t={tc}>{s.cta}</Btn>}
                {s.cta2 && <Btn t={tc} primary={false}>{s.cta2}</Btn>}
              </div>
            </div>
            <div style={{ maxWidth: stacked ? 420 : undefined, margin: stacked ? '0 auto' : undefined, width: '100%' }}>
              <HeroArt art={art} theme={tc} height={bp === 'mobile' ? 220 : 320} />
            </div>
          </div>
        </Container>
      );
    }
    case 'features':
    case 'services': {
      const n = cols(bp, s.type === 'services' ? 4 : 3);
      return (
        <Container bp={bp} pad={s.padding} style={{ background: s.type === 'services' ? t.surface : undefined }}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 20, marginTop: 32 }}>
            {s.items?.map((it) => {
              const Icon = ICONS[it.icon ?? 'sparkles'];
              return (
                <div key={it.title} style={{ background: s.type === 'services' ? t.bg : t.surface, border: `1px solid ${t.border}`, borderRadius: t.radius, padding: 24 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', background: `${accent}22`, color: accent }}><Icon size={22} /></div>
                  <div style={{ fontWeight: 700, fontSize: 19, marginTop: 14 }}>{it.title}</div>
                  <div style={{ color: t.muted, fontSize: 15, marginTop: 6, lineHeight: 1.5 }}>{it.text}</div>
                </div>
              );
            })}
          </div>
        </Container>
      );
    }
    case 'cards': {
      const n = cols(bp, 3);
      return (
        <Container bp={bp} pad={s.padding}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          {s.subtitle && <p style={{ textAlign: align, color: t.muted, marginTop: 8 }}>{s.subtitle}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 20, marginTop: 28 }}>
            {s.items?.map((it, idx) => {
              const Icon = ICONS[it.icon ?? 'star'];
              return (
                <div key={it.title + idx} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: t.radius, overflow: 'hidden' }}>
                  <div style={{ height: 140, display: 'grid', placeItems: 'center', background: `linear-gradient(135deg, ${accent}55, ${t.accent2}33)`, color: t.text }}>
                    <Icon size={44} />
                  </div>
                  <div style={{ padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: 18 }}>{it.title}</div>
                      {it.meta && <div style={{ fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>{it.meta}</div>}
                    </div>
                    <div style={{ color: t.muted, fontSize: 14, marginTop: 4 }}>{it.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      );
    }
    case 'stats': {
      const n = bp === 'mobile' ? 2 : 4;
      return (
        <Container bp={bp} pad={s.padding} style={{ background: `linear-gradient(120deg, ${accent}18, ${t.accent2}18)` }}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 16, marginTop: 28 }}>
            {s.items?.map((it) => (
              <div key={it.title} style={{ textAlign: 'center', padding: 18, borderRadius: t.radius, background: t.surface, border: `1px solid ${t.border}` }}>
                <div style={{ fontSize: 34, fontWeight: 850 as unknown as number, background: `linear-gradient(120deg, ${accent}, ${t.accent2})`, WebkitBackgroundClip: 'text', color: 'transparent' }}>{it.meta}</div>
                <div style={{ fontWeight: 600, marginTop: 4, color: t.muted }}>{it.title}</div>
              </div>
            ))}
          </div>
        </Container>
      );
    }
    case 'testimonials': {
      const n = cols(bp, 2);
      return (
        <Container bp={bp} pad={s.padding} style={{ background: t.surface }}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 20, marginTop: 28 }}>
            {s.items?.map((it) => (
              <div key={it.title} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: t.radius, padding: 24 }}>
                <Quote size={24} color={accent} />
                <p style={{ fontSize: 17, lineHeight: 1.55, margin: '10px 0 14px' }}>“{it.text}”</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 99, background: `linear-gradient(135deg, ${accent}, ${t.accent2})` }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{it.title}</div>
                    <div style={{ display: 'flex', gap: 2, color: '#facc15' }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={12} fill="currentColor" />)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      );
    }
    case 'pricing': {
      const n = cols(bp, 3);
      return (
        <Container bp={bp} pad={s.padding}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 20, marginTop: 28, alignItems: 'stretch' }}>
            {s.items?.map((it) => (
              <div key={it.title} style={{
                borderRadius: t.radius, padding: 26, border: it.highlight ? `2px solid ${accent}` : `1px solid ${t.border}`,
                background: it.highlight ? `linear-gradient(180deg, ${accent}22, ${t.surface})` : t.surface, position: 'relative',
              }}>
                {it.highlight && <span style={{ position: 'absolute', top: -12, right: 18, background: accent, color: t.accent === '#a3e635' ? '#000' : '#fff', fontSize: 12, fontWeight: 800, padding: '3px 10px', borderRadius: 99 }}>Popular</span>}
                <div style={{ fontWeight: 700, color: t.muted }}>{it.title}</div>
                <div style={{ fontSize: 40, fontWeight: 850 as unknown as number, marginTop: 6 }}>{it.meta}<span style={{ fontSize: 15, color: t.muted, fontWeight: 500 }}>/mo</span></div>
                <div style={{ color: t.muted, fontSize: 15, margin: '8px 0 18px' }}>{it.text}</div>
                <Btn t={tc} primary={Boolean(it.highlight)} small>Choose {it.title}</Btn>
              </div>
            ))}
          </div>
        </Container>
      );
    }
    case 'faq':
      return (
        <Container bp={bp} pad={s.padding}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ maxWidth: 760, margin: '28px auto 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {s.items?.map((it, idx) => (
              <div key={it.title} style={{ border: `1px solid ${t.border}`, borderRadius: t.radius, background: t.surface }}>
                <button data-interactive onClick={(e) => { e.stopPropagation(); setOpenFaq(openFaq === idx ? null : idx); }} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent', border: 0, color: t.text, padding: '16px 18px', fontWeight: 700, fontSize: 16, textAlign: 'left', fontFamily: 'inherit' }}>
                  {it.title}
                  <ChevronDown size={18} style={{ transform: openFaq === idx ? 'rotate(180deg)' : undefined, transition: 'transform .2s' }} />
                </button>
                {openFaq === idx && <div style={{ padding: '0 18px 16px', color: t.muted, fontSize: 15 }}>{it.text}</div>}
              </div>
            ))}
          </div>
        </Container>
      );
    case 'cta':
      return (
        <Container bp={bp} pad={s.padding}>
          <div style={{ borderRadius: t.radius + 8, padding: bp === 'mobile' ? 28 : 48, textAlign: 'center', background: `linear-gradient(120deg, ${accent}, ${t.accent2})`, color: '#fff' }}>
            <div style={{ fontSize: bp === 'mobile' ? 26 : 36, fontWeight: 850 as unknown as number }}>{s.title}</div>
            <div style={{ opacity: 0.9, marginTop: 8, fontSize: 17 }}>{s.subtitle}</div>
            {s.cta && <span style={{ display: 'inline-block', marginTop: 22, background: '#fff', color: '#0f172a', padding: '12px 24px', borderRadius: t.radius, fontWeight: 800 }}>{s.cta}</span>}
          </div>
        </Container>
      );
    case 'gallery': {
      const n = bp === 'mobile' ? 2 : 4;
      return (
        <Container bp={bp} pad={s.padding}>
          <H2 t={t} bp={bp} align={align}>{s.title}</H2>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 12, marginTop: 24 }}>
            {s.items?.map((it, i) => (
              <div key={it.title + i} style={{ aspectRatio: '1', borderRadius: t.radius, background: `linear-gradient(${45 + i * 40}deg, ${accent}66, ${t.accent2}44)` }} />
            ))}
          </div>
        </Container>
      );
    }
    case 'footer':
      return (
        <div style={{ borderTop: `1px solid ${t.border}`, padding: bp === 'mobile' ? '28px 20px' : `${s.padding ?? 36}px 64px`, display: 'flex', flexDirection: bp === 'mobile' ? 'column' : 'row', gap: 16, justifyContent: 'space-between', alignItems: bp === 'mobile' ? 'flex-start' : 'center', background: t.surface }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>{s.title}</div>
            <div style={{ color: t.muted, fontSize: 14, marginTop: 4 }}>{s.subtitle}</div>
          </div>
          <div style={{ display: 'flex', gap: 20, color: t.muted, fontSize: 14, fontWeight: 600 }}>
            {s.items?.map((i) => <span key={i.title}>{i.title}</span>)}
          </div>
        </div>
      );
  }
}

/** A fixed-size window onto a virtual viewport. Uses CSS zoom so scrolling still works. */
export function SiteViewport({ width, height, virtualWidth, children, className = '', scrollRef, style }: {
  width: number; height: number; virtualWidth: number; children: ReactNode; className?: string;
  scrollRef?: React.Ref<HTMLDivElement>; style?: CSSProperties;
}) {
  const zoom = width / virtualWidth;
  return (
    <div ref={scrollRef} className={`overflow-y-auto overflow-x-hidden scroll-thin ${className}`} style={{ width, height, ...style }}>
      <div style={{ width: virtualWidth, zoom, minHeight: height / zoom }}>{children}</div>
    </div>
  );
}
