import React from 'react';

export const SignIcons = {
  Billboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="4" width="20" height="10" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v6M16 14v6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h16" opacity="0.3" />
    </svg>
  ),
  AFrame: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3L5 21h14L12 3z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.5 12h7" />
       <rect x="8" y="7" width="8" height="10" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  BusStop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16v2H4z" />
       <rect x="13" y="6" width="7" height="12" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6v12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 21h16" />
    </svg>
  ),
  NeonSign: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14" strokeDasharray="1 2"/>
       <rect x="3" y="8" width="18" height="8" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8V6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6h8" />
    </svg>
  ),
  RollUpBanner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="3" width="12" height="16" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19h16v2H4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19v-4" opacity="0.3"/>
    </svg>
  ),
  YardSign: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="5" width="16" height="10" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 15v6M15 15v6" />
    </svg>
  ),
  Mascot: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8H6v6c0 3 2 5 6 5s6-2 6-5V8h-2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19l-2 3M15 19l2 3" />
    </svg>
  ),
  Standee: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a4 4 0 100 8 4 4 0 000-8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h8v9H8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 21h14" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 14l2 7" opacity="0.5"/>
    </svg>
  ),
  BladeSign: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 6h4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6v8" />
       <circle cx="11" cy="10" r="5" strokeWidth={1.5} />
    </svg>
  ),
  WindowDecal: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" opacity="0.3"/>
       <rect x="8" y="8" width="8" height="8" rx="1" strokeWidth={1.5} fill="currentColor" fillOpacity="0.1" />
    </svg>
  ),
  RealEstatePost: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21V4h8" />
       <rect x="10" y="5" width="8" height="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v-1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 5v-1" />
    </svg>
  ),
  Tent: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 6H3l9-6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 9v12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 9v12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 9h16v3H4z" />
    </svg>
  ),
  TableCover: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8h18l-2 13H5L3 8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l2-3h14l2 3" />
    </svg>
  ),
  FloorDecal: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="14" rx="8" ry="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v8" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16" opacity="0.3"/>
    </svg>
  )
};