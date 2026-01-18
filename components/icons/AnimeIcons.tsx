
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
  ),
  CosplayWig: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3c-4 0-7 3-7 8v5a2 2 0 002 2h10a2 2 0 002-2v-5c0-5-3-8-7-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v10" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18v3M16 18v3" />
    </svg>
  ),
  RubberStrap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v-2" />
      <circle cx="12" cy="3" r="1" strokeWidth={1.5} />
      <rect x="8" y="6" width="8" height="12" rx="2" strokeWidth={1.5} />
      <circle cx="12" cy="10" r="1" opacity="0.3" strokeWidth={1.5}/>
    </svg>
  ),
  ArtBook: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="3" width="16" height="18" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 3v18" />
      <circle cx="10" cy="10" r="2" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  BluRayBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h12l4 4v10H8l-4-4V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h12" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 6v4" />
    </svg>
  ),
  MochiPlush: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="13" rx="7" ry="6" strokeWidth={1.5} />
      <circle cx="9" cy="12" r="0.5" fill="currentColor" />
      <circle cx="15" cy="12" r="0.5" fill="currentColor" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 13h2" />
    </svg>
  ),
  TicketHolder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4h10v16H7z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 4l-4 6" opacity="0.3" />
      <circle cx="12" cy="4" r="1.5" strokeWidth={1.5} fill="white" />
    </svg>
  ),
  CafeCoaster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <circle cx="12" cy="12" r="6" strokeWidth={1.5} strokeDasharray="1 2" opacity="0.5" />
    </svg>
  ),
  Shitajiki: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4l14 16" opacity="0.1"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 4L5 20" opacity="0.1"/>
    </svg>
  ),
  Sensu: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 14c0-5.5 4.5-10 10-10s10 4.5 10 10" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 20v-6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 20l-4-4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 20l4-4" />
    </svg>
  ),
  Kinchaku: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 9l2-3h6l2 3v10a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9l2-3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9l-2-3" />
      <circle cx="12" cy="14" r="1.5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  LightNovel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 4v16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 15h12" strokeDasharray="1 1" opacity="0.5"/>
    </svg>
  ),
  PlushMascot: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="11" r="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V3" />
      <circle cx="12" cy="3" r="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 16l-2 3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 16l2 3" />
    </svg>
  ),
  Cheki: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
      <rect x="8" y="6" width="8" height="10" strokeWidth={1.5} />
    </svg>
  ),
  Rosette: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="10" r="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15l-3 6 3-2 3 2-3-6" />
      <circle cx="12" cy="10" r="2" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  AcrylicClock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12V8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l3 3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l2-2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20l-2-2" />
    </svg>
  ),
  AcrylicDiorama: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h4M14 10h4M8 14h8" opacity="0.3"/>
      <ellipse cx="12" cy="20" rx="8" ry="2" strokeWidth={1.5} />
      <path d="M7 10v4M17 10v4" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  BoosterBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8l8-4 8 4-8 4-8-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8v8l8 4 8-4V8" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4v8" strokeWidth={1.5} opacity="0.3" />
      <path d="M8 2h8" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  Noren: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h18" />
      <rect x="4" y="3" width="16" height="16" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v16" />
    </svg>
  ),
  CharacterHanger: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2c0 2 2 3 2 3M12 5a4 4 0 014 4v1a1 1 0 01-1 1H9a1 1 0 01-1-1V9a4 4 0 014-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 14c0 0 2-2 7-2s7 2 7 2v2H5v-2z" />
    </svg>
  ),
  WaferCard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="10" height="14" rx="1" strokeWidth={1.5} />
      <rect x="16" y="8" width="4" height="6" rx="1" strokeWidth={1.5} opacity="0.5"/>
      <path d="M4 6h10M4 10h10" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  BlindBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10c0-1 1-2 2-2s2 1 2 2-1 2-2 2v2M12 16h.01" />
    </svg>
  ),
  AcrylicFrame: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
      <circle cx="6" cy="6" r="0.5" fill="currentColor" />
      <circle cx="18" cy="6" r="0.5" fill="currentColor" />
      <circle cx="6" cy="18" r="0.5" fill="currentColor" />
      <circle cx="18" cy="18" r="0.5" fill="currentColor" />
      <rect x="7" y="7" width="10" height="10" strokeWidth={1} opacity="0.2" />
    </svg>
  ),
  ClearPoster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="3" width="16" height="18" rx="0.5" strokeWidth={1.5} />
      <path d="M4 3l16 18" strokeWidth={1} opacity="0.1" />
      <path d="M20 3L4 18" strokeWidth={1} opacity="0.1" />
    </svg>
  ),
  StandeeBase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="16" rx="9" ry="4" strokeWidth={1.5} />
      <rect x="10" y="14" width="4" height="1" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  AnimationCel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="3" width="16" height="18" rx="1" strokeWidth={1.5} />
       <path d="M4 8h16" strokeWidth={1} opacity="0.2"/>
       <path d="M12 3l4 4" strokeWidth={1} opacity="0.4"/>
       <path d="M4 3l16 18" strokeWidth={0.5} opacity="0.1"/>
    </svg>
  ),
  GengaSketch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="5" width="16" height="14" rx="0" strokeWidth={1.5} />
       <circle cx="7" cy="7" r="1" fill="currentColor" />
       <circle cx="12" cy="7" r="1" fill="currentColor" />
       <circle cx="17" cy="7" r="1" fill="currentColor" />
       <path d="M6 10h12M6 13h10" strokeWidth={1} opacity="0.3" />
    </svg>
  ),
  MovieFlyer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" strokeWidth={1.5} />
       <path d="M5 14h14" strokeWidth={1.5} />
       <path d="M5 10h14" strokeWidth={1} opacity="0.4"/>
    </svg>
  ),
  HoloBadge: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M8 8l2 2M14 14l2 2M8 16l2-2M14 10l2-2" strokeWidth={1} opacity="0.5"/>
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} strokeDasharray="1 1"/>
    </svg>
  ),
  SecretRare: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
       <rect x="7" y="6" width="10" height="8" strokeWidth={1} opacity="0.5"/>
       <path d="M5 4l14 16" strokeWidth={0.5} opacity="0.2"/>
       <path d="M19 4L5 20" strokeWidth={0.5} opacity="0.2"/>
    </svg>
  ),
  ArtFolio: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 4H5v16h7m0-16h7v16h-7m0-16v16" strokeWidth={1.5} />
       <rect x="14" y="6" width="4" height="6" strokeWidth={1} opacity="0.5"/>
    </svg>
  ),
  // Add missing MemorialTicket icon
  MemorialTicket: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12a2 2 0 012-2V7a2 2 0 012-2h10a2 2 0 012 2v3a2 2 0 012 2 2 2 0 01-2 2v3a2 2 0 01-2 2H7a2 2 0 01-2-2v-3a2 2 0 01-2-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v14" strokeDasharray="3 3" />
    </svg>
  ),
  // Add missing MicrofiberTowel icon
  MicrofiberTowel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 8h12M6 12h12M6 16h12" strokeWidth={1.5} strokeDasharray="1 1" opacity="0.5"/>
    </svg>
  ),
  // Add missing WashiTapeTower icon
  WashiTapeTower: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="6" rx="5" ry="2" strokeWidth={1.5} />
       <ellipse cx="12" cy="10" rx="5" ry="2" strokeWidth={1.5} />
       <ellipse cx="12" cy="14" rx="5" ry="2" strokeWidth={1.5} />
       <ellipse cx="12" cy="18" rx="5" ry="2" strokeWidth={1.5} />
       <path d="M7 6v12M17 6v12" strokeWidth={1.5} />
    </svg>
  ),
  // Add missing GachaCapsule icon
  GachaCapsule: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  // Add missing Pegboard icon
  Pegboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="1" strokeWidth={1.5} />
      <circle cx="8" cy="8" r="0.5" fill="currentColor" />
      <circle cx="12" cy="8" r="0.5" fill="currentColor" />
      <circle cx="16" cy="8" r="0.5" fill="currentColor" />
      <circle cx="8" cy="12" r="0.5" fill="currentColor" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
      <circle cx="16" cy="12" r="0.5" fill="currentColor" />
      <circle cx="8" cy="16" r="0.5" fill="currentColor" />
      <circle cx="12" cy="16" r="0.5" fill="currentColor" />
      <circle cx="16" cy="16" r="0.5" fill="currentColor" />
    </svg>
  )
};
