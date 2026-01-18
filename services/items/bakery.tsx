
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const bakeryItems: MockupItem[] = [
  {
    id: 'macaron_box',
    label: 'Macaron Box',
    description: 'Slider box for macarons.',
    formatSpec: 'paper slider box packaging for macarons',
    subjectNoun: 'macaron box',
    icon: <Icons.MacaronBox />,
    category: 'Bakery'
  },
  {
    id: 'donut_box',
    label: 'Donut Box',
    description: 'Flat box for donuts.',
    formatSpec: 'flat paperboard donut box packaging',
    subjectNoun: 'donut box',
    icon: <Icons.DonutBox />,
    category: 'Bakery'
  },
  {
    id: 'cake_box',
    label: 'Cake Box',
    description: 'Square window cake box.',
    formatSpec: 'white square cardboard cake box with clear plastic window',
    subjectNoun: 'cake box',
    icon: <Icons.CakeBox />,
    category: 'Bakery'
  },
  {
    id: 'cupcake_wrapper',
    label: 'Cupcake Wrapper',
    description: 'Patterned cupcake liner.',
    formatSpec: 'cupcake with a patterned paper liner wrapper',
    subjectNoun: 'cupcake wrapper',
    icon: <Icons.Cupcake />,
    category: 'Bakery'
  },
  {
    id: 'bread_bag',
    label: 'Bread Bag',
    description: 'Paper bread loaf bag.',
    formatSpec: 'kraft paper bread loaf packaging bag with window',
    subjectNoun: 'bread bag',
    icon: <Icons.BreadBag />,
    category: 'Bakery'
  },
  {
    id: 'cookie_pouch',
    label: 'Cookie Pouch',
    description: 'Resealable cookie bag.',
    formatSpec: 'resealable plastic cookie packaging pouch',
    subjectNoun: 'cookie pouch',
    icon: <Icons.CoffeeBag />, 
    category: 'Bakery'
  },
  {
    id: 'pie_box',
    label: 'Pie Box',
    description: 'Window pie packaging box.',
    formatSpec: 'kraft cardboard pie box with window',
    subjectNoun: 'pie box',
    icon: <Icons.PieBox />,
    category: 'Bakery'
  },
  {
    id: 'flour_sack',
    label: 'Flour Sack',
    description: 'Paper flour/sugar sack.',
    formatSpec: 'paper flour sack packaging with crimped top',
    subjectNoun: 'flour sack',
    icon: <Icons.FlourBag />,
    category: 'Bakery'
  }
];
