import React from 'react';

export const BedroomIcons = {
  Duvet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="18" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v12" opacity="0.3" />
    </svg>
  ),
  Pillow: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="7" width="18" height="10" rx="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7v10" opacity="0.3" />
    </svg>
  ),
  EyeMask: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12c0 2 2 4 5 4s4-1 4-2c0 1 1 2 4 2s5-2 5-4c0-2-3-4-6-4h-6c-3 0-6 2-6 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 11l2-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M22 11l-2-4" />
    </svg>
  ),
  Diffuser: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="12" width="10" height="9" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12V3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12l-2-7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 12l2-7" />
    </svg>
  ),
  AlarmClock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="7" width="16" height="10" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21l-2-2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 21l2-2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6" strokeDasharray="1 2"/>
    </svg>
  ),
  Slippers: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10c0-4 2-6 5-6s4 3 4 7-3 7-7 7h-2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 18h2c4 0 7-3 7-7 0-4-2-6-5-6S2 8 2 12s3 7 7 7" transform="scale(-1 1) translate(-22 0)" />
    </svg>
  ),
  Hamper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7l1 14h10l1-14H6z" />
      <ellipse cx="12" cy="7" rx="6" ry="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6" opacity="0.3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 16h6" opacity="0.3" />
    </svg>
  ),
  BedRunner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" opacity="0.3" />
    </svg>
  )
};