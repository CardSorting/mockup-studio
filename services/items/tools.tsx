import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const toolItems: MockupItem[] = [
  {
    id: 'hammer',
    label: 'Claw Hammer',
    description: 'Steel claw hammer with grip.',
    formatSpec: 'heavy duty steel claw hammer with rubber grip',
    subjectNoun: 'hammer',
    icon: <Icons.Hammer />,
    category: 'Tools'
  },
  {
    id: 'tape_measure',
    label: 'Tape Measure',
    description: 'Retractable tape measure.',
    formatSpec: 'yellow retractable tape measure casing',
    subjectNoun: 'tape measure',
    icon: <Icons.TapeMeasure />,
    category: 'Tools'
  },
  {
    id: 'power_drill',
    label: 'Power Drill',
    description: 'Cordless power drill driver.',
    formatSpec: 'cordless power drill driver',
    subjectNoun: 'power drill',
    icon: <Icons.Drill />,
    category: 'Tools'
  },
  {
    id: 'paint_bucket',
    label: 'Paint Bucket',
    description: '1-gallon paint bucket.',
    formatSpec: 'white plastic 1-gallon paint bucket container',
    subjectNoun: 'paint bucket',
    icon: <Icons.PaintBucket />,
    category: 'Tools'
  },
  {
    id: 'paint_brush',
    label: 'Paint Brush',
    description: 'Wide flat paint brush.',
    formatSpec: 'wide flat paint brush with wooden handle',
    subjectNoun: 'paint brush',
    icon: <Icons.PaintBrush />,
    category: 'Tools'
  },
  {
    id: 'wrench',
    label: 'Wrench',
    description: 'Adjustable metal wrench.',
    formatSpec: 'adjustable metal crescent wrench',
    subjectNoun: 'wrench',
    icon: <Icons.Wrench />,
    category: 'Tools'
  },
  {
    id: 'hard_hat',
    label: 'Hard Hat',
    description: 'Construction safety helmet.',
    formatSpec: 'yellow construction safety hard hat helmet',
    subjectNoun: 'hard hat',
    icon: <Icons.HardHat />,
    category: 'Tools'
  },
  {
    id: 'toolbox',
    label: 'Tool Box',
    description: 'Metal latch tool box.',
    formatSpec: 'red metal tool box with latch',
    subjectNoun: 'tool box',
    icon: <Icons.ToolBox />,
    category: 'Tools'
  },
  {
    id: 'hand_saw',
    label: 'Hand Saw',
    description: 'Traditional wood saw.',
    formatSpec: 'traditional hand saw with wooden handle',
    subjectNoun: 'hand saw',
    icon: <Icons.Saw />,
    category: 'Tools'
  },
  {
    id: 'flashlight',
    label: 'Flashlight',
    description: 'Tactical LED flashlight.',
    formatSpec: 'black tactical metal LED flashlight',
    subjectNoun: 'flashlight',
    icon: <Icons.Flashlight />, // Using generic placeholder for now
    category: 'Tools'
  }
];