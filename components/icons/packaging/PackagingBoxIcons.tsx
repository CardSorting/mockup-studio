
import React from 'react';

export const PackagingBoxIcons = {
  TubeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path d="M4 8h16l-2 8H6L4 8z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M4 8l8-4 8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  MailerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8l8-4 8 4-8 4-8-4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8v8l8 4 8-4V8" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v8" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  BurgerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 9h16l-2 10H6L4 9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 9l8-5 8 5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  SoapBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
      <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  CerealBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" opacity="0.5" />
    </svg>
  ),
  ShipBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11l-8-4" opacity="0.5" />
    </svg>
  ),
  Box: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Pizza: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16v12H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12" />
    </svg>
  ),
  TakeoutBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l2 12h10l2-12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8l7-5 7 5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" opacity="0.5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14" opacity="0.5" />
    </svg>
  ),
  ShoeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" strokeWidth={1.5} />
      <path d="M2 5h20v3H2z" strokeWidth={1.5} />
    </svg>
  ),
  TissueBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M20 9l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 9m8 4v10M4 9v10l8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12" cy="9" rx="3" ry="1.5" strokeWidth={1.5} />
    </svg>
  ),
  Matchbox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="12" height="12" rx="1" strokeWidth={1.5} />
      <path d="M16 6v12h4V6h-4z" strokeWidth={1.5} />
      <path d="M16 8h-2" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  ),
  WineBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="8" y="2" width="8" height="20" rx="1" strokeWidth={1.5} />
      <path d="M8 8h8" strokeWidth={1.5} />
      <circle cx="12" cy="14" r="2" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  HangTabBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="8" width="12" height="12" rx="1" strokeWidth={1.5} />
      <path d="M6 8V4h12v4" strokeWidth={1.5} />
      <circle cx="12" cy="6" r="1" strokeWidth={1.5} />
    </svg>
  ),
  PillowBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path d="M4 6c2 6 2 6 0 12" strokeWidth={1.5} />
      <path d="M20 6c-2 6-2 6 0 12" strokeWidth={1.5} />
    </svg>
  ),
  GableBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="10" width="16" height="10" rx="1" strokeWidth={1.5} />
      <path d="M4 10L8 4h8l4 6" strokeWidth={1.5} />
      <rect x="10" y="4" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  GiftBoxRibbon: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path d="M12 8v12" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 14h16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8c-2-4-6-2-6 0s6 6 6 0z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8c2-4 6-2 6 0s-6 6-6 0z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  MagneticBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 12h16v8H4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12l2-6h12l2 6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12h16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  PizzaSliceBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 4L4 20h16L12 4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4l-4 16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  BookMailer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
      <path d="M4 6l8 6 8-6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  WindowEnvelope: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="6" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path d="M3 6l9 7 9-7" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="5" y="12" width="8" height="4" rx="0.5" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  WoodenCrate: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="6" width="18" height="12" strokeWidth={1.5} />
      <path d="M3 10h18M3 14h18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 6v12M18 6v12" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6l18 12M21 6L3 18" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.2" />
    </svg>
  ),
  HatBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <ellipse cx="12" cy="17" rx="8" ry="3" strokeWidth={1.5} />
      <path d="M4 17V9c0-1.66 3.58-3 8-3s8 1.34 8 3v8" strokeWidth={1.5} />
      <ellipse cx="12" cy="9" rx="8" ry="3" strokeWidth={1.5} />
      <path d="M4 11c0 1.66 3.58 3 8 3s8-1.34 8-3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  CigarettePack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="8" width="12" height="13" rx="1" strokeWidth={1.5} />
      <path d="M6 11h12" strokeWidth={1.5} opacity="0.5"/>
      <path d="M6 8L9 3h6l3 5" strokeWidth={1.5} />
    </svg>
  ),
  CigarBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="6" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path d="M3 10h18" strokeWidth={1.5} />
      <circle cx="12" cy="14" r="2" strokeWidth={1.5} opacity="0.5" />
    </svg>
  ),
  ArchiveBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="7" width="18" height="12" rx="1" strokeWidth={1.5} />
      <path d="M3 11h18" strokeWidth={1.5} />
      <rect x="10" y="14" width="4" height="2" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  PastryBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="8" width="16" height="10" rx="1" strokeWidth={1.5} />
      <path d="M4 8l2-4h12l2 4" strokeWidth={1.5} />
      <rect x="8" y="4" width="8" height="8" rx="1" fill="white" strokeWidth={1.5} />
    </svg>
  ),
  TuckBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="6" width="12" height="16" rx="1" strokeWidth={1.5} />
      <path d="M6 10h12" strokeWidth={1.5} />
      <path d="M10 6V3h4v3" strokeWidth={1.5} />
    </svg>
  ),
  BigSoftwareBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="14" height="18" strokeWidth={1.5} />
      <path d="M4 4l2-2h14v18l-2 2" strokeWidth={1.5} />
      <path d="M18 4v18" strokeWidth={1.5} />
    </svg>
  ),
  TeaBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="7" y="9" width="10" height="10" rx="1" strokeWidth={1.5} />
      <path d="M7 9l5-4 5 4" strokeWidth={1.5} />
      <path d="M12 9v10" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  StorageBin: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 8l2 12h12l2-12H4z" strokeWidth={1.5} />
      <path d="M2 8h20" strokeWidth={1.5} />
      <rect x="8" y="6" width="8" height="2" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  FryBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 20l2-10 2-4h4l2 4 2 10H6z" strokeWidth={1.5} />
      <path d="M10 6v4" strokeWidth={1.5} opacity="0.3"/>
      <path d="M14 6v4" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  )
};
