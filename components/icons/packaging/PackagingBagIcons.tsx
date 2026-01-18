
import React from 'react';

export const PackagingBagIcons = {
  FlowWrap: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="8" width="16" height="8" rx="1" strokeWidth={1.5} />
       <path d="M2 12h2M20 12h2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
       <path d="M6 8l2-2M18 8l-2-2M6 16l2 2M18 16l-2 2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
  SpoutPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 2v3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 6h10l1 14H6L7 6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="2" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  ShopBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  ChipsBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5l2 14h10l2-14" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5c0-1.5 3.5-2 7-2s7 0.5 7 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19c0 1.5 3.5 2 7 2s7-0.5 7-2" />
    </svg>
  ),
  CoffeeBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="6" y="5" width="12" height="16" rx="1" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 9h12" />
      <circle cx="12" cy="7" r="1" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  BubbleMailer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} />
      <path d="M4 14l8-4 8 4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 8l8 4 8-4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="16" r="1" strokeWidth={1.5} opacity="0.3" />
      <circle cx="16" cy="16" r="1" strokeWidth={1.5} opacity="0.3" />
      <circle cx="12" cy="18" r="1" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  KraftPouch: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 6h12l1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L6 6z" strokeWidth={1.5} />
      <path d="M6 10h12" strokeWidth={1.5} opacity="0.3" />
      <circle cx="12" cy="16" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  DieCutBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="18" rx="1" strokeWidth={1.5} />
      <ellipse cx="12" cy="8" rx="3" ry="1" strokeWidth={1.5} />
    </svg>
  ),
  PolyMailerBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M5 4h14l1 16H4L5 4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 8l7 5 7-5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  WovenSack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 4h12l2 16H4L6 4z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 8h12M6 12h12M6 16h12" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" strokeDasharray="1 1" />
    </svg>
  ),
  BurlapSack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 5c-3 0-6 4-6 9s3 8 6 8 6-3 6-8-3-9-6-9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 5l-2-2M15 5l2-2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 8h4" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  PopcornBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 6l2 14h8l2-14H6z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 6l2-2h8l2 2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" strokeWidth={1.5} opacity="0.3" />
    </svg>
  ),
  StickPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="3" width="6" height="18" rx="1" strokeWidth={1.5} />
      <path d="M9 6h6M9 18h6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
    </svg>
  ),
  ZiplockBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path d="M5 7h14" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M5 8h14" strokeWidth={1.5} strokeLinecap="round" strokeDasharray="1 1" opacity="0.5"/>
    </svg>
  ),
  CementSack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="18" rx="1" strokeWidth={1.5} />
      <path d="M5 7h14" strokeWidth={1.5} />
      <path d="M5 20h14" strokeWidth={1.5} />
      <path d="M5 4l2 3M19 4l-2 3" strokeWidth={1.5} />
    </svg>
  ),
  CourierSatchel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="14" rx="2" strokeWidth={1.5} />
      <path d="M4 10h16" strokeWidth={1.5} opacity="0.5"/>
      <path d="M12 6v4" strokeWidth={1.5} />
      <rect x="14" y="14" width="4" height="4" rx="0.5" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  DryBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 8l1 13h10l1-13H6z" strokeWidth={1.5} />
      <rect x="5" y="4" width="14" height="4" rx="2" strokeWidth={1.5} />
      <path d="M8 6h8" strokeWidth={1.5} opacity="0.5"/>
    </svg>
  ),
  SandwichBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="14" rx="1" strokeWidth={1.5} />
      <path d="M4 9h16" strokeWidth={1.5} strokeDasharray="2 2" />
      <path d="M8 12l4 4 4-4" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  GarmentBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M12 2v2" strokeWidth={1.5} />
      <path d="M6 4h12l2 18H4L6 4z" strokeWidth={1.5} />
      <path d="M12 4v18" strokeWidth={1.5} strokeDasharray="1 1" />
    </svg>
  ),
  IceBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M6 8l1 13h10l1-13H6z" strokeWidth={1.5} />
      <path d="M8 8V5a1 1 0 011-1h6a1 1 0 011 1v3" strokeWidth={1.5} />
      <path d="M9 13h6M10 16h4" strokeWidth={1.5} opacity="0.3"/>
    </svg>
  ),
  MylarBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="5" y="4" width="14" height="16" rx="1" strokeWidth={1.5} />
      <path d="M5 8h14" strokeWidth={1.5} />
      <path d="M19 8L5 20" strokeWidth={1.5} opacity="0.2"/>
    </svg>
  ),
  BreadLoafBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="4" y="6" width="16" height="12" rx="4" strokeWidth={1.5} />
      <path d="M4 12h16" strokeWidth={1.5} opacity="0.3"/>
      <rect x="8" y="5" width="4" height="2" strokeWidth={1.5} fill="currentColor"/>
    </svg>
  )
};
