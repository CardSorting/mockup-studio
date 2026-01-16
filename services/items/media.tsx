import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const mediaItems: MockupItem[] = [
  {
    id: 'vhs_tape',
    label: 'VHS Tape',
    description: 'Retro VHS video cassette tape.',
    formatSpec: 'retro black plastic VHS video cassette tape',
    subjectNoun: 'VHS tape',
    icon: <Icons.VHS />,
    category: 'Media'
  },
  {
    id: 'cassette_tape',
    label: 'Cassette Tape',
    description: 'Vintage audio cassette tape.',
    formatSpec: 'vintage transparent audio cassette tape',
    subjectNoun: 'cassette tape',
    icon: <Icons.Cassette />,
    category: 'Media'
  },
  {
    id: 'cd_jewel_case',
    label: 'CD Case',
    description: 'Standard CD jewel case with cover.',
    formatSpec: 'standard clear plastic CD jewel case with paper cover',
    subjectNoun: 'CD jewel case',
    icon: <Icons.CDCase />,
    category: 'Media'
  },
  {
    id: 'vinyl_record',
    label: 'Vinyl Record',
    description: '12-inch vinyl record LP sleeve.',
    formatSpec: '12-inch vinyl record LP sleeve',
    subjectNoun: 'vinyl record',
    icon: <Icons.Vinyl />,
    category: 'Media'
  },
  {
    id: 'sketchbook_open',
    label: 'Sketchbook',
    description: 'Open spiral sketchbook.',
    formatSpec: 'open spiral bound sketchbook with blank pages',
    subjectNoun: 'sketchbook',
    icon: <Icons.Sketchbook />,
    category: 'Media'
  },
  {
    id: 'spray_paint',
    label: 'Spray Paint',
    description: 'Aerosol spray paint can.',
    formatSpec: 'aluminum aerosol spray paint can',
    subjectNoun: 'spray paint can',
    icon: <Icons.SprayPaint />,
    category: 'Media'
  },
  {
    id: 'paint_tubes',
    label: 'Paint Tube',
    description: 'Metal oil or acrylic paint tube.',
    formatSpec: 'metal oil paint tube squeezed',
    subjectNoun: 'paint tube',
    icon: <Icons.PaintTube />,
    category: 'Media'
  },
  {
    id: 'watercolor_set',
    label: 'Watercolor Set',
    description: 'Pan watercolor paint set.',
    formatSpec: 'open pan watercolor paint set box',
    subjectNoun: 'watercolor set',
    icon: <Icons.Watercolor />,
    category: 'Media'
  }
];