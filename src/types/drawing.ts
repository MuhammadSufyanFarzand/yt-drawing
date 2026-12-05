export interface Point2D {
  x: number;
  y: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VectorStroke {
  id: string;
  index: number;
  d: string;
  points: Point2D[];
  length: number;
  bbox: BoundingBox;
  stroke: string;
  strokeWidth: number;
  hasExplicitStroke: boolean;
  fill: string;
  fillOpacity: number;
  closed: boolean;
  labelHint?: string;
  /** Default SVG fill color preserved for 1-click Reset in the Color Box */
  originalFill?: string;
  /** Default SVG stroke color preserved for 1-click Reset in the Color Box */
  originalStroke?: string;
  /** Friendly part label shown in the Color Box (e.g. "Body", "Wing", "Leaf") */
  partLabel?: string;
}

export type PatternType = 'digit' | 'letter' | 'shape' | 'detail' | 'color';

export type GuideShapeKind =
  | 'text'
  | 'oval'
  | 'circle'
  | 'triangle'
  | 'teardrop'
  | 'crescent'
  | 'heart'
  | 'diamond'
  | 'rectangle'
  | 'arch'
  | 'star'
  | 'wave'
  | 'line';

export interface GuideOverlay {
  symbol: string;
  /** Geometric shape to draw as a dashed guide; defaults to 'text' for digits/letters */
  shapeKind?: GuideShapeKind;
  /** Normalized 0..1 coordinates inside SVG viewBox */
  x: number;
  y: number;
  /** Relative size 0.08..0.65 of min(viewBoxWidth, viewBoxHeight) */
  scale: number;
  /** Optional normalized bounding width/height (0..1 of viewBox) for accurate shape fitting */
  widthRatio?: number;
  heightRatio?: number;
  rotation?: number;
  flipX?: boolean;
}

export interface DrawingStep {
  id: string;
  stepNumber: number;
  patternSymbol: string;
  patternType: PatternType;
  titleEn: string;
  titleUr: string;
  instructionEn: string;
  instructionUr: string;
  strokeIds: string[];
  /** Normalized 0..1 anchor inside the vector viewBox for callout highlight */
  anchorX: number;
  anchorY: number;
  showGuide: boolean;
  guideOverlay?: GuideOverlay;
  durationSec: number;
}

export interface VectorProject {
  id: string;
  name: string;
  nameUr: string;
  subtitle: string;
  svgRaw: string;
  viewBox: BoundingBox;
  strokes: VectorStroke[];
  steps: DrawingStep[];
  detectedSummary: string;
  source: 'sample';
  aiAnalyzed: boolean;
}

export type AspectRatio = '16:9' | '9:16' | '1:1';
export type PaperTheme =
  | 'sketchbook'
  | 'studio-white'
  | 'chalkboard'
  | 'transparent'
  | 'custom'
  | 'image';
export type DrawingTool = 'pencil' | 'marker' | 'chalk' | 'none';
export type CaptionLanguage = 'en' | 'ur' | 'both';

export interface VideoSettings {
  aspectRatio: AspectRatio;
  paperTheme: PaperTheme;
  /** Custom solid background hex color when paperTheme === 'custom' */
  customBgColor: string;
  /** Optional multi-stop comma-separated gradient "hex1,hex2,..." when paperTheme === 'custom', or null for solid color */
  customBgGradient: string | null;
  /** Data URL of user-imported background image when paperTheme === 'image' */
  customBgImageUrl: string | null;
  /** Display filename of the imported background image */
  customBgImageName: string | null;
  /** How the imported background image fills the canvas */
  customBgImageFit: 'cover' | 'contain';
  /** Opacity of the imported background image (0.25..1.0) over a soft white base so sketches stay crisp */
  customBgImageOpacity: number;
  drawingTool: DrawingTool;
  language: CaptionLanguage;
  /** Exact user-selected total video duration in seconds (e.g. 10, 20, 30), or null for Auto */
  targetDurationSec: number | null;
  speedMultiplier: number;
  stepPauseSec: number;
  /** Master Pure Drawing Mode: hides top banner (star + text), bottom character track, pins, and shape guides */
  hideOverlays: boolean;
  showPatternBadge: boolean;
  showGuideHints: boolean;
  showStepCaptions: boolean;
  revealColorsAtEnd: boolean;
  enableSoundFx: boolean;
}
