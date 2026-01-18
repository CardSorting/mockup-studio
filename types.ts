
import React from 'react';

export interface GeneratedImageResult {
  imageUrl: string | null;
  error?: string;
}

export enum AppState {
  IDLE = 'IDLE',
  PREVIEW = 'PREVIEW',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
  ERROR = 'ERROR',
  BULK_GENERATING = 'BULK_GENERATING',
  BULK_RESULT = 'BULK_RESULT'
}

export interface ImageDimension {
  width: number;
  height: number;
}

export type PresetCategory = 'Studio' | 'Lifestyle' | 'Nature' | 'Urban' | 'Vintage';
export type MockupCategory = 'Apparel' | 'Print' | 'Home' | 'Accessories' | 'Packaging' | 'Boxes' | 'Bags' | 'Bottles' | 'FastFood' | 'Cosmetics' | 'Beauty Tools' | 'Hair' | 'Mens Care' | 'Nails' | 'Wellness' | 'Beauty' | 'Media' | 'Toys' | 'Sports' | 'Jewelry' | 'Acrylic' | 'Medical' | 'Signs' | 'Stickers' | 'Candy' | 'Freezer' | 'Canned' | 'Snacks' | 'Bottled' | 'Drinks' | 'Vehicles' | 'Bakery' | 'Kitchen' | 'Dining' | 'Bathroom' | 'Bedroom' | 'Electronics' | 'Anime' | 'Pets' | 'Tools' | 'Novelty' | 'Adult Gifts';

export interface MockupPreset {
  id: string;
  icon: string;
  label: string;
  description: string;
  prompt: string;
  category: PresetCategory;
}

export interface MockupItem {
  id: string;
  label: string;
  description: string;
  // The string passed to the AI to define the physical object's format (e.g. "4x6 inch photo print")
  formatSpec: string;
  // The noun used in scene descriptions (e.g. "photo print" or "trading card")
  subjectNoun: string; 
  // Icon for UI
  icon: React.ReactNode;
  category: MockupCategory;
}

export interface BulkProgress {
  total: number;
  current: number;
  currentLabel: string;
  successCount: number;
  // Memory optimization: Do not store full history of base64 strings here.
  // Only pass the most recent one for transient preview.
  lastImagePreview?: string;
}
