
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const diningItems: MockupItem[] = [
  {
    id: 'dinner_plate',
    label: 'Dinner Plate',
    description: 'Ceramic round dinner plate.',
    formatSpec: 'white ceramic round dinner plate',
    subjectNoun: 'dinner plate',
    icon: <Icons.Plate />,
    category: 'Dining'
  },
  {
    id: 'cloth_napkin',
    label: 'Cloth Napkin',
    description: 'Folded linen dinner napkin.',
    formatSpec: 'folded linen cloth dinner napkin',
    subjectNoun: 'napkin',
    icon: <Icons.Napkin />,
    category: 'Dining'
  },
  {
    id: 'placemat',
    label: 'Placemat',
    description: 'Rectangular table placemat.',
    formatSpec: 'rectangular fabric table placemat',
    subjectNoun: 'placemat',
    icon: <Icons.Mousepad />, 
    category: 'Dining'
  },
  {
    id: 'coaster_set',
    label: 'Coaster Set',
    description: 'Stack of drink coasters.',
    formatSpec: 'stack of round drink coasters',
    subjectNoun: 'coasters',
    icon: <Icons.Coaster />,
    category: 'Dining'
  },
  {
    id: 'ramen_bowl',
    label: 'Ramen Bowl',
    description: 'Ceramic noodle bowl.',
    formatSpec: 'ceramic ramen noodle bowl',
    subjectNoun: 'ramen bowl',
    icon: <Icons.Bowl />,
    category: 'Dining'
  },
  {
    id: 'serving_platter',
    label: 'Serving Platter',
    description: 'Oval ceramic serving platter.',
    formatSpec: 'white oval ceramic serving platter',
    subjectNoun: 'serving platter',
    icon: <Icons.Platter />,
    category: 'Dining'
  },
  {
    id: 'wine_glass',
    label: 'Wine Glass',
    description: 'Stemmed wine glass.',
    formatSpec: 'elegant stemmed wine glass',
    subjectNoun: 'wine glass',
    icon: <Icons.WineGlass />,
    category: 'Dining'
  },
  {
    id: 'martini_glass',
    label: 'Martini Glass',
    description: 'Classic triangular cocktail glass.',
    formatSpec: 'classic triangular martini cocktail glass with a green olive',
    subjectNoun: 'martini glass',
    icon: <Icons.MartiniGlass />,
    category: 'Dining'
  },
  {
    id: 'rocks_glass',
    label: 'Whiskey Glass',
    description: 'Heavy base rocks glass.',
    formatSpec: 'heavy-bottom glass whiskey rocks glass with ice cubes',
    subjectNoun: 'whiskey glass',
    icon: <Icons.WhiskeyGlass />,
    category: 'Dining'
  },
  {
    id: 'table_tent',
    label: 'Table Tent',
    description: 'Paper table menu tent.',
    formatSpec: 'paper restaurant table tent menu',
    subjectNoun: 'table tent',
    icon: <Icons.TableTent />,
    category: 'Dining'
  },
  {
    id: 'table_runner',
    label: 'Table Runner',
    description: 'Fabric table runner.',
    formatSpec: 'fabric table runner draped on a table',
    subjectNoun: 'table runner',
    icon: <Icons.TableRunner />,
    category: 'Dining'
  },
  {
    id: 'espresso_cup',
    label: 'Espresso Cup',
    description: 'Small espresso cup.',
    formatSpec: 'small ceramic espresso cup on saucer',
    subjectNoun: 'espresso cup',
    icon: <Icons.EspressoCup />,
    category: 'Dining'
  }
];
