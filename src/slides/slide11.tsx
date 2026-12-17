import { useMemo } from 'react';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { ComparisonView } from '../components/visuals/ComparisonView';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import { MiniSite, SiteViewport } from '../components/visuals/MiniSite';
import { useTypewriter } from '../hooks/useTypewriter';
import { cloneTemplate } from '../data/websiteTemplates';
import type { SlideProps } from './types';

const WEAK = 'Make me a website.';
const STRONG = 'Create a modern responsive landing page for a premium fitness brand. Include a navigation bar, hero section, pricing cards, testimonials, and footer. Use a dark theme, clean typography, and mobile-first responsive design.';
const KEYWORDS = ['modern responsive landing page', 'premium fitness brand', 'navigation bar', 'hero section', 'pricing cards', 'testimonials', 'footer', 'dark theme', 'clean typography', 'mobile-first responsive design'];

function Highlighted({ text }: { text: string }) {
  const re = new RegExp(`(${KEYWORDS.map((k) => k.replace(/[-]/g, '\\-')).join('|')})`, 'g');
  return <>{text.split(re).map((part, i) => KEYWORDS.includes(part) ? <mark key={i} className="rounded bg-cyan-400/20 px-1 text-cyan-200">{part}</mark> : <span key={i}>{part}</span>)}</>;
}

export default function Slide11({ step, meta }: SlideProps) {
  const site = useMemo(() => cloneTemplate('fitness'), []);
  const weak = useTypewriter(WEAK, step >= 1, 20);
  const strong = useTypewriter(STRONG, step >= 3, 110);
  return (
    <SlideFrame meta={meta} step={step} hook="The output is only as clear as the instructions." bn="যত পরিষ্কার নির্দেশনা, তত ভালো ফলাফল।">
      <div className="flex h-full flex-col gap-5">
        <div className="min-h-0 flex-1">
          <ComparisonView
            leftStep={1}
            rightStep={3}
            vsStep={3}
            left={
              <div className="flex h-full flex-col gap-4">
                <div className="rounded-2xl border-2 border-red-400/40 bg-red-500/5 p-5">
                  <div className="mb-2 flex items-center gap-2 text-[17px] font-bold uppercase tracking-[0.2em] text-red-300"><ThumbsDown size={18} /> Weak prompt</div>
                  <div className="code-font min-h-[120px] text-[30px] text-white">{weak.visible}{step >= 1 && !weak.done && <span className="caret" />}</div>
                </div>
                <div data-step={2} data-anim="up" className="min-h-0 flex-1">
                  <BrowserWindow url="my-website.com" className="h-full" bodyClassName="bg-[#e5e7eb]">
                    <div className="flex h-full flex-col gap-4 p-7 text-slate-500">
                      <div className="flex justify-between"><div className="h-5 w-24 rounded bg-slate-400" /><div className="flex gap-3">{[0, 1, 2].map((i) => <div key={i} className="h-4 w-14 rounded bg-slate-300" />)}</div></div>
                      <div className="mt-4 text-[34px] font-bold text-slate-600">Welcome to my website</div>
                      <div className="text-[18px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
                      <div className="w-fit rounded bg-slate-400 px-6 py-2 text-[17px] text-white">Click here</div>
                      <div className="mt-auto rounded-lg bg-white/60 p-3 text-[18px] text-red-500">Who is it for? What style? Which sections? — AI had to guess.</div>
                    </div>
                  </BrowserWindow>
                </div>
              </div>
            }
            right={
              <div className="flex h-full flex-col gap-4">
                <div className="rounded-2xl border-2 border-emerald-400/40 bg-emerald-500/5 p-5">
                  <div className="mb-2 flex items-center gap-2 text-[17px] font-bold uppercase tracking-[0.2em] text-emerald-300"><ThumbsUp size={18} /> Strong prompt</div>
                  <div className="code-font min-h-[120px] text-[18.5px] leading-snug text-white">
                    {strong.done ? <Highlighted text={STRONG} /> : <>{strong.visible}{step >= 3 && <span className="caret" />}</>}
                  </div>
                </div>
                <div data-step={4} data-anim="up" className="min-h-0 flex-1">
                  <BrowserWindow url="ironpulse.fit" className="h-full">
                    <SiteViewport width={820} height={400} virtualWidth={1280}>
                      <MiniSite site={site} width={1280} />
                    </SiteViewport>
                  </BrowserWindow>
                </div>
              </div>
            }
          />
        </div>
        <div data-step={5} data-anim="up" className="flex items-center gap-3">
          <span className="text-[20px] font-bold text-slate-300">What the strong prompt specified:</span>
          {['Audience & brand', 'Required sections', 'Theme & typography', 'Responsive behaviour'].map((c) => <span key={c} className="chip text-[19px] text-cyan-200">{c}</span>)}
        </div>
      </div>
    </SlideFrame>
  );
}
