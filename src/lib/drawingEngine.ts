import {
  AspectRatio,
  DrawingStep,
  DrawingTool,
  GuideOverlay,
  GuideShapeKind,
  Point2D,
  VectorProject,
  VectorStroke,
  VideoSettings,
} from '../types/drawing';
import { inferGuideShapeKind } from './patternDetector';

export interface RenderOverlayOptions {
  /** Stroke IDs currently highlighted/selected in the Color Box */
  highlightedStrokeIds?: string[];
  /** When true (while editing in Color Box), render the full colored illustration live */
  forceColorPreview?: boolean;
  /** Optional precomputed timeline to avoid recomputing on every video export frame */
  precomputedTimeline?: ComputedTimeline;
}

const strokeMapCache = new WeakMap<VectorStroke[], Map<string, VectorStroke>>();

function getStrokeMap(strokes: VectorStroke[]): Map<string, VectorStroke> {
  let cached = strokeMapCache.get(strokes);
  if (!cached) {
    cached = new Map<string, VectorStroke>();
    for (const s of strokes) cached.set(s.id, s);
    strokeMapCache.set(strokes, cached);
  }
  return cached;
}

export interface TimelineSegment {
  kind: 'step' | 'color-reveal';
  stepIndex: number;
  step?: DrawingStep;
  startSec: number;
  introEndSec: number;
  drawEndSec: number;
  endSec: number;
}

export interface ComputedTimeline {
  segments: TimelineSegment[];
  totalDurationSec: number;
}

export function getCanvasDimensions(aspect: AspectRatio): { width: number; height: number } {
  if (aspect === '9:16') return { width: 1080, height: 1920 };
  if (aspect === '1:1') return { width: 1080, height: 1080 };
  return { width: 1280, height: 720 };
}

/**
 * Checks whether a project is primarily a flat-filled vector (most shapes have
 * fill colors and no explicit outline stroke, e.g. Illustrator/Freepik vectors)
 * vs. a classic line-art coloring illustration.
 */
function isFlatFilledVector(project: VectorProject): boolean {
  if (project.strokes.length === 0) return false;
  const fillOnlyCount = project.strokes.filter(
    (s) => !s.hasExplicitStroke && s.fill !== 'none'
  ).length;
  return fillOnlyCount / project.strokes.length >= 0.55;
}

/**
 * Returns the strokes belonging to a step, excluding invisible helper fill
 * backdrops in hand-crafted line-art samples (like duck-body-fill) that have
 * no explicit stroke and are only meant for the final color-reveal pass.
 */
function getTraceableStepStrokes(
  step: DrawingStep,
  strokeMap: Map<string, VectorStroke>,
  flatVector: boolean
): VectorStroke[] {
  const all = step.strokeIds
    .map((id) => strokeMap.get(id))
    .filter((s): s is VectorStroke => Boolean(s && s.points.length >= 2));

  if (flatVector) {
    // In a flat-filled uploaded vector, EVERY single shape must be traced one by one!
    return all;
  }

  // Keep pure fill/highlight helper paths out of pencil outline tracing in line-art mode
  const visibleOutlines = all.filter((s) => s.hasExplicitStroke);
  return visibleOutlines.length > 0 ? visibleOutlines : all;
}

