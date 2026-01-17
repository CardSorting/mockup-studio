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
  )
};