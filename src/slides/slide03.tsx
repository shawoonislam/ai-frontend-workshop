import { Bug, Code2, FileCode, Lightbulb, Palette, PenTool, Rocket } from 'lucide-react';
import { useState } from 'react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { WorkflowDiagram } from '../components/visuals/WorkflowDiagram';
import { CodeWindow } from '../components/visuals/CodeWindow';
import { BrowserWindow } from '../components/visuals/BrowserWindow';
import type { Lang } from '../utils/highlight';
import type { SlideProps } from './types';

const NODES = [
  { id: 'idea', label: 'Idea', icon: Lightbulb, color: '#facc15' },
  { id: 'design', label: 'Design', icon: PenTool, color: '#f472b6' },
  { id: 'html', label: 'HTML', icon: FileCode, color: '#fb923c' },
  { id: 'css', label: 'CSS', icon: Palette, color: '#38bdf8' },
  { id: 'js', label: 'JavaScript', icon: Code2, color: '#facc15' },
  { id: 'test', label: 'Testing', icon: Bug, color: '#a78bfa' },
  { id: 'deploy', label: 'Deployment', icon: Rocket, color: '#34d399' },
];

const CODE: { file: string; lang: Lang; code: string }[] = [
  { file: 'index.html', lang: 'html', code: `<section class="card">\n  <h1>Hello, Workshop!</h1>\n  <p>My first web page.</p>\n  <button id="like">Like 0</button>\n</section>` },
  { file: 'style.css', lang: 'css', code: `.card {\n  padding: 32px;\n  border-radius: 20px;\n  background: #111827;\n  color: white;\n}\nbutton {\n  background: #3b82f6;\n  border-radius: 12px;\n}` },
  { file: 'script.js', lang: 'js', code: `const btn = document.querySelector("#like");\nlet likes = 0;\n\nbtn.addEventListener("click", () => {\n  likes = likes + 1;\n  btn.textContent = "Like " + likes;\n});` },
];

const REACHED = [-1, 1, 2, 3, 4, 6, 6];

export default function Slide03({ step, meta }: SlideProps) {
  const [likes, setLikes] = useState(0);
  const layer = Math.min(Math.max(step - 2, -1), 2); // -1 design only, 0 html, 1 css, 2 js
  const styled = layer >= 1;
  const interactive = layer >= 2;
  return (
    <SlideFrame meta={meta} step={step} hook="Step by step, by hand: every line written, styled and tested manually.">
      <div className="flex h-full flex-col gap-6">
        <div data-step={1} data-anim="fade">
          <WorkflowDiagram nodes={NODES} reached={REACHED[Math.min(step, 6)]} active={REACHED[Math.min(step, 6)]} size={96} gap={52} />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-8">
          <div data-step={2} data-anim="left" className="min-h-0">
            {layer >= 0 && (
              <CodeWindow
                key={layer}
                code={CODE[layer].code}
                lang={CODE[layer].lang}
                typing={true}
                cps={45}
                fontSize={21}
                className="h-full"
                tabs={<div className="flex gap-1">{CODE.map((c, i) => <span key={c.file} className={`code-font rounded-md px-3 py-1 text-[15px] ${i === layer ? 'bg-[#0b1020] text-white' : i < layer ? 'text-slate-400' : 'text-slate-600'}`}>{c.file}</span>)}</div>}
              />
            )}
          </div>
          <div data-step={1} data-anim="right" className="relative min-h-0">
            <BrowserWindow url="file:///my-site/index.html" className="h-full" bodyClassName={layer >= 0 ? 'bg-white' : 'bg-[#0b1020]'}>
              {layer < 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-slate-500">
                  <PenTool size={40} className="text-pink-400" />
                  <div className="w-[60%] space-y-3 rounded-xl border-2 border-dashed border-slate-600 p-6">
                    <div className="h-6 w-2/3 rounded bg-slate-700" /><div className="h-4 w-1/2 rounded bg-slate-700" /><div className="h-10 w-28 rounded-lg border-2 border-slate-600" />
                  </div>
                  <div className="text-[19px]">Design sketch (wireframe)</div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center p-8" style={{ fontFamily: styled ? 'Inter, sans-serif' : '"Times New Roman", serif' }}>
                  <section style={styled ? { padding: 32, borderRadius: 20, background: '#111827', color: 'white', width: 420, boxShadow: '0 20px 50px -20px rgba(59,130,246,.6)', transition: 'all .6s' } : { color: 'black' }}>
                    <h1 style={{ margin: 0, fontSize: styled ? 38 : 32, fontWeight: styled ? 800 : 700 }}>Hello, Workshop!</h1>
                    <p style={{ fontSize: 20, opacity: styled ? 0.75 : 1 }}>My first web page.</p>
                    <button
                      data-interactive
                      type="button"
                      onClick={() => interactive && setLikes((l) => l + 1)}
                      style={styled ? { background: '#3b82f6', borderRadius: 12, padding: '10px 22px', color: 'white', fontWeight: 700, fontSize: 18, border: 0 } : { fontSize: 16 }}
                    >
                      Like {interactive ? likes : 0}
                    </button>
                    {!interactive && <div style={{ fontSize: 14, marginTop: 10, color: styled ? '#94a3b8' : '#666' }}>(button does nothing yet — no JavaScript)</div>}
                  </section>
                </div>
              )}
            </BrowserWindow>
            <div data-step={5} data-anim="pop" className="absolute -bottom-3 left-6 right-6 rounded-2xl border border-violet-400/40 bg-[#130f2a]/95 p-4 text-[20px] text-violet-100 shadow-2xl">
              <b className="text-white">Then:</b> test on browsers & devices, fix bugs, upload to a server. <span className="text-violet-300">Still valuable knowledge — AI now accelerates many of these steps.</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
