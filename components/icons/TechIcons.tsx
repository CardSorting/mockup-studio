import React from 'react';

export const TechIcons = {
  Smartphone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01" />
    </svg>
  ),
  Tablet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="2" width="16" height="20" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01" />
    </svg>
  ),
  Laptop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 20h20" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 17l20 0" />
    </svg>
  ),
  GamingLaptop: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="5" width="18" height="11" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 19h20l-2-3H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l1 1h2l1-1" />
    </svg>
  ),
  Monitor: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="3" width="20" height="14" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 17v4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21h8" />
    </svg>
  ),
  Headphones: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14v4a2 2 0 002 2h2a2 2 0 002-2v-4a2 2 0 00-2-2H6a2 2 0 00-2 2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 14v4a2 2 0 002 2h2a2 2 0 002-2v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14V9a8 8 0 1116 0v5" />
    </svg>
  ),
  VRHeadset: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="8" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12h2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8V4m0 0l-3 2m3-2l3 2" />
    </svg>
  ),
  Drone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8a3 3 0 100 6 3 3 0 000-6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v4m0 6v6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6l6 4m4 4l6 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 6l-6 4m-4 4l-6 4" />
      <circle cx="4" cy="6" r="1.5" strokeWidth={1.5} />
      <circle cx="20" cy="6" r="1.5" strokeWidth={1.5} />
      <circle cx="4" cy="18" r="1.5" strokeWidth={1.5} />
      <circle cx="20" cy="18" r="1.5" strokeWidth={1.5} />
    </svg>
  ),
  Camera: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Console: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="2" width="12" height="20" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12" />
    </svg>
  ),
  RetroConsole: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="8" width="20" height="8" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h6" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 12h2" />
      <rect x="12" y="10" width="4" height="4" strokeWidth={1.5} />
    </svg>
  ),
  GamingPC: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="2" width="12" height="20" rx="1" strokeWidth={1.5} />
      <rect x="9" y="5" width="6" height="10" strokeWidth={1.5} />
      <circle cx="12" cy="18" r="1" strokeWidth={1.5} />
    </svg>
  ),
  RetroHandheld: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="2" width="10" height="20" rx="2" strokeWidth={1.5} />
      <rect x="9" y="4" width="6" height="6" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14h2M10 13v2" />
      <circle cx="14" cy="14" r="0.5" fill="currentColor" />
      <circle cx="15" cy="13" r="0.5" fill="currentColor" />
    </svg>
  ),
  ClamshellHandheld: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="12" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16l14 0" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16l2 4h10l2-4" />
    </svg>
  ),
  ModernHandheld: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth={1.5} />
      <rect x="6" y="7" width="12" height="10" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h.01" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12h.01" />
    </svg>
  ),
  ArcadeCabinet: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 21V9l2-5h8l2 5v12H6z" />
      <rect x="8" y="7" width="8" height="6" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 15h12l-2 6H8l-2-6z" />
    </svg>
  ),
  Controller: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l-1 2h2l-1-2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12a1 1 0 100-2 1 1 0 000 2z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 14c0-2 1.5-3 3-3 .5 0 2 1 4 2 2 1 3-1 3-1s1 2 3 1c2-1 3.5-2 4-2 1.5 0 3 1 3 3s-1 4-3 4c-2 0-3-1-3-1l-2 3h-2l-2-3s-1 1-3 1c-2 0-3-2-3-4z" />
    </svg>
  ),
  Keyboard: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="12" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h2M10 10h2M14 10h2M18 10h0M6 14h2M10 14h8" />
    </svg>
  ),
  Mouse: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C8 2 5 6 5 11v5c0 4 3 7 7 7s7-3 7-7v-5c0-5-3-9-7-9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 9h14" />
    </svg>
  ),
  SmartSpeaker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="4" width="12" height="16" rx="4" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 12h12" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16h12" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h12" opacity="0.3"/>
    </svg>
  ),
  Router: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l4 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l-4 4" />
      <rect x="4" y="15" width="16" height="4" rx="1" strokeWidth={1.5} />
      <circle cx="12" cy="17" r="0.5" fill="currentColor" />
    </svg>
  ),
  SSD: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="4" width="12" height="16" rx="2" strokeWidth={1.5} />
      <rect x="10" y="20" width="4" height="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h12" />
    </svg>
  ),
  GPU: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="2" y="6" width="20" height="10" rx="1" strokeWidth={1.5} />
      <circle cx="7" cy="11" r="3" strokeWidth={1.5} />
      <circle cx="17" cy="11" r="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 16h20" opacity="0.3" />
    </svg>
  ),
  Joystick: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13V5" />
      <circle cx="12" cy="5" r="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 15h14l-2 6H7l-2-6z" />
      <circle cx="8" cy="18" r="1" fill="currentColor" opacity="0.5"/>
      <circle cx="16" cy="18" r="1" fill="currentColor" opacity="0.5"/>
    </svg>
  ),
  StreamDeck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16l2-10h14l2 10H3z" />
      <rect x="6" y="9" width="3" height="3" rx="0.5" strokeWidth={1.5} />
      <rect x="10.5" y="9" width="3" height="3" rx="0.5" strokeWidth={1.5} />
      <rect x="15" y="9" width="3" height="3" rx="0.5" strokeWidth={1.5} />
    </svg>
  ),
  CRT: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="14" rx="2" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 7h12v8H6z" opacity="0.3"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 18h2v2h-2z" />
    </svg>
  ),
  Microphone: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="2" width="6" height="12" rx="3" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21h8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10v1a7 7 0 0014 0v-1" />
    </svg>
  ),
  RacingWheel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12V4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l-6 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12l6 4" />
      <rect x="10" y="10" width="4" height="4" rx="1" strokeWidth={1.5} fill="currentColor" />
    </svg>
  ),
  GamingChair: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 3h10v12a2 2 0 01-2 2H9a2 2 0 01-2-2V3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 17v4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21h8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10h2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 10h2" />
    </svg>
  )
};