import React from 'react';

export const MedicalIcons = {
  PillBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v14a2 2 0 01-2 2H9a2 2 0 01-2-2V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 4h14v2H5z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 2h6v2H9z" />
    </svg>
  ),
  MedicalMask: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 10h2M20 10h2M2 14h2M20 14h2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10c2 1 2 3 0 4M20 10c-2 1-2 3 0 4" opacity="0.3"/>
    </svg>
  ),
  Scrubs: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3l-2 3v14a1 1 0 001 1h8a1 1 0 001-1V6l-2-3H9z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9l3 3 3-3" />
    </svg>
  ),
  FirstAidKit: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="14" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 2h6" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6M9 13h6" />
    </svg>
  ),
  OintmentTube: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 20H8l-1-12h10l-1 12z" />
       <rect x="7" y="21" width="10" height="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10" />
       <rect x="9" y="4" width="6" height="4" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  SyringeBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14l-1 12H6L5 8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5h6" />
    </svg>
  ),
  IVBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6h10v10c0 3-2 5-5 5s-5-2-5-5V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 2h4v4h-4z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v4" opacity="0.5"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 12h4" opacity="0.5"/>
    </svg>
  ),
  Vial: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 8v12a1 1 0 001 1h6a1 1 0 001-1V8" />
       <rect x="7" y="4" width="10" height="4" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h8" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17h8" opacity="0.3"/>
    </svg>
  ),
  BlisterPack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="16" rx="2" strokeWidth={1.5} />
       <circle cx="9" cy="8" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="8" r="1.5" strokeWidth={1.5} />
       <circle cx="9" cy="12" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="12" r="1.5" strokeWidth={1.5} />
       <circle cx="9" cy="16" r="1.5" strokeWidth={1.5} />
       <circle cx="15" cy="16" r="1.5" strokeWidth={1.5} />
    </svg>
  ),
  MedicalDropper: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v5" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8h6l1 12H8L9 8z" />
       <rect x="10" y="3" width="4" height="3" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13v4" opacity="0.5" />
    </svg>
  ),
  NasalSpray: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h8v12H8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10V6c0-2 4-2 4 0v4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 13h12" />
    </svg>
  ),
  TestKit: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="8" width="14" height="8" rx="1" strokeWidth={1.5} />
       <circle cx="9" cy="12" r="1.5" strokeWidth={1.5} />
       <rect x="13" y="11" width="4" height="2" strokeWidth={1.5} />
    </svg>
  ),
  PharmacyBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 6h14l-1 16H6L5 6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10h14" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" opacity="0.5" />
    </svg>
  ),
  Wristband: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="12" cy="12" rx="8" ry="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7v2" />
       <rect x="10" y="10" width="4" height="4" rx="0.5" strokeWidth={1.5} />
    </svg>
  ),
  PillOrganizer: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="2" y="8" width="20" height="8" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8v8M10 8v8M14 8v8M18 8v8" />
    </svg>
  ),
  DentalFloss: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h12v10a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8c0-3 3-4 6-4s6 1 6 4" />
    </svg>
  ),
  MaskItem: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="6" width="16" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 9c0 0 2 0 2 3s-2 3-2 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M22 9c0 0-2 0-2 3s2 3 2 3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 10h12" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14h12" opacity="0.3" />
    </svg>
  ),
  PrescriptionPad: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="4" width="12" height="16" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 15h6" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 18h1" opacity="0.3" />
    </svg>
  ),
  MedicalFolder: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19V6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v11a2 2 0 01-2 2H7a2 2 0 01-2-2z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12v4M10 14h4" />
    </svg>
  ),
  BiohazardBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12l1 14H5L6 6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v3m6-3v3" />
       <circle cx="12" cy="13" r="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v3" />
    </svg>
  ),
  LabCoat: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4h12v16H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 8l6 3 6-3" />
    </svg>
  ),
  HospitalID: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="4" width="14" height="10" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v2" />
       <circle cx="9" cy="9" r="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 8h3M13 10h3" opacity="0.5" />
    </svg>
  ),
  BloodBag: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 6c0-2 2-3 5-3s5 1 5 3v10c0 3-2 5-5 5s-5-2-5-5V6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 10h10" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v5M10 21h4" />
    </svg>
  ),
  ThermometerBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="4" y="9" width="16" height="6" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 12h12" opacity="0.3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 9v6" />
    </svg>
  ),
  GloveBox: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.5} />
       <ellipse cx="12" cy="12" rx="6" ry="3" strokeWidth={1.5} />
    </svg>
  ),
  FaceShield: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8c0-2 2-3 8-3s8 1 8 3" />
    </svg>
  ),
  Stethoscope: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 3v6a5 5 0 0010 0V3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v11" />
       <circle cx="12" cy="19" r="2" strokeWidth={1.5} />
       <circle cx="7" cy="3" r="1" strokeWidth={1.5} />
       <circle cx="17" cy="3" r="1" strokeWidth={1.5} />
    </svg>
  ),
  Inhaler: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 5v10a4 4 0 004 4h4" />
       <rect x="5" y="2" width="6" height="3" rx="1" strokeWidth={1.5} />
       <rect x="14" y="14" width="6" height="6" rx="1" strokeWidth={1.5} />
    </svg>
  ),
  BPMonitor: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="8" width="14" height="12" rx="2" strokeWidth={1.5} />
       <rect x="8" y="11" width="8" height="5" strokeWidth={1.5} opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8V4m0 0H8m4 0h4" />
    </svg>
  ),
  PulseOximeter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="8" width="14" height="10" rx="3" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 14h14" opacity="0.5"/>
       <path strokeLinecap="round" strokeLinejoin="round" d="M10 11h4" strokeWidth={2}/>
    </svg>
  ),
  GlucoseMeter: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="7" y="5" width="10" height="16" rx="2" strokeWidth={1.5} />
       <rect x="9" y="8" width="6" height="5" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v3" />
    </svg>
  ),
  SyringeItem: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="8" y="7" width="8" height="12" rx="1" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7V3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 3h4" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19v3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 13h4" opacity="0.3"/>
    </svg>
  ),
  BandageRoll: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <ellipse cx="6" cy="12" rx="3" ry="6" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18h12" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 6c1.657 0 3 2.686 3 6s-1.343 6-3 6" />
    </svg>
  ),
  MedicineCup: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 6l2 12h8l2-12H6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 10h10" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14h8" opacity="0.3"/>
    </svg>
  ),
  ContactLensCase: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <circle cx="7" cy="12" r="4" strokeWidth={1.5} />
       <circle cx="17" cy="12" r="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 12h2" />
    </svg>
  ),
  HotWaterBottle: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="6" y="7" width="12" height="14" rx="4" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 7V4h4v3" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 11l6 6" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11l-6 6" opacity="0.3"/>
    </svg>
  ),
  IcePack: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <rect x="5" y="6" width="14" height="12" rx="2" strokeWidth={1.5} />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6v12" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12" opacity="0.3"/>
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 6v12" opacity="0.3"/>
    </svg>
  ),
  N95Mask: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10c0 5 4 10 8 10s8-5 8-10-3-6-8-6-8 1-8 6z" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 10h2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 10h2" />
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v6" opacity="0.3"/>
    </svg>
  )
};