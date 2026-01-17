import React from 'react';

export const AnimeIcons = {
  WallScroll: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4h18" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 20h18" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4V2" />
    </svg>
  ),
  Shikishi: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4l-3 3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 4l3 3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l-3-3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20l3-3" />
      <rect x="7" y="7" width="10" height="10" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Itabag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="6" width="14" height="14" rx="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6V4a2 2 0 012-2h2a2 2 0 012 2v2" />
      <rect x="8" y="10" width="8" height="6" rx="1" strokeWidth={1.5} />
      <circle cx="12" cy="13" r="1.5" fill="currentColor" opacity="0.3" />
    </svg>
  ),
  Penlight: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v12" />
      <rect x="10" y="15" width="4" height="6" rx="1" strokeWidth={1.5} />
      <circle cx="12" cy="5" r="2" strokeWidth={1.5} opacity="0.5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l-2 2" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5l2 2" opacity="0.3"/>
    </svg>
  ),
  Omamori: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6l5-3 5 3v12a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
      <circle cx="12" cy="8" r="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3V1" />
    </svg>
  ),
  Ema: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8l8-4 8 4v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
      <circle cx="12" cy="6" r="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4V2" />
    </svg>
  ),
  ClearFile: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4h14v16H5V4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 4l-4 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 4v16" opacity="0.2" />
    </svg>
  ),
  Happi: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16v13H4V7z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7V4h16v3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v13" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7v13" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 4v3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 4v3" />
    </svg>
  ),
  Uchiwa: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a8 8 0 018 8c0 3.8-2.6 7-6.2 7.8L13 22h-2l-.8-4.2C6.6 17 4 13.8 4 10a8 8 0 018-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v16" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" opacity="0.3"/>
    </svg>
  ),
  Tankobon: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4h11a1 1 0 011 1v14a1 1 0 01-1 1H6a1 1 0 01-1-1V5a1 1 0 011-1z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 4v16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h4" opacity="0.3"/>
    </svg>
  ),
  Doujinshi: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4H6a1 1 0 00-1 1v14a1 1 0 001 1h12a1 1 0 001-1V5a1 1 0 00-1-1h-6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 6h14" opacity="0.3"/>
    </svg>
  ),
  Nesoberi: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="14" rx="8" ry="5" strokeWidth={1.5} />
      <circle cx="7" cy="14" r="1.5" strokeWidth={1.5} />
      <circle cx="17" cy="14" r="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6 0" opacity="0.5"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v5" />
    </svg>
  )
};