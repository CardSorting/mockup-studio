import React from 'react';
import { MockupItem } from '../types';

// Icons for Mockup Items
const Icons = {
  Print: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Card: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9h6M9 13h6M9 17h4" />
    </svg>
  ),
  TShirt: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a2 2 0 01-2 2h-2zM17 21a4 4 0 01-4-4V5a2 2 0 002-2h4a2 2 0 012 2v12a2 2 0 01-2 2h-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h18M9 3v4M15 3v4" /> 
       {/* Simplified shirt shape */}
       <path d="M16 2H8C6 2 5 3 5 5v14c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V5c0-2-1-3-3-3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 2v4" strokeWidth={1.5} />
    </svg>
  ),
  SimpleShirt: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2H8a2 2 0 00-2 2v16a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" /> 
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 2l-4 4v4l4-2M16 2l4 4v4l-4-2" />
     </svg>
  ),
  Hoodie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2H8a2 2 0 00-2 2v16a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v6m-3-3h6" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" />
    </svg>
  ),
  Sweatshirt: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-3-3H7L4 7v11a2 2 0 002 2h12a2 2 0 002-2V7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4v3M16 4v3" />
     </svg>
  ),
  Tote: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9v11a2 2 0 002 2h8a2 2 0 002-2V9M6 9h12M9 9V5a3 3 0 016 0v4" />
     </svg>
  ),
  Mug: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5h10v11a3 3 0 01-3 3H9a3 3 0 01-3-3V5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" />
     </svg>
  ),
  Phone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 18h2" />
    </svg>
  ),
  Pin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
    </svg>
  ),
  Mousepad: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10a2 2 0 110-4 2 2 0 010 4z" />
    </svg>
  ),
  Playmat: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 5v14M17 5v14" />
     </svg>
  ),
  Blanket: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  ),
  Notebook: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Candle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11v8a2 2 0 002 2h6a2 2 0 002-2v-8m-10 0V9a2 2 0 012-2h6a2 2 0 012 2v2m-10 0h10" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5V3m0 0a2 2 0 01-2-2m2 2a2 2 0 002-2" />
    </svg>
  ),
  BabyOnePiece: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C10 2 9 3 9 4v2H6a2 2 0 00-2 2v5c0 3 2 5 2 7 0 1.5 1 2 2 2h8c1 0 2-.5 2-2 0-2 2-4 2-7V8a2 2 0 00-2-2h-3V4c0-1-1-2-3-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22v-3c0-1 1-2 3-2s3 1 3 2v3" />
    </svg>
  ),
  Sticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5h-6a4 4 0 00-4 4v6a4 4 0 004 4h6a4 4 0 004-4v-6a4 4 0 00-4-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 5l-5 5" />
    </svg>
  ),
  JetTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 21H8a2 2 0 01-2-2V5a2 2 0 012-2h8a2 2 0 012 2v14a2 2 0 01-2 2z" transform="rotate(90 12 12)" />
       <circle cx="7" cy="12" r="1.5" strokeWidth={1.5} />
    </svg>
  ),
  Flag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-8a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 21V3" />
    </svg>
  ),
  Banner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="10" rx="1" strokeWidth={1.5} />
      <circle cx="3.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="20.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="3.5" cy="14.5" r="0.5" fill="currentColor" />
      <circle cx="20.5" cy="14.5" r="0.5" fill="currentColor" />
    </svg>
  ),
  Poster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="3" width="14" height="18" rx="0" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2M15 3v2" />
    </svg>
  ),
  Cutout: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a4 4 0 100 8 4 4 0 000-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12v9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21h8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 16l-2 5M15 16l2 5" />
    </svg>
  ),
  Plush: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 00-3 3v1a1 1 0 01-1 1H7a3 3 0 00-3 3v4a3 3 0 003 3h10a3 3 0 003-3v-4a3 3 0 00-3-3h-1a1 1 0 01-1-1V7a3 3 0 00-3-3z" />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
      <circle cx="14" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  BodyPillow: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
  ),
  Car: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l2-3h10l2 3v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8z" />
      <circle cx="7" cy="15" r="1.5" strokeWidth={1.5} />
      <circle cx="17" cy="15" r="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10h14" />
    </svg>
  ),
  Keychain: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8a4 4 0 100 8 4 4 0 000-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v4" />
      <circle cx="12" cy="3" r="1.5" strokeWidth={1.5} />
    </svg>
  ),
  Bookmark: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 2h10v20l-5-4-5 4V2z" />
    </svg>
  ),
  Pants: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 3h12l-1 10 2 9h-5l-2-6-2 6H5l2-9-1-10z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5h12" />
    </svg>
  ),
  Socks: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 3h4c1 0 2 1 2 2v8c0 2 1 3 3 3h2c1 0 2 1 2 2v2c0 1-1 2-2 2H8c-2 0-4-2-4-4V5c0-1 1-2 2-2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11h4" />
    </svg>
  ),
  Koozie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6a2 2 0 012-2h6a2 2 0 012 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4V2" />
    </svg>
  ),
  Apron: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 22V10l3-5h4l3 5v12H7z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 5H7a2 2 0 00-2 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5h3a2 2 0 002 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14h4" />
    </svg>
  ),
  Lighter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="9" width="10" height="13" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 9V7a2 2 0 012-2h6a2 2 0 012 2v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 5V3" />
    </svg>
  ),
  LipBalm: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="4" width="6" height="16" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 15h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8h6" />
    </svg>
  ),
  GlassCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 5v14a2 2 0 002 2h6a2 2 0 002-2V5" />
      <ellipse cx="12" cy="5" rx="5" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12H8" opacity="0.5"/>
    </svg>
  ),
  StressBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-2 0-3 2-3 4s2 4 4 4" opacity="0.5"/>
    </svg>
  ),
  Lanyard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 20v-5c0-4 2-8 4-8s4 4 4 8v5" />
       <rect x="10" y="20" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  Album: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="3" width="18" height="18" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v18" />
       <circle cx="13" cy="12" r="5" strokeWidth={1.5} opacity="0.6"/>
       <circle cx="13" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  Vinyl: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="2" width="18" height="18" strokeWidth={1.5} />
       <circle cx="11" cy="11" r="7" strokeWidth={1.5} />
       <circle cx="11" cy="11" r="2" fill="currentColor" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 20l-3-3" opacity="0.5"/>
    </svg>
  ),
  EnamelPin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l3 6 6 1-4.5 4 1.5 6-6-3.5L6 19l1.5-6-4.5-4 6-1 3-6z" />
       <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  ),
  CapsuleToy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  AnimeFigure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a2 2 0 100 4 2 2 0 000-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10l3-1 3 1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 15l2 4 2-4" />
       <ellipse cx="12" cy="20" rx="6" ry="2" strokeWidth={1.5} />
    </svg>
  )
};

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
    id: 'keychain',
    label: 'Keychain',
    description: 'Clear acrylic charm keychain.',
    formatSpec: 'clear acrylic keychain charm with metal ring',
    subjectNoun: 'acrylic keychain',
    icon: <Icons.Keychain />,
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
