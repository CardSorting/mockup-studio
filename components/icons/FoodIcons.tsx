import React from 'react';

export const FoodIcons = {
  Lollipop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="8" r="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l3-3M9 11l3-3" opacity="0.5" />
    </svg>
  ),
  MacaronBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="8" width="18" height="8" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8v8" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" opacity="0.3" />
    </svg>
  ),
  DonutBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16l-2 10H6L4 8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8l8-4 8 4" />
       <circle cx="12" cy="13" r="3" strokeWidth={1.5} />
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
  BubbleTea: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8l1.5 13h7l1.5-13H7z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8c0-2 2.5-3 5-3s5 1 5 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5V2" />
       <circle cx="10" cy="18" r="1" fill="currentColor" />
       <circle cx="14" cy="18" r="1" fill="currentColor" />
       <circle cx="12" cy="16" r="1" fill="currentColor" />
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
  MilkCarton: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9l1 13h10l1-13H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9L9 3h6l3 6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v6" />
    </svg>
  ),
  TwoLiter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8c0 2 1 3 1 6v6a2 2 0 002 2h2a2 2 0 002-2v-6c0-3 1-4 1-6 0-3-2-5-5-5s-5 2-5 5z" />
       <rect x="9" y="1" width="6" height="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h8" opacity="0.3"/>
    </svg>
  ),
  EnergyDrink: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6v14a1 1 0 001 1h6a1 1 0 001-1V6" />
       <ellipse cx="12" cy="6" rx="4" ry="1.5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 2h4v2h-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l2-3 1 3" opacity="0.5"/>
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
  CakeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12v-3" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10l3 2 3-2" opacity="0.3"/>
    </svg>
  ),
  Cupcake: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2 6H5l2-6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 00-3 3 3 3 0 00-3 3v2h12v-2a3 3 0 00-3-3 3 3 0 00-3-3z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v6M12 14v6M16 14v6" opacity="0.3"/>
    </svg>
  ),
  BreadBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7v12a2 2 0 002 2h8a2 2 0 002-2V7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7c0-2 1.5-4 4-4h4c2.5 0 4 2 4 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 11h12" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 15h12" opacity="0.3"/>
    </svg>
  ),
  ChefHat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16v4h12v-4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16c-2 0-3-2-3-4 0-4 3-8 9-8s9 4 9 8c0 2-1 4-3 4" />
    </svg>
  ),
  OvenMitt: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4v16h8c2.21 0 4-1.79 4-4V7a3 3 0 00-3-3H8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12H5a1 1 0 00-1 1v2a3 3 0 003 3h1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16" opacity="0.3"/>
    </svg>
  ),
  CuttingBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="2" strokeWidth={1.5} />
       <circle cx="12" cy="7" r="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16h14" opacity="0.3"/>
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
  Plate: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Napkin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5h14v14H5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 5L5 19" />
    </svg>
  ),
  TeaTin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="7" width="12" height="13" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7L8 3h8l2 4" />
       <circle cx="12" cy="14" r="3" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  FryingPan: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="10" cy="10" r="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13l6 6" />
    </svg>
  ),
  CookingPot: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8l2-3h12l2 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 10h2M20 10h2" />
    </svg>
  ),
  RollingPin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="8" width="12" height="8" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h4M18 12h4" />
    </svg>
  ),
  Knife: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 4l-9 2-7 8 2 2 8-7 6-5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14l2 2" opacity="0.3"/>
    </svg>
  ),
  Bowl: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10c0 5 3 9 8 9s8-4 8-9" />
       <ellipse cx="12" cy="10" rx="8" ry="3" strokeWidth={1.5} />
    </svg>
  ),
  Platter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="10" ry="5" strokeWidth={1.5} />
       <ellipse cx="12" cy="12" rx="7" ry="3" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  WineGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5a4 4 0 018 0c0 4-2 6-4 6s-4-2-4-6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11v8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 19h8" />
    </svg>
  ),
  TableTent: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4L4 20h16L12 4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16" opacity="0.3"/>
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
  PieBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6" />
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
  JuicePouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5l1 15h10l1-15H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l3-3" />
       <circle cx="12" cy="14" r="3" strokeWidth={1.5} opacity="0.3"/>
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
  FlourBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12v14H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6l-1-2h14l-1 2" />
    </svg>
  ),
  Sachet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 7H6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 17H6" />
    </svg>
  ),
  EspressoCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 9h11v5a3 3 0 01-3 3H8a3 3 0 01-3-3V9z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10h2a2 2 0 012 2v1a2 2 0 01-2 2h-2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h14" />
    </svg>
  ),
  BeerGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6l2 15h6l2-15H7z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6c0-2 2-3 5-3s5 1 5 3" />
    </svg>
  ),
  ShotGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6l2 14h8l2-14H6z" />
       <ellipse cx="12" cy="6" rx="6" ry="2" strokeWidth={1.5} />
    </svg>
  ),
  TableRunner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="2" width="16" height="20" rx="0" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v20" opacity="0.3"/>
    </svg>
  ),
  ButcherPaper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4l4 4-12 12-4-4 12-12z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4c-2 2-2 5 0 7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6l2 2" />
    </svg>
  ),
  ChampagneBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M10 10v-6h4v6" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M9 10c0-3 6-3 6 0v10a2 2 0 01-2 2h-2a2 2 0 01-2-2V10z" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M10 5h4" strokeWidth={1.5} strokeLinecap="round" opacity="0.5"/>
       <rect x="10.5" y="12" width="3" height="4" rx="0.5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  MartiniGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 5l7 7 7-7H5z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 12v7" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M8 19h8" strokeWidth={1.5} strokeLinecap="round"/>
       <circle cx="12" cy="8" r="1" fill="currentColor" opacity="0.5"/>
    </svg>
  ),
  WhiskeyGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 4l1 15a2 2 0 002 2h6a2 2 0 002-2l1-15H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 16h12" strokeWidth={1.5} opacity="0.2"/>
       <rect x="9" y="10" width="3" height="3" transform="rotate(15 10.5 11.5)" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  FlaskBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M8 6h8v14a2 2 0 01-2 2h-4a2 2 0 01-2-2V6z" strokeWidth={1.5} strokeLinecap="round"/>
       <rect x="9" y="2" width="6" height="4" rx="1" strokeWidth={1.5}/>
       <path d="M8 10h8" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  JuiceJug: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 8l1-3h8l1 3v12a2 2 0 01-2 2H9a2 2 0 01-2-2V8z" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M17 10h2v4h-2" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M10 5V3h4v2" strokeWidth={1.5} strokeLinecap="round"/>
    </svg>
  ),
  Carafe: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 4c-3 0-5 2-5 5v2c-2 1-3 3-3 6 0 3 2 5 5 5h6c3 0 5-2 5-5 0-3-1-5-3-6V9c0-3-2-5-5-5z" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M7 11h10" strokeWidth={1.5} opacity="0.3"/>
       <path d="M4 15c2 0 3-1 4-2" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  )
};