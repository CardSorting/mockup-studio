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
  ),
  DigitalKiosk: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="3" width="10" height="18" rx="2" strokeWidth={1.5} />
       <rect x="9" y="5" width="6" height="10" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16h10" />
    </svg>
  ),
  MenuBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="5" width="18" height="6" strokeWidth={1.5} />
       <rect x="3" y="13" width="18" height="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 2v3M19 2v3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 11v2M19 11v2" />
    </svg>
  ),
  FenceBanner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4l16 16M20 4L4 20" opacity="0.2"/>
       <rect x="2" y="7" width="20" height="10" strokeWidth={1.5} fill="white" fillOpacity="0.8"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10M20 7v10" />
       <circle cx="3" cy="8" r="0.5" fill="currentColor"/>
       <circle cx="21" cy="8" r="0.5" fill="currentColor"/>
       <circle cx="3" cy="16" r="0.5" fill="currentColor"/>
       <circle cx="21" cy="16" r="0.5" fill="currentColor"/>
    </svg>
  ),
  ShelfWobbler: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 6h20" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 10h20" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6v3" />
       <circle cx="6" cy="14" r="3" strokeWidth={1.5} />
    </svg>
  ),
  CarMagnet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18l-2-6H5L3 12z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12v6a2 2 0 002 2h14a2 2 0 002-2v-6" />
       <rect x="8" y="13" width="8" height="4" rx="0.5" strokeWidth={1.5} />
       <circle cx="6" cy="20" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="20" r="2" strokeWidth={1.5} />
    </svg>
  ),
  MonumentSign: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="8" width="20" height="10" strokeWidth={1.5} />
       <rect x="4" y="18" width="16" height="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8V6" />
    </svg>
  ),
  TableStand: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 4L8 20" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 20h8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4h8" strokeDasharray="2 2" opacity="0.5"/>
       <rect x="9" y="6" width="6" height="10" transform="rotate(-15 12 11)" strokeWidth={1.5} />
    </svg>
  ),
  FeatherFlag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 21V3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4c6 0 10 2 10 9s-4 7-10 7" />
    </svg>
  ),
  Backdrop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="5" width="20" height="14" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19v3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 19v3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19h16" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 5v14" opacity="0.1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v14" opacity="0.1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 5v14" opacity="0.1" />
    </svg>
  ),
  Podium: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h12l-1 12H7L6 8z" />
       <ellipse cx="12" cy="8" rx="6" ry="2" strokeWidth={1.5} />
    </svg>
  ),
  Chalkboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
       <rect x="7" y="6" width="10" height="12" fill="currentColor" opacity="0.2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21v-1" />
    </svg>
  ),
  Lightbox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="3" width="16" height="18" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 21v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 21v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-16 10" opacity="0.1"/>
    </svg>
  ),
  Marquee: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 6l2-4h16l2 4v4H2V6z" />
       <rect x="4" y="10" width="16" height="8" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10v8M10 10v8M14 10v8M18 10v8" opacity="0.3"/>
    </svg>
  ),
  DoorPlate: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="2" width="18" height="20" rx="1" strokeWidth={1.5} opacity="0.3" />
       <rect x="5" y="6" width="14" height="6" rx="1" strokeWidth={1.5} />
       <circle cx="18" cy="12" r="1" fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  Wayfinding: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21V3" />
       <rect x="4" y="5" width="8" height="4" rx="1" strokeWidth={1.5} />
       <rect x="12" y="11" width="8" height="4" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7h4M14 13h4" opacity="0.5"/>
    </svg>
  )
};