export function buildTimeline(
  project: VectorProject,
  settings: VideoSettings
): ComputedTimeline {
  const segments: TimelineSegment[] = [];
  let cursor = 0;
  const speed = Math.max(0.4, settings.speedMultiplier || 1);
  const strokeMap = getStrokeMap(project.strokes);
  const flatVector = isFlatFilledVector(project);
  const showGuides = !settings.hideOverlays && settings.showGuideHints;
  const showBadges = !settings.hideOverlays && settings.showPatternBadge;
  const showCaptions = !settings.hideOverlays && settings.showStepCaptions;
  const hasAnyOverlay = showGuides || showBadges || showCaptions;

  project.steps.forEach((step, idx) => {
    const traceable = getTraceableStepStrokes(step, strokeMap, flatVector);
    const totalArc = traceable.reduce((sum, s) => sum + s.length, 0);
    const arcBasedDur = Math.min(8.5, Math.max(1.4, totalArc / 240 + traceable.length * 0.25));
    const baseDur = Math.max(step.durationSec, arcBasedDur);

    // Keep intro & inter-step holds brisk so the drawing flows continuously without jerky pauses
    const introDur =
      showGuides && step.showGuide
        ? 0.24 / Math.sqrt(speed)
        : hasAnyOverlay
          ? 0.08
          : 0;
    const drawDur = Math.max(0.8, baseDur / speed);
    const rawPause = Math.max(0, settings.stepPauseSec || 0);
    const holdDur = !hasAnyOverlay
      ? Math.min(0.06, rawPause / Math.sqrt(speed))
      : rawPause / Math.sqrt(speed);

    segments.push({
      kind: 'step',
      stepIndex: idx,
      step,
      startSec: cursor,
      introEndSec: cursor + introDur,
      drawEndSec: cursor + introDur + drawDur,
      endSec: cursor + introDur + drawDur + holdDur,
    });
    cursor += introDur + drawDur + holdDur;
  });

  const hasAnyFills = project.strokes.some((s) => s.fill && s.fill !== 'none');
  if (settings.revealColorsAtEnd && hasAnyFills && !flatVector) {
    const colorDur = 1.6 / Math.sqrt(speed);
    const finalHold = 1.6;
    segments.push({
      kind: 'color-reveal',
      stepIndex: project.steps.length,
      startSec: cursor,
      introEndSec: cursor,
      drawEndSec: cursor + colorDur,
      endSec: cursor + colorDur + finalHold,
    });
    cursor += colorDur + finalHold;
  } else if (segments.length > 0) {
    // Showcase hold on the 100% completed drawing
    segments[segments.length - 1].endSec += 1.4;
    cursor += 1.4;
  }

  const rawTotal = Math.max(1, cursor);
  const isDinosaurProject = project.id.startsWith('dinosaurs-');
  const effectiveTarget =
    typeof settings.targetDurationSec === 'number' &&
    Number.isFinite(settings.targetDurationSec) &&
    settings.targetDurationSec >= 5
      ? settings.targetDurationSec
      : isDinosaurProject
        ? 30
        : null;

  // If user chose an exact video duration (e.g. 10s, 20s, 30s, or custom) or it's a 30s dinosaur,
  // scale segments cleanly so the entire drawing finishes 100% right on schedule!
  if (effectiveTarget !== null && segments.length > 0) {
    const target = Math.max(5, Math.min(120, effectiveTarget));
    const lastSeg = segments[segments.length - 1];

    // For longer videos (like 30s dinosaurs), keep the final color reveal + showcase hold crisp
    // so the extra seconds go into smooth, detailed stroke-by-stroke sketching rather than idle waiting.
    if (
      lastSeg.kind === 'color-reveal' &&
      segments.length > 1 &&
      target >= 24
    ) {
      const colorDur = Math.min(2.6, Math.max(1.6, target * 0.085));
      const finalHold = Math.min(2.2, Math.max(1.4, target * 0.07));
      const drawBudget = Math.max(3, target - colorDur - finalHold);
      const rawDrawTotal = Math.max(0.5, lastSeg.startSec);
      const drawRatio = drawBudget / rawDrawTotal;

      for (let i = 0; i < segments.length - 1; i++) {
        const seg = segments[i];
        seg.startSec *= drawRatio;
        seg.introEndSec *= drawRatio;
        seg.drawEndSec *= drawRatio;
        seg.endSec *= drawRatio;
      }
      segments[segments.length - 2].endSec = drawBudget;
      lastSeg.startSec = drawBudget;
      lastSeg.introEndSec = drawBudget;
      lastSeg.drawEndSec = drawBudget + colorDur;
      lastSeg.endSec = target;
    } else {
      const ratio = target / rawTotal;
      for (const seg of segments) {
        seg.startSec *= ratio;
        seg.introEndSec *= ratio;
        seg.drawEndSec *= ratio;
        seg.endSec *= ratio;
      }
      lastSeg.endSec = target;
    }
    return {
      segments,
      totalDurationSec: target,
    };
  }

  return {
    segments,
    totalDurationSec: rawTotal,
  };
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function isDarkInk(hexOrColor: string): boolean {
  const c = hexOrColor.trim().toLowerCase();
  if (c === 'black' || c === '#000' || c === '#000000') return true;
  const rgbMatch = c.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    return 0.299 * r + 0.587 * g + 0.114 * b < 95;
  }
  const m = c.match(/^#([0-9a-f]{6})$/i);
  if (!m) return false;
  const r = parseInt(m[1].slice(0, 2), 16);
  const g = parseInt(m[1].slice(2, 4), 16);
  const b = parseInt(m[1].slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 95;
}

function isNearWhiteColor(hexOrColor: string): boolean {
  const c = hexOrColor.trim().toLowerCase();
  if (c === 'white' || c === '#fff' || c === '#ffffff') return true;
  const rgbMatch = c.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
  if (rgbMatch) {
    return (
      Number(rgbMatch[1]) > 235 &&
      Number(rgbMatch[2]) > 235 &&
      Number(rgbMatch[3]) > 235
    );
  }
  const m = c.match(/^#([0-9a-f]{6})$/i);
  if (!m) return false;
  return (
    parseInt(m[1].slice(0, 2), 16) > 235 &&
    parseInt(m[1].slice(2, 4), 16) > 235 &&
    parseInt(m[1].slice(4, 6), 16) > 235
  );
}

function hexLuminance(hex: string): number | null {
  const c = (hex || '').trim();
  const m6 = c.match(/^#([0-9a-f]{6})$/i);
  if (m6) {
    const r = parseInt(m6[1].slice(0, 2), 16);
    const g = parseInt(m6[1].slice(2, 4), 16);
    const b = parseInt(m6[1].slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  const m3 = c.match(/^#([0-9a-f]{3})$/i);
  if (m3) {
    const r = parseInt(m3[1][0] + m3[1][0], 16);
    const g = parseInt(m3[1][1] + m3[1][1], 16);
    const b = parseInt(m3[1][2] + m3[1][2], 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  return null;
}

export function isDarkPaperBackground(settings: VideoSettings): boolean {
  if (settings.paperTheme === 'chalkboard') return true;
  if (settings.paperTheme === 'image') {
    if (
      settings.customBgImageUrl &&
      loadedBgImageUrl === settings.customBgImageUrl &&
      loadedBgImageReady
    ) {
      // Only treat image backdrop as dark when opacity is high and image luminance is very dark
      return loadedBgImageIsDark && (settings.customBgImageOpacity ?? 1) >= 0.65;
    }
    return false;
  }
  if (settings.paperTheme === 'custom') {
    if (settings.customBgGradient && settings.customBgGradient.includes(',')) {
      const stops = settings.customBgGradient
        .split(',')
        .map((s) => hexLuminance(s.trim()))
        .filter((l): l is number => l !== null);
      if (stops.length > 0) {
        const avg = stops.reduce((a, b) => a + b, 0) / stops.length;
        return avg < 110;
      }
    }
    const lum = hexLuminance(settings.customBgColor);
    return lum !== null && lum < 115;
  }
  return false;
}

function resolveStrokeColor(rawColor: string, isDarkBg: boolean): string {
  if (isDarkBg && isDarkInk(rawColor)) {
    return '#F8FAFC';
  }
  return rawColor;
}

let scratchArtworkCanvas: HTMLCanvasElement | null = null;

function getArtworkScratchCanvas(width: number, height: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (!scratchArtworkCanvas) {
    scratchArtworkCanvas = document.createElement('canvas');
  }
  if (scratchArtworkCanvas.width !== width || scratchArtworkCanvas.height !== height) {
    scratchArtworkCanvas.width = width;
    scratchArtworkCanvas.height = height;
  }
  return scratchArtworkCanvas;
}

let cachedBgCanvas: HTMLCanvasElement | null = null;
let cachedBgKey = '';

let loadedBgImageUrl = '';
let loadedBgImage: HTMLImageElement | null = null;
let loadedBgImageReady = false;
let loadedBgImageIsDark = false;
let loadedBgImageVersion = 0;

function sampleImageLuminanceIsDark(img: HTMLImageElement): boolean {
  try {
    if (typeof document === 'undefined') return false;
    const probe = document.createElement('canvas');
    probe.width = 16;
    probe.height = 16;
    const pctx = probe.getContext('2d');
    if (!pctx) return false;
    pctx.drawImage(img, 0, 0, 16, 16);
    const data = pctx.getImageData(0, 0, 16, 16).data;
    let sum = 0;
    const pxCount = data.length / 4;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }
    return pxCount > 0 && sum / pxCount < 95;
  } catch {
    return false;
  }
}

/**
 * Decodes and caches an imported background image data URL so both live canvas
 * playback and 30fps video export render it instantaneously without flicker.
 */
export function preloadBackgroundImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (typeof Image === 'undefined') {
      reject(new Error('Image API unavailable'));
      return;
    }
    if (loadedBgImageUrl === dataUrl && loadedBgImage && loadedBgImageReady) {
      resolve(loadedBgImage);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedBgImageUrl = dataUrl;
      loadedBgImage = img;
      loadedBgImageReady = true;
      loadedBgImageIsDark = sampleImageLuminanceIsDark(img);
      loadedBgImageVersion += 1;
      cachedBgKey = '';
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error('Could not decode background image.'));
    };
    img.src = dataUrl;
  });
}

function paintStaticBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  settings: VideoSettings
) {
  const theme = settings.paperTheme;
  if (theme === 'image' && settings.customBgImageUrl) {
    // Clean white base underneath so reduced opacity gently softens busy photos
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (loadedBgImageUrl === settings.customBgImageUrl && loadedBgImage && loadedBgImageReady) {
      const iw = Math.max(1, loadedBgImage.naturalWidth || loadedBgImage.width);
      const ih = Math.max(1, loadedBgImage.naturalHeight || loadedBgImage.height);
      const fit = settings.customBgImageFit || 'cover';
      const scale =
        fit === 'contain' ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;

      ctx.save();
      ctx.globalAlpha = Math.max(0.2, Math.min(1, settings.customBgImageOpacity ?? 1));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(loadedBgImage, dx, dy, dw, dh);
      ctx.restore();
    }
    return;
  }

  if (theme === 'custom') {
    if (settings.customBgGradient && settings.customBgGradient.includes(',')) {
      const stops = settings.customBgGradient
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const grad = ctx.createLinearGradient(0, 0, w * 0.35, h);
      if (stops.length === 1) {
        grad.addColorStop(0, stops[0]);
        grad.addColorStop(1, stops[0]);
      } else {
        stops.forEach((col, i) => {
          grad.addColorStop(i / (stops.length - 1), col);
        });
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = settings.customBgColor || '#E0F2FE';
      ctx.fillRect(0, 0, w, h);
    }
    return;
  }

  if (theme === 'chalkboard') {
    const grad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.45,
      w * 0.08,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    grad.addColorStop(0, '#1E2D3F');
    grad.addColorStop(1, '#121C29');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.04)';
    ctx.lineWidth = 1;
    const spacing = 44;
    ctx.beginPath();
    for (let x = spacing; x < w; x += spacing) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = spacing; y < h; y += spacing) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (theme === 'studio-white') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  ctx.fillStyle = '#FAF9F5';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
  const step = 34;
  ctx.beginPath();
  for (let x = step; x < w; x += step) {
    for (let y = step; y < h; y += step) {
      ctx.moveTo(x + 1.35, y);
      ctx.arc(x, y, 1.35, 0, Math.PI * 2);
    }
  }
  ctx.fill();
  ctx.restore();
}

function drawPaperBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  settings: VideoSettings
) {
  ctx.clearRect(0, 0, w, h);

  if (settings.paperTheme === 'transparent') {
    // True alpha transparent canvas (rgba(0,0,0,0))
    return;
  }

  // Fast-path cached static backdrop (avoids redrawing gradients/dots/images from scratch every frame!)
  if (typeof document !== 'undefined') {
    const imgKey =
      settings.paperTheme === 'image'
        ? `img:${loadedBgImageVersion}:${settings.customBgImageFit}:${settings.customBgImageOpacity}:${(settings.customBgImageUrl || '').length}`
        : '';
    const key = `${w}x${h}:${settings.paperTheme}:${settings.customBgColor}:${settings.customBgGradient ?? ''}:${imgKey}`;
    if (!cachedBgCanvas) {
      cachedBgCanvas = document.createElement('canvas');
    }
    if (cachedBgKey !== key || cachedBgCanvas.width !== w || cachedBgCanvas.height !== h) {
      cachedBgCanvas.width = w;
      cachedBgCanvas.height = h;
      const bctx = cachedBgCanvas.getContext('2d');
      if (bctx) {
        paintStaticBackground(bctx, w, h, settings);
        cachedBgKey = key;
      }
    }
    if (cachedBgKey === key) {
      ctx.drawImage(cachedBgCanvas, 0, 0);
      return;
    }
  }

  paintStaticBackground(ctx, w, h, settings);
}

function tracePolylinePath(
  ctx: CanvasRenderingContext2D,
  points: Point2D[],
  fraction: number,
  scale: number,
  offsetX: number,
  offsetY: number,
  closeFull = false
): Point2D | null {
  if (points.length < 2 || fraction <= 0) return null;

  const clamped = Math.max(0, Math.min(1, fraction));
  const exactIndex = clamped * (points.length - 1);
  const lastFull = Math.floor(exactIndex);
  const rem = exactIndex - lastFull;

  ctx.beginPath();
  ctx.moveTo(points[0].x * scale + offsetX, points[0].y * scale + offsetY);

  for (let i = 1; i <= lastFull; i++) {
    ctx.lineTo(points[i].x * scale + offsetX, points[i].y * scale + offsetY);
  }

  let tipX = points[lastFull].x * scale + offsetX;
  let tipY = points[lastFull].y * scale + offsetY;

  if (lastFull < points.length - 1 && rem > 0.001) {
    const pA = points[lastFull];
    const pB = points[lastFull + 1];
    tipX = (pA.x + (pB.x - pA.x) * rem) * scale + offsetX;
    tipY = (pA.y + (pB.y - pA.y) * rem) * scale + offsetY;
    ctx.lineTo(tipX, tipY);
  }

  if (closeFull && clamped >= 0.999) {
    ctx.closePath();
  }

  return { x: tipX, y: tipY };
}

function drawPolylinePartial(
  ctx: CanvasRenderingContext2D,
  points: Point2D[],
  fraction: number,
  scale: number,
  offsetX: number,
  offsetY: number,
  closeFull = false
): Point2D | null {
  const tip = tracePolylinePath(ctx, points, fraction, scale, offsetX, offsetY, closeFull);
  if (!tip) return null;
  ctx.stroke();
  return tip;
}

function isEffectivelyClosed(s: VectorStroke): boolean {
  if (s.closed) return true;
  if (s.points.length < 3) return false;
  const first = s.points[0];
  const last = s.points[s.points.length - 1];
  const diag = Math.hypot(s.bbox.width, s.bbox.height) || 1;
  return Math.hypot(first.x - last.x, first.y - last.y) <= Math.max(4, diag * 0.04);
}

function fillStrokeShape(
  ctx: CanvasRenderingContext2D,
  s: VectorStroke,
  alphaMultiplier: number,
  scale: number,
  offsetX: number,
  offsetY: number
) {
  if (
    !s.fill ||
    s.fill === 'none' ||
    s.points.length < 3 ||
    alphaMultiplier <= 0.005 ||
    !isEffectivelyClosed(s)
  ) {
    return;
  }
  const bx = s.bbox.x * scale + offsetX;
  const by = s.bbox.y * scale + offsetY;
  const bw = Math.max(1, s.bbox.width * scale);
  const bh = Math.max(1, s.bbox.height * scale);

  ctx.save();
  ctx.beginPath();
  s.points.forEach((p, i) => {
    const px = p.x * scale + offsetX;
    const py = p.y * scale + offsetY;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();

  const finalAlpha = s.fillOpacity * Math.min(1, alphaMultiplier);
  ctx.fillStyle = s.fill;
  ctx.globalAlpha = finalAlpha;
  ctx.fill();

  // Add subtle realistic 3D directional lighting & volume shading on non-tiny chromatic forms
  if (
    bw > 24 &&
    bh > 24 &&
    s.fillOpacity >= 0.85 &&
    !isDarkInk(s.fill)
  ) {
    ctx.clip();

    // Soft upper-left warm sunlit highlight
    const hlGrad = ctx.createRadialGradient(
      bx + bw * 0.3,
      by + bh * 0.25,
      Math.min(bw, bh) * 0.04,
      bx + bw * 0.38,
      by + bh * 0.35,
      Math.max(bw, bh) * 0.72
    );
    hlGrad.addColorStop(0, isNearWhiteColor(s.fill) ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.28)');
    hlGrad.addColorStop(0.55, 'rgba(255,255,255,0)');
    ctx.fillStyle = hlGrad;
    ctx.globalAlpha = Math.min(1, alphaMultiplier);
    ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);

    // Gentle lower-right directional core shadow for 3D depth
    const shGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    shGrad.addColorStop(0, 'rgba(15, 23, 42, 0)');
    shGrad.addColorStop(0.58, 'rgba(15, 23, 42, 0)');
    shGrad.addColorStop(1, isNearWhiteColor(s.fill) ? 'rgba(100, 116, 139, 0.16)' : 'rgba(15, 23, 42, 0.24)');
    ctx.fillStyle = shGrad;
    ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
  }

  ctx.restore();
}

function drawDrawingTool(
  ctx: CanvasRenderingContext2D,
  tip: Point2D,
  tool: DrawingTool,
  wigglePhase: number,
  isDrawing: boolean,
  scaleFactor: number
) {
  if (tool === 'none') return;

  ctx.save();
  const wiggleAngle = isDrawing ? Math.sin(wigglePhase * 24) * 0.055 : 0;
  const liftOffset = isDrawing ? 0 : -10 * scaleFactor;
  ctx.translate(tip.x, tip.y + liftOffset);
  ctx.rotate(-0.62 + wiggleAngle);
  ctx.scale(scaleFactor, scaleFactor);

  // Soft contact shadow
  ctx.save();
  ctx.translate(8, 12);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
  ctx.beginPath();
  ctx.ellipse(70, 6, 72, 7, 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (tool === 'pencil') {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(12, -4.5);
    ctx.lineTo(12, 4.5);
    ctx.closePath();
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12, -4.5);
    ctx.lineTo(32, -10.5);
    ctx.lineTo(32, 10.5);
    ctx.lineTo(12, 4.5);
    ctx.closePath();
    ctx.fillStyle = '#F3D19C';
    ctx.fill();
    ctx.strokeStyle = '#C99E67';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#FACC15';
    ctx.fillRect(32, -10.5, 118, 21);
    ctx.fillStyle = '#EAB308';
    ctx.fillRect(32, 3.5, 118, 7);
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(32, -10.5, 118, 5.5);

    ctx.strokeStyle = '#A16207';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(32, -10.5, 118, 21);

    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(150, -10.5, 16, 21);
    ctx.strokeStyle = '#64748B';
    ctx.strokeRect(150, -10.5, 16, 21);

    ctx.beginPath();
    ctx.roundRect(166, -10, 18, 20, [0, 6, 6, 0]);
    ctx.fillStyle = '#FB7185';
    ctx.fill();
    ctx.strokeStyle = '#BE123C';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  } else if (tool === 'marker') {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, -5);
    ctx.lineTo(14, 5);
    ctx.closePath();
    ctx.fillStyle = '#2563EB';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(14, -5.5);
    ctx.lineTo(34, -12);
    ctx.lineTo(34, 12);
    ctx.lineTo(14, 5.5);
    ctx.closePath();
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(34, -13, 132, 26, [0, 8, 8, 0]);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#2563EB';
    ctx.fillRect(46, -13, 28, 26);
    ctx.fillRect(142, -13, 14, 26);
  } else if (tool === 'chalk') {
    ctx.beginPath();
    ctx.roundRect(0, -8, 122, 16, 4);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.restore();
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export interface FrameStateInfo {
  activeStepIndex: number;
  activeStep: DrawingStep | null;
  phase: 'intro' | 'drawing' | 'hold' | 'color-reveal' | 'complete';
  stepProgress: number;
  overallProgress: number;
  isPencilActive: boolean;
  drawnStrokeCount: number;
  totalStrokeCount: number;
}

function traceGuideShapePath(
  ctx: CanvasRenderingContext2D,
  kind: GuideShapeKind,
  w: number,
  h: number
): boolean {
  const hw = w / 2;
  const hh = h / 2;
  ctx.beginPath();
  switch (kind) {
    case 'circle': {
      const r = Math.min(hw, hh);
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      return true;
    }
    case 'oval': {
      ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
      return true;
    }
    case 'triangle': {
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw, hh);
      ctx.lineTo(-hw, hh);
      ctx.closePath();
      return true;
    }
    case 'teardrop': {
      ctx.moveTo(0, -hh);
      ctx.bezierCurveTo(hw * 0.95, -hh * 0.15, hw * 1.05, hh * 0.95, 0, hh);
      ctx.bezierCurveTo(-hw * 1.05, hh * 0.95, -hw * 0.95, -hh * 0.15, 0, -hh);
      ctx.closePath();
      return true;
    }
    case 'crescent': {
      ctx.moveTo(hw * 0.35, -hh);
      ctx.bezierCurveTo(-hw * 0.95, -hh * 0.75, -hw * 0.95, hh * 0.75, hw * 0.35, hh);
      ctx.bezierCurveTo(-hw * 0.18, hh * 0.55, -hw * 0.18, -hh * 0.55, hw * 0.35, -hh);
      ctx.closePath();
      return true;
    }
    case 'heart': {
      ctx.moveTo(0, hh);
      ctx.bezierCurveTo(-hw * 1.15, hh * 0.25, -hw * 1.05, -hh * 0.95, 0, -hh * 0.32);
      ctx.bezierCurveTo(hw * 1.05, -hh * 0.95, hw * 1.15, hh * 0.25, 0, hh);
      ctx.closePath();
      return true;
    }
    case 'diamond': {
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw, 0);
      ctx.lineTo(0, hh);
      ctx.lineTo(-hw, 0);
      ctx.closePath();
      return true;
    }
    case 'rectangle': {
      ctx.roundRect(-hw, -hh, w, h, Math.min(w, h) * 0.14);
      return true;
    }
    case 'arch': {
      ctx.moveTo(-hw, hh * 0.55);
      ctx.quadraticCurveTo(0, -hh * 1.25, hw, hh * 0.55);
      return false;
    }
    case 'wave': {
      ctx.moveTo(-hw, 0);
      ctx.bezierCurveTo(-hw * 0.45, -hh * 0.9, -hw * 0.1, -hh * 0.9, 0, 0);
      ctx.bezierCurveTo(hw * 0.1, hh * 0.9, hw * 0.45, hh * 0.9, hw, 0);
      return false;
    }
    case 'line': {
      ctx.moveTo(-hw, hh * 0.45);
      ctx.lineTo(hw, -hh * 0.45);
      return false;
    }
    case 'star': {
      const spikes = 5;
      const outerR = Math.min(hw, hh);
      const innerR = outerR * 0.46;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const ang = (i * Math.PI) / spikes - Math.PI / 2;
        const sx = Math.cos(ang) * rad;
        const sy = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      return true;
    }
    default:
      return false;
  }
}

function drawGuideOverlayShape(
  ctx: CanvasRenderingContext2D,
  g: GuideOverlay,
  step: DrawingStep,
  gx: number,
  gy: number,
  drawW: number,
  drawH: number,
  guideAlpha: number,
  isDarkBg: boolean
) {
  const shapeKind: GuideShapeKind =
    g.shapeKind ?? inferGuideShapeKind(g.symbol, step.patternType, step.titleEn);

  ctx.save();
  ctx.translate(gx, gy);
  if (g.rotation) ctx.rotate((g.rotation * Math.PI) / 180);
  if (g.flipX) ctx.scale(-1, 1);

  const fillTint = isDarkBg
    ? `rgba(251, 146, 60, ${guideAlpha * 0.28})`
    : `rgba(234, 88, 12, ${guideAlpha * 0.14})`;
  const strokeTint = isDarkBg
    ? `rgba(253, 186, 116, ${Math.min(0.88, guideAlpha * 1.95)})`
    : `rgba(234, 88, 12, ${Math.min(0.88, guideAlpha * 1.9)})`;

  if (shapeKind !== 'text') {
    const gw = Math.max(44, (g.widthRatio ?? g.scale) * drawW);
    const gh = Math.max(44, (g.heightRatio ?? g.scale) * drawH);
    const isClosedShape = traceGuideShapePath(ctx, shapeKind, gw, gh);
    if (isClosedShape) {
      ctx.fillStyle = fillTint;
      ctx.fill();
    }
    ctx.setLineDash([10, 7]);
    ctx.lineWidth = Math.max(2.6, Math.min(5, Math.min(gw, gh) * 0.032));
    ctx.strokeStyle = strokeTint;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Subtle readable label inside/above larger geometric guides
    const labelMap: Partial<Record<GuideShapeKind, string>> = {
      oval: 'OVAL',
      circle: 'CIRCLE',
      triangle: 'TRIANGLE',
      teardrop: 'DROP',
      crescent: 'CRESCENT',
      heart: 'HEART',
      diamond: 'DIAMOND',
      rectangle: 'RECT',
      arch: 'ARCH',
      star: 'STAR',
      wave: 'WAVE',
    };
    const tag = labelMap[shapeKind];
    if (tag && Math.max(gw, gh) > 58) {
      ctx.setLineDash([]);
      if (g.flipX) ctx.scale(-1, 1);
      ctx.font = `700 ${Math.round(Math.max(12, Math.min(20, Math.min(gw, gh) * 0.16)))}px 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = strokeTint;
      ctx.fillText(tag, 0, 0);
    }
  } else {
    const fontSize = Math.max(48, Math.min(drawW, drawH) * g.scale * 1.15);
    ctx.font = `700 ${fontSize}px 'Outfit', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = isDarkBg
      ? `rgba(251, 146, 60, ${guideAlpha * 0.36})`
      : `rgba(234, 88, 12, ${guideAlpha * 0.2})`;
    ctx.fillText(g.symbol, 0, 0);

    ctx.setLineDash([8, 6]);
    ctx.lineWidth = Math.max(2, fontSize * 0.025);
    ctx.strokeStyle = strokeTint;
    ctx.strokeText(g.symbol, 0, 0);
  }

  ctx.restore();
}

function drawBadgeSymbol(
  ctx: CanvasRenderingContext2D,
  symbol: string,
  shapeKind: GuideShapeKind | undefined,
  cx: number,
  cy: number,
  boxSize: number,
  color: string
) {
  ctx.save();
  if (shapeKind && shapeKind !== 'text' && shapeKind !== 'line') {
    ctx.translate(cx, cy);
    const w = shapeKind === 'oval' ? boxSize * 0.68 : boxSize * 0.56;
    const h = shapeKind === 'oval' ? boxSize * 0.44 : boxSize * 0.56;
    traceGuideShapePath(ctx, shapeKind, w, h);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2.2, boxSize * 0.075);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  } else {
    const len = symbol.length;
    const mult = len >= 4 ? 0.32 : len === 3 ? 0.38 : len === 2 ? 0.46 : 0.56;
    ctx.fillStyle = color;
    ctx.font = `700 ${Math.round(boxSize * mult)}px 'Outfit', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, cx, cy + 1);
  }
  ctx.restore();
}

/**
 * Shared canvas coordinate transform used by both renderDrawingFrame and click hit-testing.
 */
function computeStageViewport(
  width: number,
  height: number,
  project: VectorProject,
  settings: VideoSettings
) {
  const isVertical = height > width;
  const hudScale = isVertical ? width / 720 : width / 1280;
  const showCaptions = !settings.hideOverlays && settings.showStepCaptions;
  const showTrack = !settings.hideOverlays && settings.showPatternBadge;
  const topReserve =
    showCaptions || showTrack
      ? Math.round((isVertical ? 185 : 108) * hudScale)
      : Math.round(36 * hudScale);
  const bottomReserve = showTrack
    ? Math.round((isVertical ? 150 : 86) * hudScale)
    : Math.round(36 * hudScale);
  const sidePad = Math.max(44, width * 0.065);

  const availW = Math.max(120, width - sidePad * 2);
  const availH = Math.max(120, height - topReserve - bottomReserve);

  const vb = project.viewBox;
  const scale = Math.min(
    availW / Math.max(1, vb.width),
    availH / Math.max(1, vb.height)
  );
  const drawW = vb.width * scale;
  const drawH = vb.height * scale;
  const offsetX = (width - drawW) / 2 - vb.x * scale;
  const offsetY = topReserve + (availH - drawH) / 2 - vb.y * scale;

  return {
    isVertical,
    hudScale,
    topReserve,
    bottomReserve,
    scale,
    drawW,
    drawH,
    offsetX,
    offsetY,
    vb,
  };
}

function pointInPolygon(px: number, py: number, pts: Point2D[]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Hit-tests a click position (in canvas pixel coordinates) against fillable strokes
 * so clicking directly on any region of the artwork selects that part in the Color Box.
 */
export function hitTestStrokeAtCanvasPoint(
  canvasX: number,
  canvasY: number,
  width: number,
  height: number,
  project: VectorProject,
  settings: VideoSettings
): VectorStroke | null {
  const { scale, offsetX, offsetY } = computeStageViewport(width, height, project, settings);
  const svgX = (canvasX - offsetX) / Math.max(0.0001, scale);
  const svgY = (canvasY - offsetY) / Math.max(0.0001, scale);

  const fillable = project.strokes.filter(
    (s) => s.fill && s.fill !== 'none' && s.fill !== 'transparent' && s.points.length >= 3
  );

  // Check topmost / smallest containing closed shape first so eyes, beaks, wings win over body
  const hits: VectorStroke[] = [];
  for (let i = fillable.length - 1; i >= 0; i--) {
    const s = fillable[i];
    if (
      svgX >= s.bbox.x - 4 &&
      svgX <= s.bbox.x + s.bbox.width + 4 &&
      svgY >= s.bbox.y - 4 &&
      svgY <= s.bbox.y + s.bbox.height + 4 &&
      pointInPolygon(svgX, svgY, s.points)
    ) {
      hits.push(s);
    }
  }
  if (hits.length > 0) {
    hits.sort((a, b) => a.bbox.width * a.bbox.height - b.bbox.width * b.bbox.height);
    return hits[0];
  }
  return null;
}

/**
 * Renders one exact deterministic frame of the pattern-based drawing video.
 * Draws EVERY single stroke piece-by-piece in complete fidelity — never skipping
 * subpaths, small details, or fills.
 */
export function renderDrawingFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  project: VectorProject,
  settings: VideoSettings,
  currentTimeSec: number,
  overlayOptions?: RenderOverlayOptions
): FrameStateInfo {
  const timeline = overlayOptions?.precomputedTimeline ?? buildTimeline(project, settings);
  const clampedTime = Math.max(0, Math.min(timeline.totalDurationSec, currentTimeSec));

  const showGuides = !settings.hideOverlays && settings.showGuideHints;
  const showTrackAndPins = !settings.hideOverlays && settings.showPatternBadge;
  const showCaptions = !settings.hideOverlays && settings.showStepCaptions;

  // 1. Clean blank paper / transparent / custom background (cached offscreen for 30fps export speed)
  drawPaperBackground(ctx, width, height, settings);

  const isDarkBg = isDarkPaperBackground(settings);
  const minDim = Math.min(width, height);
  const {
    isVertical,
    hudScale,
    topReserve,
    bottomReserve,
    scale,
    drawW,
    drawH,
    offsetX,
    offsetY,
    vb,
  } = computeStageViewport(width, height, project, settings);

  const strokeMap = getStrokeMap(project.strokes);

  const flatVector = isFlatFilledVector(project);

  // Locate active segment
  let activeSeg = timeline.segments[timeline.segments.length - 1] ?? null;
  for (const seg of timeline.segments) {
    if (clampedTime <= seg.endSec) {
      activeSeg = seg;
      break;
    }
  }

  // Compute exact per-stroke draw progress (0 = not started, 0..1 = actively drawing, 1 = completed)
  // AND fill progress (0..1) while respecting true SVG z-order!
  const strokeDrawFrac = new Map<string, number>();
  const strokeFillAlpha = new Map<string, number>();
  const activeStepStrokeSet = new Set<string>();

  let activeStepIndex = Math.max(0, project.steps.length - 1);
  let activeStep: DrawingStep | null = project.steps[activeStepIndex] ?? null;
  let phase: FrameStateInfo['phase'] = 'complete';
  let stepProgress = 1;
  let pencilTip: Point2D | null = null;
  let isPencilDrawing = false;
  let totalTraceableCount = 0;
  let completedTraceableCount = 0;

  // Color reveal sweep progress for line-art drawings
  const forceColorPreview = Boolean(overlayOptions?.forceColorPreview);
  let globalColorReveal = forceColorPreview ? 1 : 0;
  if (!forceColorPreview && activeSeg?.kind === 'color-reveal') {
    const dur = Math.max(0.01, activeSeg.drawEndSec - activeSeg.startSec);
    globalColorReveal = easeOutCubic((clampedTime - activeSeg.startSec) / dur);
    phase = clampedTime >= activeSeg.drawEndSec ? 'complete' : 'color-reveal';
    activeStepIndex = project.steps.length;
    activeStep = null;
  }

  // Walk every step segment to compute exact stroke & fill state
  for (const seg of timeline.segments) {
    if (seg.kind !== 'step' || !seg.step) continue;
    const step = seg.step;
    const drawList = getTraceableStepStrokes(step, strokeMap, flatVector);
    totalTraceableCount += drawList.length;

    const isCompletedSeg =
      forceColorPreview ||
      seg.endSec < clampedTime ||
      (activeSeg?.kind === 'color-reveal') ||
      (seg === activeSeg && clampedTime >= seg.drawEndSec);

    if (isCompletedSeg) {
      completedTraceableCount += drawList.length;
      for (const s of drawList) {
        strokeDrawFrac.set(s.id, 1);
        if (flatVector) {
          strokeFillAlpha.set(s.id, 1);
        } else if (
          s.closed &&
          s.fill !== 'none' &&
          isDarkInk(s.fill) &&
          s.bbox.width < vb.width * 0.12
        ) {
          // Small solid dark dots (eyes/pupils) fill immediately once drawn!
          strokeFillAlpha.set(s.id, 1);
        }
      }
      if (seg === activeSeg) {
        activeStepIndex = seg.stepIndex;
        activeStep = step;
        phase = clampedTime >= timeline.totalDurationSec - 0.05 ? 'complete' : 'hold';
        stepProgress = 1;
        drawList.forEach((s) => activeStepStrokeSet.add(s.id));
        if (phase === 'hold' && drawList.length > 0) {
          const lastStroke = drawList[drawList.length - 1];
          const pLast = lastStroke.points[lastStroke.points.length - 1];
          pencilTip = { x: pLast.x * scale + offsetX, y: pLast.y * scale + offsetY };
        }
      }
    } else if (seg === activeSeg) {
      activeStepIndex = seg.stepIndex;
      activeStep = step;
      drawList.forEach((s) => activeStepStrokeSet.add(s.id));

      if (clampedTime < seg.introEndSec) {
        phase = 'intro';
        stepProgress = 0;
        if (drawList.length > 0) {
          const p0 = drawList[0].points[0];
          pencilTip = { x: p0.x * scale + offsetX, y: p0.y * scale + offsetY };
        }
      } else {
        phase = 'drawing';
        const dur = Math.max(0.01, seg.drawEndSec - seg.introEndSec);
        // Linear-weighted progress across strokes so EVERY stroke gets steady, smooth drawing speed
        const rawT = Math.max(0, Math.min(1, (clampedTime - seg.introEndSec) / dur));
        stepProgress = rawT;

        // Weight each stroke with a minimum visual floor so short strokes (eyes, beak) don't flash in 1 frame
        const minLenFloor = Math.max(8, Math.min(vb.width, vb.height) * 0.14);
        const weights = drawList.map((s) => Math.max(minLenFloor, s.length));
        const totalWeight = Math.max(
          1,
          weights.reduce((acc, w) => acc + w, 0)
        );
        let budget = rawT * totalWeight;

        for (let i = 0; i < drawList.length; i++) {
          const s = drawList[i];
          const w = weights[i];
          if (budget <= 0) break;
          const frac = Math.min(1, budget / w);
          budget -= w;

          strokeDrawFrac.set(s.id, frac);
          if (frac >= 0.999) {
            completedTraceableCount += 1;
          }

          // For flat-filled vectors, smoothly bloom the shape's fill as its outline closes
          if (flatVector && s.fill !== 'none' && frac > 0.72) {
            const fillT = easeOutCubic((frac - 0.72) / 0.28);
            strokeFillAlpha.set(s.id, fillT);
          } else if (
            !flatVector &&
            s.closed &&
            s.fill !== 'none' &&
            isDarkInk(s.fill) &&
            s.bbox.width < vb.width * 0.12 &&
            frac > 0.75
          ) {
            strokeFillAlpha.set(s.id, easeOutCubic((frac - 0.75) / 0.25));
          }

          if (frac < 1 || i === drawList.length - 1) {
            // Compute exact active tip position along this stroke
            const exactIdx = frac * (s.points.length - 1);
            const idx0 = Math.floor(exactIdx);
            const rem = exactIdx - idx0;
            const pA = s.points[idx0];
            const pB = s.points[Math.min(s.points.length - 1, idx0 + 1)];
            pencilTip = {
              x: (pA.x + (pB.x - pA.x) * rem) * scale + offsetX,
              y: (pA.y + (pB.y - pA.y) * rem) * scale + offsetY,
            };
            isPencilDrawing = frac > 0 && frac < 1;
          }
        }
      }
    }
  }

  // 2. Render fills & strokes cleanly!
  if (flatVector) {
    // TRUE SVG Z-ORDER RENDERING for flat-filled uploaded vectors!
    // Each piece renders in exact painter's order (back to front) so white eyes stay ON TOP of heads, etc.
    for (const s of project.strokes) {
      const frac = strokeDrawFrac.get(s.id) ?? 0;
      if (frac <= 0) continue;

      const fAlpha = strokeFillAlpha.get(s.id) ?? 0;
      if (fAlpha > 0.005) {
        fillStrokeShape(ctx, s, fAlpha, scale, offsetX, offsetY);
      }

      // Draw crisp tracing outline: while tracing show clear dark/colored pencil outline;
      // once filled, soften non-explicit outline so flat artwork looks razor clean!
      const isActiveStroke = activeStepStrokeSet.has(s.id) && (phase === 'drawing' || phase === 'hold');
      const outlineAlpha = s.hasExplicitStroke
        ? 1
        : frac < 1
          ? 0.92
          : isNearWhiteColor(s.fill)
            ? 0.28
            : 0.22;

      if (
        !forceColorPreview &&
        (showGuides || showTrackAndPins) &&
        isActiveStroke &&
        activeStep &&
        (activeStep.patternType === 'digit' ||
          activeStep.patternType === 'letter' ||
          activeStep.patternType === 'shape')
      ) {
        ctx.save();
        ctx.strokeStyle = isDarkBg ? 'rgba(251, 146, 60, 0.34)' : 'rgba(234, 88, 12, 0.24)';
        ctx.lineWidth = Math.max(8, s.strokeWidth * scale * 2.0);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        drawPolylinePartial(ctx, s.points, frac, scale, offsetX, offsetY, s.closed);
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = outlineAlpha;
      const strokeCol = s.hasExplicitStroke
        ? resolveStrokeColor(s.stroke, isDarkBg)
        : isDarkBg
          ? '#F8FAFC'
          : '#1E293B';
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = Math.max(1.8, Math.min(7, s.strokeWidth * scale));
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      drawPolylinePartial(ctx, s.points, frac, scale, offsetX, offsetY, s.closed);
      ctx.restore();
    }
  } else {
    // TRUE PAINTER'S LAYER OCCLUSION RENDERING WITH OFFSCREEN ALPHA COMPOSITING:
    // Every upper closed shape erases overlapping lower-layer lines via `destination-out`
    // on an offscreen transparent artwork layer, then composites cleanly onto ANY background
    // (Transparent, Custom Solid, Custom Gradient, Sketchbook, Studio White, or Chalkboard).
    const artCanvas = getArtworkScratchCanvas(width, height);
    const artCtx = artCanvas ? artCanvas.getContext('2d') : null;
    const useOffscreenAlpha = Boolean(artCanvas && artCtx);

    const fallbackMaskColor =
      settings.paperTheme === 'chalkboard'
        ? '#1C252E'
        : settings.paperTheme === 'studio-white'
          ? '#FFFFFF'
          : settings.paperTheme === 'custom'
            ? settings.customBgColor || '#E0F2FE'
            : '#FCFBF7';

    const eraseLowerLayersInShape = (
      targetCtx: CanvasRenderingContext2D,
      s: VectorStroke,
      maskAlpha: number
    ) => {
      if (maskAlpha <= 0.005 || s.points.length < 3) return;
      targetCtx.save();
      targetCtx.beginPath();
      for (let i = 0; i < s.points.length; i++) {
        const px = s.points[i].x * scale + offsetX;
        const py = s.points[i].y * scale + offsetY;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
      targetCtx.globalAlpha = Math.min(1, maskAlpha);
      if (useOffscreenAlpha) {
        targetCtx.globalCompositeOperation = 'destination-out';
        targetCtx.fillStyle = '#000000';
      } else {
        targetCtx.fillStyle = fallbackMaskColor;
      }
      targetCtx.fill();
      targetCtx.restore();
    };

    const renderLayeredPass = (
      targetCtx: CanvasRenderingContext2D,
      withColors: boolean,
      colorStrength: number
    ) => {
      for (const s of project.strokes) {
        const frac = strokeDrawFrac.get(s.id) ?? 0;
        if (frac <= 0) continue;

        const hasFillColor = Boolean(
          s.fill && s.fill !== 'none' && s.fill !== 'transparent'
        );
        const isSolidClosed =
          hasFillColor && s.points.length >= 3 && isEffectivelyClosed(s);

        // 1. Erase lower artwork layers inside this closed upper shape BEFORE painting fill & outline
        if (isSolidClosed) {
          if (withColors) {
            eraseLowerLayersInShape(targetCtx, s, Math.min(1, s.fillOpacity));
            fillStrokeShape(targetCtx, s, colorStrength, scale, offsetX, offsetY);
          } else {
            // Smoothly occlude lower layers right as this upper contour closes!
            if (frac >= 0.88) {
              const closeT = Math.min(1, (frac - 0.88) / 0.12);
              eraseLowerLayersInShape(targetCtx, s, closeT * Math.min(1, s.fillOpacity));
            }
            const fAlpha = strokeFillAlpha.get(s.id) ?? 0;
            if (fAlpha > 0.005) {
              fillStrokeShape(targetCtx, s, fAlpha, scale, offsetX, offsetY);
            }
          }
        }

        // 2. Keep eye catchlights, white gloss highlights, and tiny solid dots crisp without dark outlines
        if (!s.hasExplicitStroke) {
          if (
            hasFillColor &&
            !s.id.endsWith('-fill') &&
            (isNearWhiteColor(s.fill) || s.length < 85)
          ) {
            fillStrokeShape(targetCtx, s, withColors ? colorStrength : frac, scale, offsetX, offsetY);
          }
          continue;
        }

        // 3. Active drawing step glow (only while actively tracing, never in color preview)
        const isActiveStroke =
          activeStepStrokeSet.has(s.id) &&
          (phase === 'drawing' || phase === 'hold');

        if (
          !withColors &&
          !forceColorPreview &&
          (showGuides || showTrackAndPins) &&
          isActiveStroke &&
          activeStep &&
          (activeStep.patternType === 'digit' ||
            activeStep.patternType === 'letter' ||
            activeStep.patternType === 'shape')
        ) {
          const holdFade =
            phase === 'hold' && activeSeg
              ? 1 -
                (clampedTime - activeSeg.drawEndSec) /
                  Math.max(0.01, activeSeg.endSec - activeSeg.drawEndSec)
              : 1;
          targetCtx.save();
          targetCtx.strokeStyle = isDarkBg
            ? `rgba(251, 146, 60, ${0.32 * holdFade})`
            : `rgba(234, 88, 12, ${0.24 * holdFade})`;
          targetCtx.lineWidth = Math.max(10, s.strokeWidth * scale * 2.2);
          targetCtx.lineCap = 'round';
          targetCtx.lineJoin = 'round';
          drawPolylinePartial(targetCtx, s.points, frac, scale, offsetX, offsetY, s.closed);
          targetCtx.restore();
        }

        // 4. Immediately stroke this layer's own outline on top of its own fill
        targetCtx.save();
        targetCtx.strokeStyle = resolveStrokeColor(s.stroke, isDarkBg);
        targetCtx.lineWidth = Math.max(2.2, s.strokeWidth * scale);
        targetCtx.lineCap = 'round';
        targetCtx.lineJoin = 'round';
        drawPolylinePartial(targetCtx, s.points, frac, scale, offsetX, offsetY, s.closed);
        targetCtx.restore();
      }
    };

    if (useOffscreenAlpha && artCanvas && artCtx) {
      if (forceColorPreview || globalColorReveal >= 0.99) {
        artCtx.clearRect(0, 0, width, height);
        renderLayeredPass(artCtx, true, 1);
        ctx.drawImage(artCanvas, 0, 0);
      } else if (globalColorReveal <= 0.005) {
        artCtx.clearRect(0, 0, width, height);
        renderLayeredPass(artCtx, false, 0);
        ctx.drawImage(artCanvas, 0, 0);
      } else {
        // Non-overlapping two-half diagonal color sweep (works identically on transparent & solid BGs!)
        const sweepDist = (width + height) * (0.1 + globalColorReveal * 1.15);
        const M = (width + height) * 2;

        // Bottom-right uncolored outline half
        artCtx.clearRect(0, 0, width, height);
        renderLayeredPass(artCtx, false, 0);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(sweepDist, 0);
        ctx.lineTo(M, 0);
        ctx.lineTo(M, M);
        ctx.lineTo(0, M);
        ctx.lineTo(0, sweepDist);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(artCanvas, 0, 0);
        ctx.restore();

        // Top-left colored half
        artCtx.clearRect(0, 0, width, height);
        renderLayeredPass(artCtx, true, Math.min(1, globalColorReveal * 1.15));
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(sweepDist, 0);
        ctx.lineTo(0, sweepDist);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(artCanvas, 0, 0);
        ctx.restore();
      }
    } else {
      if (forceColorPreview || globalColorReveal >= 0.99) {
        renderLayeredPass(ctx, true, 1);
      } else if (globalColorReveal <= 0.005) {
        renderLayeredPass(ctx, false, 0);
      } else {
        renderLayeredPass(ctx, false, 0);
        ctx.save();
        const sweepDist = (width + height) * (0.1 + globalColorReveal * 1.15);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(sweepDist, 0);
        ctx.lineTo(0, sweepDist);
        ctx.closePath();
        ctx.clip();
        renderLayeredPass(ctx, true, Math.min(1, globalColorReveal * 1.15));
        ctx.restore();
      }
    }
  }

  // 2c. Live Color Box selection highlight halo around currently edited part
  const highlightedIds = overlayOptions?.highlightedStrokeIds;
  if (highlightedIds && highlightedIds.length > 0) {
    const hiSet = new Set(highlightedIds);
    ctx.save();
    for (const s of project.strokes) {
      if (!hiSet.has(s.id) || s.points.length < 2) continue;
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.38)';
      ctx.lineWidth = Math.max(10, s.strokeWidth * scale * 2.4);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([]);
      drawPolylinePartial(ctx, s.points, 1, scale, offsetX, offsetY, s.closed);

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = Math.max(2.8, s.strokeWidth * scale * 0.72);
      ctx.setLineDash([8, 6]);
      drawPolylinePartial(ctx, s.points, 1, scale, offsetX, offsetY, s.closed);
    }
    ctx.restore();
  }

  // 3. Pattern Shape / Letter / Digit Dashed Guide Overlay & Start Dot during active step
  if (!forceColorPreview && activeSeg && activeSeg.kind === 'step' && activeStep) {
    const step = activeStep;
    const inIntro = phase === 'intro';
    const inDrawing = phase === 'drawing';
    const inHold = phase === 'hold';

    if (showGuides && step.showGuide && step.guideOverlay) {
      const g = step.guideOverlay;
      const gx = (vb.x + g.x * vb.width) * scale + offsetX;
      const gy = (vb.y + g.y * vb.height) * scale + offsetY;

      let guideAlpha = 0.28;
      if (inIntro) {
        const introT =
          (clampedTime - activeSeg.startSec) /
          Math.max(0.01, activeSeg.introEndSec - activeSeg.startSec);
        guideAlpha = 0.12 + 0.36 * easeOutCubic(introT);
      } else if (inDrawing) {
        guideAlpha = 0.34 * (1 - stepProgress * 0.55);
      } else {
        const holdT =
          (clampedTime - activeSeg.drawEndSec) /
          Math.max(0.01, activeSeg.endSec - activeSeg.drawEndSec);
        guideAlpha = 0.28 * (1 - holdT * 0.85);
      }

      drawGuideOverlayShape(
        ctx,
        g,
        step,
        gx,
        gy,
        drawW,
        drawH,
        guideAlpha,
        isDarkBg
      );
    }

    // Pulsing "Start dot" at first stroke start point during intro (only when guides/badges are visible)
    if (inIntro && pencilTip && (showGuides || showTrackAndPins)) {
      const introT =
        (clampedTime - activeSeg.startSec) /
        Math.max(0.01, activeSeg.introEndSec - activeSeg.startSec);
      const pulseR = 10 + Math.sin(introT * Math.PI * 2) * 5;

      ctx.save();
      ctx.beginPath();
      ctx.arc(pencilTip.x, pencilTip.y, pulseR + 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(234, 88, 12, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pencilTip.x, pencilTip.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#EA580C';
      ctx.fill();
      ctx.restore();
    }

    // Floating on-canvas pattern pin near anchor for shape, digit, or letter steps
    const isHighlightedPattern =
      step.patternType === 'digit' ||
      step.patternType === 'letter' ||
      step.patternType === 'shape';
    if (
      showTrackAndPins &&
      isHighlightedPattern &&
      (inIntro || inDrawing || inHold)
    ) {
      const ax = (vb.x + step.anchorX * vb.width) * scale + offsetX;
      const ay = (vb.y + step.anchorY * vb.height) * scale + offsetY;
      const pinX = Math.max(52, Math.min(width - 52, ax + drawW * 0.14));
      const pinY = Math.max(
        topReserve + 28,
        Math.min(height - bottomReserve - 28, ay - drawH * 0.12)
      );

      ctx.save();
      const badgeR = Math.max(22, minDim * 0.036);
      ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      ctx.arc(pinX, pinY, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = '#EA580C';
      ctx.fill();
      ctx.shadowColor = 'transparent';

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      drawBadgeSymbol(
        ctx,
        step.patternSymbol,
        step.guideOverlay?.shapeKind,
        pinX,
        pinY,
        badgeR * 2,
        '#FFFFFF'
      );
      ctx.restore();
    }
  }

  // 4. Draw animated pencil / marker / chalk at active tip
  if (!forceColorPreview && pencilTip && phase !== 'complete') {
    const toolScale = Math.max(0.68, Math.min(1.15, minDim / 780));
    drawDrawingTool(
      ctx,
      pencilTip,
      settings.drawingTool,
      clampedTime,
      isPencilDrawing,
      toolScale
    );
  }

  // 5. Top Step Caption Banner (hidden completely when Hide mode is active)
  if (showCaptions) {
    const padX = Math.max(24, width * 0.04);
    const padY = Math.max(22, height * 0.032);
    const bannerH = Math.round((isVertical ? 116 : 76) * hudScale);
    const bannerW = width - padX * 2;

    ctx.save();
    ctx.shadowColor = isDarkBg ? 'rgba(0,0,0,0.32)' : 'rgba(15, 23, 42, 0.07)';
    ctx.shadowBlur = 18 * hudScale;
    ctx.shadowOffsetY = 4 * hudScale;
    drawRoundedRectPath(ctx, padX, padY, bannerW, bannerH, Math.round(18 * hudScale));
    ctx.fillStyle = isDarkBg ? 'rgba(30, 41, 59, 0.92)' : 'rgba(255, 255, 255, 0.95)';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = isDarkBg ? 'rgba(148, 163, 184, 0.2)' : '#E2E8F0';
    ctx.lineWidth = Math.max(1.5, 1.5 * hudScale);
    ctx.stroke();

    const tilePad = Math.round(11 * hudScale);
    const tileSize = bannerH - tilePad * 2;
    const tileX = padX + tilePad;
    const tileY = padY + tilePad;
    drawRoundedRectPath(ctx, tileX, tileY, tileSize, tileSize, Math.round(13 * hudScale));
    const isColorStage = forceColorPreview || activeSeg?.kind === 'color-reveal';
    const isFinished = !forceColorPreview && phase === 'complete';
    ctx.fillStyle = isColorStage || isFinished ? '#059669' : '#EA580C';
    ctx.fill();

    if (isColorStage || isFinished) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${Math.round(tileSize * 0.56)}px 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', tileX + tileSize / 2, tileY + tileSize / 2 + 1);
    } else {
      drawBadgeSymbol(
        ctx,
        activeStep?.patternSymbol || '1',
        activeStep?.guideOverlay?.shapeKind,
        tileX + tileSize / 2,
        tileY + tileSize / 2,
        tileSize,
        '#FFFFFF'
      );
    }

    const textX = tileX + tileSize + Math.round(18 * hudScale);
    const maxTextW = Math.max(80, padX + bannerW - textX - Math.round(16 * hudScale));
    const stepMetaText = forceColorPreview
      ? `Color Box Live Preview · Click any part to pick its color`
      : isColorStage
        ? `Final Step · Coloring`
        : isFinished
          ? `Complete · ${totalTraceableCount} of ${totalTraceableCount} strokes drawn`
          : `Step ${activeStepIndex + 1} of ${project.steps.length}  ·  Guide "${activeStep?.patternSymbol || ''}"  ·  Stroke ${Math.min(totalTraceableCount, completedTraceableCount + (isPencilDrawing ? 1 : 0))}/${totalTraceableCount}`;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = isDarkBg ? '#94A3B8' : '#64748B';
    ctx.font = `600 ${Math.round((isVertical ? 15 : 13) * hudScale)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillText(stepMetaText, textX, padY + Math.round((isVertical ? 14 : 11) * hudScale), maxTextW);

    const titleEn = isColorStage
      ? 'Fill in the Bright Colors!'
      : isFinished
        ? `${project.name} — All Done!`
        : activeStep?.titleEn || project.name;
    const titleUr = isColorStage
      ? 'اب خوبصورت رنگ بھریں!'
      : isFinished
        ? `${project.nameUr} — مکمل ہو گئی!`
        : activeStep?.titleUr || project.nameUr;

    ctx.fillStyle = isDarkBg ? '#F8FAFC' : '#0F172A';
    if (settings.language === 'ur') {
      ctx.font = `700 ${Math.round((isVertical ? 26 : 23) * hudScale)}px 'Noto Sans Arabic', sans-serif`;
      ctx.fillText(titleUr, textX, padY + Math.round((isVertical ? 44 : 31) * hudScale), maxTextW);
    } else if (settings.language === 'both') {
      ctx.font = `700 ${Math.round((isVertical ? 23 : 20) * hudScale)}px 'Outfit', sans-serif`;
      ctx.fillText(titleEn, textX, padY + Math.round((isVertical ? 38 : 28) * hudScale), maxTextW);
      ctx.fillStyle = isDarkBg ? '#CBD5E1' : '#475569';
      ctx.font = `600 ${Math.round((isVertical ? 18 : 15) * hudScale)}px 'Noto Sans Arabic', sans-serif`;
      ctx.fillText(titleUr, textX, padY + Math.round((isVertical ? 72 : 51) * hudScale), maxTextW);
    } else {
      ctx.font = `700 ${Math.round((isVertical ? 26 : 24) * hudScale)}px 'Outfit', sans-serif`;
      ctx.fillText(titleEn, textX, padY + Math.round((isVertical ? 44 : 31) * hudScale), maxTextW);
    }
    ctx.restore();
  }

  // 6. Bottom Pattern Sequence Track (hidden completely when Hide mode is active)
  if (showTrackAndPins && project.steps.length > 0) {
    const trackY = height - Math.round((isVertical ? 78 : 46) * hudScale);
    const totalNodes = project.steps.length;
    const nodeSpacing = Math.min(
      Math.round(86 * hudScale),
      (width - Math.round(140 * hudScale)) / Math.max(1, totalNodes - 1 || 1)
    );
    const startX = width / 2 - ((totalNodes - 1) * nodeSpacing) / 2;

    ctx.save();
    if (totalNodes > 1) {
      ctx.strokeStyle = isDarkBg ? 'rgba(148, 163, 184, 0.25)' : '#CBD5E1';
      ctx.lineWidth = Math.max(3, 3 * hudScale);
      ctx.beginPath();
      ctx.moveTo(startX, trackY);
      ctx.lineTo(startX + (totalNodes - 1) * nodeSpacing, trackY);
      ctx.stroke();

      const completedRatio = Math.min(
        1,
        Math.max(
          0,
          (activeStepIndex +
            (phase === 'drawing' ? stepProgress : phase === 'intro' ? 0 : 1)) /
            totalNodes
        )
      );
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = Math.max(3.5, 3.5 * hudScale);
      ctx.beginPath();
      ctx.moveTo(startX, trackY);
      ctx.lineTo(startX + (totalNodes - 1) * nodeSpacing * completedRatio, trackY);
      ctx.stroke();
    }

    project.steps.forEach((step, idx) => {
      const nx = totalNodes === 1 ? width / 2 : startX + idx * nodeSpacing;
      const isDone =
        idx < activeStepIndex ||
        activeSeg?.kind === 'color-reveal' ||
        phase === 'complete';
      const isCurrent =
        idx === activeStepIndex &&
        activeSeg?.kind === 'step' &&
        phase !== 'complete';
      const radius = Math.round((isCurrent ? 22 : 16) * hudScale);

      ctx.beginPath();
      ctx.arc(nx, trackY, radius, 0, Math.PI * 2);
      if (isCurrent) {
        ctx.fillStyle = '#EA580C';
      } else if (isDone) {
        ctx.fillStyle = '#2563EB';
      } else {
        ctx.fillStyle = isDarkBg ? '#1E293B' : '#FFFFFF';
      }
      ctx.fill();
      ctx.lineWidth = Math.max(2.5, 2.5 * hudScale);
      ctx.strokeStyle = isCurrent
        ? '#FFFFFF'
        : isDone
          ? '#2563EB'
          : isDarkBg
            ? '#475569'
            : '#CBD5E1';
      ctx.stroke();

      drawBadgeSymbol(
        ctx,
        step.patternSymbol,
        step.guideOverlay?.shapeKind,
        nx,
        trackY,
        (isCurrent ? 22 : 16) * 2 * hudScale,
        isCurrent || isDone ? '#FFFFFF' : isDarkBg ? '#CBD5E1' : '#475569'
      );
    });
    ctx.restore();
  }

  return {
    activeStepIndex,
    activeStep,
    phase,
    stepProgress,
    overallProgress: clampedTime / Math.max(0.01, timeline.totalDurationSec),
    isPencilActive: isPencilDrawing,
    drawnStrokeCount: completedTraceableCount,
    totalStrokeCount: totalTraceableCount,
  };
}

/**
 * Generates a crisp printable PNG step-by-step kids drawing worksheet!
 */
export function renderPrintableWorksheetDataUrl(
  project: VectorProject,
  language: VideoSettings['language']
): string {
  const totalPanels = project.steps.length + 1;
  const cols = totalPanels <= 4 ? 2 : 3;
  const rows = Math.ceil(totalPanels / cols);

  const cellW = 500;
  const cellH = 440;
  const headerH = 110;
  const pad = 42;
  const gap = 24;

  const width = pad * 2 + cols * cellW + (cols - 1) * gap;
  const height = headerH + pad + rows * cellH + (rows - 1) * gap + pad;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#0F172A';
  ctx.font = `700 36px 'Outfit', sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(
    language === 'ur' ? project.nameUr : `How to Draw: ${project.name}`,
    pad,
    30
  );

  ctx.fillStyle = '#64748B';
  ctx.font = `500 18px 'Plus Jakarta Sans', sans-serif`;
  ctx.fillText(
    `Patterns used: ${project.detectedSummary}  ·  NumDraw Studio Printable Worksheet`,
    pad,
    76
  );

  const strokeMap = new Map<string, VectorStroke>();
  project.strokes.forEach((s) => strokeMap.set(s.id, s));
  const flatVector = isFlatFilledVector(project);

  const vb = project.viewBox;

  for (let pIdx = 0; pIdx < totalPanels; pIdx++) {
    const col = pIdx % cols;
    const row = Math.floor(pIdx / cols);
    const cx = pad + col * (cellW + gap);
    const cy = headerH + row * (cellH + gap);

    ctx.save();
    drawRoundedRectPath(ctx, cx, cy, cellW, cellH, 16);
    ctx.fillStyle = '#FAF9F5';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    const isFinal = pIdx === project.steps.length;
    const step = isFinal ? null : project.steps[pIdx];

    ctx.fillStyle = isFinal ? '#059669' : '#EA580C';
    drawRoundedRectPath(ctx, cx + 16, cy + 16, 46, 46, 10);
    ctx.fill();
    if (isFinal) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 24px 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', cx + 39, cy + 40);
    } else {
      drawBadgeSymbol(
        ctx,
        step!.patternSymbol,
        step!.guideOverlay?.shapeKind,
        cx + 39,
        cy + 39,
        44,
        '#FFFFFF'
      );
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#64748B';
    ctx.font = `600 13px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillText(
      isFinal ? 'Final Result' : `Step ${pIdx + 1} · Pattern "${step!.patternSymbol}"`,
      cx + 74,
      cy + 20,
      cellW - 92
    );

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 19px 'Outfit', sans-serif`;
    ctx.fillText(
      isFinal
        ? language === 'ur'
          ? 'رنگ بھریں!'
          : 'Color Your Drawing!'
        : language === 'ur'
          ? step!.titleUr
          : step!.titleEn,
      cx + 74,
      cy + 40,
      cellW - 92
    );

    const innerTop = cy + 78;
    const innerW = cellW - 48;
    const innerH = cellH - 102;
    const scale = Math.min(
      innerW / Math.max(1, vb.width),
      innerH / Math.max(1, vb.height)
    );
    const ox = cx + (cellW - vb.width * scale) / 2 - vb.x * scale;
    const oy = innerTop + (innerH - vb.height * scale) / 2 - vb.y * scale;

    if (isFinal) {
      for (const s of project.strokes) {
        if (s.fill && s.fill !== 'none' && s.points.length >= 3) {
          fillStrokeShape(ctx, s, 1, scale, ox, oy);
        }
        if (s.points.length >= 2 && (s.hasExplicitStroke || !flatVector)) {
          if (!s.hasExplicitStroke && (s.id.endsWith('-fill') || (s.fill && s.fill !== 'none'))) {
            continue;
          }
          ctx.strokeStyle = s.stroke;
          ctx.lineWidth = Math.max(2, s.strokeWidth * scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          drawPolylinePartial(ctx, s.points, 1, scale, ox, oy, s.closed);
        }
      }
    } else {
      const prevSet = new Set<string>();
      for (let prev = 0; prev < pIdx; prev++) {
        for (const s of getTraceableStepStrokes(project.steps[prev], strokeMap, flatVector)) {
          prevSet.add(s.id);
        }
      }
      const curSet = new Set<string>(
        getTraceableStepStrokes(step!, strokeMap, flatVector).map((s) => s.id)
      );

      // Render in true back-to-front painter's z-order with paper occlusion masking
      for (const s of project.strokes) {
        const isCur = curSet.has(s.id);
        const isPrev = !isCur && prevSet.has(s.id);
        if (!isCur && !isPrev) continue;

        if (s.fill && s.fill !== 'none' && s.points.length >= 3 && isEffectivelyClosed(s)) {
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i < s.points.length; i++) {
            const px = s.points[i].x * scale + ox;
            const py = s.points[i].y * scale + oy;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = '#FAF9F5';
          ctx.fill();
          ctx.restore();
        }

        if (!s.hasExplicitStroke && s.fill && s.fill !== 'none') continue;
        ctx.strokeStyle = isCur ? '#EA580C' : '#94A3B8';
        ctx.lineWidth = Math.max(
          isCur ? 2.6 : 1.8,
          s.strokeWidth * scale * (isCur ? 1.08 : 0.9)
        );
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        drawPolylinePartial(ctx, s.points, 1, scale, ox, oy, s.closed);
      }
    }

    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}
