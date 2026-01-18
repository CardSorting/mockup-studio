
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const packagingBagItems: MockupItem[] = [
  {
    id: 'standup_pouch',
    label: 'Stand-up Pouch',
    description: 'Resealable stand-up pouch.',
    formatSpec: 'matte stand-up resealable packaging pouch',
    subjectNoun: 'packaging pouch',
    icon: <Icons.CoffeeBag />, 
    category: 'Packaging'
  },
  {
    id: 'spout_pouch',
    label: 'Spout Pouch',
    description: 'Liquid spout squeeze pouch.',
    formatSpec: 'plastic spout squeeze pouch packaging',
    subjectNoun: 'spout pouch',
    icon: <Icons.SpoutPouch />,
    category: 'Packaging'
  },
  {
    id: 'shopping_bag',
    label: 'Shopping Bag',
    description: 'Retail paper shopping bag.',
    formatSpec: 'paper retail shopping bag with handles',
    subjectNoun: 'shopping bag',
    icon: <Icons.ShopBag />,
    category: 'Packaging'
  },
  {
    id: 'kraft_pouch',
    label: 'Kraft Pouch',
    description: 'Paper stand-up pouch.',
    formatSpec: 'brown kraft paper stand-up pouch',
    subjectNoun: 'kraft pouch',
    icon: <Icons.KraftPouch />,
    category: 'Packaging'
  },
  {
    id: 'diecut_bag',
    label: 'Merch Bag',
    description: 'Plastic die-cut handle bag.',
    formatSpec: 'plastic shopping bag with die-cut handle',
    subjectNoun: 'merchandise bag',
    icon: <Icons.DieCutBag />,
    category: 'Packaging'
  },
  {
    id: 'bubble_mailer',
    label: 'Bubble Mailer',
    description: 'Padded shipping envelope.',
    formatSpec: 'padded bubble mailer shipping envelope',
    subjectNoun: 'bubble mailer',
    icon: <Icons.BubbleMailer />,
    category: 'Packaging'
  },
  {
    id: 'poly_mailer',
    label: 'Poly Mailer',
    description: 'Plastic shipping bag.',
    formatSpec: 'grey plastic poly mailer shipping bag',
    subjectNoun: 'poly mailer',
    icon: <Icons.PolyMailerBag />,
    category: 'Packaging'
  },
  {
    id: 'woven_sack',
    label: 'Woven Sack',
    description: 'Large woven rice/feed bag.',
    formatSpec: 'large woven polypropylene sack',
    subjectNoun: 'woven sack',
    icon: <Icons.WovenSack />,
    category: 'Packaging'
  },
  {
    id: 'burlap_sack',
    label: 'Burlap Sack',
    description: 'Rustic jute coffee sack.',
    formatSpec: 'rustic burlap jute sack tied at the top',
    subjectNoun: 'burlap sack',
    icon: <Icons.BurlapSack />,
    category: 'Packaging'
  },
  {
    id: 'popcorn_bag_paper',
    label: 'Popcorn Bag',
    description: 'Classic paper popcorn bag.',
    formatSpec: 'classic striped paper popcorn bag',
    subjectNoun: 'popcorn bag',
    icon: <Icons.PopcornBag />,
    category: 'Packaging'
  },
  {
    id: 'stick_pack',
    label: 'Stick Pack',
    description: 'Single serve powder sachet.',
    formatSpec: 'long thin stick pack sachet',
    subjectNoun: 'stick pack',
    icon: <Icons.StickPack />,
    category: 'Packaging'
  }
];
