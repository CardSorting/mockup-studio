
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const packagingItems: MockupItem[] = [
  {
    id: 'protein_tub',
    label: 'Protein Tub',
    description: 'Large plastic supplement tub.',
    formatSpec: 'large black plastic protein powder supplement tub',
    subjectNoun: 'supplement tub',
    icon: <Icons.ProteinTub />,
    category: 'Packaging'
  },
  {
    id: 'standup_pouch',
    label: 'Stand-up Pouch',
    description: 'Resealable stand-up pouch.',
    formatSpec: 'matte stand-up resealable packaging pouch',
    subjectNoun: 'packaging pouch',
    icon: <Icons.CoffeeBag />, 
    category: 'Packaging'
  },
  {
    id: 'detergent_bottle',
    label: 'Detergent Jug',
    description: 'Plastic handle liquid detergent bottle.',
    formatSpec: 'opaque plastic liquid laundry detergent jug',
    subjectNoun: 'detergent bottle',
    icon: <Icons.DetergentBottle />,
    category: 'Packaging'
  },
  {
    id: 'tube_box',
    label: 'Toothpaste Box',
    description: 'Long rectangular toothpaste box.',
    formatSpec: 'long rectangular paperboard toothpaste box',
    subjectNoun: 'toothpaste box',
    icon: <Icons.TubeBox />,
    category: 'Packaging'
  },
  {
    id: 'spout_pouch',
    label: 'Spout Pouch',
    description: 'Liquid spout squeeze pouch.',
    formatSpec: 'plastic spout squeeze pouch packaging',
    subjectNoun: 'spout pouch',
    icon: <Icons.SpoutPouch />,
    category: 'Packaging'
  },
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
    id: 'mailer_box',
    label: 'Mailer Box',
    description: 'E-commerce subscription mailer box.',
    formatSpec: 'open cardboard subscription mailer box',
    subjectNoun: 'mailer box',
    icon: <Icons.MailerBox />,
    category: 'Packaging'
  },
  {
    id: 'soap_box',
    label: 'Soap Bar Box',
    description: 'Small rectangular soap box.',
    formatSpec: 'small rectangular paperboard soap bar box',
    subjectNoun: 'soap box',
    icon: <Icons.SoapBox />,
    category: 'Packaging'
  },
  {
    id: 'cream_jar',
    label: 'Cosmetic Jar',
    description: 'Glass cream/cosmetic jar.',
    formatSpec: 'luxury glass cosmetic cream jar packaging',
    subjectNoun: 'cream jar',
    icon: <Icons.CreamJar />,
    category: 'Packaging'
  },
  {
    id: 'pump_bottle',
    label: 'Pump Bottle',
    description: 'Lotion bottle with pump dispenser.',
    formatSpec: 'plastic lotion bottle with pump dispenser',
    subjectNoun: 'pump bottle',
    icon: <Icons.PumpBottle />,
    category: 'Packaging'
  },
  {
    id: 'spray_bottle',
    label: 'Spray Bottle',
    description: 'Plastic spray bottle.',
    formatSpec: 'plastic spray bottle packaging',
    subjectNoun: 'spray bottle',
    icon: <Icons.SprayBottle />,
    category: 'Packaging'
  },
  {
    id: 'shopping_bag',
    label: 'Shopping Bag',
    description: 'Retail paper shopping bag.',
    formatSpec: 'paper retail shopping bag with handles',
    subjectNoun: 'shopping bag',
    icon: <Icons.ShopBag />,
    category: 'Packaging'
  },
  {
    id: 'shipping_box',
    label: 'Shipping Box',
    description: 'Corrugated cardboard delivery box.',
    formatSpec: 'corrugated cardboard delivery shipping box',
    subjectNoun: 'shipping box',
    icon: <Icons.ShipBox />,
    category: 'Packaging'
  },
  {
    id: 'vitamin_bottle',
    label: 'Vitamin Bottle',
    description: 'Plastic supplement bottle.',
    formatSpec: 'plastic supplement vitamin bottle packaging',
    subjectNoun: 'vitamin bottle',
    icon: <Icons.VitaminBottle />,
    category: 'Packaging'
  },
  {
    id: 'dropper_bottle',
    label: 'Dropper Bottle',
    description: 'Glass cosmetic dropper bottle.',
    formatSpec: 'glass cosmetic dropper bottle packaging',
    subjectNoun: 'dropper bottle',
    icon: <Icons.Dropper />,
    category: 'Packaging'
  },
  {
    id: 'cosmetic_tube',
    label: 'Cosmetic Tube',
    description: 'Soft plastic squeeze tube.',
    formatSpec: 'soft plastic cosmetic squeeze tube',
    subjectNoun: 'cosmetic tube',
    icon: <Icons.CosmeticTube />,
    category: 'Packaging'
  },
  {
    id: 'retail_box',
    label: 'Product Box',
    description: 'Square retail packaging box.',
    formatSpec: 'square paperboard retail product box',
    subjectNoun: 'product box',
    icon: <Icons.Box />,
    category: 'Packaging'
  },
  // --- NEW ITEMS ---
  {
    id: 'bubble_mailer',
    label: 'Bubble Mailer',
    description: 'Padded shipping envelope.',
    formatSpec: 'padded bubble mailer shipping envelope',
    subjectNoun: 'bubble mailer',
    icon: <Icons.BubbleMailer />,
    category: 'Packaging'
  },
  {
    id: 'shoe_box',
    label: 'Shoe Box',
    description: 'Rectangular cardboard shoe box.',
    formatSpec: 'rectangular cardboard shoe box with lid',
    subjectNoun: 'shoe box',
    icon: <Icons.ShoeBox />,
    category: 'Packaging'
  },
  {
    id: 'tissue_box',
    label: 'Tissue Box',
    description: 'Square facial tissue box.',
    formatSpec: 'square facial tissue box',
    subjectNoun: 'tissue box',
    icon: <Icons.TissueBox />,
    category: 'Packaging'
  },
  {
    id: 'matchbox',
    label: 'Matchbox',
    description: 'Small slide drawer box.',
    formatSpec: 'small rectangular matchbox with slide drawer',
    subjectNoun: 'matchbox',
    icon: <Icons.Matchbox />,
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
    id: 'deodorant_stick',
    label: 'Deodorant',
    description: 'Plastic deodorant stick container.',
    formatSpec: 'plastic oval deodorant stick container',
    subjectNoun: 'deodorant stick',
    icon: <Icons.Deodorant />,
    category: 'Packaging'
  },
  {
    id: 'lipstick',
    label: 'Lipstick',
    description: 'Luxury lipstick tube.',
    formatSpec: 'luxury cosmetic lipstick tube container',
    subjectNoun: 'lipstick',
    icon: <Icons.Lipstick />,
    category: 'Packaging'
  },
  {
    id: 'mascara',
    label: 'Mascara',
    description: 'Mascara wand tube.',
    formatSpec: 'cosmetic mascara tube',
    subjectNoun: 'mascara tube',
    icon: <Icons.Mascara />,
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
    id: 'perfume_bottle',
    label: 'Perfume Bottle',
    description: 'Glass fragrance bottle.',
    formatSpec: 'elegant glass perfume bottle',
    subjectNoun: 'perfume bottle',
    icon: <Icons.Perfume />,
    category: 'Packaging'
  },
  {
    id: 'shampoo_bottle',
    label: 'Shampoo Bottle',
    description: 'Tall plastic shampoo bottle.',
    formatSpec: 'tall plastic shampoo or conditioner bottle',
    subjectNoun: 'shampoo bottle',
    icon: <Icons.Shampoo />,
    category: 'Packaging'
  },
  {
    id: 'cleaner_spray',
    label: 'Trigger Spray',
    description: 'Household cleaning spray bottle.',
    formatSpec: 'plastic household cleaner spray bottle with trigger',
    subjectNoun: 'spray bottle',
    icon: <Icons.TriggerSpray />,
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
    id: 'kraft_pouch',
    label: 'Kraft Pouch',
    description: 'Paper stand-up pouch.',
    formatSpec: 'brown kraft paper stand-up pouch',
    subjectNoun: 'kraft pouch',
    icon: <Icons.KraftPouch />,
    category: 'Packaging'
  },
  {
    id: 'wine_box',
    label: 'Wine Box',
    description: 'Single bottle wine box.',
    formatSpec: 'tall rectangular single bottle wine box',
    subjectNoun: 'wine box',
    icon: <Icons.WineBox />,
    category: 'Packaging'
  },
  {
    id: 'hanging_box',
    label: 'Hang Tab Box',
    description: 'Retail box with euro hanger.',
    formatSpec: 'small retail box with hanging tab',
    subjectNoun: 'hanging box',
    icon: <Icons.HangTabBox />,
    category: 'Packaging'
  },
  {
    id: 'pillow_box',
    label: 'Pillow Box',
    description: 'Curved pillow gift box.',
    formatSpec: 'cardboard pillow box packaging',
    subjectNoun: 'pillow box',
    icon: <Icons.PillowBox />,
    category: 'Packaging'
  },
  {
    id: 'gable_box',
    label: 'Gable Box',
    description: 'Box with handle top.',
    formatSpec: 'cardboard gable box with handle',
    subjectNoun: 'gable box',
    icon: <Icons.GableBox />,
    category: 'Packaging'
  },
  {
    id: 'diecut_bag',
    label: 'Merch Bag',
    description: 'Plastic die-cut handle bag.',
    formatSpec: 'plastic shopping bag with die-cut handle',
    subjectNoun: 'merchandise bag',
    icon: <Icons.DieCutBag />,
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
  }
];