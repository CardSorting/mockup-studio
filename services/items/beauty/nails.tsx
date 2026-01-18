
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const nailItems: MockupItem[] = [
  {
    id: 'nail_polish',
    label: 'Nail Polish',
    description: 'Glass polish bottle.',
    formatSpec: 'glass nail polish bottle with brush cap',
    subjectNoun: 'nail polish',
    icon: <Icons.NailPolish />,
    category: 'Nails'
  },
  {
    id: 'nail_file',
    label: 'Nail File',
    description: 'Emery board.',
    formatSpec: 'standard emery board nail file',
    subjectNoun: 'nail file',
    icon: <Icons.Brush />,
    category: 'Nails'
  },
  {
    id: 'nail_buffer',
    label: 'Nail Buffer',
    description: 'Block buffer.',
    formatSpec: 'rectangular foam nail buffer block',
    subjectNoun: 'nail buffer',
    icon: <Icons.Sponge />,
    category: 'Nails'
  },
  {
    id: 'cuticle_oil',
    label: 'Cuticle Oil Pen',
    description: 'Brush tip oil pen.',
    formatSpec: 'twist-up cuticle oil pen with brush tip',
    subjectNoun: 'cuticle oil',
    icon: <Icons.Lipstick />,
    category: 'Nails'
  },
  {
    id: 'nail_remover',
    label: 'Polish Remover',
    description: 'Pump dispenser bottle.',
    formatSpec: 'plastic pump bottle for nail polish remover',
    subjectNoun: 'polish remover',
    icon: <Icons.Pump />,
    category: 'Nails'
  },
  {
    id: 'nail_clippers',
    label: 'Nail Clippers',
    description: 'Metal clippers.',
    formatSpec: 'stainless steel nail clippers',
    subjectNoun: 'nail clippers',
    icon: <Icons.Tweezers />,
    category: 'Nails'
  },
  {
    id: 'toe_separators',
    label: 'Toe Separators',
    description: 'Foam pedicure spacers.',
    formatSpec: 'foam toe separators for pedicure',
    subjectNoun: 'toe separators',
    icon: <Icons.Sponge />,
    category: 'Nails'
  },
  {
    id: 'nail_stickers',
    label: 'Nail Stickers',
    description: 'Sheet of nail art decals.',
    formatSpec: 'sheet of decorative nail art stickers',
    subjectNoun: 'nail stickers',
    icon: <Icons.SheetMask />,
    category: 'Nails'
  }
];
