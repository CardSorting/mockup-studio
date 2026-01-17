import React from 'react';

export const BathroomIcons = {
  BathTowel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 2h12v20H6z" opacity="0.3"/>
    </svg>
  ),
  ShowerCurtain: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4v16c0 1 1 2 2 2h10c1 0 2-1 2-2V4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 4v14M15 4v14" opacity="0.3" />
      <circle cx="6" cy="3" r="1" strokeWidth={1.5} />
      <circle cx="10" cy="3" r="1" strokeWidth={1.5} />
      <circle cx="14" cy="3" r="1" strokeWidth={1.5} />
      <circle cx="18" cy="3" r="1" strokeWidth={1.5} />
    </svg>
  ),
  BathMat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="10" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h8" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" opacity="0.3" />
    </svg>
  ),
  SoapDispenser: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="10" width="10" height="11" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10V7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7h3v2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 7h4" />
    </svg>
  ),
  ToothbrushHolder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10V10H7v11z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10V4c0-1.5-1-2-2-2s-2 .5-2 2v6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 4h1" opacity="0.5"/>
    </svg>
  ),
  BathBomb: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a8 8 0 0 1 0 16" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7l2-2" opacity="0.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 10l2-1" opacity="0.5" />
    </svg>
  ),
  Scale: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="5" width="14" height="14" rx="2" strokeWidth={1.5} />
      <rect x="8" y="7" width="8" height="4" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v3" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 17h4" opacity="0.3" />
    </svg>
  ),
  Loofah: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-3 0-5 2-5 5s2 5 5 5 5-2 5-5-2-5-5-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c1-1 1-3 0-4-1-1-3-1-4 0" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 11c1 1 3 1 4 0" opacity="0.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 15c1-1 3-1 4 0" opacity="0.5" />
    </svg>
  )
};