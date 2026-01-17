import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const vehicleItems: MockupItem[] = [
  {
    id: 'sedan_wrap',
    label: 'Sedan Wrap',
    description: 'Modern 4-door sedan car wrap.',
    formatSpec: 'full vinyl vehicle wrap on a modern 4-door white sedan',
    subjectNoun: 'sedan car',
    icon: <Icons.Sedan />,
    category: 'Vehicles'
  },
  {
    id: 'delivery_van',
    label: 'Delivery Van',
    description: 'Commercial cargo delivery van.',
    formatSpec: 'white commercial cargo delivery van with side branding panel',
    subjectNoun: 'delivery van',
    icon: <Icons.Van />,
    category: 'Vehicles'
  },
  {
    id: 'box_truck',
    label: 'Box Truck',
    description: 'Large commercial moving truck.',
    formatSpec: 'side view of a large white commercial box truck',
    subjectNoun: 'box truck',
    icon: <Icons.BoxTruck />,
    category: 'Vehicles'
  },
  {
    id: 'pickup_truck',
    label: 'Pickup Truck',
    description: 'Heavy duty pickup truck.',
    formatSpec: 'heavy duty crew cab pickup truck',
    subjectNoun: 'pickup truck',
    icon: <Icons.Pickup />,
    category: 'Vehicles'
  },
  {
    id: 'city_bus',
    label: 'City Bus',
    description: 'City transit bus advertisement.',
    formatSpec: 'side advertisement panel on a city transit bus',
    subjectNoun: 'city bus',
    icon: <Icons.Bus />,
    category: 'Vehicles'
  },
  {
    id: 'sports_car',
    label: 'Sports Car',
    description: 'Luxury high-performance sports car.',
    formatSpec: 'sleek luxury high-performance sports car',
    subjectNoun: 'sports car',
    icon: <Icons.SportsCar />,
    category: 'Vehicles'
  },
  {
    id: 'food_truck',
    label: 'Food Truck',
    description: 'Street food truck service window.',
    formatSpec: 'street food truck service window side',
    subjectNoun: 'food truck',
    icon: <Icons.FoodTruck />,
    category: 'Vehicles'
  },
  {
    id: 'motorcycle',
    label: 'Motorcycle',
    description: 'Sport bike motorcycle.',
    formatSpec: 'sport bike motorcycle fairing',
    subjectNoun: 'motorcycle',
    icon: <Icons.Motorcycle />,
    category: 'Vehicles'
  },
  {
    id: 'bicycle',
    label: 'Bicycle',
    description: 'Urban city bicycle frame.',
    formatSpec: 'urban city bicycle frame',
    subjectNoun: 'bicycle',
    icon: <Icons.Bicycle />,
    category: 'Vehicles'
  },
  {
    id: 'trailer',
    label: 'Cargo Trailer',
    description: 'Enclosed cargo trailer.',
    formatSpec: 'enclosed white cargo trailer',
    subjectNoun: 'trailer',
    icon: <Icons.Trailer />,
    category: 'Vehicles'
  },
  {
    id: 'private_jet',
    label: 'Private Jet',
    description: 'Business jet fuselage.',
    formatSpec: 'white private business jet fuselage',
    subjectNoun: 'private jet',
    icon: <Icons.Plane />,
    category: 'Vehicles'
  },
  {
    id: 'boat_hull',
    label: 'Speed Boat',
    description: 'Motorboat hull branding.',
    formatSpec: 'side hull of a modern recreational motorboat',
    subjectNoun: 'speed boat',
    icon: <Icons.Boat />,
    category: 'Vehicles'
  }
];