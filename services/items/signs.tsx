import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const signItems: MockupItem[] = [
  {
    id: 'billboard_highway',
    label: 'Billboard',
    description: 'Large outdoor highway billboard.',
    formatSpec: 'large outdoor highway billboard advertising display against a blue sky',
    subjectNoun: 'billboard',
    icon: <Icons.Billboard />,
    category: 'Signs'
  },
  {
    id: 'billboard_vertical',
    label: 'City Billboard',
    description: 'Vertical urban digital billboard.',
    formatSpec: 'vertical digital city billboard advertisement on a building facade',
    subjectNoun: 'vertical billboard',
    icon: <Icons.Billboard />, // Reusing horizontal icon, adequate for now
    category: 'Signs'
  },
  {
    id: 'bus_stop_ad',
    label: 'Bus Stop Ad',
    description: 'Glass shelter advertising poster.',
    formatSpec: 'illuminated bus stop shelter advertising poster',
    subjectNoun: 'bus stop ad',
    icon: <Icons.BusStop />,
    category: 'Signs'
  },
  {
    id: 'standee_lifesize',
    label: 'Cardboard Standee',
    description: 'Life-size cardboard cutout standee.',
    formatSpec: 'life-size freestanding cardboard cutout standee',
    subjectNoun: 'cardboard standee',
    icon: <Icons.Standee />,
    category: 'Signs'
  },
  {
    id: 'mascot_costume',
    label: 'Lifesize Plush',
    description: 'Giant wearable mascot costume.',
    formatSpec: 'human-sized giant plush mascot costume character',
    subjectNoun: 'mascot costume',
    icon: <Icons.Mascot />,
    category: 'Signs'
  },
  {
    id: 'a_frame_sign',
    label: 'A-Frame Sign',
    description: 'Sidewalk sandwich board sign.',
    formatSpec: 'wooden A-frame sidewalk sandwich board sign',
    subjectNoun: 'A-frame sign',
    icon: <Icons.AFrame />,
    category: 'Signs'
  },
  {
    id: 'yard_sign',
    label: 'Yard Sign',
    description: 'Corrugated plastic lawn sign.',
    formatSpec: 'corrugated plastic lawn sign on wire stakes in grass',
    subjectNoun: 'yard sign',
    icon: <Icons.YardSign />,
    category: 'Signs'
  },
  {
    id: 'neon_sign',
    label: 'Neon Sign',
    description: 'Glowing wall-mounted neon light.',
    formatSpec: 'glowing electric neon sign mounted on a brick wall',
    subjectNoun: 'neon sign',
    icon: <Icons.NeonSign />,
    category: 'Signs'
  },
  {
    id: 'rollup_banner',
    label: 'Roll-up Banner',
    description: 'Retractable standing event banner.',
    formatSpec: 'vertical retractable roll-up event banner stand',
    subjectNoun: 'roll-up banner',
    icon: <Icons.RollUpBanner />,
    category: 'Signs'
  },
  {
    id: 'street_pole_banner',
    label: 'Street Banner',
    description: 'Vertical vinyl lamp post banner.',
    formatSpec: 'vertical vinyl banner hanging from a street lamp post',
    subjectNoun: 'street banner',
    icon: <Icons.Flag />, // Reusing flag icon
    category: 'Signs'
  }
];