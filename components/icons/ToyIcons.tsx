import React from 'react';

export const ToyIcons = {
  BoosterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 6h12M6 18h12" strokeWidth={1.5} strokeDasharray="1 2"/>
       <path d="M6 8l12 8" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  FigureBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 8h16l-2 10H6L4 8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 8l8-5 8 5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <rect x="8" y="10" width="8" height="6" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  Skateboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="8" y="3" width="8" height="18" rx="4" strokeWidth={1.5} />
       <path d="M12 3v18" strokeWidth={1.5} opacity="0.2"/>
       <circle cx="10" cy="6" r="1" fill="currentColor"/>
       <circle cx="14" cy="6" r="1" fill="currentColor"/>
       <circle cx="10" cy="18" r="1" fill="currentColor"/>
       <circle cx="14" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  TeddyBear: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="9" r="4" strokeWidth={1.5} />
       <path d="M12 13c-2 0-3 2-3 5s2 4 4 4 4-1 4-4-1-5-3-5z" strokeWidth={1.5} />
       <circle cx="7" cy="7" r="1.5" strokeWidth={1.5} />
       <circle cx="17" cy="7" r="1.5" strokeWidth={1.5} />
       <path d="M9 15l-2 2M15 15l2 2" strokeWidth={1.5} strokeLinecap="round"/>
    </svg>
  ),
  RubberDuck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 14c0 3 3 5 6 5s6-2 6-5-3-4-5-4h-1c-1-3-4-4-6-2s-2 4 0 6z" strokeWidth={1.5} />
       <circle cx="10" cy="10" r="0.5" fill="currentColor" />
       <path d="M6 11l-2 1" strokeWidth={1.5} strokeLinecap="round"/>
    </svg>
  ),
  Dice: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3l8 4.5v9l-8 4.5-8-4.5v-9L12 3z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 3v18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
       <path d="M12 12l8-4.5M12 12l-8-4.5M12 12l8 4.5M12 12l-8 4.5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
    </svg>
  ),
  FlyingDisc: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="9" ry="4" strokeWidth={1.5} />
       <ellipse cx="12" cy="12" rx="6" ry="2" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Minifigure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M9 22V11H7V8h2V5h6v3h2v3h-2v11H9z" strokeWidth={1.5} />
       <rect x="10" y="2" width="4" height="3" strokeWidth={1.5} />
    </svg>
  ),
  BeachBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 3v18" strokeWidth={1.5} opacity="0.5"/>
       <path d="M3 12h18" strokeWidth={1.5} opacity="0.5"/>
       <path d="M5.5 5.5l13 13" strokeWidth={1.5} opacity="0.5"/>
       <path d="M18.5 5.5l-13 13" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  YoYo: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
       <path d="M12 4v-2" strokeWidth={1.5} />
    </svg>
  ),
  BoardGame: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="4" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path d="M4 16l16 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M20 4v16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  BlisterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="2" width="12" height="20" rx="2" strokeWidth={1.5} />
       <path d="M12 4a1 1 0 100 2 1 1 0 000-2z" strokeWidth={1.5} />
       <rect x="8" y="10" width="8" height="10" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  GameCartridge: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 6h16v14H4V6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 10h16" strokeWidth={1.5} opacity="0.3"/>
       <path d="M8 14h8v4H8v-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  GameCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="3" width="12" height="18" rx="1" strokeWidth={1.5} />
       <path d="M6 7h12" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  PuzzleBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="5" width="14" height="10" rx="1" strokeWidth={1.5} />
       <path d="M5 15l14 4" strokeWidth={1.5}/>
       <path d="M19 5v14" strokeWidth={1.5}/>
       <path d="M9 5v10m6-10v10" strokeWidth={1.5} strokeDasharray="2 2" opacity="0.5"/>
    </svg>
  ),
  AnimeFigure: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a2 2 0 100 4 2 2 0 000-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10l3-1 3 1" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 15l2 4 2-4" />
       <ellipse cx="12" cy="20" rx="6" ry="2" strokeWidth={1.5} />
    </svg>
  ),
  Plush: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 00-3 3v1a1 1 0 01-1 1H7a3 3 0 00-3 3v4a3 3 0 003 3h10a3 3 0 003-3v-4a3 3 0 00-3-3h-1a1 1 0 01-1-1V7a3 3 0 00-3-3z" />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
      <circle cx="14" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  CapsuleToy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h18" />
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  Bobblehead: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="7" r="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13l-1 4 2 5h4l2-5-1-4" />
       <rect x="8" y="21" width="8" height="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11v2" />
    </svg>
  ),
  CardSleeve: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 4h12" strokeWidth={3} strokeOpacity="0.1" />
    </svg>
  ),
  PuzzleCube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3l7 4v10l-7 4-7-4V7z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 3v18M12 12l7-4M12 12l-7-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M5 9l14 0" strokeWidth={1.5} strokeDasharray="1 1" opacity="0.5"/> 
    </svg>
  ),
  Lunchbox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="7" width="16" height="12" rx="2" strokeWidth={1.5} />
       <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" strokeWidth={1.5} />
       <path d="M12 13h.01" strokeWidth={3} strokeLinecap="round"/>
    </svg>
  ),
  DoughTub: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 8l1 12h10l1-12H6z" strokeWidth={1.5} />
       <ellipse cx="12" cy="8" rx="6" ry="2" strokeWidth={1.5} />
       <path d="M12 8v-2" strokeWidth={1.5} />
    </svg>
  ),
  Balloon: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 3c-4 0-7 4-7 9 0 4 3 7 7 7s7-3 7-7c0-5-3-9-7-9z" strokeWidth={1.5} />
       <path d="M12 19v3" strokeWidth={1.5} />
       <path d="M9 7c1-2 4-2 5 0" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Kite: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2l7 8-7 12-7-12 7-8z" strokeWidth={1.5} />
       <path d="M12 2v20M5 10h14" strokeWidth={1.5} opacity="0.5"/>
       <path d="M12 22s2 2 2 4" strokeWidth={1.5} />
    </svg>
  ),
  ArcadeStick: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="10" width="18" height="10" rx="2" strokeWidth={1.5} />
       <circle cx="7" cy="15" r="3" strokeWidth={1.5} opacity="0.3" />
       <path d="M7 15V6" strokeWidth={1.5} />
       <circle cx="7" cy="5" r="1.5" fill="currentColor" />
       <circle cx="15" cy="13" r="1" fill="currentColor" />
       <circle cx="18" cy="13" r="1" fill="currentColor" />
       <circle cx="15" cy="16" r="1" fill="currentColor" />
       <circle cx="18" cy="16" r="1" fill="currentColor" />
    </svg>
  ),
  ToyBlock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="5" width="14" height="14" rx="1" strokeWidth={1.5} />
       <rect x="8" y="8" width="8" height="8" strokeWidth={1.5} />
    </svg>
  ),
  Paddleball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="9" r="6" strokeWidth={1.5} />
       <path d="M12 15v6" strokeWidth={1.5} strokeLinecap="round" />
       <circle cx="12" cy="9" r="1" fill="currentColor" />
    </svg>
  ),
  WaterBlaster: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M3 10h10l2-3h4v6h-4v4h-3v-4H6l-3 4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
       <rect x="8" y="5" width="4" height="3" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  SpinningTop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2l7 7-7 13-7-13 7-7z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M12 2v4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M5 9h14" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
    </svg>
  ),
  SlimeJar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 8h10v12a2 2 0 01-2 2H9a2 2 0 01-2-2V8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 5h12v3H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M8 8c0 2 2 3 4 3s4-1 4 3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
  FidgetSpinner: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
       <circle cx="12" cy="5" r="2" strokeWidth={1.5} />
       <circle cx="6" cy="16" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="16" r="2" strokeWidth={1.5} />
       <path d="M12 9v-2M9 13.5l-2 1M15 13.5l2 1" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  DollBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="2" width="12" height="20" rx="1" strokeWidth={1.5} />
       <path d="M8 4h8v16H8z" strokeWidth={1.5} opacity="0.5"/>
       <path d="M6 18h12" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Binder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="3" width="14" height="18" rx="1" strokeWidth={1.5} />
       <path d="M8 3v18" strokeWidth={1.5} />
       <circle cx="6.5" cy="6" r="0.5" fill="currentColor" />
       <circle cx="6.5" cy="12" r="0.5" fill="currentColor" />
       <circle cx="6.5" cy="18" r="0.5" fill="currentColor" />
    </svg>
  ),
  RCController: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 12h16v8H4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 12V8l2-4M18 12V8l-2-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <circle cx="8" cy="16" r="2" strokeWidth={1.5} />
       <circle cx="16" cy="16" r="2" strokeWidth={1.5} />
    </svg>
  ),
  ChessBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="3" width="18" height="18" strokeWidth={1.5} />
       <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  DominoBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
       <rect x="8" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
       <rect x="11" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
       <rect x="14" y="10" width="2" height="4" rx="0.5" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  MagicBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 7l3 5h-6z" strokeWidth={1.5} fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  DartBoard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="6" strokeWidth={1.5} opacity="0.3"/>
       <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.5"/>
       <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  )
};