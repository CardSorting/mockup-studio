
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
    category: 'Bags'
  },
  {
    id: 'spout_pouch',
    label: 'Spout Pouch',
    description: 'Liquid spout squeeze pouch.',
    formatSpec: 'plastic spout squeeze pouch packaging',
    subjectNoun: 'spout pouch',
    icon: <Icons.SpoutPouch />,
    category: 'Bags'
  },
  {
    id: 'shopping_bag',
    label: 'Shopping Bag',
    description: 'Retail paper shopping bag.',
    formatSpec: 'paper retail shopping bag with handles',
    subjectNoun: 'shopping bag',
    icon: <Icons.ShopBag />,
    category: 'Bags'
  },
  {
    id: 'kraft_pouch',
    label: 'Kraft Pouch',
    description: 'Paper stand-up pouch.',
    formatSpec: 'brown kraft paper stand-up pouch',
    subjectNoun: 'kraft pouch',
    icon: <Icons.KraftPouch />,
    category: 'Bags'
  },
  {
    id: 'diecut_bag',
    label: 'Merch Bag',
    description: 'Plastic die-cut handle bag.',
    formatSpec: 'plastic shopping bag with die-cut handle',
    subjectNoun: 'merchandise bag',
    icon: <Icons.DieCutBag />,
    category: 'Bags'
  },
  {
    id: 'bubble_mailer',
    label: 'Bubble Mailer',
    description: 'Padded shipping envelope.',
    formatSpec: 'padded bubble mailer shipping envelope',
    subjectNoun: 'bubble mailer',
    icon: <Icons.BubbleMailer />,
    category: 'Bags'
  },
  {
    id: 'poly_mailer',
    label: 'Poly Mailer',
    description: 'Plastic shipping bag.',
    formatSpec: 'grey plastic poly mailer shipping bag',
    subjectNoun: 'poly mailer',
    icon: <Icons.PolyMailerBag />,
    category: 'Bags'
  },
  {
    id: 'woven_sack',
    label: 'Woven Sack',
    description: 'Large woven rice/feed bag.',
    formatSpec: 'large woven polypropylene sack',
    subjectNoun: 'woven sack',
    icon: <Icons.WovenSack />,
    category: 'Bags'
  },
  {
    id: 'burlap_sack',
    label: 'Burlap Sack',
    description: 'Rustic jute coffee sack.',
    formatSpec: 'rustic burlap jute sack tied at the top',
    subjectNoun: 'burlap sack',
    icon: <Icons.BurlapSack />,
    category: 'Bags'
  },
  {
    id: 'popcorn_bag_paper',
    label: 'Popcorn Bag',
    description: 'Classic paper popcorn bag.',
    formatSpec: 'classic striped paper popcorn bag',
    subjectNoun: 'popcorn bag',
    icon: <Icons.PopcornBag />,
    category: 'Bags'
  },
  {
    id: 'stick_pack',
    label: 'Stick Pack',
    description: 'Single serve powder sachet.',
    formatSpec: 'long thin stick pack sachet',
    subjectNoun: 'stick pack',
    icon: <Icons.StickPack />,
    category: 'Bags'
  },
  {
    id: 'ziplock_bag',
    label: 'Ziplock Bag',
    description: 'Clear resealable storage bag.',
    formatSpec: 'clear plastic ziplock storage bag',
    subjectNoun: 'ziplock bag',
    icon: <Icons.ZiplockBag />,
    category: 'Bags'
  },
  {
    id: 'cement_sack',
    label: 'Cement Sack',
    description: 'Heavy duty multi-wall paper sack.',
    formatSpec: 'heavy duty multi-wall paper valve sack',
    subjectNoun: 'cement sack',
    icon: <Icons.CementSack />,
    category: 'Bags'
  },
  {
    id: 'tea_sachet',
    label: 'Tea Sachet',
    description: 'Individual tea bag envelope.',
    formatSpec: 'paper envelope wrapper for tea bag',
    subjectNoun: 'tea sachet',
    icon: <Icons.FlowWrap />,
    category: 'Bags'
  },
  {
    id: 'courier_satchel',
    label: 'Courier Satchel',
    description: 'Plastic express courier bag.',
    formatSpec: 'plastic express courier delivery satchel',
    subjectNoun: 'courier bag',
    icon: <Icons.CourierSatchel />,
    category: 'Bags'
  },
  {
    id: 'dry_bag',
    label: 'Dry Bag',
    description: 'Waterproof roll-top bag.',
    formatSpec: 'waterproof roll-top dry bag',
    subjectNoun: 'dry bag',
    icon: <Icons.DryBag />,
    category: 'Bags'
  },
  // New Items
  {
    id: 'sandwich_bag',
    label: 'Sandwich Bag',
    description: 'Clear plastic zip sandwich bag.',
    formatSpec: 'clear plastic sandwich bag with zip seal',
    subjectNoun: 'sandwich bag',
    icon: <Icons.SandwichBag />,
    category: 'Bags'
  },
  {
    id: 'garment_bag',
    label: 'Garment Bag',
    description: 'Plastic dry cleaning cover.',
    formatSpec: 'clear plastic garment bag covering clothes on a hanger',
    subjectNoun: 'garment bag',
    icon: <Icons.GarmentBag />,
    category: 'Bags'
  },
  {
    id: 'ice_bag',
    label: 'Ice Bag',
    description: 'Heavy duty drawstring ice bag.',
    formatSpec: 'clear plastic drawstring ice bag filled with cubes',
    subjectNoun: 'ice bag',
    icon: <Icons.IceBag />,
    category: 'Bags'
  },
  {
    id: 'mylar_bag',
    label: 'Mylar Bag',
    description: 'Foil barrier packaging pouch.',
    formatSpec: 'matte black mylar barrier packaging bag',
    subjectNoun: 'mylar bag',
    icon: <Icons.MylarBag />,
    category: 'Bags'
  },
  {
    id: 'bread_loaf_bag',
    label: 'Bread Loaf Bag',
    description: 'Plastic bread bag with twist tie.',
    formatSpec: 'plastic bread bag with twist tie',
    subjectNoun: 'bread bag',
    icon: <Icons.BreadLoafBag />,
    category: 'Bags'
  }
];
