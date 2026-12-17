import { Overlay } from './Overlay';

const groups: [string, [string, string][]][] = [
  ['Navigation', [
    ['→  /  Space  /  PageDown', 'Next animation step (then next slide)'],
    ['←  /  PageUp', 'Previous step (reverses animations)'],
    ['Home', 'First slide'],
    ['End', 'Last slide'],
    ['Click empty slide area', 'Next step'],
  ]],
  ['Presentation', [
    ['F', 'Toggle fullscreen'],
    ['O', 'Slide overview'],
    ['P', 'Presenter mode'],
    ['N', 'Toggle speaker notes'],
    ['R', 'Replay current slide'],
    ['Shift + R', 'Restart presentation (slide 1 + timer)'],
    ['B  /  .', 'Black screen'],
    ['Q', 'Reveal audience question'],
    ['T', 'Pause / resume timer'],
  ]],
  ['Demos & extras', [
    ['L', 'Demo Lab (builder, prompt-to-website, code editor)'],
    ['C', 'Audience challenges'],
    ['M', 'Toggle sound effects'],
    ['H  /  ?', 'This help'],
    ['Esc', 'Close overlay / leave input field'],
  ]],
];

export function ShortcutHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Overlay open={open} onClose={onClose} title="Keyboard shortcuts">
      <div className="grid gap-8 p-6 md:grid-cols-3">
        {groups.map(([name, rows]) => (
          <div key={name}>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{name}</div>
            <div className="space-y-2.5">
              {rows.map(([k, d]) => (
                <div key={k} className="flex flex-col gap-1">
                  <kbd className="code-font w-fit rounded-md border border-slate-600 bg-slate-800 px-2 py-0.5 text-[13px] text-white">{k}</kbd>
                  <span className="text-sm text-slate-400">{d}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="border-t border-slate-800 px-6 py-4 text-sm text-slate-500">
        Shortcuts are paused while you type in a demo input. Press Esc to leave the input. All demos are local simulations — no internet or API keys required.
      </p>
    </Overlay>
  );
}
