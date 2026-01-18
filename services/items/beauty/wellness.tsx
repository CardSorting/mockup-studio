
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const wellnessItems: MockupItem[] = [
  {
    id: 'shower_cap',
    label: 'Shower Cap',
    description: 'Plastic shower cap.',
    formatSpec: 'ruffled plastic shower cap',
    subjectNoun: 'shower cap',
    icon: <Icons.SheetMask />,
    category: 'Wellness'
  },
  {
    id: 'soap_dish',
    label: 'Soap Dish',
    description: 'Ceramic soap holder.',
    formatSpec: 'ceramic soap dish holder',
    subjectNoun: 'soap dish',
    icon: <Icons.SoapBar />,
    category: 'Wellness'
  },
  {
    id: 'pumice_stone',
    label: 'Pumice Stone',
    description: 'Volcanic foot stone.',
    formatSpec: 'porous oval pumice stone',
    subjectNoun: 'pumice stone',
    icon: <Icons.SoapBar />,
    category: 'Wellness'
  },
  {
    id: 'travel_bottles',
    label: 'Travel Set',
    description: 'Set of mini bottles.',
    formatSpec: 'clear pouch containing mini travel toiletry bottles',
    subjectNoun: 'travel bottles',
    icon: <Icons.Tube />,
    category: 'Wellness'
  },
  {
    id: 'hand_sanitizer',
    label: 'Hand Sanitizer',
    description: 'Small pocket bottle.',
    formatSpec: 'small pocket size hand sanitizer bottle',
    subjectNoun: 'hand sanitizer',
    icon: <Icons.Serum />,
    category: 'Wellness'
  },
  {
    id: 'toothpaste_tube',
    label: 'Toothpaste',
    description: 'Squeeze toothpaste tube.',
    formatSpec: 'plastic squeeze toothpaste tube',
    subjectNoun: 'toothpaste',
    icon: <Icons.Tube />,
    category: 'Wellness'
  },
  {
    id: 'toothbrush_bamboo',
    label: 'Bamboo Brush',
    description: 'Eco bamboo toothbrush.',
    formatSpec: 'wooden bamboo toothbrush',
    subjectNoun: 'toothbrush',
    icon: <Icons.Toothbrush />,
    category: 'Wellness'
  },
  {
    id: 'mouthwash',
    label: 'Mouthwash',
    description: 'Plastic mouthwash bottle.',
    formatSpec: 'plastic bottle of mouthwash',
    subjectNoun: 'mouthwash',
    icon: <Icons.Pump />,
    category: 'Wellness'
  },
  {
    id: 'floss_picks',
    label: 'Floss Picks',
    description: 'Bag of floss picks.',
    formatSpec: 'plastic bag of dental floss picks',
    subjectNoun: 'floss picks',
    icon: <Icons.SheetMask />,
    category: 'Wellness'
  },
  {
    id: 'essential_oil',
    label: 'Essential Oil',
    description: 'Small 10ml amber bottle.',
    formatSpec: 'small amber glass essential oil bottle',
    subjectNoun: 'essential oil',
    icon: <Icons.Serum />,
    category: 'Wellness'
  }
];
