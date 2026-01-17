import React from 'react';

export const JewelryIcons = {
  Necklace: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2m0 16a2 2 0 100-4 2 2 0 000 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7z" />
    </svg>
  ),
  Ring: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="14" r="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9l-2-3h4l-2 3z" />
    </svg>
  ),
  Earrings: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="8" cy="16" r="2" strokeWidth={1.5} />
      <circle cx="16" cy="16" r="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6v8m8-6v8" />
      <circle cx="8" cy="5" r="1" fill="currentColor" />
      <circle cx="16" cy="5" r="1" fill="currentColor" />
    </svg>
  ),
  Bracelet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="12" rx="7" ry="4" strokeWidth={1.5} transform="rotate(-15 12 12)" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l1 1" />
    </svg>
  ),
  Watch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="6" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V2m0 20v-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l2-2" />
    </svg>
  ),
  JewelryBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
      <rect x="10" y="10" width="4" height="4" strokeWidth={1.5} />
    </svg>
  ),
  Cufflinks: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="7" cy="12" r="3" strokeWidth={1.5} />
      <circle cx="17" cy="12" r="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" />
    </svg>
  ),
  PearlNecklace: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7z" strokeDasharray="1 3" />
      <circle cx="12" cy="19" r="1.5" fill="currentColor" />
    </svg>
  ),
  DogTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v4" />
       <rect x="9" y="7" width="6" height="10" rx="3" strokeWidth={1.5} />
    </svg>
  ),
  Bangle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="7" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="6" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Brooch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9V5m0 14v-4m3-3h4m-14 0h4m2-5l2 2m-2 6l2-2m-2-6l-2 2m2 6l-2-2" />
    </svg>
  ),
  JewelryPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h8l2 13H6L8 7z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7c0-2 1.5-3 3-3s3 1 3 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 10h10" />
    </svg>
  ),
  DiamondRing: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="15" r="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10l-2-2 2-3 2 3-2 2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5l-1 1m2-1l1 1" />
    </svg>
  )
};