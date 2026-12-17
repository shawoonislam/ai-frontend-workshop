import { Blocks, Code2, Trophy, Wand2 } from 'lucide-react';
import { Overlay } from '../presentation/Overlay';
import { WebsiteBuilder } from '../builder/WebsiteBuilder';
import { PromptToWebsite } from '../ai-simulation/PromptToWebsite';
import { CodeEditor } from '../ai-simulation/CodeEditor';
import { ChallengeViewer } from '../challenges/ChallengeViewer';
import type { LabTab } from '../slide/SlideContext';

const TABS: [LabTab, string, typeof Blocks][] = [
  ['builder', 'Website Builder', Blocks],
  ['prompt', 'Prompt → Website', Wand2],
  ['editor', 'Code Editor', Code2],
  ['challenges', 'Audience Challenges', Trophy],
];

export function LabsOverlay({ open, tab, onTab, onClose }: { open: boolean; tab: LabTab; onTab: (t: LabTab) => void; onClose: () => void }) {
  return (
    <Overlay
      open={open}
      onClose={onClose}
      wide
      title={
        <div className="flex items-center gap-2">
          <span className="mr-2">Demo Lab</span>
          {TABS.map(([id, label, Icon]) => (
            <button key={id} type="button" onClick={() => onTab(id)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${tab === id ? 'bg-blue-500 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="h-full p-4">
        {tab === 'builder' && <WebsiteBuilder />}
        {tab === 'prompt' && <PromptToWebsite />}
        {tab === 'editor' && <CodeEditor />}
        {tab === 'challenges' && <ChallengeViewer />}
      </div>
    </Overlay>
  );
}
