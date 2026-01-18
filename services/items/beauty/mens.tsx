
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const mensItems: MockupItem[] = [
  {
    id: 'beard_oil',
    label: 'Beard Oil',
    description: 'Dropper bottle for beard.',
    formatSpec: 'dark amber glass dropper bottle for beard oil',
    subjectNoun: 'beard oil',
    icon: <Icons.Serum />,
    category: 'Mens Care'
  },
  {
    id: 'shaving_cream',
    label: 'Shave Cream',
    description: 'Can of shaving foam.',
    formatSpec: 'aerosol can of shaving cream',
    subjectNoun: 'shaving cream',
    icon: <Icons.SprayCan />,
    category: 'Mens Care'
  },
  {
    id: 'safety_razor',
    label: 'Safety Razor',
    description: 'Metal safety razor.',
    formatSpec: 'classic chrome safety razor',
    subjectNoun: 'razor',
    icon: <Icons.Razor />,
    category: 'Mens Care'
  },
  {
    id: 'aftershave',
    label: 'Aftershave',
    description: 'Glass splash bottle.',
    formatSpec: 'glass bottle of aftershave splash',
    subjectNoun: 'aftershave',
    icon: <Icons.Serum />,
    category: 'Mens Care'
  }
];
