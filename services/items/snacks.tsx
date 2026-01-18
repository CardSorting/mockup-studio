import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const snackItems: MockupItem[] = [
  {
    id: 'chip_tube',
    label: 'Chip Tube',
    description: 'Cylindrical cardboard chip tube.',
    formatSpec: 'cylindrical cardboard potato chip tube with plastic lid',
    subjectNoun: 'chip tube',
    icon: <Icons.ChipTube />,
    category: 'Snacks'
  },
  {
    id: 'pretzel_bag',
    label: 'Pretzel Bag',
    description: 'Bag of salted pretzels.',
    formatSpec: 'plastic bag of salted pretzels with clear window',
    subjectNoun: 'pretzel bag',
    icon: <Icons.Pretzel />,
    category: 'Snacks'
  },
  {
    id: 'popcorn_micro',
    label: 'Microwave Popcorn',
    description: 'Folded popcorn bag.',
    formatSpec: 'folded paper microwave popcorn bag',
    subjectNoun: 'popcorn bag',
    icon: <Icons.PopcornBagMicro />,
    category: 'Snacks'
  },
  {
    id: 'tortilla_chips',
    label: 'Tortilla Chips',
    description: 'Bag of corn chips.',
    formatSpec: 'large bag of triangular corn tortilla chips',
    subjectNoun: 'chip bag',
    icon: <Icons.TortillaChip />,
    category: 'Snacks'
  },
  {
    id: 'salsa_jar',
    label: 'Salsa Jar',
    description: 'Glass jar of salsa.',
    formatSpec: 'glass jar of red salsa dip',
    subjectNoun: 'salsa jar',
    icon: <Icons.SalsaJar />,
    category: 'Snacks'
  },
  {
    id: 'dip_tub',
    label: 'Dip Tub',
    description: 'Plastic dip container.',
    formatSpec: 'round plastic tub container for french onion dip',
    subjectNoun: 'dip tub',
    icon: <Icons.DipTub />,
    category: 'Snacks'
  },
  {
    id: 'nut_can',
    label: 'Mixed Nuts',
    description: 'Composite nut can.',
    formatSpec: 'composite can of mixed nuts with resealable lid',
    subjectNoun: 'nut can',
    icon: <Icons.NutCan />,
    category: 'Snacks'
  },
  {
    id: 'trail_mix',
    label: 'Trail Mix',
    description: 'Stand-up pouch.',
    formatSpec: 'stand-up pouch of trail mix with dried fruit and nuts',
    subjectNoun: 'trail mix pouch',
    icon: <Icons.TrailMix />,
    category: 'Snacks'
  },
  {
    id: 'rice_treat',
    label: 'Rice Treat',
    description: 'Marshmallow rice bar.',
    formatSpec: 'wrapped marshmallow rice crispy treat bar',
    subjectNoun: 'crispy treat',
    icon: <Icons.RiceTreat />,
    category: 'Snacks'
  },
  {
    id: 'protein_bar',
    label: 'Protein Bar',
    description: 'Foil bar wrapper.',
    formatSpec: 'metallic foil flow wrap protein bar',
    subjectNoun: 'protein bar',
    icon: <Icons.ProteinBar />,
    category: 'Snacks'
  },
  {
    id: 'cookie_sleeve',
    label: 'Cookie Sleeve',
    description: 'Pack of round cookies.',
    formatSpec: 'plastic sleeve package of round sandwich cookies',
    subjectNoun: 'cookie pack',
    icon: <Icons.CookieSleeve />,
    category: 'Snacks'
  },
  {
    id: 'cheese_crackers',
    label: 'Cheese Crackers',
    description: 'Box of snack crackers.',
    formatSpec: 'cardboard box of square cheese snack crackers',
    subjectNoun: 'cracker box',
    icon: <Icons.CrackerBox />,
    category: 'Snacks'
  },
  {
    id: 'cheese_puffs',
    label: 'Cheese Puffs',
    description: 'Bag of puffy snacks.',
    formatSpec: 'crinkly bag of puffy cheese snacks',
    subjectNoun: 'snack bag',
    icon: <Icons.CheesePuff />,
    category: 'Snacks'
  },
  {
    id: 'beef_stick',
    label: 'Meat Stick',
    description: 'Vacuum sealed beef stick.',
    formatSpec: 'vacuum sealed beef jerky stick wrapper',
    subjectNoun: 'meat stick',
    icon: <Icons.MeatStick />,
    category: 'Snacks'
  },
  {
    id: 'dried_mango',
    label: 'Dried Fruit',
    description: 'Bag of dried fruit.',
    formatSpec: 'resealable bag of dried mango slices',
    subjectNoun: 'dried fruit bag',
    icon: <Icons.DriedFruit />,
    category: 'Snacks'
  },
  {
    id: 'choco_pretzels',
    label: 'Choco Pretzels',
    description: 'Chocolate covered pretzels.',
    formatSpec: 'bag of chocolate dipped pretzels',
    subjectNoun: 'pretzel bag',
    icon: <Icons.Pretzel />, 
    category: 'Snacks'
  },
  {
    id: 'fruit_snacks',
    label: 'Fruit Snacks',
    description: 'Gummy fruit snack pouch.',
    formatSpec: 'small foil pouch of fruit gummy snacks',
    subjectNoun: 'fruit snacks',
    icon: <Icons.GummyBear />,
    category: 'Snacks'
  },
  {
    id: 'seaweed_snack',
    label: 'Seaweed Pack',
    description: 'Roasted seaweed tray.',
    formatSpec: 'rectangular foil pack of roasted seaweed snacks',
    subjectNoun: 'seaweed pack',
    icon: <Icons.SeaweedPack />,
    category: 'Snacks'
  },
  {
    id: 'pork_rinds',
    label: 'Pork Rinds',
    description: 'Fried pork rinds bag.',
    formatSpec: 'bag of fried pork rind snacks',
    subjectNoun: 'pork rinds',
    icon: <Icons.CheesePuff />, // Similar texture/bag
    category: 'Snacks'
  },
  {
    id: 'sunflower_seeds',
    label: 'Sunflower Seeds',
    description: 'Bag of seeds.',
    formatSpec: 'small bag of roasted sunflower seeds',
    subjectNoun: 'seed bag',
    icon: <Icons.SeedBag />,
    category: 'Snacks'
  }
];