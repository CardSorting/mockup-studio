
import React from 'react';

export const DiningIcons = {
  Plate: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Napkin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5h14v14H5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 5L5 19" />
    </svg>
  ),
  Bowl: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10c0 5 3 9 8 9s8-4 8-9" />
       <ellipse cx="12" cy="10" rx="8" ry="3" strokeWidth={1.5} />
    </svg>
  ),
  Platter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="10" ry="5" strokeWidth={1.5} />
       <ellipse cx="12" cy="12" rx="7" ry="3" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  WineGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5a4 4 0 018 0c0 4-2 6-4 6s-4-2-4-6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11v8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 19h8" />
    </svg>
  ),
  MartiniGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M5 5l7 7 7-7H5z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 12v7" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M8 19h8" strokeWidth={1.5} strokeLinecap="round"/>
       <circle cx="12" cy="8" r="1" fill="currentColor" opacity="0.5"/>
    </svg>
  ),
  WhiskeyGlass: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 4l1 15a2 2 0 002 2h6a2 2 0 002-2l1-15H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 16h12" strokeWidth={1.5} opacity="0.2"/>
       <rect x="9" y="10" width="3" height="3" transform="rotate(15 10.5 11.5)" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  TableTent: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4L4 20h16L12 4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16" opacity="0.3"/>
    </svg>
  ),
  TableRunner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="2" width="16" height="20" rx="0" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v20" opacity="0.3"/>
    </svg>
  ),
  EspressoCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 9h11v5a3 3 0 01-3 3H8a3 3 0 01-3-3V9z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10h2a2 2 0 012 2v1a2 2 0 01-2 2h-2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h14" />
    </svg>
  ),
  Carafe: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 4c-3 0-5 2-5 5v2c-2 1-3 3-3 6 0 3 2 5 5 5h6c3 0 5-2 5-5 0-3-1-5-3-6V9c0-3-2-5-5-5z" strokeWidth={1.5} strokeLinecap="round"/>
       <path d="M7 11h10" strokeWidth={1.5} opacity="0.3"/>
       <path d="M4 15c2 0 3-1 4-2" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  )
};
