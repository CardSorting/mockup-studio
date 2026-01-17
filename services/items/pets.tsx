import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const petItems: MockupItem[] = [
  {
    id: 'pet_bed',
    label: 'Pet Bed',
    description: 'Plush round dog/cat bed.',
    formatSpec: 'plush round fabric pet bed',
    subjectNoun: 'pet bed',
    icon: <Icons.PetBed />,
    category: 'Pets'
  },
  {
    id: 'pet_bowl',
    label: 'Ceramic Bowl',
    description: 'Ceramic pet food bowl.',
    formatSpec: 'heavy ceramic pet food bowl',
    subjectNoun: 'pet bowl',
    icon: <Icons.PetBowl />,
    category: 'Pets'
  },
  {
    id: 'dog_collar',
    label: 'Dog Collar',
    description: 'Nylon dog collar with buckle.',
    formatSpec: 'nylon dog collar with plastic buckle',
    subjectNoun: 'dog collar',
    icon: <Icons.Collar />,
    category: 'Pets'
  },
  {
    id: 'dog_leash',
    label: 'Dog Leash',
    description: 'Standard nylon dog leash.',
    formatSpec: 'nylon dog leash coiled',
    subjectNoun: 'dog leash',
    icon: <Icons.Leash />,
    category: 'Pets'
  },
  {
    id: 'pet_bandana',
    label: 'Pet Bandana',
    description: 'Triangular fabric neck bandana.',
    formatSpec: 'triangular fabric pet bandana',
    subjectNoun: 'pet bandana',
    icon: <Icons.Bandana />,
    category: 'Pets'
  },
  {
    id: 'pet_id_tag',
    label: 'ID Tag',
    description: 'Metal bone-shaped ID tag.',
    formatSpec: 'metal bone-shaped pet ID tag',
    subjectNoun: 'pet tag',
    icon: <Icons.PetTag />,
    category: 'Pets'
  },
  {
    id: 'cat_scratcher',
    label: 'Cat Scratcher',
    description: 'Cardboard cat scratcher pad.',
    formatSpec: 'corrugated cardboard cat scratcher pad',
    subjectNoun: 'cat scratcher',
    icon: <Icons.CatScratcher />,
    category: 'Pets'
  },
  {
    id: 'squeaky_toy',
    label: 'Plush Toy',
    description: 'Bone shaped plush squeaky toy.',
    formatSpec: 'plush bone-shaped dog toy',
    subjectNoun: 'dog toy',
    icon: <Icons.PetToy />,
    category: 'Pets'
  }
];