
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const drinkItems: MockupItem[] = [
  {
    id: 'soda_can',
    label: 'Soda Can',
    description: '12oz aluminum beverage can.',
    formatSpec: '12oz aluminum beverage can with cold condensation drops',
    subjectNoun: 'soda can',
    icon: <Icons.SodaCan />,
    category: 'Drinks'
  },
  {
    id: 'energy_drink',
    label: 'Energy Drink',
    description: 'Slim aluminum energy drink can.',
    formatSpec: 'tall slim aluminum energy drink can',
    subjectNoun: 'energy drink can',
    icon: <Icons.EnergyDrink />,
    category: 'Drinks'
  },
  {
    id: 'glass_soda',
    label: 'Glass Soda',
    description: 'Classic glass soda bottle.',
    formatSpec: 'classic glass soda bottle with metal cap and condensation',
    subjectNoun: 'soda bottle',
    icon: <Icons.Beer />, 
    category: 'Drinks'
  },
  {
    id: 'water_bottle_plastic',
    label: 'Water Bottle',
    description: 'Plastic water bottle.',
    formatSpec: 'clear plastic disposable water bottle',
    subjectNoun: 'water bottle',
    icon: <Icons.WaterBottle />,
    category: 'Drinks'
  },
  {
    id: 'milk_carton',
    label: 'Milk Carton',
    description: 'Paperboard milk carton.',
    formatSpec: 'paperboard milk carton',
    subjectNoun: 'milk carton',
    icon: <Icons.MilkCarton />,
    category: 'Drinks'
  },
  {
    id: 'two_liter',
    label: '2L Bottle',
    description: 'Large 2-liter soda bottle.',
    formatSpec: '2-liter plastic soda bottle',
    subjectNoun: '2L bottle',
    icon: <Icons.TwoLiter />,
    category: 'Drinks'
  },
  {
    id: 'juice_box',
    label: 'Juice Box',
    description: 'Tetra Pak juice box.',
    formatSpec: 'tetra pak juice box beverage packaging',
    subjectNoun: 'juice box',
    icon: <Icons.Juice />,
    category: 'Drinks'
  },
  {
    id: 'coffee_cup',
    label: 'Coffee Cup',
    description: 'Paper takeout cup with sleeve.',
    formatSpec: 'paper takeaway coffee cup with lid and sleeve',
    subjectNoun: 'coffee cup',
    icon: <Icons.CoffeePaperCup />,
    category: 'Drinks'
  },
  {
    id: 'coffee_carafe',
    label: 'Coffee Carafe',
    description: 'Glass diner style coffee pot.',
    formatSpec: 'glass diner coffee carafe with black handle filled with coffee',
    subjectNoun: 'coffee carafe',
    icon: <Icons.Carafe />,
    category: 'Drinks'
  },
  {
    id: 'bubble_tea',
    label: 'Bubble Tea',
    description: 'Plastic cup with boba and straw.',
    formatSpec: 'clear plastic bubble tea cup with boba pearls and wide straw',
    subjectNoun: 'bubble tea cup',
    icon: <Icons.BubbleTea />,
    category: 'Drinks'
  },
  {
    id: 'wine_bottle',
    label: 'Wine Bottle',
    description: 'Glass wine bottle with label.',
    formatSpec: 'green glass wine bottle with paper label',
    subjectNoun: 'wine bottle',
    icon: <Icons.WineBottle />,
    category: 'Drinks'
  },
  {
    id: 'liquor_bottle',
    label: 'Liquor Bottle',
    description: 'Square glass liquor bottle.',
    formatSpec: 'square glass liquor spirit bottle',
    subjectNoun: 'liquor bottle',
    icon: <Icons.LiquorBottle />,
    category: 'Drinks'
  },
  {
    id: 'beer_bottle',
    label: 'Beer Bottle',
    description: 'Amber glass beer bottle.',
    formatSpec: 'amber glass beer bottle with condensation',
    subjectNoun: 'beer bottle',
    icon: <Icons.Beer />,
    category: 'Drinks'
  },
  {
    id: 'juice_pouch',
    label: 'Juice Pouch',
    description: 'Foil drink pouch.',
    formatSpec: 'silver foil drink pouch with straw',
    subjectNoun: 'juice pouch',
    icon: <Icons.JuicePouch />,
    category: 'Drinks'
  },
  {
    id: 'beer_glass',
    label: 'Pint Glass',
    description: 'Standard beer pint glass.',
    formatSpec: 'pint glass with foamy beer',
    subjectNoun: 'pint glass',
    icon: <Icons.BeerGlass />,
    category: 'Drinks'
  },
  {
    id: 'shot_glass',
    label: 'Shot Glass',
    description: 'Small glass shot glass.',
    formatSpec: 'clear glass shot glass',
    subjectNoun: 'shot glass',
    icon: <Icons.ShotGlass />,
    category: 'Drinks'
  },
  {
    id: 'champagne_bottle',
    label: 'Champagne',
    description: 'Luxury champagne bottle.',
    formatSpec: 'luxury dark glass champagne bottle with gold foil top wrap',
    subjectNoun: 'champagne bottle',
    icon: <Icons.ChampagneBottle />,
    category: 'Bottled'
  },
  {
    id: 'flask_bottle',
    label: 'Hydro Flask',
    description: 'Trendy insulated water bottle.',
    formatSpec: 'matte finish insulated stainless steel water bottle with a screw cap',
    subjectNoun: 'insulated bottle',
    icon: <Icons.FlaskBottle />,
    category: 'Bottled'
  },
  {
    id: 'juice_jug',
    label: 'Juice Jug',
    description: 'Large handled plastic juice jug.',
    formatSpec: 'large transparent plastic juice jug with side handle',
    subjectNoun: 'juice jug',
    icon: <Icons.JuiceJug />,
    category: 'Bottled'
  }
];
