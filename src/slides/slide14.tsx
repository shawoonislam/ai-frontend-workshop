import { SlideFrame } from '../components/slide/SlideFrame';
import { Zoomed } from '../components/slide/Zoomed';
import { PromptToWebsite } from '../components/ai-simulation/PromptToWebsite';
import type { SlideProps } from './types';

export default function Slide14({ step, meta }: SlideProps) {
  return (
    <SlideFrame meta={meta} step={step} compact hook="Type an idea → pick a style → Generate. Try every category!">
      <div data-step={1} data-anim="scale" className="h-full">
        <Zoomed zoom={1.35} width={1760} height={760}>
          <PromptToWebsite initialCategory="agency" />
        </Zoomed>
      </div>
    </SlideFrame>
  );
}
