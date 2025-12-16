import React from 'react';
import { MockupItem } from '../types';
import { Icons } from '../components/MockupIcons';

export const MOCKUP_ITEMS: MockupItem[] = [
  // Prints
  {
    id: 'print_4x6',
    label: '4x6 Print',
    description: 'Standard postcard size photo print.',
    formatSpec: '4x6 inch photo print',
    subjectNoun: 'photo print',
    icon: <Icons.Print />,
    category: 'Print'
  },
  {
    id: 'atc_card',
    label: 'Trade Card',
    description: '2.5 x 3.5 inch collectible card.',
    formatSpec: '2.5 x 3.5 inch Artist Trading Card (ATC)',
    subjectNoun: 'trading card',
    icon: <Icons.Card />,
    category: 'Print'
  },
  {
    id: 'notebook',
    label: 'Notebook',
    description: 'Spiral bound notebook.',
    formatSpec: 'spiral bound notebook',
    subjectNoun: 'notebook',
    icon: <Icons.Notebook />,
    category: 'Print'
  },
  {
    id: 'greeting_card',
    label: 'Greeting Card',
    description: 'Folded 5x7 greeting card.',
    formatSpec: 'folded 5x7 greeting card',
    subjectNoun: 'greeting card',
    icon: <Icons.GreetingCard />,
    category: 'Print'
  },
  {
    id: 'sticker',
    label: 'Sticker',
    description: 'Die-cut vinyl sticker decal.',
    formatSpec: 'die-cut vinyl sticker',
    subjectNoun: 'vinyl sticker',
    icon: <Icons.Sticker />,
    category: 'Print'
  },
  {
    id: 'flag',
    label: 'Flag',
    description: 'Polyester fabric wall flag with grommets.',
    formatSpec: 'polyester fabric wall flag with grommets',
    subjectNoun: 'wall flag',
    icon: <Icons.Flag />,
    category: 'Print'
  },
  {
    id: 'banner',
    label: 'Banner',
    description: 'Large vinyl wall banner with grommets.',
    formatSpec: 'large vinyl wall banner with grommets',
    subjectNoun: 'vinyl banner',
    icon: <Icons.Banner />,
    category: 'Print'
  },
  {
    id: 'poster',
    label: 'Poster',
    description: 'Large vertical wall poster.',
    formatSpec: 'large vertical wall poster',
    subjectNoun: 'wall poster',
    icon: <Icons.Poster />,
    category: 'Print'
  },
  {
    id: 'canvas_print',
    label: 'Canvas Print',
    description: 'Wrapped canvas wall art.',
    formatSpec: 'stretched canvas wall art print',
    subjectNoun: 'canvas print',
    icon: <Icons.Canvas />,
    category: 'Print'
  },
  {
    id: 'bookmark',
    label: 'Bookmark',
    description: 'Cardstock bookmark with tassel.',
    formatSpec: '2x6 inch cardstock bookmark with tassel',
    subjectNoun: 'bookmark',
    icon: <Icons.Bookmark />,
    category: 'Print'
  },
  {
    id: 'album_cover',
    label: 'Album Cover',
    description: 'Standard CD jewel case album cover.',
    formatSpec: 'music album CD jewel case',
    subjectNoun: 'album cover',
    icon: <Icons.Album />,
    category: 'Print'
  },
  {
    id: 'vinyl_record',
    label: 'Vinyl Record',
    description: '12-inch vinyl record LP sleeve.',
    formatSpec: '12-inch vinyl record LP sleeve',
    subjectNoun: 'vinyl record',
    icon: <Icons.Vinyl />,
    category: 'Print'
  },

  // Apparel
  {
    id: 'tshirt',
    label: 'T-Shirt',
    description: 'Classic white cotton crew neck t-shirt.',
    formatSpec: 'white cotton crew neck t-shirt',
    subjectNoun: 't-shirt',
    icon: <Icons.SimpleShirt />,
    category: 'Apparel'
  },
  {
    id: 'sweatshirt',
    label: 'Sweatshirt',
    description: 'Heavyweight cotton crewneck sweatshirt.',
    formatSpec: 'heavyweight cotton crewneck sweatshirt',
    subjectNoun: 'sweatshirt',
    icon: <Icons.Sweatshirt />,
    category: 'Apparel'
  },
  {
    id: 'hoodie',
    label: 'Hoodie',
    description: 'Comfortable fleece pullover hoodie.',
    formatSpec: 'fleece pullover hoodie',
    subjectNoun: 'hoodie',
    icon: <Icons.Hoodie />,
    category: 'Apparel'
  },
  {
    id: 'baby_jumper',
    label: 'Baby Jumper',
    description: 'Soft cotton baby one-piece bodysuit.',
    formatSpec: 'white cotton baby one-piece bodysuit',
    subjectNoun: 'baby bodysuit',
    icon: <Icons.BabyOnePiece />,
    category: 'Apparel'
  },
  {
    id: 'sweatpants',
    label: 'Sweatpants',
    description: 'Cotton fleece jogger sweatpants.',
    formatSpec: 'cotton fleece jogger sweatpants',
    subjectNoun: 'sweatpants',
    icon: <Icons.Pants />,
    category: 'Apparel'
  },
  {
    id: 'socks',
    label: 'Socks',
    description: 'Crew length cotton socks.',
    formatSpec: 'knit cotton crew socks',
    subjectNoun: 'pair of socks',
    icon: <Icons.Socks />,
    category: 'Apparel'
  },
  {
    id: 'apron',
    label: 'Apron',
    description: 'Cotton canvas kitchen apron.',
    formatSpec: 'cotton canvas kitchen apron',
    subjectNoun: 'apron',
    icon: <Icons.Apron />,
    category: 'Apparel'
  },

  // Accessories
  {
    id: 'tote',
    label: 'Tote Bag',
    description: 'Natural beige cotton canvas tote bag.',
    formatSpec: 'natural cotton canvas tote bag',
    subjectNoun: 'tote bag',
    icon: <Icons.Tote />,
    category: 'Accessories'
  },
  {
    id: 'jet_tag',
    label: 'Jet Tag',
    description: 'Embroidered fabric keychain flight tag.',
    formatSpec: 'embroidered fabric flight tag keychain',
    subjectNoun: 'jet tag keychain',
    icon: <Icons.JetTag />,
    category: 'Accessories'
  },
  {
    id: 'phonecase',
    label: 'Case',
    description: 'Glossy hard shell smartphone case.',
    formatSpec: 'smartphone case',
    subjectNoun: 'phone case',
    icon: <Icons.Phone />,
    category: 'Accessories'
  },
  {
    id: 'smartwatch',
    label: 'Smartwatch',
    description: 'Digital smartwatch screen interface.',
    formatSpec: 'smartwatch screen wallpaper interface',
    subjectNoun: 'smartwatch',
    icon: <Icons.Smartwatch />,
    category: 'Accessories'
  },
  {
    id: 'pin_button',
    label: 'Pin',
    description: 'Round glossy metal pin button.',
    formatSpec: 'round glossy pinback button',
    subjectNoun: 'pin button',
    icon: <Icons.Pin />,
    category: 'Accessories'
  },
  {
    id: 'enamel_pin',
    label: 'Enamel Pin',
    description: 'Hard enamel metal lapel pin.',
    formatSpec: 'hard enamel metal lapel pin',
    subjectNoun: 'enamel pin',
    icon: <Icons.EnamelPin />,
    category: 'Accessories'
  },
  {
    id: 'challenge_coin',
    label: 'Challenge Coin',
    description: 'Metal challenge coin with relief detail.',
    formatSpec: 'metal challenge coin with 3D relief',
    subjectNoun: 'challenge coin',
    icon: <Icons.ChallengeCoin />,
    category: 'Accessories'
  },
  {
    id: 'keychain',
    label: 'Keychain',
    description: 'Clear acrylic charm keychain.',
    formatSpec: 'clear acrylic keychain charm with metal ring',
    subjectNoun: 'acrylic keychain',
    icon: <Icons.Keychain />,
    category: 'Accessories'
  },
  {
    id: 'guitar_pick',
    label: 'Guitar Pick',
    description: 'Standard celluloid guitar pick.',
    formatSpec: 'custom printed guitar pick',
    subjectNoun: 'guitar pick',
    icon: <Icons.GuitarPick />,
    category: 'Accessories'
  },
  {
    id: 'car_wrap',
    label: 'Car Wrap',
    description: 'Full vinyl vehicle wrap design.',
    formatSpec: 'vinyl vehicle wrap on a modern sedan',
    subjectNoun: 'car wrap',
    icon: <Icons.Car />,
    category: 'Accessories'
  },
  {
    id: 'lighter',
    label: 'Lighter',
    description: 'Custom printed pocket lighter.',
    formatSpec: 'custom printed pocket lighter',
    subjectNoun: 'lighter',
    icon: <Icons.Lighter />,
    category: 'Accessories'
  },
  {
    id: 'lip_balm',
    label: 'Lip Balm',
    description: 'Standard lip balm tube.',
    formatSpec: 'lip balm tube label',
    subjectNoun: 'lip balm tube',
    icon: <Icons.LipBalm />,
    category: 'Accessories'
  },
  {
    id: 'lanyard',
    label: 'Lanyard',
    description: 'Polyester neck lanyard.',
    formatSpec: 'polyester neck lanyard',
    subjectNoun: 'lanyard',
    icon: <Icons.Lanyard />,
    category: 'Accessories'
  },
  {
    id: 'stress_ball',
    label: 'Stress Ball',
    description: 'Round foam stress reliever.',
    formatSpec: 'round foam stress ball',
    subjectNoun: 'stress ball',
    icon: <Icons.StressBall />,
    category: 'Accessories'
  },

  // Home
  {
    id: 'mug',
    label: 'Mug',
    description: '11oz white ceramic coffee mug.',
    formatSpec: '11oz white ceramic coffee mug',
    subjectNoun: 'coffee mug',
    icon: <Icons.Mug />,
    category: 'Home'
  },
  {
    id: 'glass_cup',
    label: 'Glass Cup',
    description: '16oz can-shaped glass cup.',
    formatSpec: '16oz can-shaped glass cup',
    subjectNoun: 'glass cup',
    icon: <Icons.GlassCup />,
    category: 'Home'
  },
  {
    id: 'mousepad',
    label: 'Mousepad',
    description: 'Standard 9x8 inch fabric mousepad.',
    formatSpec: 'standard rectangular fabric mousepad',
    subjectNoun: 'mousepad',
    icon: <Icons.Mousepad />,
    category: 'Home'
  },
  {
    id: 'playmat',
    label: 'Playmat',
    description: 'Large 24x14 inch desk/game mat.',
    formatSpec: '24x14 inch desk playmat',
    subjectNoun: 'playmat',
    icon: <Icons.Playmat />,
    category: 'Home'
  },
  {
    id: 'blanket',
    label: 'Blanket',
    description: 'Soft plush fleece throw blanket.',
    formatSpec: 'soft plush fleece throw blanket',
    subjectNoun: 'fleece blanket',
    icon: <Icons.Blanket />,
    category: 'Home'
  },
  {
    id: 'candle',
    label: 'Candle',
    description: 'Glass jar soy wax candle.',
    formatSpec: 'glass jar scented candle',
    subjectNoun: 'candle jar',
    icon: <Icons.Candle />,
    category: 'Home'
  },
  {
    id: 'cutout',
    label: 'Cutout',
    description: 'Life-size cardboard cutout standee.',
    formatSpec: 'life-size freestanding cardboard cutout standee',
    subjectNoun: 'cardboard cutout',
    icon: <Icons.Cutout />,
    category: 'Home'
  },
  {
    id: 'anime_figure',
    label: 'Scale Figure',
    description: 'PVC scale anime character figure.',
    formatSpec: 'PVC anime character scale figure',
    subjectNoun: 'anime figure',
    icon: <Icons.AnimeFigure />,
    category: 'Home'
  },
  {
    id: 'plush',
    label: 'Chibi Plush',
    description: 'Soft stuffed chibi character plush toy.',
    formatSpec: 'soft stuffed chibi plush toy character',
    subjectNoun: 'plush toy',
    icon: <Icons.Plush />,
    category: 'Home'
  },
  {
    id: 'capsule_toy',
    label: 'Gachapon',
    description: 'Plastic capsule toy figure.',
    formatSpec: 'gachapon capsule toy figure',
    subjectNoun: 'capsule toy',
    icon: <Icons.CapsuleToy />,
    category: 'Home'
  },
  {
    id: 'body_pillow',
    label: 'Body Pillow',
    description: 'Long Dakimakura body pillow.',
    formatSpec: 'long dakimakura body pillow',
    subjectNoun: 'body pillow',
    icon: <Icons.BodyPillow />,
    category: 'Home'
  },
  {
    id: 'koozie',
    label: 'Koozie',
    description: 'Foam can cooler sleeve.',
    formatSpec: 'foam drink koozie can cooler',
    subjectNoun: 'koozie',
    icon: <Icons.Koozie />,
    category: 'Home'
  }
];
