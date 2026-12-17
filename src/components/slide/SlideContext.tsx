import { createContext, useContext } from 'react';

export interface SlideContextValue {
  /** True when rendered as a thumbnail (overview / presenter preview). */
  preview: boolean;
  /** Opens the Demo Lab overlay on a specific tab. */
  openLab: (tab: LabTab) => void;
}

export type LabTab = 'builder' | 'prompt' | 'editor' | 'challenges';

export const SlideContext = createContext<SlideContextValue>({ preview: false, openLab: () => {} });

export const useSlideContext = () => useContext(SlideContext);
export const usePreview = () => useContext(SlideContext).preview;
