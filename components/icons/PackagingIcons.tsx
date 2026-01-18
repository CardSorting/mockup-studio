
import React from 'react';

export const PackagingIcons = {
  ProteinTub: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 4h12v2H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 8h12" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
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
  IceCream: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6l1 14h8l1-14H7z" />
      <ellipse cx="12" cy="6" rx="5" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v-2" />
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
  VitaminBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8v11a2 2 0 002 2h4a2 2 0 002-2V8" />
      <rect x="7" y="3" width="10" height="4" rx="1" strokeWidth={1.5} />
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
  LiquorBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="9" width="10" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9V4h4v5" />
       <rect x="9" y="2" width="6" height="2" strokeWidth={1.5} />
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
  TakeoutBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l2 12h10l2-12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l7-5 7 5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" opacity="0.5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14" opacity="0.5" />
    </svg>
  ),
  // NEW ICONS START HERE
  BubbleMailer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} />
      <path d="M4 14l8-4 8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8l8 4 8-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="16" r="1" strokeWidth={1.5} opacity="0.3" />
      <circle cx="16" cy="16" r="1" strokeWidth={1.5} opacity="0.3" />
      <circle cx="12" cy="18" r="1" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  ShoeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" strokeWidth={1.5} />
      <path d="M2 5h20v3H2z" strokeWidth={1.5} />
    </svg>
  ),
  TissueBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M20 9l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 9m8 4v10M4 9v10l8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12" cy="9" rx="3" ry="1.5" strokeWidth={1.5} />
    </svg>
  ),
  Matchbox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="12" height="12" rx="1" strokeWidth={1.5} />
      <path d="M16 6v12h4V6h-4z" strokeWidth={1.5} />
      <path d="M16 8h-2" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  ),
  RoundTin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 14v4a4 4 0 0016 0v-4" strokeWidth={1.5} />
      <ellipse cx="12" cy="14" rx="8" ry="4" strokeWidth={1.5} />
      <ellipse cx="12" cy="6" rx="8" ry="4" strokeWidth={1.5} />
      <path d="M4 6v8" strokeWidth={1.5} />
      <path d="M20 6v8" strokeWidth={1.5} />
    </svg>
  ),
  Deodorant: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="8" width="10" height="12" rx="2" strokeWidth={1.5} />
      <path d="M7 8c0-3 2.5-5 5-5s5 2 5 5" strokeWidth={1.5} />
      <path d="M7 16h10" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Lipstick: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="10" width="6" height="10" rx="1" strokeWidth={1.5} />
      <path d="M9 10V6l6-2v6" strokeWidth={1.5} />
      <path d="M9 14h6" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Mascara: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="10" y="8" width="4" height="14" rx="1" strokeWidth={1.5} />
      <rect x="10" y="2" width="4" height="6" rx="1" strokeWidth={1.5} />
      <path d="M10 8h4" strokeWidth={1.5} />
    </svg>
  ),
  Compact: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="14" width="12" height="4" rx="2" strokeWidth={1.5} />
      <path d="M6 14c0-4 2.5-8 6-8s6 4 6 8" strokeWidth={1.5} />
      <circle cx="12" cy="10" r="2" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Perfume: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="9" width="12" height="12" rx="2" strokeWidth={1.5} />
      <rect x="10" y="3" width="4" height="4" rx="1" strokeWidth={1.5} />
      <path d="M12 7v2" strokeWidth={1.5} />
      <circle cx="12" cy="15" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Shampoo: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M7 8c0-2 2-4 5-4s5 2 5 4v12a2 2 0 01-2 2H9a2 2 0 01-2-2V8z" strokeWidth={1.5} />
      <path d="M10 4V2h4v2" strokeWidth={1.5} />
      <path d="M7 12h10" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  TriggerSpray: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M8 12l2 10h6l-1-10" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 12V9h4l4 2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 9V6h-2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9l-2 2" strokeWidth={1.5} />
    </svg>
  ),
  CoffeeCarrier: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 12h16v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" strokeWidth={1.5} />
      <path d="M12 12V4" strokeWidth={1.5} />
      <rect x="10" y="4" width="4" height="3" rx="1" strokeWidth={1.5} />
      <circle cx="8" cy="12" r="3" strokeWidth={1.5} />
      <circle cx="16" cy="12" r="3" strokeWidth={1.5} />
    </svg>
  ),
  KraftPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 6h12l1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L6 6z" strokeWidth={1.5} />
      <path d="M6 10h12" strokeWidth={1.5} opacity="0.3" />
      <circle cx="12" cy="16" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  WineBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="8" y="2" width="8" height="20" rx="1" strokeWidth={1.5} />
      <path d="M8 8h8" strokeWidth={1.5} />
      <circle cx="12" cy="14" r="2" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  HangTabBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="8" width="12" height="12" rx="1" strokeWidth={1.5} />
      <path d="M6 8V4h12v4" strokeWidth={1.5} />
      <circle cx="12" cy="6" r="1" strokeWidth={1.5} />
    </svg>
  ),
  PillowBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path d="M4 6c2 6 2 6 0 12" strokeWidth={1.5} />
      <path d="M20 6c-2 6-2 6 0 12" strokeWidth={1.5} />
    </svg>
  ),
  GableBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="10" width="16" height="10" rx="1" strokeWidth={1.5} />
      <path d="M4 10L8 4h8l4 6" strokeWidth={1.5} />
      <rect x="10" y="4" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  DieCutBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="18" rx="1" strokeWidth={1.5} />
      <ellipse cx="12" cy="8" rx="3" ry="1" strokeWidth={1.5} />
    </svg>
  ),
  RetailBlister: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="3" width="12" height="18" rx="2" strokeWidth={1.5} />
      <circle cx="12" cy="5" r="1" strokeWidth={1.5} />
      <rect x="8" y="9" width="8" height="8" rx="1" strokeWidth={1.5} />
    </svg>
  )
};