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
  )
};