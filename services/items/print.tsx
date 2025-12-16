import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const printItems: MockupItem[] = [
  {
    id: 'print_4x6',
    label: '4x6 Print',
    description: 'Standard postcard size photo print.',
    formatSpec: '4x6 inch photo print',
    subjectNoun: 'photo print',
    icon: <Icons.Print />,
    category: 'Print'
  },
  {
    id: 'atc_card',
    label: 'Trade Card',
    description: '2.5 x 3.5 inch collectible card.',
    formatSpec: '2.5 x 3.5 inch Artist Trading Card (ATC)',
    subjectNoun: 'trading card',
    icon: <Icons.Card />,
    category: 'Print'
  },
  {
    id: 'notebook',
    label: 'Notebook',
    description: 'Spiral bound notebook.',
    formatSpec: 'spiral bound notebook',
    subjectNoun: 'notebook',
    icon: <Icons.Notebook />,
    category: 'Print'
  },
  {
    id: 'greeting_card',
    label: 'Greeting Card',
    description: 'Folded 5x7 greeting card.',
    formatSpec: 'folded 5x7 greeting card',
    subjectNoun: 'greeting card',
    icon: <Icons.GreetingCard />,
    category: 'Print'
  },
  {
    id: 'sticker',
    label: 'Sticker',
    description: 'Die-cut vinyl sticker decal.',
    formatSpec: 'die-cut vinyl sticker',
    subjectNoun: 'vinyl sticker',
    icon: <Icons.Sticker />,
    category: 'Print'
  },
  {
    id: 'flag',
    label: 'Flag',
    description: 'Polyester fabric wall flag with grommets.',
    formatSpec: 'polyester fabric wall flag with grommets',
    subjectNoun: 'wall flag',
    icon: <Icons.Flag />,
    category: 'Print'
  },
  {
    id: 'banner',
    label: 'Banner',
    description: 'Large vinyl wall banner with grommets.',
    formatSpec: 'large vinyl wall banner with grommets',
    subjectNoun: 'vinyl banner',
    icon: <Icons.Banner />,
    category: 'Print'
  },
  {
    id: 'poster',
    label: 'Poster',
    description: 'Large vertical wall poster.',
    formatSpec: 'large vertical wall poster',
    subjectNoun: 'wall poster',
    icon: <Icons.Poster />,
    category: 'Print'
  },
  {
    id: 'canvas_print',
    label: 'Canvas Print',
    description: 'Wrapped canvas wall art.',
    formatSpec: 'stretched canvas wall art print',
    subjectNoun: 'canvas print',
    icon: <Icons.Canvas />,
    category: 'Print'
  },
  {
    id: 'bookmark',
    label: 'Bookmark',
    description: 'Cardstock bookmark with tassel.',
    formatSpec: '2x6 inch cardstock bookmark with tassel',
    subjectNoun: 'bookmark',
    icon: <Icons.Bookmark />,
    category: 'Print'
  },
  {
    id: 'album_cover',
    label: 'Album Cover',
    description: 'Standard CD jewel case album cover.',
    formatSpec: 'music album CD jewel case',
    subjectNoun: 'album cover',
    icon: <Icons.Album />,
    category: 'Print'
  },
  {
    id: 'vinyl_record',
    label: 'Vinyl Record',
    description: '12-inch vinyl record LP sleeve.',
    formatSpec: '12-inch vinyl record LP sleeve',
    subjectNoun: 'vinyl record',
    icon: <Icons.Vinyl />,
    category: 'Print'
  }
];