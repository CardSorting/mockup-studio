
import React from 'react';

export const KitchenIcons = {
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
  ButcherPaper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4l4 4-12 12-4-4 12-12z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4c-2 2-2 5 0 7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6l2 2" />
    </svg>
  )
};
