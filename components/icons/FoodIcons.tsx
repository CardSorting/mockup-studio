import React from 'react';

export const FoodIcons = {
  Lollipop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="8" r="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l3-3M9 11l3-3" opacity="0.5" />
    </svg>
  ),
  HotSauce: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11l-1 9h8l-1-9-3-4-3 4z" />
       <rect x="10" y="2" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  Popcorn: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10l2 11h8l2-11H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10c0-2 1.5-3 3-3s3 1 3 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10c0-2 1.5-3 3-3s3 1 3 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 10c0-2-1.5-3-3-3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 21l-1-11" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 21l1-11" opacity="0.3" />
    </svg>
  ),
  TeaBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="6" width="12" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 6l-2-2h-4l-2 2" />
    </svg>
  ),
  GummyBear: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7a3 3 0 016 0v2h-6V7z" />
       <rect x="7" y="9" width="10" height="10" rx="2" strokeWidth={1.5} />
       <circle cx="10" cy="13" r="1" fill="currentColor"/>
       <circle cx="14" cy="13" r="1" fill="currentColor"/>
    </svg>
  ),
  MasonJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v12a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
       <rect x="6" y="3" width="12" height="3" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 9h10" opacity="0.3"/>
    </svg>
  ),
  SoupCan: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7v12a2 2 0 002 2h8a2 2 0 002-2V7" />
       <ellipse cx="12" cy="7" rx="6" ry="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 12h12" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16h12" opacity="0.3"/>
    </svg>
  ),
  SardineTin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="8" width="18" height="8" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10a2 2 0 100-4 2 2 0 000 4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10l-8 0" />
    </svg>
  ),
  FrozenMeal: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6" />
    </svg>
  ),
  OliveOil: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="8" width="10" height="14" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 8V4h4v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14h6" opacity="0.3"/>
    </svg>
  ),
  Granola: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h2M20 12h2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8l2 8" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 8l2 8" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 8l2 8" opacity="0.3"/>
    </svg>
  ),
  CrackerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="4" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  SpiceJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8h8v12H8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" opacity="0.3"/>
    </svg>
  ),
  HoneyJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8l5-2 5 2v8l-5 2-5-2V8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8V6h6v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2" />
    </svg>
  ),
  TeaTin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="7" width="12" height="13" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7L8 3h8l2 4" />
       <circle cx="12" cy="14" r="3" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  NoodleBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10l2 12h8l2-12H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10L4 4h16l-2 6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v6" opacity="0.3"/>
    </svg>
  ),
  SushiTray: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="10" width="18" height="6" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10l3-4h12l3 4" opacity="0.5"/>
    </svg>
  ),
  TeaBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12v12l-6 3-6-3V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V2" />
       <rect x="10" y="2" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PizzaBoxOpen: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16v8H4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12l2-8h12l2 8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v8" opacity="0.3"/>
    </svg>
  ),
  SandwichWrap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} transform="rotate(-10 12 12)" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v20" opacity="0.3" transform="rotate(-10 12 12)" />
    </svg>
  ),
  YogurtCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7l2 12h8l2-12H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7l-1-2h14l-1 2" />
    </svg>
  ),
  EggCarton: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h20v6a2 2 0 01-2 2H4a2 2 0 01-2-2v-6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12c0-3 2-6 5-6s5 3 5 6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12c0-3 2-6 5-6s5 3 5 6" />
    </svg>
  ),
  Sachet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 7H6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 17H6" />
    </svg>
  ),
  HardCandyBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 4h10l1 16H6L7 4z" strokeWidth={1.5} />
       <path d="M10 4V2h4v2" strokeWidth={1.5} />
       <rect x="9" y="8" width="6" height="4" rx="1" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  ChocolateBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path d="M12 6v12M4 12h16" strokeWidth={1.5} opacity="0.2" />
       <path d="M10 6l2-2 2 2" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  ),
  JellyBeanJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M8 8c0-3 8-3 8 0v10a4 4 0 01-4 4 4 4 0 01-4-4V8z" strokeWidth={1.5} />
       <rect x="9" y="4" width="6" height="3" rx="1" strokeWidth={1.5} />
       <circle cx="11" cy="12" r="1" fill="currentColor" opacity="0.4" />
       <circle cx="13" cy="15" r="1" fill="currentColor" opacity="0.4" />
       <circle cx="11" cy="18" r="1" fill="currentColor" opacity="0.4" />
    </svg>
  ),
  CottonCandyTub: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 7l1 13h10l1-13" strokeWidth={1.5} strokeLinecap="round" />
       <ellipse cx="12" cy="7" rx="7" ry="3" strokeWidth={1.5} />
       <path d="M8 12c2 1 6-1 8 0" strokeWidth={1.5} opacity="0.2" />
    </svg>
  ),
  RockCandy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 21V10" strokeWidth={1.5} strokeLinecap="round" />
       <path d="M10 4l2-2 2 2-1 3 2 1-2 3-2-1 1-3z" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  ),
  TaffyWrap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="9" width="10" height="6" rx="2" strokeWidth={1.5} />
       <path d="M7 12L3 9v6l4-3zM17 12l4-3v6l-4-3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  GummyWorm: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 11h.01M13 13h.01M19 11h.01" strokeWidth={3} strokeLinecap="round" opacity="0.5" />
    </svg>
  ),
  Licorice: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path d="M8 4v16M12 4v16M16 4v16" strokeWidth={1} opacity="0.3" />
      <path d="M5 10h14" strokeWidth={1.5} />
    </svg>
  ),
  CandyCane: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M8 21V9a4 4 0 0 1 8 0v2" strokeWidth={2} strokeLinecap="round" />
      <path d="M9 18l1-1M9 14l1-1M10 10l1-1M13 7l1-1" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Gumball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="8" r="6" strokeWidth={1.5} />
      <path d="M8 14h8l1 6H7l1-6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="11" cy="7" r="1" fill="currentColor" opacity="0.4" />
      <circle cx="14" cy="9" r="1" fill="currentColor" opacity="0.4" />
    </svg>
  ),
  Marshmallow: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="8" width="12" height="8" rx="2" strokeWidth={1.5} />
      <path d="M6 11h12M6 14h12" strokeWidth={1} opacity="0.2" />
    </svg>
  ),
  SourBelt: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8h16l-1 8H5l-1-8z" strokeWidth={1.5} />
      <path d="M4 12h16" strokeWidth={1.5} strokeDasharray="2 2" opacity="0.5" />
      <path d="M7 8l1 8M12 8v8M17 8l-1 8" strokeWidth={1} opacity="0.3" />
    </svg>
  ),
  SwirlPop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="8" r="7" strokeWidth={1.5} />
      <path d="M12 8c-2 0-4-1-4-3s2-3 4-3 4 1 4 3-2 3-4 3z" strokeWidth={1} opacity="0.3" />
      <path d="M12 15v6" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M12 8m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" strokeWidth={1} strokeDasharray="2 2" />
    </svg>
  ),
  ChocolateCoins: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="10" cy="14" r="5" strokeWidth={1.5} />
      <circle cx="14" cy="10" r="5" strokeWidth={1.5} fill="white" />
      <circle cx="14" cy="10" r="5" strokeWidth={1.5} />
      <path d="M14 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" strokeWidth={1} opacity="0.5" />
    </svg>
  ),
  CandyNecklace: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 4c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7" strokeWidth={1.5} strokeDasharray="2 4" />
      <circle cx="12" cy="4" r="1" fill="currentColor" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
      <circle cx="19" cy="11" r="1" fill="currentColor" />
      <circle cx="17" cy="15" r="1" fill="currentColor" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
    </svg>
  ),
  PezDispenser: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="8" width="6" height="14" rx="1" strokeWidth={1.5} />
      <path d="M8 4h8l1 4H7l1-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12h6M9 16h6M9 20h6" strokeWidth={1} opacity="0.3" />
    </svg>
  ),
  GumTape: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="4" strokeWidth={1.5} opacity="0.5" />
      <path d="M12 4v4M12 16v4M4 12h4M16 12h4" strokeWidth={1} opacity="0.2" />
    </svg>
  ),
  CandyBin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 6h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" strokeWidth={1.5} />
      <path d="M4 10h16" strokeWidth={1.5} opacity="0.3" />
      <path d="M15 14l3 3m-3 0l3-3" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  ),
  CandyCorn: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 3l7 14H5L12 3z" strokeWidth={1.5} />
      <path d="M9 10h6" strokeWidth={1.5} opacity="0.4" />
      <path d="M7 14h10" strokeWidth={1.5} opacity="0.4" />
    </svg>
  ),
  Jawbreaker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
      <circle cx="9" cy="9" r="0.5" fill="currentColor" opacity="0.5" />
      <circle cx="15" cy="10" r="0.5" fill="currentColor" opacity="0.5" />
      <circle cx="12" cy="15" r="0.5" fill="currentColor" opacity="0.5" />
      <circle cx="8" cy="14" r="0.5" fill="currentColor" opacity="0.5" />
    </svg>
  )
};