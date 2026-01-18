
import React from 'react';

export const BakeryIcons = {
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
  PieBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6" />
    </svg>
  ),
  FlourBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12v14H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6l-1-2h14l-1 2" />
    </svg>
  ),
  Croissant: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6c-4 0-7 3-7 7 0 2 2 4 4 5s5-1 7-3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6c4 0 7 3 7 7 0 2-2 4-4 5s-5-1-7-3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10l8 0" opacity="0.3"/>
    </svg>
  ),
  Baguette: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19L19 5c1-1 2-1 3 0s1 2 0 3L8 22c-1 1-2 1-3 0s-1-2 0-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16l3-3" opacity="0.5"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l3-3" opacity="0.5"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8l3-3" opacity="0.5"/>
    </svg>
  ),
  Muffin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10l2 10h8l2-10H6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a6 6 0 00-6 6h12a6 6 0 00-6-6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v2" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v2" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 14v2" opacity="0.3"/>
    </svg>
  ),
  CinnamonRoll: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10c-1.1 0-2 .9-2 2" />
    </svg>
  ),
  SoftPretzel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-3-4-7-3-9 0s3 8 9 12c6-4 11-9 9-12s-6-4-9 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8l5 6 5-6" />
    </svg>
  ),
  Tart: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="14" rx="9" ry="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 14l2-4h14l2 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10l3 2" opacity="0.3"/>
    </svg>
  ),
  Eclair: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="8" rx="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" opacity="0.5"/>
    </svg>
  ),
  CookieStack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="18" rx="7" ry="3" strokeWidth={1.5} />
      <ellipse cx="12" cy="14" rx="7" ry="3" strokeWidth={1.5} />
      <ellipse cx="12" cy="10" rx="7" ry="3" strokeWidth={1.5} />
      <ellipse cx="12" cy="6" rx="7" ry="3" strokeWidth={1.5} />
    </svg>
  ),
  CakeSlice: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-4 9 4v6l-9 4-9-4v-6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12l-9 4-9-4" />
    </svg>
  ),
  LoafPan: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8l2 10h12l2-10H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 8h20" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4h12l-2 4H8L6 4z" />
    </svg>
  ),
  PastryBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="7" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13h18" />
      <rect x="8" y="9" width="8" height="2" rx="0.5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  CakePop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="8" r="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13l2 2" opacity="0.3"/>
    </svg>
  ),
  Cannoli: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l16-8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18l14-8" />
      <ellipse cx="5" cy="17" rx="2" ry="3" transform="rotate(-30 5 17)" strokeWidth={1.5} />
      <ellipse cx="19" cy="9" rx="2" ry="3" transform="rotate(-30 19 9)" strokeWidth={1.5} />
    </svg>
  ),
  Bagel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="12" rx="9" ry="6" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Biscotti: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16l14-8c1-1 1-3 0-4s-3-1-4 0L5 16z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16c-1 1-1 3 0 4s3 1 4 0" />
    </svg>
  ),
  Danish: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="5" width="14" height="14" rx="2" strokeWidth={1.5} transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
    </svg>
  ),
  Brownie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="8" width="14" height="10" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8v4" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 8v4" opacity="0.3"/>
    </svg>
  ),
  Cheesecake: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14l10-4 8 2v6l-8 4-10-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10v12" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10L4 14" opacity="0.3"/>
    </svg>
  ),
  WeddingCake: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="8" y="4" width="8" height="4" rx="1" strokeWidth={1.5} />
      <rect x="6" y="8" width="12" height="6" rx="1" strokeWidth={1.5} />
      <rect x="4" y="14" width="16" height="8" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Scone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4L4 18h16L12 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-3" opacity="0.3"/>
    </svg>
  )
};
