import React from 'react';
import { IllusionCategory } from '../store/GameContext';
import ControlExperiment from '../illusions/ControlExperiment';
import MullerLyerIllusion from '../illusions/MullerLyerIllusion';
import ColorContrastIllusion from '../illusions/ColorContrastIllusion';
import SteppingFeetIllusion from '../illusions/SteppingFeetIllusion';
import KanizsaTriangleIllusion from '../illusions/KanizsaTriangleIllusion';
import PonzoIllusion from '../illusions/PonzoIllusion';
import EbbinghausIllusion from '../illusions/EbbinghausIllusion';
import ZollnerIllusion from '../illusions/ZollnerIllusion';
import HermannGridIllusion from '../illusions/HermannGridIllusion';

export interface IllusionProps {
  onComplete: (errorPercentage: number) => void;
  isRevealed: boolean;
}

export interface IllusionData {
  id: string;
  category: IllusionCategory;
  title: string;
  description: string;
  explanation: string;
  component: React.ComponentType<IllusionProps>;
}

export const illusions: IllusionData[] = [
  {
    id: 'control',
    category: 'control',
    title: 'Calibration Test',
    description: 'Adjust the purple line until it appears exactly the same length as the white line.',
    explanation: 'This was a control test to establish your baseline accuracy without any distracting context.',
    component: ControlExperiment
  },
  {
    id: 'muller-lyer',
    category: 'size',
    title: 'Müller-Lyer Illusion',
    description: 'Adjust the purple line until it appears exactly the same length as the white line.',
    explanation: 'Your brain uses the inward and outward pointing arrows as depth cues, tricking you into perceiving the lines as different lengths.',
    component: MullerLyerIllusion
  },
  {
    id: 'color-contrast',
    category: 'color',
    title: 'Simultaneous Contrast',
    description: 'Look at the two inner squares. Which one is darker?',
    explanation: 'Both squares are the exact same color. Your brain judges color based on surrounding context, making the square on the light background appear darker.',
    component: ColorContrastIllusion
  },
  {
    id: 'stepping-feet',
    category: 'motion',
    title: 'Stepping Feet Illusion',
    description: 'Watch the two blocks move across the screen.',
    explanation: 'The blocks move at a constant speed. The illusion of "stepping" occurs because your brain processes high-contrast edges faster than low-contrast edges.',
    component: SteppingFeetIllusion
  },
  {
    id: 'kanizsa-triangle',
    category: 'shape',
    title: 'Kanizsa Triangle',
    description: 'Look at the shapes below. Do you see a white triangle?',
    explanation: 'There is no triangle. Your brain automatically fills in missing information to perceive complete, familiar shapes (a phenomenon called reification).',
    component: KanizsaTriangleIllusion
  },
  {
    id: 'ponzo',
    category: 'perspective',
    title: 'Ponzo Illusion',
    description: 'Adjust the top purple line to match the length of the bottom black line.',
    explanation: 'The converging lines create a sense of depth. Your brain assumes the top line is further away, so it scales it up, making it look larger than it is.',
    component: PonzoIllusion
  },
  {
    id: 'ebbinghaus',
    category: 'size',
    title: 'Ebbinghaus Illusion',
    description: 'Adjust the right purple circle until it is exactly the same size as the left purple circle.',
    explanation: 'Your brain uses surrounding objects to judge size. The circle surrounded by smaller dots appears much larger than the one surrounded by large dots.',
    component: EbbinghausIllusion
  },
  {
    id: 'zollner',
    category: 'perspective',
    title: 'Zöllner Illusion',
    description: 'Adjust the slider until the long vertical lines appear perfectly parallel to each other.',
    explanation: 'The short diagonal lines create a false sense of depth and perspective, causing your brain to perceive the parallel vertical lines as converging or diverging.',
    component: ZollnerIllusion
  },
  {
    id: 'hermann-grid',
    category: 'color',
    title: 'Hermann Grid',
    description: 'Look at the white intersections between the black squares.',
    explanation: 'There are no gray dots. Your peripheral vision creates false shadows at the intersections due to lateral inhibition in your retina.',
    component: HermannGridIllusion
  }
];
