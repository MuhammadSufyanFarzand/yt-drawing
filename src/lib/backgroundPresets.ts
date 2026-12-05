import { preloadBackgroundImage } from './drawingEngine';

export interface BgPresetItem {
  name: string;
  color: string;
  gradient: string | null;
  isLight: boolean;
}

/**
 * Rich default RGB & multi-color background presets.
 * Includes soft & vibrant RGB blends plus pure RGB primaries, bright pastels, and dark backdrops.
 */
export const RGB_BG_PRESETS: BgPresetItem[] = [
  // Multi-color RGB defaults
  { name: 'Soft RGB Wash', color: '#DBEAFE', gradient: '#FFE4E6,#DCFCE7,#DBEAFE', isLight: true },
  { name: 'Vibrant RGB', color: '#3B82F6', gradient: '#EF4444,#22C55E,#3B82F6', isLight: false },
  { name: 'RGB Rainbow', color: '#FACC15', gradient: '#FF6B6B,#FACC15,#4ADE80,#38BDF8', isLight: true },
  // Core RGB primaries & secondaries
  { name: 'Crimson Red (R)', color: '#EF4444', gradient: null, isLight: false },
  { name: 'Emerald Green (G)', color: '#22C55E', gradient: null, isLight: false },
  { name: 'Royal Blue (B)', color: '#3B82F6', gradient: null, isLight: false },
  { name: 'Bright Yellow', color: '#FACC15', gradient: null, isLight: true },
  { name: 'Vivid Cyan', color: '#06B6D4', gradient: null, isLight: false },
  { name: 'Hot Magenta', color: '#EC4899', gradient: null, isLight: false },
  { name: 'Tangerine Orange', color: '#F97316', gradient: null, isLight: false },
  { name: 'Electric Purple', color: '#8B5CF6', gradient: null, isLight: false },
  // Soft drawing-friendly RGB tints
  { name: 'Sky Blue', color: '#E0F2FE', gradient: null, isLight: true },
  { name: 'Fresh Mint', color: '#DCFCE7', gradient: null, isLight: true },
  { name: 'Warm Peach', color: '#FFEDD5', gradient: null, isLight: true },
  { name: 'Soft Lavender', color: '#F3E8FF', gradient: null, isLight: true },
  // Cinematic darks & gradients
  { name: 'Sunset RGB', color: '#FEF3C7', gradient: '#FEF3C7,#FDBA74,#FDA4AF', isLight: true },
  { name: 'Midnight Navy', color: '#0F172A', gradient: null, isLight: false },
  { name: 'Deep Twilight', color: '#1E1B4B', gradient: '#1E1B4B,#312E81,#0F172A', isLight: false },
];

/** Quick 1-click default RGB swatches displayed directly in the stage toolbar */
export const QUICK_RGB_SWATCHES: BgPresetItem[] = [
  RGB_BG_PRESETS[0], // Soft RGB Wash
  RGB_BG_PRESETS[1], // Vibrant RGB
  RGB_BG_PRESETS[3], // Red
  RGB_BG_PRESETS[4], // Green
  RGB_BG_PRESETS[5], // Blue
  RGB_BG_PRESETS[6], // Yellow
  RGB_BG_PRESETS[7], // Cyan
  RGB_BG_PRESETS[10], // Purple
  RGB_BG_PRESETS[16], // Midnight Navy
];

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = (hex || '').replace('#', '').trim();
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  return { r: 219, g: 234, b: 254 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const toHex = (v: number) => clamp(v).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Reads an uploaded image file as a Data URL and preloads it into the canvas
 * engine cache so live playback & 30fps video export display it immediately.
 */
export async function importBackgroundImageFile(
  file: File
): Promise<{ dataUrl: string; name: string }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, etc.).');
  }
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  await preloadBackgroundImage(dataUrl);
  return { dataUrl, name: file.name };
}
