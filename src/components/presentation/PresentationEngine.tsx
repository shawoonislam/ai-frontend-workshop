import { useCallback, useState } from 'react';
import { usePresentation } from '../../hooks/usePresentation';
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation';
import { useFullscreen } from '../../hooks/useFullscreen';
import { useTimer } from '../../hooks/useTimer';
import { isInteractiveTarget } from '../../utils/presentationHelpers';
import { sound } from '../../utils/sound';
import type { LabTab } from '../slide/SlideContext';
import { LabsOverlay } from '../labs/LabsOverlay';
import { SlideRenderer } from './SlideRenderer';
import { SlideControls } from './SlideControls';
import { ProgressBar } from './ProgressBar';
import { SlideOverview } from './SlideOverview';
import { PresenterView } from './PresenterMode';
import { SpeakerNotes } from './SpeakerNotes';
import { ShortcutHelp } from './ShortcutHelp';
import { QuestionOverlay } from './QuestionOverlay';

type Panel = 'none' | 'overview' | 'presenter' | 'help' | 'question' | 'labs';

export function PresentationEngine() {
  const api = usePresentation();
  const timer = useTimer();
  const fs = useFullscreen();
  const [panel, setPanel] = useState<Panel>('none');
  const [notes, setNotes] = useState(false);
  const [black, setBlack] = useState(false);
  const [soundOn, setSoundOn] = useState(sound.enabled);
  const [labTab, setLabTab] = useState<LabTab>('builder');

  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? 'none' : p));
  const openLab = useCallback((tab: LabTab) => { setLabTab(tab); setPanel('labs'); }, []);

  const openPresenterWindow = useCallback(() => {
    const url = `${window.location.pathname}?presenter=1${window.location.hash}`;
    const w = window.open(url, 'ai-workshop-presenter', 'width=1400,height=860');
    if (w) setPanel('none');
    // If the popup is blocked, the in-window presenter overlay stays open as a fallback.
  }, []);

  const restart = useCallback(() => { api.first(); timer.reset(); setPanel('none'); setBlack(false); }, [api, timer]);

  const overlayOpen = panel !== 'none';
  const cmd = {
    next: () => { if (black) { setBlack(false); return; } api.next(); },
    prev: () => { if (black) { setBlack(false); return; } api.prev(); },
    overview: () => toggle('overview'),
    presenter: () => toggle('presenter'),
    notes: () => setNotes((n) => !n),
    replay: () => { api.replay(); setPanel('none'); },
    restart,
    fullscreen: () => fs.toggle(),
    help: () => toggle('help'),
    question: () => toggle('question'),
    sound: () => { sound.setEnabled(!sound.enabled); setSoundOn(sound.enabled); sound.play('click'); },
    labs: () => toggle('labs'),
    challenges: () => { if (panel === 'labs' && labTab === 'challenges') setPanel('none'); else openLab('challenges'); },
    timer: timer.toggle,
  };

  useKeyboardNavigation({
    ...cmd,
    // While an overlay (other than presenter) is open, arrows should not move slides behind it.
    next: () => { if (overlayOpen && panel !== 'presenter') return; cmd.next(); },
    prev: () => { if (overlayOpen && panel !== 'presenter') return; cmd.prev(); },
    first: () => { if (!overlayOpen) api.first(); },
    last: () => { if (!overlayOpen) api.last(); },
    black: () => setBlack((b) => !b),
    escape: () => { if (black) setBlack(false); else if (panel !== 'none') setPanel('none'); else if (notes) setNotes(false); },
  });

  const onStageClick = (e: React.MouseEvent) => {
    if (isInteractiveTarget(e.target)) return;
    if (window.getSelection()?.toString()) return;
    cmd.next();
  };

  return (
    <div className="relative h-full w-full select-none bg-black">
      <ProgressBar slide={api.state.slide} step={api.state.step} />
      <SlideRenderer slide={api.state.slide} step={api.state.step} nonce={api.state.nonce} openLab={openLab} onStageClick={onStageClick} />
      <SpeakerNotes open={notes} slide={api.state.slide} step={api.state.step} />
      <SlideControls
        slide={api.state.slide} step={api.state.step} cmd={cmd} elapsed={timer.elapsed} running={timer.running}
        soundOn={soundOn} notesOpen={notes} isFullscreen={fs.isFullscreen}
      />

      <SlideOverview open={panel === 'overview'} onClose={() => setPanel('none')} current={api.state.slide} onSelect={(i) => api.goto(i)} />
      <ShortcutHelp open={panel === 'help'} onClose={() => setPanel('none')} />
      <QuestionOverlay open={panel === 'question'} slide={api.state.slide} onClose={() => setPanel('none')} />
      <LabsOverlay open={panel === 'labs'} tab={labTab} onTab={setLabTab} onClose={() => setPanel('none')} />
      {panel === 'presenter' && (
        <div className="fixed inset-0 z-50">
          <PresenterView api={api} timer={timer} onClose={() => setPanel('none')} onOpenWindow={openPresenterWindow} />
        </div>
      )}
      {black && (
        <button type="button" aria-label="Black screen — click or press B to return" className="fixed inset-0 z-[60] cursor-none bg-black" onClick={() => setBlack(false)} data-interactive />
      )}
    </div>
  );
}
