import { SlideFrame } from '../components/slide/SlideFrame';
import { Zoomed } from '../components/slide/Zoomed';
import { CodeEditor } from '../components/ai-simulation/CodeEditor';
import type { SlideProps } from './types';

export default function Slide15({ step, meta }: SlideProps) {
  return (
    <SlideFrame meta={meta} step={step} compact hook="Ask in plain English. Review what comes back.">
      <Zoomed zoom={1.3} width={1760} height={760}>
        <CodeEditor stage={Math.min(step, 4)} big />
      </Zoomed>
    </SlideFrame>
  );
}
