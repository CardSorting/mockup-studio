
import React from 'react';
import { MockupItem } from '../../../types';
import { Icons } from '../../../components/MockupIcons';

export const packagingMiscItems: MockupItem[] = [
  {
    id: 'paper_tube',
    label: 'Paper Tube',
    description: 'Cylindrical cardboard packaging tube.',
    formatSpec: 'cylindrical cardboard paper tube packaging',
    subjectNoun: 'paper tube',
    icon: <Icons.PaperTube />,
    category: 'Packaging'
  },
  {
    id: 'cookie_tin',
    label: 'Round Tin',
    description: 'Metal cookie or tea tin.',
    formatSpec: 'round metal packaging tin with lid',
    subjectNoun: 'metal tin',
    icon: <Icons.RoundTin />,
    category: 'Packaging'
  },
  {
    id: 'makeup_compact',
    label: 'Compact Case',
    description: 'Round makeup powder compact.',
    formatSpec: 'round cosmetic powder compact case',
    subjectNoun: 'makeup compact',
    icon: <Icons.Compact />,
    category: 'Packaging'
  },
  {
    id: 'drink_carrier',
    label: 'Drink Carrier',
    description: 'Cardboard takeout cup carrier.',
    formatSpec: 'cardboard 4-cup drink carrier',
    subjectNoun: 'drink carrier',
    icon: <Icons.CoffeeCarrier />,
    category: 'Packaging'
  },
  {
    id: 'blister_card',
    label: 'Blister Pack',
    description: 'Retail card blister pack.',
    formatSpec: 'retail blister pack on card backing',
    subjectNoun: 'blister pack',
    icon: <Icons.RetailBlister />,
    category: 'Packaging'
  },
  {
    id: 'rigid_mailer',
    label: 'Rigid Mailer',
    description: 'Cardboard photo envelope.',
    formatSpec: 'stiff cardboard rigid mailer envelope',
    subjectNoun: 'rigid mailer',
    icon: <Icons.RigidMailer />,
    category: 'Packaging'
  },
  {
    id: 'steel_drum',
    label: 'Steel Drum',
    description: '55-gallon industrial drum.',
    formatSpec: '55-gallon industrial steel drum barrel',
    subjectNoun: 'steel drum',
    icon: <Icons.SteelDrum />,
    category: 'Packaging'
  },
  {
    id: 'clamshell_clear',
    label: 'Clear Clamshell',
    description: 'Plastic produce container.',
    formatSpec: 'clear plastic clamshell produce container',
    subjectNoun: 'clamshell container',
    icon: <Icons.ClamshellPlastic />,
    category: 'Packaging'
  },
  {
    id: 'fiber_box',
    label: 'Fiber Box',
    description: 'Biodegradable takeout clamshell.',
    formatSpec: 'biodegradable molded fiber takeout clamshell box',
    subjectNoun: 'fiber box',
    icon: <Icons.FiberClamshell />,
    category: 'Packaging'
  },
  {
    id: 'cone_sleeve',
    label: 'Cone Sleeve',
    description: 'Paper ice cream cone wrapper.',
    formatSpec: 'paper wrapper sleeve on a waffle cone',
    subjectNoun: 'cone sleeve',
    icon: <Icons.ConeSleeve />,
    category: 'Packaging'
  },
  {
    id: 'cup_sleeve',
    label: 'Cup Sleeve',
    description: 'Cardboard coffee cup insulator.',
    formatSpec: 'corrugated cardboard coffee cup sleeve',
    subjectNoun: 'cup sleeve',
    icon: <Icons.CupSleeve />,
    category: 'Packaging'
  },
  {
    id: 'caulk_tube',
    label: 'Caulk Tube',
    description: 'Construction adhesive cartridge.',
    formatSpec: 'construction adhesive caulk tube cartridge',
    subjectNoun: 'caulk tube',
    icon: <Icons.CaulkTube />,
    category: 'Packaging'
  },
  {
    id: 'cd_spindle',
    label: 'CD Spindle',
    description: 'Plastic disc cakebox.',
    formatSpec: 'plastic CD/DVD spindle cakebox',
    subjectNoun: 'CD spindle',
    icon: <Icons.CDSpindle />,
    category: 'Packaging'
  },
  {
    id: 'paint_tube_art',
    label: 'Art Paint Tube',
    description: 'Metal artist paint tube.',
    formatSpec: 'metal artist oil paint tube',
    subjectNoun: 'paint tube',
    icon: <Icons.PaintTube />,
    category: 'Packaging'
  },
  // New Items
  {
    id: 'beer_keg',
    label: 'Beer Keg',
    description: 'Stainless steel beer keg.',
    formatSpec: 'stainless steel beer keg',
    subjectNoun: 'beer keg',
    icon: <Icons.Keg />,
    category: 'Packaging'
  },
  {
    id: 'shipping_pallet',
    label: 'Wood Pallet',
    description: 'Standard wooden shipping pallet.',
    formatSpec: 'standard wooden shipping pallet',
    subjectNoun: 'wooden pallet',
    icon: <Icons.Pallet />,
    category: 'Packaging'
  },
  {
    id: 'packing_tape',
    label: 'Tape Roll',
    description: 'Roll of clear packing tape.',
    formatSpec: 'roll of clear packing tape',
    subjectNoun: 'tape roll',
    icon: <Icons.TapeRoll />,
    category: 'Packaging'
  },
  {
    id: 'shrink_wrap',
    label: 'Shrink Pack',
    description: 'Shrink wrapped bottle case.',
    formatSpec: 'case of bottles wrapped in shrink wrap plastic',
    subjectNoun: 'shrink wrap pack',
    icon: <Icons.ShrinkWrap />,
    category: 'Packaging'
  },
  {
    id: 'zip_tie',
    label: 'Zip Tie Tag',
    description: 'Security seal tag.',
    formatSpec: 'plastic security zip tie tag',
    subjectNoun: 'zip tie tag',
    icon: <Icons.ZipTie />,
    category: 'Packaging'
  }
];
