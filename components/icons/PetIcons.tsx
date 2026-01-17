import React from 'react';

export const PetIcons = {
  PetBed: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="8" width="18" height="10" rx="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12h10" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12c0-3 2-6 9-6s9 3 9 6" />
    </svg>
  ),
  PetBowl: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14l2 6h12l2-6H4z" />
      <ellipse cx="12" cy="14" rx="10" ry="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-2" opacity="0.3"/>
    </svg>
  ),
  Collar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="12" rx="9" ry="6" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v2" />
      <circle cx="12" cy="21" r="1" fill="currentColor" />
      <rect x="10" y="5" width="4" height="2" strokeWidth={1.5} fill="currentColor" />
    </svg>
  ),
  Leash: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5h3a2 2 0 012 2v1" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 8c0 4 2 6 6 6s4 3 4 7" />
      <circle cx="20" cy="21" r="1" fill="currentColor" />
    </svg>
  ),
  PetToy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9l12 6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7a2 2 0 100 4 2 2 0 000-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13a2 2 0 100 4 2 2 0 000-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 15l12-6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 13a2 2 0 100 4 2 2 0 000-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7a2 2 0 100 4 2 2 0 000-4z" />
    </svg>
  ),
  CatScratcher: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="8" y="2" width="8" height="20" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 22h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6h8" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h8" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18h8" opacity="0.3"/>
    </svg>
  ),
  Bandana: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16l-8 14L4 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6c0-2 3-3 8-3s8 1 8 3" />
    </svg>
  ),
  PetTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10a3 3 0 013 3v2a3 3 0 01-3 3H7a3 3 0 01-3-3v-2a3 3 0 013-3z" />
      <circle cx="12" cy="5" r="1.5" strokeWidth={1.5} />
      <circle cx="5" cy="11" r="2" strokeWidth={1.5} />
      <circle cx="19" cy="11" r="2" strokeWidth={1.5} />
    </svg>
  ),
  PetCarrier: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10h14v10a2 2 0 01-2 2H7a2 2 0 01-2-2V10z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10V6a4 4 0 018 0v4" />
      <circle cx="12" cy="15" r="2" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  DogHoodie: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8l-2 4v6h14v-6l-2-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a4 4 0 00-4 4v2h8V6a4 4 0 00-4-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6" opacity="0.3"/>
    </svg>
  ),
  TreatJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 10h10v10a2 2 0 01-2 2H9a2 2 0 01-2-2V10z" />
      <rect x="6" y="6" width="12" height="4" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2" />
      <circle cx="12" cy="15" r="2" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  WasteBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="6" width="10" height="14" rx="5" strokeWidth={1.5} />
      <circle cx="12" cy="13" r="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V3" />
      <circle cx="12" cy="3" r="1" strokeWidth={1.5} />
    </svg>
  ),
  FeedingMat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} />
      <circle cx="9" cy="12" r="2" strokeWidth={1.5} opacity="0.3" strokeDasharray="1 1"/>
      <circle cx="15" cy="12" r="2" strokeWidth={1.5} opacity="0.3" strokeDasharray="1 1"/>
    </svg>
  ),
  CatHouse: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10l8-6 8 6v10a2 2 0 01-2 2H6a2 2 0 01-2-2V10z" />
      <circle cx="12" cy="15" r="3" strokeWidth={1.5} />
    </svg>
  ),
  DogRaincoat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16l-1 12H5L4 8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8V6a4 4 0 018 0v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v12" opacity="0.3"/>
    </svg>
  ),
  FishTank: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18" opacity="0.3"/>
      <circle cx="8" cy="13" r="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 13l2-1" opacity="0.5"/>
    </svg>
  )
};