import { useEffect, useMemo, useState } from 'react';
import { Columns3, Grid3x3, Smartphone, SquareCode } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { DeviceSwitcher } from '../components/builder/DevicePreview';
import { DeviceMockup } from '../components/visuals/DeviceMockup';
import { DEVICE_WIDTH, MiniSite, SiteViewport, type Device } from '../components/visuals/MiniSite';
import { cloneTemplate } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const SIZES: Record<Device, { w: number; h: number; note: string }> = {
  desktop: { w: 840, h: 470, note: '1280px · 3 columns, full navigation' },
  tablet: { w: 370, h: 500, note: '820px · 2 columns, tighter spacing' },
  mobile: { w: 250, h: 500, note: '390px · 1 column, ☰ menu (tap it!)' },
};

const CONCEPTS = [
  { icon: Columns3, title: 'Responsive layouts', text: 'The layout adapts to the screen instead of a fixed width.' },
  { icon: Grid3x3, title: 'Flexible grids', text: 'Columns shrink, grow and wrap: 3 → 2 → 1.' },
  { icon: SquareCode, title: 'Media queries', text: '@media (max-width: 640px) { … }' },
  { icon: Smartphone, title: 'Mobile-first', text: 'Design the small screen first, then enhance.' },
];

export default function Slide08({ step, meta }: SlideProps) {
  const site = useMemo(() => cloneTemplate('restaurant'), []);
  const [manual, setManual] = useState<Device | null>(null);
  useEffect(() => setManual(null), [step]);
  const device: Device = manual ?? (step >= 3 ? 'mobile' : step === 2 ? 'tablet' : 'desktop');
  const s = SIZES[device];
  return (
    <SlideFrame meta={meta} step={step} hook="One website, every screen. The same code re-arranges itself." bn="মোবাইল, ট্যাবলেট, ডেস্কটপ — সব স্ক্রিনে সুন্দর।">
      <div className="grid h-full grid-cols-[1fr_600px] gap-10">
        <div data-step={1} data-anim="scale" className="flex flex-col items-center gap-4">
          <div className="flex w-full items-center justify-between">
            <DeviceSwitcher device={device} onChange={setManual} size="lg" />
            <span className="code-font text-[20px] text-cyan-300">{s.note}</span>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <DeviceMockup device={device} screenWidth={s.w} screenHeight={s.h}>
              <SiteViewport width={s.w} height={s.h} virtualWidth={DEVICE_WIDTH[device]}>
                <MiniSite site={site} width={DEVICE_WIDTH[device]} />
              </SiteViewport>
            </DeviceMockup>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4">
          {CONCEPTS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} data-step={4} data-delay={i * 0.05} data-anim="right" className="card flex items-start gap-4 p-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300"><Icon size={30} /></span>
              <div>
                <div className="text-[26px] font-bold text-white">{title}</div>
                <div className={`text-[20px] leading-snug text-slate-300 ${i === 2 ? 'code-font text-emerald-300' : ''}`}>{text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
