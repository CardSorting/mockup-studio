import React from 'react';

export const HomeIcons = {
  Mug: () => (
     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5h10v11a3 3 0 01-3 3H9a3 3 0 01-3-3V5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" />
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
  GlassCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 5v14a2 2 0 002 2h6a2 2 0 002-2V5" />
      <ellipse cx="12" cy="5" rx="5" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12H8" opacity="0.5"/>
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
  Candle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11v8a2 2 0 002 2h6a2 2 0 002-2v-8m-10 0V9a2 2 0 012-2h6a2 2 0 012 2v2m-10 0h10" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5V3m0 0a2 2 0 01-2-2m2 2a2 2 0 002-2" />
    </svg>
  ),
  BodyPillow: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18a2 2 0 100-4 2 2 0 000 4z" />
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
  Koozie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6a2 2 0 012-2h6a2 2 0 012 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4V2" />
    </svg>
  ),
  CampMug: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 8h11v9a2 2 0 01-2 2H7a2 2 0 01-2-2V8z" strokeWidth={1.5} />
       <path d="M16 10h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" strokeWidth={1.5} />
       <path d="M5 8h11" strokeWidth={3} strokeOpacity="0.1" />
    </svg>
  ),
  AcrylicBlock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 4h12v16H6z" strokeWidth={1.5} />
       <path d="M18 4l2 2v16l-2-2" strokeWidth={1.5} />
       <path d="M6 20l2 2h12" strokeWidth={1.5} />
    </svg>
  ),
  YogaMat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="6" cy="12" rx="3" ry="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6c1.657 0 3 2.686 3 6s-1.343 6-3 6" />
    </svg>
  )
};