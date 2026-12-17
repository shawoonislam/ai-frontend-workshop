import { usePresentation } from '../hooks/usePresentation';
import { useTimer } from '../hooks/useTimer';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { PresenterView } from '../components/presentation/PresenterMode';

/** Separate presenter window. Navigation is synced with the audience window via BroadcastChannel. */
export default function PresenterWindow() {
  const api = usePresentation();
  const timer = useTimer();
  useKeyboardNavigation({ next: api.next, prev: api.prev, first: api.first, last: api.last, replay: api.replay, timer: timer.toggle });
  return (
    <div className="h-full overflow-auto">
      <PresenterView api={api} timer={timer} standalone />
    </div>
  );
}
