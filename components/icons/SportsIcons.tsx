import React from 'react';

export const SportsIcons = {
  SoccerBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 12l3-2 3 2-3 5-3-5 3-2z" strokeWidth={1.5} fill="currentColor" opacity="0.1" />
       <path d="M12 7v5l-4 2m8-2l-4 2m0 0v5m-5-2l5 2 5-2" strokeWidth={1.5} />
    </svg>
  ),
  Basketball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 3v18M3 12h18" strokeWidth={1.5} opacity="0.5"/>
       <path d="M12 3c4 0 8 4 8 9s-4 9-8 9M12 3c-4 0-8 4-8 9s4 9 8 9" strokeWidth={1.5} />
    </svg>
  ),
  Football: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2C6 2 2 6 2 12s4 10 10 10 10-4 10-10S18 2 12 2z" strokeWidth={1.5} transform="rotate(-45 12 12) scale(1 0.6)" />
       <path d="M12 2v20" strokeWidth={1.5} transform="rotate(-45 12 12)" />
       <path d="M9 10h6M9 14h6" strokeWidth={1.5} transform="rotate(-45 12 12)" />
    </svg>
  ),
  Baseball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M6 5c2 2 2 12 0 14" strokeWidth={1.5} strokeDasharray="1 2"/>
       <path d="M18 5c-2 2-2 12 0 14" strokeWidth={1.5} strokeDasharray="1 2"/>
    </svg>
  ),
  TennisBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M6 5a9 9 0 0 1 12 14" strokeWidth={1.5} />
       <path d="M18 5a9 9 0 0 0-12 14" strokeWidth={1.5} />
    </svg>
  ),
  HockeyPuck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="8" rx="9" ry="3" strokeWidth={1.5} />
       <path d="M3 8v8c0 1.657 4.03 3 9 3s9-1.343 9-3V8" strokeWidth={1.5} />
    </svg>
  ),
  GolfBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <circle cx="12" cy="12" r="1" fill="currentColor" opacity="0.3" />
       <circle cx="9" cy="9" r="1" fill="currentColor" opacity="0.3" />
       <circle cx="15" cy="9" r="1" fill="currentColor" opacity="0.3" />
       <circle cx="9" cy="15" r="1" fill="currentColor" opacity="0.3" />
       <circle cx="15" cy="15" r="1" fill="currentColor" opacity="0.3" />
    </svg>
  ),
  BoxingGlove: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 4h8a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H8a2 2 0 0 1-2-2V6a2 2 0 0 1 0-2z" strokeWidth={1.5} />
       <path d="M6 12h8" strokeWidth={1.5} />
       <path d="M14 8h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" strokeWidth={1.5} />
    </svg>
  ),
  BaseballBat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 20l4-4 12-12a2 2 0 0 0-2.8-2.8L5.2 13.2 4 20z" strokeWidth={1.5} />
       <path d="M7 17l-3 3" strokeWidth={1.5} />
    </svg>
  ),
  YogaBlock: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 8l8-4 8 4v10l-8 4-8-4V8z" strokeWidth={1.5} />
       <path d="M4 8l8 4 8-4" strokeWidth={1.5} />
       <path d="M12 12v10" strokeWidth={1.5} />
    </svg>
  ),
  SportsTowel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path d="M6 8h12M6 12h12M6 16h12" strokeWidth={1.5} strokeDasharray="1 1" opacity="0.5"/>
    </svg>
  ),
  ShakerBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M7 8h10v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8z" strokeWidth={1.5} />
       <path d="M6 5h12v3H6z" strokeWidth={1.5} />
       <path d="M10 5V2h4v3" strokeWidth={1.5} />
       <circle cx="12" cy="14" r="2" strokeWidth={1.5} opacity="0.3" strokeDasharray="1 1"/>
    </svg>
  ),
  Volleyball: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M12 3c0 6-4 10-9 12" strokeWidth={1.5} />
       <path d="M12 3c0 6 4 10 9 12" strokeWidth={1.5} />
       <path d="M3 15c6 0 10 4 12 9" strokeWidth={1.5} />
    </svg>
  ),
  RugbyBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="10" ry="6" strokeWidth={1.5} />
       <path d="M4 12h16" strokeWidth={1.5} opacity="0.3"/>
       <path d="M12 6v12" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  Surfboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="4" ry="10" strokeWidth={1.5} />
       <path d="M12 2v20" strokeWidth={1.5} />
    </svg>
  ),
  Snowboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="8" y="2" width="8" height="20" rx="3" strokeWidth={1.5} />
       <rect x="10" y="6" width="4" height="2" strokeWidth={1.5} />
       <rect x="10" y="16" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PingPongPaddle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="9" r="6" strokeWidth={1.5} />
       <path d="M12 15v6" strokeWidth={1.5} strokeLinecap="round" />
       <rect x="11" y="15" width="2" height="6" strokeWidth={1.5} />
    </svg>
  ),
  PickleballPaddle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="3" width="10" height="12" rx="2" strokeWidth={1.5} />
       <path d="M12 15v6" strokeWidth={1.5} strokeLinecap="round" />
       <rect x="11" y="15" width="2" height="6" strokeWidth={1.5} />
    </svg>
  ),
  BowlingPin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2a3 3 0 0 1 3 3c0 2-1 4-1 6 0 2 2 3 2 6a4 4 0 0 1-8 0c0-3 2-4 2-6 0-2-1-4-1-6a3 3 0 0 1 3-3z" strokeWidth={1.5} />
       <path d="M9 7h6" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  Dumbbell: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M6 6h12v12H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.0"/>
       <rect x="4" y="8" width="4" height="8" rx="1" strokeWidth={1.5} />
       <rect x="16" y="8" width="4" height="8" rx="1" strokeWidth={1.5} />
       <path d="M8 12h8" strokeWidth={1.5} />
    </svg>
  ),
  Kettlebell: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="14" r="7" strokeWidth={1.5} />
       <path d="M8 7h8v3" strokeWidth={1.5} strokeLinecap="round" />
       <path d="M8 10V7" strokeWidth={1.5} />
       <path d="M16 10V7" strokeWidth={1.5} />
    </svg>
  ),
  Helmet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 12a8 8 0 0 1 16 0v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2z" strokeWidth={1.5} />
       <path d="M12 4v4" strokeWidth={1.5} />
       <path d="M8 6l2 2" strokeWidth={1.5} />
       <path d="M16 6l-2 2" strokeWidth={1.5} />
    </svg>
  ),
  CricketBat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M12 2l-2 6v14h4V8l-2-6z" strokeWidth={1.5} />
       <path d="M11 8h2" strokeWidth={1.5} />
    </svg>
  ),
  PunchingBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M8 2l4 4 4-4" strokeWidth={1.5} />
       <rect x="8" y="6" width="8" height="16" rx="2" strokeWidth={1.5} />
       <path d="M8 10h8M8 18h8" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  YogaBall: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
       <path d="M7 9a6 6 0 0 1 10 0" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  Trophy: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M8 21h8M12 17v4M6 4h12l-1 9a5 5 0 0 1-10 0L6 4z" strokeWidth={1.5} />
       <path d="M6 7H4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2M18 7h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" strokeWidth={1.5} />
    </svg>
  ),
  Medal: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="12" cy="15" r="5" strokeWidth={1.5} />
       <path d="M12 2l-3 8M12 2l3 8" strokeWidth={1.5} />
       <path d="M7 4h10" strokeWidth={1.5} />
    </svg>
  ),
  SnowGoggles: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="4" strokeWidth={1.5} />
       <path d="M4 12h16" strokeWidth={1.5} opacity="0.3" />
       <path d="M20 10h3M4 10H1" strokeWidth={1.5} />
    </svg>
  )
};