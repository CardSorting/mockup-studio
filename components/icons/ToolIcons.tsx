import React from 'react';

export const ToolIcons = {
  Hammer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.5 4h-5L7 7H4v2h3l.5 3 2.5 8h4l2.5-8 .5-3h3V7h-3l-2.5-3z" /> 
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12v8" />
    </svg>
  ),
  Drill: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5h10v6H9l-4 8H3l2-8V5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5h4l2 3-2 3h-4V5z" />
      <circle cx="12" cy="8" r="1" strokeWidth={1.5} />
    </svg>
  ),
  Wrench: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 10.5L3 18l3 3 7.5-7.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 9.5c.8-2.3.3-4.5-1.5-6.3-1.8-1.8-4-2.3-6.3-1.5L14 4l-2 2 2 2 2-2 2.3 2.3z" />
    </svg>
  ),
  TapeMeasure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="14" height="14" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 10h4" />
      <circle cx="11" cy="13" r="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6V4" />
    </svg>
  ),
  PaintBucket: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14l-1 12H6L5 8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8c0-2 3-3 7-3s7 1 7 3" />
    </svg>
  ),
  PaintBrush: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="8" y="12" width="8" height="10" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12V6c0-2 2-4 4-4s4 2 4 4v6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16h8" opacity="0.3"/>
    </svg>
  ),
  HardHat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 14c0-5 4-9 9-9s9 4 9 9h-18z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5V3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 14h20" />
    </svg>
  ),
  ToolBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="8" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8V5a1 1 0 011-1h6a1 1 0 011 1v3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18" />
    </svg>
  ),
  Saw: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18L2 12l16-8h4v6l-14 8h-4z" />
      <circle cx="18" cy="8" r="1" strokeWidth={1.5} />
    </svg>
  ),
  Flashlight: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L5 14h6v7l8-11h-6z" fill="currentColor" fillOpacity="0.1"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12l2 12H4L6 6z" transform="rotate(90 12 12)" />
      <rect x="16" y="8" width="4" height="8" rx="1" strokeWidth={1.5} transform="rotate(90 12 12)" />
    </svg>
  )
};