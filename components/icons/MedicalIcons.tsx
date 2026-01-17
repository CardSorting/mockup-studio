import React from 'react';

export const MedicalIcons = {
  PillBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4h14v2H5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 2h6v2H9z" />
    </svg>
  ),
  MedicalMask: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 10h2M20 10h2M2 14h2M20 14h2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10c2 1 2 3 0 4M20 10c-2 1-2 3 0 4" opacity="0.3"/>
    </svg>
  ),
  Scrubs: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3l-2 3v14a1 1 0 001 1h8a1 1 0 001-1V6l-2-3H9z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9l3 3 3-3" />
    </svg>
  ),
  FirstAidKit: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="14" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 2h6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6M9 13h6" />
    </svg>
  ),
  OintmentTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 20H8l-1-12h10l-1 12z" />
       <rect x="7" y="21" width="10" height="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10" />
       <rect x="9" y="4" width="6" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  SyringeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14l-1 12H6L5 8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5h6" />
    </svg>
  ),
  IVBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v10c0 3-2 5-5 5s-5-2-5-5V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 2h4v4h-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v4" opacity="0.5"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" opacity="0.5"/>
    </svg>
  ),
  Vial: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8v12a1 1 0 001 1h6a1 1 0 001-1V8" />
       <rect x="7" y="4" width="10" height="4" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h8" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h8" opacity="0.3"/>
    </svg>
  ),
  BlisterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="2" strokeWidth={1.5} />
       <circle cx="9" cy="8" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="8" r="1.5" strokeWidth={1.5} />
       <circle cx="9" cy="12" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="12" r="1.5" strokeWidth={1.5} />
       <circle cx="9" cy="16" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="16" r="1.5" strokeWidth={1.5} />
    </svg>
  )
};