import React from 'react';

export const VehicleIcons = {
  Sedan: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14l-2.5-5h-9L5 12z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Van: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="7" width="18" height="10" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7v10" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7l6 3" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Pickup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h5l2-4h5l1 4h2v5H4v-5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12h-6v-4" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  BoxTruck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="5" width="12" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 9h4l2 3v5h-6V9z" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Bus: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="11" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 17v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 17v2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 6v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6v5" />
    </svg>
  ),
  SportsCar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13l2-4h14l2 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 13h20v4a1 1 0 01-1 1H3a1 1 0 01-1-1v-4z" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Motorcycle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="5" cy="16" r="3" strokeWidth={1.5} />
       <circle cx="19" cy="16" r="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16l4-7h5l3 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9l-2 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 13h5" />
    </svg>
  ),
  Bicycle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="5" cy="16" r="3" strokeWidth={1.5} />
       <circle cx="19" cy="16" r="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 16l4-8h5l-2 8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16h7" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8l-2-2" />
    </svg>
  ),
  Plane: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8z" />
    </svg>
  ),
  FoodTruck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="5" width="14" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 9h4l2 3v5h-6V9z" />
       <rect x="4" y="8" width="10" height="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 13l10 2" opacity="0.3"/>
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="19" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Trailer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="6" width="16" height="11" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 14h4" />
       <circle cx="8" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="12" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Boat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 14l3 6h14l3-6H2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14V4l5 10" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4L7 14" />
    </svg>
  ),
  Scooter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="17" cy="19" r="2" strokeWidth={1.5} />
       <circle cx="7" cy="19" r="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 19H7V5h6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 5h4" />
    </svg>
  ),
  RV: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="6" width="20" height="11" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 6V4h-6" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="17" r="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 9h4" opacity="0.3"/>
    </svg>
  ),
  Subway: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 18l2 4M19 18l-2 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 14h18" opacity="0.3"/>
       <rect x="6" y="8" width="4" height="4" strokeWidth={1.5} />
       <rect x="14" y="8" width="4" height="4" strokeWidth={1.5} />
    </svg>
  ),
  Helicopter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="7" ry="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7V4M4 4h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 12h3M5 15l-2 2h8" />
    </svg>
  ),
  GolfCart: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16h12l-1-7H5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 9V4h10v5" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="15" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  RaceCar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 14h20l-2-4H4z" />
       <circle cx="6" cy="15" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="15" r="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10l2-3H6" />
    </svg>
  ),
  Taxi: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14l-2.5-5h-9L5 12z" />
       <rect x="10" y="5" width="4" height="2" strokeWidth={1.5} fill="currentColor" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Tractor: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="16" cy="15" r="4" strokeWidth={1.5} />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 17h6v-6H8l-3 4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11h6V8h-2V5" />
    </svg>
  ),
  Forklift: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 18h10V8H8l-2 4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 8v10M17 18V6M17 14h4" />
       <circle cx="7" cy="18" r="2" strokeWidth={1.5} />
       <circle cx="12" cy="18" r="2" strokeWidth={1.5} />
    </svg>
  ),
  JetSki: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l3-3h6l4 3H4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 13l2-4h3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 18h18" opacity="0.3"/>
    </svg>
  ),
  Ambulance: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="11" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7v4m-2-2h4" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  PoliceCar: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14l-2.5-5h-9L5 12z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z" />
       <rect x="10" y="5" width="4" height="1" strokeWidth={1.5} fill="currentColor" />
       <circle cx="7" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="17" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  FireTruck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="8" width="16" height="9" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 11h4v6h-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8l10-4" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="14" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  SchoolBus: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="6" width="20" height="11" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h20" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M22 14v3" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  SemiTruck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="14" y="8" width="8" height="9" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 6h12v11H2z" />
       <circle cx="5" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="9" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="18" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Tanker: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="16" y="10" width="6" height="7" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 8h12v9H2z" rx="3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h2" />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="10" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="19" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  DumpTruck: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10h6v7h-6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 6l12 3v5H2z" />
       <circle cx="19" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="6" cy="17" r="2" strokeWidth={1.5} />
       <circle cx="10" cy="17" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Train: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-2 2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 20l2 2" />
       <circle cx="12" cy="12" r="2" strokeWidth={1.5} />
    </svg>
  ),
  Yacht: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 14l4 5h12l4-5H2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14V8l12 6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 8V5h4v3" />
    </svg>
  ),
  HotAirBalloon: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C7.58 2 4 5.58 4 10c0 4.42 4 8 8 10s8-3.58 8-8c0-4.42-3.58-8-8-8z" />
       <rect x="10" y="20" width="4" height="3" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v18" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" opacity="0.3"/>
    </svg>
  ),
  Blimp: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="10" rx="10" ry="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h8" opacity="0.3"/>
       <rect x="10" y="16" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  Snowmobile: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14l3-2h5l4 2h4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 18h8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h8l2-2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 8l-2 4" />
    </svg>
  ),
  ATV: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="6" cy="16" r="3" strokeWidth={1.5} />
       <circle cx="18" cy="16" r="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 16l4-6h4l4 6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10V7h4" />
    </svg>
  ),
  TukTuk: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10h-6l-2 4v4h10v-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10L10 4h6" />
       <circle cx="18" cy="18" r="2" strokeWidth={1.5} />
       <circle cx="6" cy="18" r="2" strokeWidth={1.5} />
    </svg>
  )
};