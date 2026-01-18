
import React from 'react';

export const DrinkIcons = {
  ChampagneBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M10 10v-6h4v6" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M9 10c0-3 6-3 6 0v10a2 2 0 01-2 2h-2a2 2 0 01-2-2V10z" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M10 5h4" strokeWidth={1.5} strokeLinecap="round" opacity="0.5"/>
       <rect x="10.5" y="12" width="3" height="4" rx="0.5" strokeWidth={1.5} opacity="0.3"/>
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
  JuicePouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5l1 15h10l1-15H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l3-3" />
       <circle cx="12" cy="14" r="3" strokeWidth={1.5} opacity="0.3"/>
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
  )
};
