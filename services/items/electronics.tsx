import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const electronicsItems: MockupItem[] = [
  {
    id: 'smartphone_screen',
    label: 'Smartphone',
    description: 'High-end bezel-less smartphone.',
    formatSpec: 'high-end bezel-less smartphone screen displaying the design',
    subjectNoun: 'smartphone',
    icon: <Icons.Smartphone />,
    category: 'Electronics'
  },
  {
    id: 'tablet_screen',
    label: 'Tablet',
    description: 'Pro tablet device screen.',
    formatSpec: 'professional tablet device screen displaying the design',
    subjectNoun: 'tablet',
    icon: <Icons.Tablet />,
    category: 'Electronics'
  },
  {
    id: 'laptop_screen',
    label: 'Laptop',
    description: 'Modern aluminum laptop screen.',
    formatSpec: 'modern aluminum laptop screen displaying the design',
    subjectNoun: 'laptop',
    icon: <Icons.Laptop />,
    category: 'Electronics'
  },
  {
    id: 'monitor_screen',
    label: 'Desktop Monitor',
    description: 'Widescreen desktop monitor.',
    formatSpec: 'widescreen desktop monitor display',
    subjectNoun: 'monitor',
    icon: <Icons.Monitor />,
    category: 'Electronics'
  },
  {
    id: 'headphones',
    label: 'Headphones',
    description: 'Over-ear noise canceling headphones.',
    formatSpec: 'outer ear cup of modern noise-canceling headphones',
    subjectNoun: 'headphones',
    icon: <Icons.Headphones />,
    category: 'Electronics'
  },
  {
    id: 'vr_headset',
    label: 'VR Headset',
    description: 'Virtual reality headset visor.',
    formatSpec: 'front surface of a modern white VR headset visor',
    subjectNoun: 'VR headset',
    icon: <Icons.VRHeadset />,
    category: 'Electronics'
  },
  {
    id: 'drone',
    label: 'Drone',
    description: 'Camera drone top shell.',
    formatSpec: 'top body shell of a quadcopter camera drone',
    subjectNoun: 'drone',
    icon: <Icons.Drone />,
    category: 'Electronics'
  },
  {
    id: 'dslr_camera',
    label: 'Camera',
    description: 'Mirrorless camera body skin.',
    formatSpec: 'vinyl skin on a professional mirrorless camera body',
    subjectNoun: 'camera',
    icon: <Icons.Camera />,
    category: 'Electronics'
  },
  {
    id: 'game_console',
    label: 'Game Console',
    description: 'Next-gen gaming console panel.',
    formatSpec: 'side panel of a next-generation white gaming console',
    subjectNoun: 'gaming console',
    icon: <Icons.Console />,
    category: 'Electronics'
  },
  {
    id: 'game_controller',
    label: 'Controller',
    description: 'Wireless gaming controller faceplate.',
    formatSpec: 'front faceplate of a wireless gaming controller',
    subjectNoun: 'controller',
    icon: <Icons.Controller />,
    category: 'Electronics'
  },
  {
    id: 'smart_speaker',
    label: 'Smart Speaker',
    description: 'Fabric mesh smart speaker.',
    formatSpec: 'fabric mesh cover of a cylindrical smart home speaker',
    subjectNoun: 'smart speaker',
    icon: <Icons.SmartSpeaker />,
    category: 'Electronics'
  },
  {
    id: 'mechanical_keyboard',
    label: 'Keyboard',
    description: 'Custom mechanical keyboard keycaps.',
    formatSpec: 'custom keycaps on a high-end mechanical keyboard',
    subjectNoun: 'mechanical keyboard',
    icon: <Icons.Keyboard />,
    category: 'Electronics'
  },
  {
    id: 'gaming_mouse',
    label: 'Gaming Mouse',
    description: 'Ergonomic gaming mouse.',
    formatSpec: 'top shell of an ergonomic wireless gaming mouse',
    subjectNoun: 'gaming mouse',
    icon: <Icons.Mouse />,
    category: 'Electronics'
  },
  {
    id: 'external_ssd',
    label: 'Portable SSD',
    description: 'Portable external solid state drive.',
    formatSpec: 'flat surface of a portable external SSD drive',
    subjectNoun: 'SSD drive',
    icon: <Icons.SSD />,
    category: 'Electronics'
  },
  {
    id: 'wifi_router',
    label: 'Mesh Router',
    description: 'Modern mesh Wi-Fi router.',
    formatSpec: 'modern mesh wi-fi router node',
    subjectNoun: 'router',
    icon: <Icons.Router />,
    category: 'Electronics'
  }
];