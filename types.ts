export interface GeneratedImageResult {
  imageUrl: string | null;
  error?: string;
}

export enum AppState {
  IDLE = 'IDLE',
  PREVIEW = 'PREVIEW',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface ImageDimension {
  width: number;
  height: number;
}

export interface MockupPreset {
  id: string;
  icon: string;
  label: string;
  description: string;
  prompt: string;
}