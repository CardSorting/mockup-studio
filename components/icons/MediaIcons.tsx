import React from 'react';

export const MediaIcons = {
  Album: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="3" width="18" height="18" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v18" />
       <circle cx="13" cy="12" r="5" strokeWidth={1.5} opacity="0.6"/>
       <circle cx="13" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
  Vinyl: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="2" width="18" height="18" strokeWidth={1.5} />
       <circle cx="11" cy="11" r="7" strokeWidth={1.5} />
       <circle cx="11" cy="11" r="2" fill="currentColor" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 20l-3-3" opacity="0.5"/>
    </svg>
  ),
  VinylLabel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="10" strokeWidth={1.5} opacity="0.2" />
       <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  ),
  VHS: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="5" width="18" height="14" rx="1" strokeWidth={1.5} />
      <circle cx="8" cy="12" r="3" strokeWidth={1.5} opacity="0.5" />
      <circle cx="16" cy="12" r="3" strokeWidth={1.5} opacity="0.5" />
      <path d="M3 15h18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  Cassette: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 6h16v10l-2 2H6l-2-2V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="11" r="1.5" strokeWidth={1.5} />
      <circle cx="16" cy="11" r="1.5" strokeWidth={1.5} />
      <rect x="9" y="15" width="6" height="2" strokeWidth={1.5} />
    </svg>
  ),
  CDCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.3" />
       <path d="M4 6h1" strokeWidth={1.5} />
    </svg>
  ),
  Digipak: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="5" width="20" height="14" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 5v14" />
       <circle cx="16" cy="12" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  SprayPaint: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="8" width="10" height="14" rx="1" strokeWidth={1.5} />
      <path d="M7 8l5-4 5 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11" y="2" width="2" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PaintTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M9 19h6l-1-12H10L9 19z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 22h10" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="3" width="4" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Sketchbook: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
      <path d="M12 4v16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 4v2m0 2v2m0 2v2m0 2v2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  ),
  Watercolor: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="2" strokeWidth={1.5} />
       <circle cx="8" cy="12" r="2" strokeWidth={1.5} opacity="0.5" />
       <circle cx="16" cy="12" r="2" strokeWidth={1.5} opacity="0.5" />
       <path d="M12 6v12" strokeWidth={1.5} />
    </svg>
  ),
  Clapperboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16v10H4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10l2-6 16 4-2 2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 4l-1 6" />
    </svg>
  ),
  MicFlag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="6" width="12" height="10" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v6" />
       <circle cx="12" cy="3" r="2" strokeWidth={1.5} />
    </svg>
  )
};