import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const foodItems: MockupItem[] = [
  {
    id: 'lollipop',
    label: 'Lollipop',
    description: 'Round lollipop with wrapper.',
    formatSpec: 'round lollipop with plastic wrapper packaging',
    subjectNoun: 'lollipop',
    icon: <Icons.Lollipop />,
    category: 'Food'
  },
  {
    id: 'candy_bar',
    label: 'Chocolate Bar',
    description: 'Foil chocolate bar wrapper.',
    formatSpec: 'chocolate bar foil wrapper packaging',
    subjectNoun: 'candy bar',
    icon: <Icons.Candy />,
    category: 'Food'
  },
  {
    id: 'flow_wrap',
    label: 'Candy Wrapper',
    description: 'Shiny foil flow wrap packaging.',
    formatSpec: 'shiny foil flow wrap candy bar packaging',
    subjectNoun: 'candy wrapper',
    icon: <Icons.FlowWrap />,
    category: 'Food'
  },
  {
    id: 'chips_bag',
    label: 'Chips Bag',
    description: 'Foil snack chips bag.',
    formatSpec: 'crinkled foil snack chips bag',
    subjectNoun: 'chips bag',
    icon: <Icons.ChipsBag />,
    category: 'Food'
  },
  {
    id: 'popcorn_bucket',
    label: 'Popcorn',
    description: 'Paper popcorn bucket.',
    formatSpec: 'paper movie theater popcorn bucket',
    subjectNoun: 'popcorn bucket',
    icon: <Icons.Popcorn />,
    category: 'Food'
  },
  {
    id: 'burger_box',
    label: 'Burger Box',
    description: 'Paperboard clamshell burger box.',
    formatSpec: 'closed paperboard clam-shell burger box',
    subjectNoun: 'burger box',
    icon: <Icons.BurgerBox />,
    category: 'Food'
  },
  {
    id: 'pizza_box',
    label: 'Pizza Box',
    description: 'Cardboard pizza box.',
    formatSpec: 'cardboard pizza box packaging',
    subjectNoun: 'pizza box',
    icon: <Icons.Pizza />,
    category: 'Food'
  },
  {
    id: 'takeout_box',
    label: 'Takeout Box',
    description: 'Paper food takeout container.',
    formatSpec: 'paper takeout food box container',
    subjectNoun: 'takeout box',
    icon: <Icons.TakeoutBox />,
    category: 'Food'
  },
  {
    id: 'macaron_box',
    label: 'Macaron Box',
    description: 'Slider box for macarons.',
    formatSpec: 'paper slider box packaging for macarons',
    subjectNoun: 'macaron box',
    icon: <Icons.MacaronBox />,
    category: 'Food'
  },
  {
    id: 'donut_box',
    label: 'Donut Box',
    description: 'Flat box for donuts.',
    formatSpec: 'flat paperboard donut box packaging',
    subjectNoun: 'donut box',
    icon: <Icons.DonutBox />,
    category: 'Food'
  },
  {
    id: 'ice_cream_tub',
    label: 'Ice Cream Pint',
    description: 'Paper ice cream pint container.',
    formatSpec: 'paper ice cream pint container packaging',
    subjectNoun: 'ice cream tub',
    icon: <Icons.IceCream />,
    category: 'Food'
  },
  {
    id: 'cereal_box',
    label: 'Cereal Box',
    description: 'Standard cardboard cereal box.',
    formatSpec: 'standard cardboard cereal box packaging',
    subjectNoun: 'cereal box',
    icon: <Icons.CerealBox />,
    category: 'Food'
  },
  {
    id: 'hot_sauce',
    label: 'Hot Sauce',
    description: 'Glass hot sauce bottle.',
    formatSpec: 'glass hot sauce bottle with screw cap',
    subjectNoun: 'hot sauce bottle',
    icon: <Icons.HotSauce />,
    category: 'Food'
  },
  {
    id: 'soda_can',
    label: 'Soda Can',
    description: '12oz aluminum beverage can.',
    formatSpec: '12oz aluminum beverage can with cold condensation drops',
    subjectNoun: 'soda can',
    icon: <Icons.SodaCan />,
    category: 'Food'
  },
  {
    id: 'glass_soda',
    label: 'Glass Soda',
    description: 'Classic glass soda bottle.',
    formatSpec: 'classic glass soda bottle with metal cap and condensation',
    subjectNoun: 'soda bottle',
    icon: <Icons.Beer />, 
    category: 'Food'
  },
  {
    id: 'bubble_tea',
    label: 'Bubble Tea',
    description: 'Plastic cup with boba and straw.',
    formatSpec: 'clear plastic bubble tea cup with boba pearls and wide straw',
    subjectNoun: 'bubble tea cup',
    icon: <Icons.BubbleTea />,
    category: 'Food'
  },
  {
    id: 'coffee_cup',
    label: 'Coffee Cup',
    description: 'Paper takeout cup with sleeve.',
    formatSpec: 'paper takeaway coffee cup with lid and sleeve',
    subjectNoun: 'coffee cup',
    icon: <Icons.CoffeePaperCup />,
    category: 'Food'
  },
  {
    id: 'coffee_bag',
    label: 'Coffee Bag',
    description: 'Stand-up pouch coffee bag.',
    formatSpec: 'stand-up pouch coffee bean bag packaging',
    subjectNoun: 'coffee bag',
    icon: <Icons.CoffeeBag />,
    category: 'Food'
  },
  {
    id: 'tea_box',
    label: 'Tea Box',
    description: 'Small square tea box.',
    formatSpec: 'small square paper tea box packaging',
    subjectNoun: 'tea box',
    icon: <Icons.TeaBox />,
    category: 'Food'
  },
  {
    id: 'juice_box',
    label: 'Juice Box',
    description: 'Tetra Pak juice box.',
    formatSpec: 'tetra pak juice box beverage packaging',
    subjectNoun: 'juice box',
    icon: <Icons.Juice />,
    category: 'Food'
  },
  {
    id: 'wine_bottle',
    label: 'Wine Bottle',
    description: 'Glass wine bottle with label.',
    formatSpec: 'green glass wine bottle with paper label',
    subjectNoun: 'wine bottle',
    icon: <Icons.WineBottle />,
    category: 'Food'
  },
  {
    id: 'liquor_bottle',
    label: 'Liquor Bottle',
    description: 'Square glass liquor bottle.',
    formatSpec: 'square glass liquor spirit bottle',
    subjectNoun: 'liquor bottle',
    icon: <Icons.LiquorBottle />,
    category: 'Food'
  },
  {
    id: 'beer_bottle',
    label: 'Beer Bottle',
    description: 'Amber glass beer bottle.',
    formatSpec: 'amber glass beer bottle with condensation',
    subjectNoun: 'beer bottle',
    icon: <Icons.Beer />,
    category: 'Food'
  },
  {
    id: 'tin_can',
    label: 'Food Tin',
    description: 'Metal food tin can.',
    formatSpec: 'metal food tin can packaging',
    subjectNoun: 'tin can',
    icon: <Icons.Tin />,
    category: 'Food'
  }
];