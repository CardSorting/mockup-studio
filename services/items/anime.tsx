import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const animeItems: MockupItem[] = [
  {
    id: 'wall_scroll',
    label: 'Wall Scroll',
    description: 'Fabric wall scroll poster.',
    formatSpec: 'anime fabric wall scroll poster hanging on a wall',
    subjectNoun: 'wall scroll',
    icon: <Icons.WallScroll />,
    category: 'Anime'
  },
  {
    id: 'dakimakura',
    label: 'Dakimakura',
    description: 'Long body pillow cover.',
    formatSpec: 'long dakimakura body pillow standing upright',
    subjectNoun: 'body pillow',
    icon: <Icons.BodyPillow />, // Reusing body pillow from Home or create new
    category: 'Anime'
  },
  {
    id: 'shikishi_board',
    label: 'Shikishi Board',
    description: 'Japanese autograph board.',
    formatSpec: 'Japanese shikishi autograph board with gold trim',
    subjectNoun: 'shikishi',
    icon: <Icons.Shikishi />,
    category: 'Anime'
  },
  {
    id: 'itabag_backpack',
    label: 'Itabag',
    description: 'Backpack with clear window display.',
    formatSpec: 'itabag backpack with clear vinyl window for displaying merchandise',
    subjectNoun: 'itabag',
    icon: <Icons.Itabag />,
    category: 'Anime'
  },
  {
    id: 'penlight',
    label: 'Penlight',
    description: 'Concert light stick.',
    formatSpec: 'glowing concert penlight stick',
    subjectNoun: 'penlight',
    icon: <Icons.Penlight />,
    category: 'Anime'
  },
  {
    id: 'omamori_charm',
    label: 'Omamori',
    description: 'Japanese fabric amulet charm.',
    formatSpec: 'fabric omamori good luck charm',
    subjectNoun: 'omamori',
    icon: <Icons.Omamori />,
    category: 'Anime'
  },
  {
    id: 'ema_board',
    label: 'Ema Board',
    description: 'Wooden prayer plaque.',
    formatSpec: 'wooden shinto ema prayer plaque',
    subjectNoun: 'ema board',
    icon: <Icons.Ema />,
    category: 'Anime'
  },
  {
    id: 'clear_file',
    label: 'Clear File',
    description: 'A4 plastic document folder.',
    formatSpec: 'A4 clear plastic document file folder',
    subjectNoun: 'clear file',
    icon: <Icons.ClearFile />,
    category: 'Anime'
  },
  {
    id: 'happi_coat',
    label: 'Happi Coat',
    description: 'Traditional festival coat.',
    formatSpec: 'traditional Japanese festival happi coat',
    subjectNoun: 'happi coat',
    icon: <Icons.Happi />,
    category: 'Anime'
  },
  {
    id: 'uchiwa_fan',
    label: 'Uchiwa Fan',
    description: 'Plastic hand fan.',
    formatSpec: 'plastic uchiwa hand fan',
    subjectNoun: 'uchiwa fan',
    icon: <Icons.Uchiwa />,
    category: 'Anime'
  },
  {
    id: 'manga_volume',
    label: 'Manga Volume',
    description: 'Tankobon manga book.',
    formatSpec: 'tankobon manga volume book cover',
    subjectNoun: 'manga book',
    icon: <Icons.Tankobon />,
    category: 'Anime'
  },
  {
    id: 'doujinshi',
    label: 'Doujinshi',
    description: 'Thin fan comic book.',
    formatSpec: 'thin A5 doujinshi fan comic book',
    subjectNoun: 'doujinshi',
    icon: <Icons.Doujinshi />,
    category: 'Anime'
  },
  {
    id: 'nesoberi_plush',
    label: 'Nesoberi',
    description: 'Lying down plush doll.',
    formatSpec: 'large lying down nesoberi plush doll',
    subjectNoun: 'nesoberi plush',
    icon: <Icons.Nesoberi />,
    category: 'Anime'
  },
  {
    id: 'acrylic_standee_anime',
    label: 'Acrylic Standee',
    description: 'Character stand figure.',
    formatSpec: 'clear acrylic character standee figure',
    subjectNoun: 'acrylic standee',
    icon: <Icons.AcrylicStandee />,
    category: 'Anime'
  },
  {
    id: 'button_badge_anime',
    label: 'Can Badge',
    description: 'Round metal button badge.',
    formatSpec: 'shiny round metal can badge button',
    subjectNoun: 'can badge',
    icon: <Icons.Pin />,
    category: 'Anime'
  }
];