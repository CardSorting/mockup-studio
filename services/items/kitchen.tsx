
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const kitchenItems: MockupItem[] = [
  {
    id: 'chef_hat',
    label: 'Chef Hat',
    description: 'Professional chef toque.',
    formatSpec: 'white fabric professional chef hat toque',
    subjectNoun: 'chef hat',
    icon: <Icons.ChefHat />,
    category: 'Kitchen'
  },
  {
    id: 'apron_kitchen',
    label: 'Chef Apron',
    description: 'Full bib kitchen apron.',
    formatSpec: 'full bib fabric kitchen chef apron',
    subjectNoun: 'apron',
    icon: <Icons.Apron />, 
    category: 'Kitchen'
  },
  {
    id: 'oven_mitt',
    label: 'Oven Mitt',
    description: 'Quilted heat resistant mitt.',
    formatSpec: 'quilted fabric heat resistant oven mitt',
    subjectNoun: 'oven mitt',
    icon: <Icons.OvenMitt />,
    category: 'Kitchen'
  },
  {
    id: 'cutting_board',
    label: 'Cutting Board',
    description: 'Wooden chopping board.',
    formatSpec: 'wooden chopping cutting board',
    subjectNoun: 'cutting board',
    icon: <Icons.CuttingBoard />,
    category: 'Kitchen'
  },
  {
    id: 'kitchen_towel',
    label: 'Tea Towel',
    description: 'Printed cotton kitchen towel.',
    formatSpec: 'folded cotton kitchen tea towel',
    subjectNoun: 'tea towel',
    icon: <Icons.SportsTowel />, 
    category: 'Kitchen'
  },
  {
    id: 'frying_pan',
    label: 'Frying Pan',
    description: 'Cast iron skillet pan.',
    formatSpec: 'cast iron skillet frying pan with branding on the handle',
    subjectNoun: 'frying pan',
    icon: <Icons.FryingPan />,
    category: 'Kitchen'
  },
  {
    id: 'cooking_pot',
    label: 'Cooking Pot',
    description: 'Stainless steel stock pot.',
    formatSpec: 'stainless steel cooking stock pot',
    subjectNoun: 'cooking pot',
    icon: <Icons.CookingPot />,
    category: 'Kitchen'
  },
  {
    id: 'rolling_pin',
    label: 'Rolling Pin',
    description: 'Wooden baking rolling pin.',
    formatSpec: 'wooden baking rolling pin',
    subjectNoun: 'rolling pin',
    icon: <Icons.RollingPin />,
    category: 'Kitchen'
  },
  {
    id: 'chef_knife',
    label: 'Chef Knife',
    description: 'Professional chef knife.',
    formatSpec: 'professional chef knife with laser etched blade',
    subjectNoun: 'chef knife',
    icon: <Icons.Knife />,
    category: 'Kitchen'
  },
  {
    id: 'butcher_paper',
    label: 'Butcher Paper',
    description: 'Roll of butcher paper.',
    formatSpec: 'roll of pink butcher paper',
    subjectNoun: 'butcher paper',
    icon: <Icons.ButcherPaper />,
    category: 'Kitchen'
  }
];
