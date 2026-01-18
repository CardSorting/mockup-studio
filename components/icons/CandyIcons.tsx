import React from 'react';

export const CandyIcons = {
  Lollipop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="8" r="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l3-3M9 11l3-3" opacity="0.5" />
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
  RingPop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 4l3 4-3 4-3-4 3-4z" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M12 12v3" strokeWidth={1.5} />
      <circle cx="12" cy="18" r="3" strokeWidth={1.5} />
    </svg>
  ),
  ChocoEgg: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 2C8 2 5 6 5 13s3 9 7 9 7-2 7-9-3-11-7-11z" strokeWidth={1.5} />
      <path d="M5 13l14 0" strokeWidth={1.5} strokeDasharray="2 2" />
    </svg>
  ),
  GumTape: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
      <path d="M12 4v3" strokeWidth={1.5} />
    </svg>
  ),
  MovieBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Jawbreaker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <circle cx="9" cy="9" r="1" fill="currentColor" opacity="0.3" />
      <circle cx="15" cy="14" r="1" fill="currentColor" opacity="0.3" />
      <circle cx="10" cy="15" r="1" fill="currentColor" opacity="0.3" />
    </svg>
  )
};