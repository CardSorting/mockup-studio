import React from 'react';

export const StickerIcons = {
  DieCutSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5l1.5 4.5h4.5l-3.5 3 1.5 4.5-4-3-4 3 1.5-4.5-3.5-3h4.5z" opacity="0.3" />
    </svg>
  ),
  StickerSheet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
       <circle cx="9" cy="8" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="8" r="1.5" strokeWidth={1.5} />
       <rect x="8" y="12" width="8" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  StickerRoll: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="8" cy="12" rx="4" ry="8" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4h8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 20h8" />
       <ellipse cx="16" cy="12" rx="4" ry="8" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8" opacity="0.3"/>
    </svg>
  ),
  HoloSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4l2 8 6 2-6 2-2 8-2-8-6-2 6-2z" opacity="0.5"/>
    </svg>
  ),
  BumperSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="8" width="20" height="8" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14" opacity="0.3"/>
    </svg>
  ),
  SlapTag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14h4" />
    </svg>
  ),
  StickerPile: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="10" height="10" rx="1" strokeWidth={1.5} transform="rotate(-10 9 9)" />
       <rect x="10" y="8" width="10" height="10" rx="1" strokeWidth={1.5} transform="rotate(15 15 13)" fill="white"/>
       <rect x="10" y="8" width="10" height="10" rx="1" strokeWidth={1.5} transform="rotate(15 15 13)" />
    </svg>
  ),
  LaptopSkin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="5" width="18" height="12" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 19h20" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11a1 1 0 100-2 1 1 0 000 2z" />
    </svg>
  ),
  ClearSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="5" width="14" height="14" rx="2" strokeWidth={1.5} strokeDasharray="3 3"/>
       <circle cx="12" cy="12" r="4" strokeWidth={1.5} />
    </svg>
  ),
  TransferDecal: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7l-2 4h4l-2 4" />
       <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} strokeDasharray="2 2" />
    </svg>
  ),
  EpoxySticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a8 8 0 0 0 0 16" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8a3 3 0 0 0-3-3" />
    </svg>
  ),
  NameBadge: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14h.01" />
    </svg>
  ),
  KraftSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" opacity="0.2" strokeDasharray="1 1"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l2 2 4-4 2 2" opacity="0.5"/>
    </svg>
  ),
  GoldFoil: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill="currentColor" opacity="0.3" />
    </svg>
  ),
  GlitterSticker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v.01M6 12v.01M18 12v.01M9 9v.01M15 9v.01M9 15v.01M15 15v.01" opacity="0.5" />
    </svg>
  ),
  WashiTape: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="4" ry="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c4 0 8 1 8 4s-4 4-8 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12v2c0 3-4 4-8 4s-8-1-8-4v-2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12c0-3 4-4 8-4" />
    </svg>
  )
};