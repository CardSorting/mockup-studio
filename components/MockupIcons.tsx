import React from 'react';

export const Icons = {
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
  Polo: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2H8a2 2 0 00-2 2v16a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 2l-3 3v4l3-1M16 2l3 3v4l-3-1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 2h4" strokeOpacity="0.5" />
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
  DeskMat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth={1.5} />
      <rect x="4" y="8" width="8" height="8" rx="1" strokeWidth={1.5} opacity="0.3" />
      <rect x="14" y="9" width="6" height="6" rx="1" strokeWidth={1.5} opacity="0.3" />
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
  ),
  ChallengeCoin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7l1.5 3h3l-2.5 2 1 3-3-2-3 2 1-3-2.5-2h3z" />
    </svg>
  ),
  GuitarPick: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21C12 21 5 13 5 8a7 7 0 1114 0c0 5-7 13-7 13z" />
    </svg>
  ),
  Canvas: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 4v16M4 20h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4v16" opacity="0.5"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16" opacity="0.5"/>
    </svg>
  ),
  GreetingCard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 4h-9.5A2.5 2.5 0 007 6.5V19a1 1 0 001 1h11a1 1 0 001-1V5a1 1 0 00-1-1z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6.5l-3 2v10l4-2" />
    </svg>
  ),
  Smartwatch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 2v4M15 2v4M9 18v4M15 18v4" />
    </svg>
  ),
  Beanie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10a6 6 0 0112 0v4H6v-4z" />
      <rect x="5" y="14" width="14" height="6" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  DrawstringBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6l1-3h8l1 3v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6V3m8 3V3" />
    </svg>
  ),
  Backpack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8a4 4 0 014-4h4a4 4 0 014 4v12a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" />
      <rect x="8" y="14" width="8" height="6" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10a2 2 0 00-2 2v4a2 2 0 002 2" />
    </svg>
  ),
  Tumbler: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5l2 16h8l2-16H6z" />
      <ellipse cx="12" cy="5" rx="6" ry="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v-3" />
    </svg>
  ),
  WaterBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="9" y="2" width="6" height="3" strokeWidth={1.5} rx="1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v15a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12h10" opacity="0.5"/>
    </svg>
  ),
  Coaster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" opacity="0.5" />
    </svg>
  ),
  Headband: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="9" width="16" height="6" rx="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9v6" opacity="0.5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 9v6" opacity="0.5" />
    </svg>
  ),
  Cap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14c0-4 3-8 6-8s6 4 6 8H6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 14h3c1 0 1 2 0 2h-4" />
      <circle cx="12" cy="6" r="0.5" fill="currentColor" />
    </svg>
  ),
  TruckerHat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14c0-4 3-8 6-8s6 4 6 8H6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 14h3c1 0 1 2 0 2h-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10h6" strokeDasharray="1 1" opacity="0.7" />
    </svg>
  ),
  YogaMat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="6" cy="12" rx="3" ry="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6c1.657 0 3 2.686 3 6s-1.343 6-3 6" />
    </svg>
  ),
  Bobblehead: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="7" r="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13l-1 4 2 5h4l2-5-1-4" />
       <rect x="8" y="21" width="8" height="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11v2" />
    </svg>
  ),
  EmbroideryPatch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="7" strokeWidth={1.5} strokeDasharray="2 2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l3 3-3 3-3-3 3-3z" />
    </svg>
  ),
  CerealBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" opacity="0.5" />
    </svg>
  ),
  SodaCan: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6v12a2 1 0 002 1h6a2 1 0 002-1V6" />
      <ellipse cx="12" cy="6" rx="5" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v13" opacity="0.3" />
    </svg>
  ),
  VitaminBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8v11a2 2 0 002 2h4a2 2 0 002-2V8" />
      <rect x="7" y="3" width="10" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  ChipsBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5l2 14h10l2-14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5c0-1.5 3.5-2 7-2s7 0.5 7 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19c0 1.5 3.5 2 7 2s7-0.5 7-2" />
    </svg>
  ),
  CoffeeBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="5" width="12" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9h12" />
      <circle cx="12" cy="7" r="1" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  WineBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10v10a2 2 0 002 2h2a2 2 0 002-2V10l-2-7h-2l-2 7z" />
      <rect x="10" y="3" width="4" height="2" strokeWidth={1.5} />
      <rect x="9.5" y="13" width="5" height="4" strokeWidth={1.5} />
    </svg>
  ),
  CosmeticTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 18h10l-2-12H9L7 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 21h12" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18v3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 18v3" />
    </svg>
  ),
  Box: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Book: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  ),
  Magazine: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
  ),
  IceCream: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6l1 14h8l1-14H7z" />
      <ellipse cx="12" cy="6" rx="5" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v-2" />
    </svg>
  ),
  Candy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" opacity="0.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6v12" opacity="0.5" />
    </svg>
  ),
  Juice: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8l1-4h10l1 4v12a1 1 0 01-1 1H7a1 1 0 01-1-1V8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 4v-2h-3" />
    </svg>
  ),
  CoffeePaperCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7l2 14h8l2-14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 7h14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 3h10l-1 4H8L7 3z" />
    </svg>
  ),
  ShopBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  ShipBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11l-8-4" opacity="0.5" />
    </svg>
  ),
  Dropper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11v9a2 2 0 002 2h2a2 2 0 002-2v-9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 3h4" />
    </svg>
  ),
  Beer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 8V2h4v6l2 4v10H8V12l2-4z" />
    </svg>
  ),
  Tin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2m18 0c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2" />
    </svg>
  ),
  Pizza: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16v12H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12" />
    </svg>
  ),
  Newspaper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9" />
    </svg>
  ),
  Brochure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 21V3l6 3v18l-6-3zm0 0L3 18V6l6 3" />
    </svg>
  ),
  BizCard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="16" height="10" rx="1" strokeWidth={1.5} fill="white"/>
      <rect x="6" y="8" width="16" height="10" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  CreamJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h12v7a2 2 0 01-2 2H8a2 2 0 01-2-2v-7z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10a2 2 0 012-2h8a2 2 0 012 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v2" opacity="0.3" />
    </svg>
  ),
  PumpBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10v10a2 2 0 002 2h4a2 2 0 002-2V10" />
      <rect x="7" y="7" width="10" height="3" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7V4h3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 4h1" />
    </svg>
  ),
  SprayBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l2 10h6l2-10" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12V9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9l-3 1" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6h2v3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 6h4" />
    </svg>
  ),
  TakeoutBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l2 12h10l2-12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l7-5 7 5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" opacity="0.5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14" opacity="0.5" />
    </svg>
  ),
  LiquorBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="9" width="10" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9V4h4v5" />
       <rect x="9" y="2" width="6" height="2" strokeWidth={1.5} />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="3" width="14" height="18" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 15h3" />
    </svg>
  ),
  HangTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 7h4l3 5-7 9-7-9 3-5h4z" />
       <circle cx="12" cy="11" r="1.5" strokeWidth={1.5} />
    </svg>
  ),
  DoorHanger: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="3" width="10" height="18" rx="2" strokeWidth={1.5} />
       <circle cx="12" cy="7" r="2" strokeWidth={1.5} />
    </svg>
  ),
  EventTicket: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12a2 2 0 012-2V7a2 2 0 012-2h10a2 2 0 012 2v3a2 2 0 012 2 2 2 0 01-2 2v3a2 2 0 01-2 2H7a2 2 0 01-2-2v-3a2 2 0 01-2-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v14" strokeDasharray="3 3" />
    </svg>
  ),
  WallCalendar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 2v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 2v4" />
    </svg>
  ),
  Pen: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
  LaptopSleeve: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18" />
       <circle cx="12" cy="10" r="1.5" strokeWidth={1.5} fill="currentColor" />
    </svg>
  ),
  USB: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="9" y="8" width="6" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 4h4v4h-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 6v1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 6v1" />
    </svg>
  ),
  PowerBank: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 17h4" />
       <circle cx="8" cy="7" r="1" fill="currentColor" />
       <circle cx="11" cy="7" r="1" fill="currentColor" />
       <circle cx="14" cy="7" r="1" fill="currentColor" />
    </svg>
  ),
  BadgeReel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="7" r="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11v6" />
       <rect x="10" y="17" width="4" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Umbrella: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m0 0a2 2 0 01-2 2h0m2-18a8 8 0 00-8 8h16a8 8 0 00-8-8z" />
    </svg>
  ),
  WirelessCharger: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="7" strokeWidth={1.5} />
      <path d="M13 10V7l-4 5h3v3l4-5h-3z" fill="currentColor" />
    </svg>
  ),
  Speaker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="2" strokeWidth={1.5} />
      <circle cx="8" cy="12" r="2" strokeWidth={1.5} />
      <circle cx="16" cy="12" r="2" strokeWidth={1.5} />
    </svg>
  ),
  PhoneGrip: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="6" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
    </svg>
  ),
  StickyNotes: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="5" width="14" height="14" rx="1" strokeWidth={1.5} />
      <path d="M14 19l5-5v5h-5z" fill="currentColor" opacity="0.2" />
    </svg>
  ),
  LunchBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 8h14v12a2 2 0 01-2 2H7a2 2 0 01-2-2V8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M5 8l2-4h10l2 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M9 4v-1a1 1 0 011-1h4a1 1 0 011 1v1" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  FannyPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8h16l-2 10H6L4 8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8c0-2 2-4 8-4s8 2 8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="9" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  DuffleBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="4" strokeWidth={1.5} />
       <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M8 6v12M16 6v12" strokeWidth={1.5} strokeDasharray="2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Mouse: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2C8 2 5 6 5 11v5c0 4 3 7 7 7s7-3 7-7v-5c0-5-3-9-7-9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M12 2v7" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M5 9h14" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  EarbudsCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="6" width="14" height="12" rx="4" strokeWidth={1.5} />
      <path d="M5 12h14" strokeWidth={1.5} />
      <circle cx="12" cy="15" r="0.5" fill="currentColor" />
    </svg>
  ),
  DeskCalendar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 21h14l-2-14H7L5 21z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M8 5V3m8 2V3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <path d="M7 10h10" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  IDBadge: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="5" width="10" height="14" rx="1" strokeWidth={1.5} />
       <path d="M10 5V3a1 1 0 011-1h2a1 1 0 011 1v2" strokeWidth={1.5} />
       <circle cx="12" cy="10" r="2" strokeWidth={1.5} opacity="0.3" />
       <path d="M9 15h6" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  CampMug: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 8h11v9a2 2 0 01-2 2H7a2 2 0 01-2-2V8z" strokeWidth={1.5} />
       <path d="M16 10h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" strokeWidth={1.5} />
       <path d="M5 8h11" strokeWidth={3} strokeOpacity="0.1" />
    </svg>
  ),
  TechPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="2" strokeWidth={1.5} />
       <path d="M4 10h16" strokeWidth={1.5} />
       <path d="M18 10v2" strokeWidth={1.5} />
    </svg>
  ),
  AcrylicBlock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 4h12v16H6z" strokeWidth={1.5} />
       <path d="M18 4l2 2v16l-2-2" strokeWidth={1.5} />
       <path d="M6 20l2 2h12" strokeWidth={1.5} />
    </svg>
  ),
  PresentationFolder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
       <path d="M12 4v16" strokeWidth={1.5} opacity="0.3" />
       <path d="M4 14l6 6" strokeWidth={1.5} />
    </svg>
  ),
  ProteinTub: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 4h12v2H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 8h12" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  SpoutPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 2v3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 6h10l1 14H6L7 6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="2" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PaperTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="5" rx="5" ry="2" strokeWidth={1.5} />
      <path d="M7 5v14c0 1.1 2.24 2 5 2s5-.9 5-2V5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 10c0 1.1 2.24 2 5 2s5-.9 5-2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  ),
  MailerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8l8-4 8 4-8 4-8-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8v8l8 4 8-4V8" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v8" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  BurgerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 9h16l-2 10H6L4 9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 9l8-5 8 5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  SoapBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
      <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  VHS: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="5" width="18" height="14" rx="1" strokeWidth={1.5} />
      <circle cx="8" cy="12" r="3" strokeWidth={1.5} opacity="0.5" />
      <circle cx="16" cy="12" r="3" strokeWidth={1.5} opacity="0.5" />
      <path d="M3 15h18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  Cassette: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 6h16v10l-2 2H6l-2-2V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="11" r="1.5" strokeWidth={1.5} />
      <circle cx="16" cy="11" r="1.5" strokeWidth={1.5} />
      <rect x="9" y="15" width="6" height="2" strokeWidth={1.5} />
    </svg>
  ),
  SprayPaint: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="8" width="10" height="14" rx="1" strokeWidth={1.5} />
      <path d="M7 8l5-4 5 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11" y="2" width="2" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PaintTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M9 19h6l-1-12H10L9 19z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 22h10" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="3" width="4" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Sketchbook: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
      <path d="M12 4v16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 4v2m0 2v2m0 2v2m0 2v2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  ),
  CDCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.3" />
       <path d="M4 6h1" strokeWidth={1.5} />
    </svg>
  ),
  Watercolor: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="2" strokeWidth={1.5} />
       <circle cx="8" cy="12" r="2" strokeWidth={1.5} opacity="0.5" />
       <circle cx="16" cy="12" r="2" strokeWidth={1.5} opacity="0.5" />
       <path d="M12 6v12" strokeWidth={1.5} />
    </svg>
  ),
  // New Toys & Packaging Icons
  FlowWrap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
       <path d="M2 12h2M20 12h2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 8l2-2M18 8l-2-2M6 16l2 2M18 16l-2 2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
  DetergentBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 10v10a2 2 0 002 2h8a2 2 0 002-2V10l-2-3H8l-2 3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M14 7V4h-4v3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M14 10h3v4h-3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  TubeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 8h16l-2 8H6L4 8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 8l8-4 8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  BoardGame: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path d="M4 16l16 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M20 4v16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  BlisterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="2" width="12" height="20" rx="2" strokeWidth={1.5} />
       <path d="M12 4a1 1 0 100 2 1 1 0 000-2z" strokeWidth={1.5} />
       <rect x="8" y="10" width="8" height="10" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  GameCartridge: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 6h16v14H4V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 10h16" strokeWidth={1.5} opacity="0.3"/>
       <path d="M8 14h8v4H8v-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  GameCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="3" width="12" height="18" rx="1" strokeWidth={1.5} />
       <path d="M6 7h12" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  PuzzleBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="5" width="14" height="10" rx="1" strokeWidth={1.5} />
       <path d="M5 15l14 4" strokeWidth={1.5}/>
       <path d="M19 5v14" strokeWidth={1.5}/>
       <path d="M9 5v10m6-10v10" strokeWidth={1.5} strokeDasharray="2 2" opacity="0.5"/>
    </svg>
  ),
  BoosterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 6h12M6 18h12" strokeWidth={1.5} strokeDasharray="1 2"/>
       <path d="M6 8l12 8" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  FigureBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 8h16l-2 10H6L4 8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 8l8-5 8 5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <rect x="8" y="10" width="8" height="6" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Skateboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="8" y="3" width="8" height="18" rx="4" strokeWidth={1.5} />
       <path d="M12 3v18" strokeWidth={1.5} opacity="0.2"/>
       <circle cx="10" cy="6" r="1" fill="currentColor"/>
       <circle cx="14" cy="6" r="1" fill="currentColor"/>
       <circle cx="10" cy="18" r="1" fill="currentColor"/>
       <circle cx="14" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  TeddyBear: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="9" r="4" strokeWidth={1.5} />
       <path d="M12 13c-2 0-3 2-3 5s2 4 4 4 4-1 4-4-1-5-3-5z" strokeWidth={1.5} />
       <circle cx="7" cy="7" r="1.5" strokeWidth={1.5} />
       <circle cx="17" cy="7" r="1.5" strokeWidth={1.5} />
       <path d="M9 15l-2 2M15 15l2 2" strokeWidth={1.5} strokeLinecap="round"/>
    </svg>
  ),
  RubberDuck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 14c0 3 3 5 6 5s6-2 6-5-3-4-5-4h-1c-1-3-4-4-6-2s-2 4 0 6z" strokeWidth={1.5} />
       <circle cx="10" cy="10" r="0.5" fill="currentColor" />
       <path d="M6 11l-2 1" strokeWidth={1.5} strokeLinecap="round"/>
    </svg>
  ),
  Dice: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3l8 4.5v9l-8 4.5-8-4.5v-9L12 3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 3v18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
       <path d="M12 12l8-4.5M12 12l-8-4.5M12 12l8 4.5M12 12l-8 4.5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
    </svg>
  ),
  FlyingDisc: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="9" ry="4" strokeWidth={1.5} />
       <ellipse cx="12" cy="12" rx="6" ry="2" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Minifigure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M9 22V11H7V8h2V5h6v3h2v3h-2v11H9z" strokeWidth={1.5} />
       <rect x="10" y="2" width="4" height="3" strokeWidth={1.5} />
    </svg>
  ),
  BeachBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 3v18" strokeWidth={1.5} opacity="0.5"/>
       <path d="M3 12h18" strokeWidth={1.5} opacity="0.5"/>
       <path d="M5.5 5.5l13 13" strokeWidth={1.5} opacity="0.5"/>
       <path d="M18.5 5.5l-13 13" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  YoYo: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
       <path d="M12 4v-2" strokeWidth={1.5} />
    </svg>
  ),
  CardSleeve: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 4h12" strokeWidth={3} strokeOpacity="0.1" />
    </svg>
  ),
  PuzzleCube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3l7 4v10l-7 4-7-4V7z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 3v18M12 12l7-4M12 12l-7-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M5 9l14 0" strokeWidth={1.5} strokeDasharray="1 1" opacity="0.5"/> 
    </svg>
  ),
  Lunchbox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="7" width="16" height="12" rx="2" strokeWidth={1.5} />
       <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" strokeWidth={1.5} />
       <path d="M12 13h.01" strokeWidth={3} strokeLinecap="round"/>
    </svg>
  ),
  DoughTub: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 8l1 12h10l1-12H6z" strokeWidth={1.5} />
       <ellipse cx="12" cy="8" rx="6" ry="2" strokeWidth={1.5} />
       <path d="M12 8v-2" strokeWidth={1.5} />
    </svg>
  ),
  Balloon: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3c-4 0-7 4-7 9 0 4 3 7 7 7s7-3 7-7c0-5-3-9-7-9z" strokeWidth={1.5} />
       <path d="M12 19v3" strokeWidth={1.5} />
       <path d="M9 7c1-2 4-2 5 0" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Kite: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2l7 8-7 12-7-12 7-8z" strokeWidth={1.5} />
       <path d="M12 2v20M5 10h14" strokeWidth={1.5} opacity="0.5"/>
       <path d="M12 22s2 2 2 4" strokeWidth={1.5} />
    </svg>
  ),
  ArcadeStick: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="10" width="18" height="10" rx="2" strokeWidth={1.5} />
       <circle cx="7" cy="15" r="3" strokeWidth={1.5} opacity="0.3" />
       <path d="M7 15V6" strokeWidth={1.5} />
       <circle cx="7" cy="5" r="1.5" fill="currentColor" />
       <circle cx="15" cy="13" r="1" fill="currentColor" />
       <circle cx="18" cy="13" r="1" fill="currentColor" />
       <circle cx="15" cy="16" r="1" fill="currentColor" />
       <circle cx="18" cy="16" r="1" fill="currentColor" />
    </svg>
  ),
  ToyBlock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="5" width="14" height="14" rx="1" strokeWidth={1.5} />
       <rect x="8" y="8" width="8" height="8" strokeWidth={1.5} />
    </svg>
  ),
  Paddleball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="9" r="6" strokeWidth={1.5} />
       <path d="M12 15v6" strokeWidth={1.5} strokeLinecap="round" />
       <circle cx="12" cy="9" r="1" fill="currentColor" />
    </svg>
  ),
  WaterBlaster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M3 10h10l2-3h4v6h-4v4h-3v-4H6l-3 4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <rect x="8" y="5" width="4" height="3" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  // Additional Toys
  SpinningTop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2l7 7-7 13-7-13 7-7z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 2v4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M5 9h14" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
    </svg>
  ),
  SlimeJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 8h10v12a2 2 0 01-2 2H9a2 2 0 01-2-2V8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 5h12v3H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M8 8c0 2 2 3 4 3s4-1 4 3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
  FidgetSpinner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
       <circle cx="12" cy="5" r="2" strokeWidth={1.5} />
       <circle cx="6" cy="16" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="16" r="2" strokeWidth={1.5} />
       <path d="M12 9v-2M9 13.5l-2 1M15 13.5l2 1" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  DollBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="2" width="12" height="20" rx="1" strokeWidth={1.5} />
       <path d="M8 4h8v16H8z" strokeWidth={1.5} opacity="0.5"/>
       <path d="M6 18h12" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Binder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="3" width="14" height="18" rx="1" strokeWidth={1.5} />
       <path d="M8 3v18" strokeWidth={1.5} />
       <circle cx="6.5" cy="6" r="0.5" fill="currentColor" />
       <circle cx="6.5" cy="12" r="0.5" fill="currentColor" />
       <circle cx="6.5" cy="18" r="0.5" fill="currentColor" />
    </svg>
  ),
  RCController: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 12h16v8H4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 12V8l2-4M18 12V8l-2-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <circle cx="8" cy="16" r="2" strokeWidth={1.5} />
       <circle cx="16" cy="16" r="2" strokeWidth={1.5} />
    </svg>
  ),
  ChessBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="3" width="18" height="18" strokeWidth={1.5} />
       <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  DominoBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
       <rect x="8" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
       <rect x="11" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
       <rect x="14" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  MagicBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 7l3 5h-6z" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  DartBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="6" strokeWidth={1.5} opacity="0.3"/>
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.5"/>
       <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  )
};