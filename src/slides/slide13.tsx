import { Code2, Eye, Image, ScanLine, Shapes, TriangleAlert } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { CodeWindow } from '../components/visuals/CodeWindow';
import type { SlideProps } from './types';

const W = 760;
const H = 500;
const BOXES = [
  { label: 'Navbar', x: 0, y: 0, w: 760, h: 56, color: '#3b82f6' },
  { label: 'Hero', x: 0, y: 58, w: 760, h: 226, color: '#8b5cf6' },
  { label: 'Buttons', x: 30, y: 200, w: 290, h: 54, color: '#f472b6', below: true },
  { label: 'Cards', x: 20, y: 294, w: 720, h: 136, color: '#22d3ee' },
  { label: 'Footer', x: 0, y: 440, w: 760, h: 60, color: '#34d399' },
];

/** A fixed-layout design. `rebuilt` renders the reconstructed version with small, honest differences. */
function MockDesign({ rebuilt }: { rebuilt?: boolean }) {
  const font = rebuilt ? 'Inter, sans-serif' : 'Georgia, serif';
  return (
    <div className="relative overflow-hidden bg-[#fffaf3] text-[#2b2118]" style={{ width: W, height: H, fontFamily: font }}>
      <div className="absolute inset-x-0 top-0 flex h-[56px] items-center justify-between border-b border-[#eadfce] px-6">
        <b className="text-[22px]">Lumen<span className="text-[#e07a3f]">.</span></b>
        <div className="flex items-center gap-6 text-[15px] text-[#6b5b4b]"><span>Shop</span><span>Journal</span><span>About</span><span className="rounded-full bg-[#2b2118] px-4 py-1.5 text-white">Cart</span></div>
      </div>
      <div className="absolute left-[30px] top-[86px] w-[400px]">
        <div className="text-[38px] font-bold leading-[1.1]">Handmade lamps for calm evenings</div>
        <div className="mt-2 text-[15px] text-[#6b5b4b]">Warm light, natural materials, made to order.</div>
      </div>
      <div className="absolute left-[30px] top-[206px] flex gap-3">
        <span className="rounded-full bg-[#e07a3f] px-6 py-3 text-[16px] font-bold text-white">Shop lamps</span>
        <span className="rounded-full border-2 border-[#2b2118] px-6 py-2.5 text-[16px] font-bold">Our story</span>
      </div>
      <div className="absolute right-[40px] top-[76px] h-[196px] w-[260px] rounded-[30px] bg-gradient-to-br from-[#f6c896] to-[#e07a3f]">
        <div className="absolute left-1/2 top-[30px] h-[70px] w-[110px] -translate-x-1/2 rounded-t-full bg-[#fff1dc]" />
        <div className="absolute left-1/2 top-[100px] h-[60px] w-[8px] -translate-x-1/2 bg-[#2b2118]" />
      </div>
      <div className="absolute left-[20px] right-[20px] top-[300px] grid grid-cols-3 gap-4">
        {['Dune Lamp', 'Moon Pendant', 'Reed Light'].map((n, i) => (
          <div key={n} className="h-[124px] rounded-2xl border border-[#eadfce] bg-white p-3">
            <div className="h-[60px] rounded-xl" style={{ background: ['#f6c896', '#d8c3a5', '#e9b384'][i] }} />
            <div className="mt-2 flex justify-between text-[15px] font-bold"><span>{n}</span><span className="text-[#e07a3f]">${[89, 120, 74][i]}</span></div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[60px] items-center justify-between bg-[#2b2118] px-6 text-[14px] text-[#d8c3a5]">
        <span>© Lumen Studio</span><span>Instagram · Newsletter</span>
      </div>
    </div>
  );
}

const CODE = `export default function Home() {
  return (
    <>
      <Navbar logo="Lumen." links={["Shop", "Journal", "About"]} />
      <Hero
        title="Handmade lamps for calm evenings"
        primary="Shop lamps"
        secondary="Our story"
      />
      <ProductGrid items={lamps} columns={3} />
      <Footer />
    </>
  );
}`;

const STAGES = [
  { icon: Image, label: 'Screenshot' },
  { icon: ScanLine, label: 'AI analysis' },
  { icon: Shapes, label: 'Components' },
  { icon: Code2, label: 'Code' },
  { icon: Eye, label: 'Preview' },
];

export default function Slide13({ step, meta }: SlideProps) {
  return (
    <SlideFrame meta={meta} step={step} hook="A design or screenshot can guide the build. AI helps you see its structure.">
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center justify-center gap-3">
          {STAGES.map(({ icon: Icon, label }, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 rounded-full border-2 px-5 py-2 text-[20px] font-bold transition-all duration-500 ${step >= i + 1 ? 'border-cyan-400 bg-cyan-400/15 text-white' : 'border-slate-700 text-slate-500'}`}>
                <Icon size={20} /> {label}
              </div>
              {i < STAGES.length - 1 && <span className={`text-[24px] ${step >= i + 2 ? 'text-cyan-300' : 'text-slate-700'}`}>→</span>}
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-10">
          <div data-step={1} data-anim="left" className="flex flex-col items-center">
            <div className="mb-2 self-start text-[17px] font-semibold text-slate-400">screenshot.png</div>
            <div className="relative overflow-hidden rounded-xl border border-slate-600 shadow-2xl" style={{ zoom: 1.08 }}>
              <div style={{ filter: 'saturate(.95) contrast(.97)' }}><MockDesign /></div>
              <div data-step={2} data-hide-step={3} data-anim="fade" className="absolute inset-0 bg-cyan-400/5"><div className="scan-line" /></div>
              {BOXES.map((b) => (
                <div key={b.label} data-step={3} data-anim="scale" className="absolute rounded-md border-[3px]" style={{ left: b.x + 2, top: b.y + 2, width: b.w - 4, height: b.h - 4, borderColor: b.color, background: `${b.color}14` }}>
                  <span className={`absolute left-[-2px] px-2 py-0.5 text-[13px] font-bold text-white ${b.below ? 'top-full rounded-b-md' : '-top-[2px] rounded-br-md'}`} style={{ background: b.color, fontFamily: 'Inter' }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-0">
            <div data-step={4} data-hide-step={5} data-anim="right" className="absolute inset-0">
              <CodeWindow code={CODE} lang="tsx" filename="Home.tsx" typing={step >= 4} cps={180} fontSize={19} className="h-full" />
            </div>
            <div data-step={5} data-anim="scale" className="absolute inset-0 flex flex-col gap-3">
              <BrowserWindow url="localhost:5173 — rebuilt" className="w-fit">
                <div style={{ zoom: 0.92 }}><MockDesign rebuilt /></div>
              </BrowserWindow>
              <div className="flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-[18px] text-amber-200">
                <TriangleAlert size={18} /> A close starting point — fonts, spacing and details still need human review. Pixel-perfect results are not guaranteed.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
