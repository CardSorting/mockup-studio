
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
  )
};
