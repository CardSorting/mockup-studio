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
  )
};