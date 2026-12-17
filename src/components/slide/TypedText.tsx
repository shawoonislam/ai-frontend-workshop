import { useTypewriter } from '../../hooks/useTypewriter';

export function TypedText({ text, active, cps = 45, className = '', caret = true }: {
  text: string; active: boolean; cps?: number; className?: string; caret?: boolean;
}) {
  const { visible, done } = useTypewriter(text, active, cps);
  return <span className={`${className} ${caret && active && !done ? 'caret' : ''}`}>{visible}</span>;
}
