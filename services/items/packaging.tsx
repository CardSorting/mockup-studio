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
    description: 'Resealable stand-up food pouch.',
    formatSpec: 'matte stand-up resealable food pouch',
    subjectNoun: 'food pouch',
    icon: <Icons.CoffeeBag />, 
    category: 'Packaging'
  },
  {
    id: 'flow_wrap',
    label: 'Candy Wrapper',
    description: 'Shiny foil flow wrap packaging.',
    formatSpec: 'shiny foil flow wrap candy bar packaging',
    subjectNoun: 'candy wrapper',
    icon: <Icons.FlowWrap />,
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
    id: 'glass_soda',
    label: 'Glass Soda',
    description: 'Classic glass soda bottle.',
    formatSpec: 'classic glass soda bottle with metal cap and condensation',
    subjectNoun: 'soda bottle',
    icon: <Icons.Beer />, // Reusing similar shape or update if needed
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
    id: 'burger_box',
    label: 'Burger Box',
    description: 'Paperboard clamshell burger box.',
    formatSpec: 'closed paperboard clam-shell burger box',
    subjectNoun: 'burger box',
    icon: <Icons.BurgerBox />,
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
    id: 'cereal_box',
    label: 'Cereal Box',
    description: 'Standard cardboard cereal box.',
    formatSpec: 'standard cardboard cereal box packaging',
    subjectNoun: 'cereal box',
    icon: <Icons.CerealBox />,
    category: 'Packaging'
  },
  {
    id: 'soda_can',
    label: 'Soda Can',
    description: '12oz aluminum beverage can.',
    formatSpec: '12oz aluminum beverage can with cold condensation drops',
    subjectNoun: 'soda can',
    icon: <Icons.SodaCan />,
    category: 'Packaging'
  },
  {
    id: 'ice_cream_tub',
    label: 'Ice Cream Pint',
    description: 'Paper ice cream pint container.',
    formatSpec: 'paper ice cream pint container packaging',
    subjectNoun: 'ice cream tub',
    icon: <Icons.IceCream />,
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
    id: 'candy_bar',
    label: 'Chocolate Bar',
    description: 'Foil chocolate bar wrapper.',
    formatSpec: 'chocolate bar foil wrapper packaging',
    subjectNoun: 'candy bar',
    icon: <Icons.Candy />,
    category: 'Packaging'
  },
  {
    id: 'juice_box',
    label: 'Juice Box',
    description: 'Tetra Pak juice box.',
    formatSpec: 'tetra pak juice box beverage packaging',
    subjectNoun: 'juice box',
    icon: <Icons.Juice />,
    category: 'Packaging'
  },
  {
    id: 'coffee_cup',
    label: 'Coffee Cup',
    description: 'Paper takeout cup with sleeve.',
    formatSpec: 'paper takeaway coffee cup with lid and sleeve',
    subjectNoun: 'coffee cup',
    icon: <Icons.CoffeePaperCup />,
    category: 'Packaging'
  },
  {
    id: 'takeout_box',
    label: 'Takeout Box',
    description: 'Paper food takeout container.',
    formatSpec: 'paper takeout food box container',
    subjectNoun: 'takeout box',
    icon: <Icons.TakeoutBox />,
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
    id: 'chips_bag',
    label: 'Chips Bag',
    description: 'Foil snack chips bag.',
    formatSpec: 'crinkled foil snack chips bag',
    subjectNoun: 'chips bag',
    icon: <Icons.ChipsBag />,
    category: 'Packaging'
  },
  {
    id: 'coffee_bag',
    label: 'Coffee Bag',
    description: 'Stand-up pouch coffee bag.',
    formatSpec: 'stand-up pouch coffee bean bag packaging',
    subjectNoun: 'coffee bag',
    icon: <Icons.CoffeeBag />,
    category: 'Packaging'
  },
  {
    id: 'wine_bottle',
    label: 'Wine Bottle',
    description: 'Glass wine bottle with label.',
    formatSpec: 'green glass wine bottle with paper label',
    subjectNoun: 'wine bottle',
    icon: <Icons.WineBottle />,
    category: 'Packaging'
  },
  {
    id: 'liquor_bottle',
    label: 'Liquor Bottle',
    description: 'Square glass liquor bottle.',
    formatSpec: 'square glass liquor spirit bottle',
    subjectNoun: 'liquor bottle',
    icon: <Icons.LiquorBottle />,
    category: 'Packaging'
  },
  {
    id: 'beer_bottle',
    label: 'Beer Bottle',
    description: 'Amber glass beer bottle.',
    formatSpec: 'amber glass beer bottle with condensation',
    subjectNoun: 'beer bottle',
    icon: <Icons.Beer />,
    category: 'Packaging'
  },
  {
    id: 'tin_can',
    label: 'Food Tin',
    description: 'Metal food tin can.',
    formatSpec: 'metal food tin can packaging',
    subjectNoun: 'tin can',
    icon: <Icons.Tin />,
    category: 'Packaging'
  },
  {
    id: 'pizza_box',
    label: 'Pizza Box',
    description: 'Cardboard pizza box.',
    formatSpec: 'cardboard pizza box packaging',
    subjectNoun: 'pizza box',
    icon: <Icons.Pizza />,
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
  }
];