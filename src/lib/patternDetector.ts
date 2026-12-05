import {
  BoundingBox,
  DrawingStep,
  GuideOverlay,
  GuideShapeKind,
  PatternType,
  Point2D,
  VectorStroke,
} from '../types/drawing';

export interface DetectedPatternResult {
  patternSymbol: string;
  patternType: PatternType;
  shapeKind: GuideShapeKind;
  labelEn: string;
  labelUr: string;
  titleEn: string;
  titleUr: string;
  instructionEn: string;
  instructionUr: string;
  guideOverlay: GuideOverlay;
}

export interface ShapePresetOption {
  shapeKind: GuideShapeKind;
  symbol: string;
  patternType: PatternType;
  labelEn: string;
  labelUr: string;
}

export const SHAPE_GUIDE_PRESETS: ShapePresetOption[] = [
  { shapeKind: 'oval', symbol: 'Oval', patternType: 'shape', labelEn: 'Oval', labelUr: 'بیضوی شکل' },
  { shapeKind: 'circle', symbol: '○', patternType: 'shape', labelEn: 'Circle', labelUr: 'گول دائرہ' },
  { shapeKind: 'triangle', symbol: '△', patternType: 'shape', labelEn: 'Triangle', labelUr: 'تکون' },
  { shapeKind: 'teardrop', symbol: 'Drop', patternType: 'shape', labelEn: 'Teardrop / Leaf', labelUr: 'قطرہ / پتہ' },
  { shapeKind: 'arch', symbol: '⌒', patternType: 'shape', labelEn: 'Arch Curve', labelUr: 'کمان جیسی لکیر' },
  { shapeKind: 'crescent', symbol: '☾', patternType: 'shape', labelEn: 'Crescent', labelUr: 'ہلال شکل' },
  { shapeKind: 'heart', symbol: '♡', patternType: 'shape', labelEn: 'Heart', labelUr: 'دل کی شکل' },
  { shapeKind: 'diamond', symbol: '◇', patternType: 'shape', labelEn: 'Diamond', labelUr: 'ہیرا شکل' },
  { shapeKind: 'rectangle', symbol: '▭', patternType: 'shape', labelEn: 'Rectangle', labelUr: 'مستطیل' },
  { shapeKind: 'wave', symbol: '~', patternType: 'shape', labelEn: 'Wave', labelUr: 'لہر دار لکیر' },
  { shapeKind: 'star', symbol: '☆', patternType: 'shape', labelEn: 'Star', labelUr: 'ستارہ' },
  { shapeKind: 'text', symbol: 'C', patternType: 'letter', labelEn: 'Letter C', labelUr: 'حرف C' },
  { shapeKind: 'text', symbol: 'U', patternType: 'letter', labelEn: 'Letter U', labelUr: 'حرف U' },
  { shapeKind: 'text', symbol: 'S', patternType: 'letter', labelEn: 'Letter S', labelUr: 'حرف S' },
  { shapeKind: 'text', symbol: 'V', patternType: 'letter', labelEn: 'Letter V', labelUr: 'حرف V' },
  { shapeKind: 'text', symbol: 'D', patternType: 'letter', labelEn: 'Letter D', labelUr: 'حرف D' },
  { shapeKind: 'text', symbol: 'M', patternType: 'letter', labelEn: 'Letter M', labelUr: 'حرف M' },
  { shapeKind: 'text', symbol: 'W', patternType: 'letter', labelEn: 'Letter W', labelUr: 'حرف W' },
  { shapeKind: 'text', symbol: 'J', patternType: 'letter', labelEn: 'Letter J', labelUr: 'حرف J' },
  { shapeKind: 'text', symbol: 'L', patternType: 'letter', labelEn: 'Letter L', labelUr: 'حرف L' },
  { shapeKind: 'text', symbol: '2', patternType: 'digit', labelEn: 'Number 2', labelUr: 'نمبر 2' },
  { shapeKind: 'text', symbol: '3', patternType: 'digit', labelEn: 'Number 3', labelUr: 'نمبر 3' },
  { shapeKind: 'text', symbol: '6', patternType: 'digit', labelEn: 'Number 6', labelUr: 'نمبر 6' },
  { shapeKind: 'text', symbol: '8', patternType: 'digit', labelEn: 'Number 8', labelUr: 'نمبر 8' },
];

function computeBox(points: Point2D[]): BoundingBox {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  return {
    x: Number.isFinite(minX) ? minX : 0,
    y: Number.isFinite(minY) ? minY : 0,
    width: Number.isFinite(maxX - minX) ? Math.max(1, maxX - minX) : 1,
    height: Number.isFinite(maxY - minY) ? Math.max(1, maxY - minY) : 1,
  };
}

function polygonArea(points: Point2D[]): number {
  if (points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return Math.abs(sum) * 0.5;
}

function polylineLength(points: Point2D[], closed: boolean): number {
  if (points.length < 2) return 0;
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    len += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  if (closed) {
    len += Math.hypot(
      points[0].x - points[points.length - 1].x,
      points[0].y - points[points.length - 1].y
    );
  }
  return len;
}

/**
 * Computes geometry descriptors on a stroke so both local classification AND
 * Gemini AI receive objective shape facts (aspect ratio, circularity, openness,
 * symmetry, top/bottom taper, inflection count) instead of guessing randomly.
 */
export interface StrokeGeometryFacts {
  isClosed: boolean;
  aspectRatio: number;
  fillRatio: number;
  unitCircularity: number;
  topWidthRatio: number;
  midWidthRatio: number;
  bottomWidthRatio: number;
  tortuosity: number;
  inflections: number;
  dominantAngleDeg: number;
  suggestedShapeKind: GuideShapeKind;
  suggestedSymbol: string;
  suggestedPatternType: PatternType;
}

export function analyzeStrokeGeometry(stroke: VectorStroke): StrokeGeometryFacts {
  const pts = stroke.points;
  const box = stroke.bbox;
  const bw = Math.max(1, box.width);
  const bh = Math.max(1, box.height);
  const aspectRatio = bw / bh;

  const first = pts[0];
  const last = pts[pts.length - 1];
  const endGap = first && last ? Math.hypot(last.x - first.x, last.y - first.y) : 0;
  const isClosed = stroke.closed || endGap <= Math.max(bw, bh) * 0.14;

  // Normalize points into [0,1]x[0,1] to measure ellipticity independent of stretch
  const normPts = pts.map((p) => ({
    x: (p.x - box.x) / bw,
    y: (p.y - box.y) / bh,
  }));

  const normArea = polygonArea(normPts);
  const normPerim = Math.max(0.001, polylineLength(normPts, true));
  const unitCircularity = (4 * Math.PI * normArea) / (normPerim * normPerim);
  const fillRatio = Math.min(1, normArea);

  // Measure horizontal span in top, middle, and bottom vertical slices
  const sliceSpan = (yMin: number, yMax: number): number => {
    let lo = 1;
    let hi = 0;
    let count = 0;
    for (const p of normPts) {
      if (p.y >= yMin && p.y <= yMax) {
        if (p.x < lo) lo = p.x;
        if (p.x > hi) hi = p.x;
        count++;
      }
    }
    return count >= 2 ? hi - lo : 0;
  };

  const topWidthRatio = sliceSpan(0, 0.28);
  const midWidthRatio = sliceSpan(0.32, 0.68);
  const bottomWidthRatio = sliceSpan(0.72, 1.0);

  // Open curve tortuosity & curvature sign flips (inflections)
  const chord = Math.max(0.001, endGap);
  const tortuosity = stroke.length / chord;

  let inflections = 0;
  let prevSign = 0;
  const stride = Math.max(1, Math.floor(pts.length / 18));
  for (let i = stride; i < pts.length - stride; i += stride) {
    const a = pts[i - stride];
    const b = pts[i];
    const c = pts[i + stride];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    const scaleCross =
      Math.hypot(b.x - a.x, b.y - a.y) * Math.hypot(c.x - b.x, c.y - b.y);
    if (scaleCross > 0.0001 && Math.abs(cross) / scaleCross > 0.14) {
      const sign = cross > 0 ? 1 : -1;
      if (prevSign !== 0 && sign !== prevSign) {
        inflections++;
      }
      prevSign = sign;
    }
  }

  // Principal axis tilt angle (approximate from covariance)
  let sumX = 0;
  let sumY = 0;
  for (const p of pts) {
    sumX += p.x;
    sumY += p.y;
  }
  const meanX = sumX / Math.max(1, pts.length);
  const meanY = sumY / Math.max(1, pts.length);
  let cxx = 0;
  let cyy = 0;
  let cxy = 0;
  for (const p of pts) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    cxx += dx * dx;
    cyy += dy * dy;
    cxy += dx * dy;
  }
  const dominantAngleDeg =
    Math.abs(cxx - cyy) > 0.001
      ? (0.5 * Math.atan2(2 * cxy, cxx - cyy) * 180) / Math.PI
      : 0;

  let suggestedShapeKind: GuideShapeKind = 'oval';
  let suggestedSymbol = 'Oval';
  let suggestedPatternType: PatternType = 'shape';

  if (isClosed) {
    // 1. Circle vs Oval (high unitCircularity means smooth rounded contour)
    if (unitCircularity >= 0.78 && fillRatio >= 0.68 && fillRatio <= 0.87) {
      if (aspectRatio >= 0.82 && aspectRatio <= 1.22) {
        suggestedShapeKind = 'circle';
        suggestedSymbol = '○';
        suggestedPatternType = 'shape';
      } else {
        suggestedShapeKind = 'oval';
        suggestedSymbol = 'Oval';
        suggestedPatternType = 'shape';
      }
    } else if (fillRatio >= 0.86) {
      // Boxy / Rectangular trunk or bar
      suggestedShapeKind = 'rectangle';
      suggestedSymbol = '▭';
      suggestedPatternType = 'shape';
    } else if (
      fillRatio >= 0.36 &&
      fillRatio <= 0.62 &&
      ((topWidthRatio < bottomWidthRatio * 0.62 && bottomWidthRatio > 0.68) ||
        (bottomWidthRatio < topWidthRatio * 0.62 && topWidthRatio > 0.68))
    ) {
      // Clear triangular wedge (beak, ear, pine crown, carrot, slice)
      suggestedShapeKind = 'triangle';
      suggestedSymbol = '△';
      suggestedPatternType = 'shape';
    } else if (
      fillRatio >= 0.52 &&
      fillRatio <= 0.76 &&
      (topWidthRatio < midWidthRatio * 0.66 || bottomWidthRatio < midWidthRatio * 0.66)
    ) {
      // Tapered organic teardrop / leaf / pear / wing
      if (topWidthRatio < midWidthRatio * 0.68 && bottomWidthRatio < midWidthRatio * 0.68) {
        suggestedShapeKind = 'diamond';
        suggestedSymbol = '◇';
      } else {
        suggestedShapeKind = 'teardrop';
        suggestedSymbol = 'Drop';
      }
      suggestedPatternType = 'shape';
    } else if (unitCircularity < 0.48 && fillRatio < 0.45) {
      // Slender curved closed shape (banana, crescent moon, curved tail)
      suggestedShapeKind = 'crescent';
      suggestedSymbol = '☾';
      suggestedPatternType = 'shape';
    } else if (aspectRatio >= 0.8 && aspectRatio <= 1.25 && fillRatio > 0.58) {
      suggestedShapeKind = 'circle';
      suggestedSymbol = '○';
      suggestedPatternType = 'shape';
    } else {
      suggestedShapeKind = 'oval';
      suggestedSymbol = 'Oval';
      suggestedPatternType = 'shape';
    }
  } else {
    // OPEN STROKES: straight lines, letters (C, U, V, S, J, L, M, W), arches, waves
    const mid = pts[Math.floor(pts.length / 2)] || first;
    if (tortuosity < 1.1) {
      // Straight stroke
      if (aspectRatio < 0.35) {
        suggestedShapeKind = 'text';
        suggestedSymbol = 'I';
        suggestedPatternType = 'letter';
      } else if (aspectRatio > 2.8) {
        suggestedShapeKind = 'line';
        suggestedSymbol = '—';
        suggestedPatternType = 'shape';
      } else {
        suggestedShapeKind = 'line';
        suggestedSymbol = '/';
        suggestedPatternType = 'shape';
      }
    } else if (inflections >= 2 && aspectRatio > 1.35) {
      // Multi-peak horizontal zig-zag or wave
      suggestedShapeKind = 'wave';
      suggestedSymbol = '~';
      suggestedPatternType = 'shape';
    } else if (inflections >= 1) {
      // S-curve (letter S or wave)
      if (aspectRatio > 1.55) {
        suggestedShapeKind = 'wave';
        suggestedSymbol = '~';
        suggestedPatternType = 'shape';
      } else {
        suggestedShapeKind = 'text';
        suggestedSymbol = 'S';
        suggestedPatternType = 'letter';
      }
    } else {
      // Single-bend curve: distinguish C, D-curve, U, Arch (⌒), V, J, L
      const startEndMidY = (first.y + last.y) * 0.5;
      const startEndMidX = (first.x + last.x) * 0.5;
      const verticalBulge = mid.y - startEndMidY;
      const horizontalBulge = mid.x - startEndMidX;

      if (Math.abs(verticalBulge) >= Math.abs(horizontalBulge)) {
        if (verticalBulge > bh * 0.18) {
          // Curves downward (bowl): U or V
          if (bottomWidthRatio < 0.34 && tortuosity < 1.65) {
            suggestedShapeKind = 'text';
            suggestedSymbol = 'V';
            suggestedPatternType = 'letter';
          } else {
            suggestedShapeKind = 'text';
            suggestedSymbol = 'U';
            suggestedPatternType = 'letter';
          }
        } else {
          // Curves upward (dome / hill / bridge): Arch
          suggestedShapeKind = 'arch';
          suggestedSymbol = '⌒';
          suggestedPatternType = 'shape';
        }
      } else {
        // Sideways curve: C (bulging left) or D-curve (bulging right)
        suggestedShapeKind = 'text';
        suggestedSymbol = horizontalBulge < 0 ? 'C' : 'D';
        suggestedPatternType = 'letter';
      }
    }
  }

  return {
    isClosed,
    aspectRatio: Number(aspectRatio.toFixed(2)),
    fillRatio: Number(fillRatio.toFixed(2)),
    unitCircularity: Number(unitCircularity.toFixed(2)),
    topWidthRatio: Number(topWidthRatio.toFixed(2)),
    midWidthRatio: Number(midWidthRatio.toFixed(2)),
    bottomWidthRatio: Number(bottomWidthRatio.toFixed(2)),
    tortuosity: Number(tortuosity.toFixed(2)),
    inflections,
    dominantAngleDeg: Math.round(dominantAngleDeg),
    suggestedShapeKind,
    suggestedSymbol,
    suggestedPatternType,
  };
}

/**
 * Classifies a group of strokes into an accurate, kid-friendly geometric shape,
 * ABC letter, or digit pattern with a perfectly fitted dashed GuideOverlay.
 */
export function classifyStrokeGroupPattern(
  viewBox: BoundingBox,
  group: VectorStroke[],
  stepNum: number,
  isLastStep: boolean
): DetectedPatternResult {
  // Pick the most prominent stroke in the group to characterize its shape
  const dominant = [...group].sort((a, b) => {
    const sa = Math.sqrt(a.bbox.width * a.bbox.height) + a.length * 0.4;
    const sb = Math.sqrt(b.bbox.width * b.bbox.height) + b.length * 0.4;
    return sb - sa;
  })[0];

  const allPts = group.flatMap((g) => g.points);
  const box = computeBox(allPts);
  const cx = Math.min(0.9, Math.max(0.1, (box.x + box.width / 2 - viewBox.x) / Math.max(1, viewBox.width)));
  const cy = Math.min(0.9, Math.max(0.1, (box.y + box.height / 2 - viewBox.y) / Math.max(1, viewBox.height)));
  const widthRatio = Math.min(0.88, Math.max(0.08, box.width / Math.max(1, viewBox.width)));
  const heightRatio = Math.min(0.88, Math.max(0.08, box.height / Math.max(1, viewBox.height)));
  const scale = Math.min(0.55, Math.max(0.12, Math.max(widthRatio, heightRatio)));

  // Check if the group is tiny finishing dots (e.g. eyes, seeds, dew drops)
  const avgMaxDim =
    group.reduce((acc, g) => acc + Math.max(g.bbox.width, g.bbox.height), 0) /
    Math.max(1, group.length);
  const isTinyDetails =
    isLastStep && avgMaxDim < Math.min(viewBox.width, viewBox.height) * 0.11;

  if (isTinyDetails) {
    return {
      patternSymbol: '○',
      patternType: 'shape',
      shapeKind: 'circle',
      labelEn: 'Small Circles',
      labelUr: 'چھوٹے گول نقطے',
      titleEn: 'Add Small Circle Details',
      titleUr: 'چھوٹے گول دائرے اور تفصیلات بنائیں',
      instructionEn: 'Draw the small round finishing touches neatly inside the outline.',
      instructionUr: 'آخر میں چھوٹے گول نقطے اور باریک تفصیلات مکمل کریں۔',
      guideOverlay: {
        symbol: '○',
        shapeKind: 'circle',
        x: cx,
        y: cy,
        scale: Math.max(0.1, Math.min(0.24, scale)),
        widthRatio: Math.max(0.1, widthRatio),
        heightRatio: Math.max(0.1, heightRatio),
      },
    };
  }

  const facts = analyzeStrokeGeometry(dominant);

  // Map geometric detection to accurate bilingual copy + exact fitted overlay
  const domBox = dominant.bbox;
  const domCx = Math.min(0.9, Math.max(0.1, (domBox.x + domBox.width / 2 - viewBox.x) / Math.max(1, viewBox.width)));
  const domCy = Math.min(0.9, Math.max(0.1, (domBox.y + domBox.height / 2 - viewBox.y) / Math.max(1, viewBox.height)));
  const domWR = Math.min(0.85, Math.max(0.09, domBox.width / Math.max(1, viewBox.width)));
  const domHR = Math.min(0.85, Math.max(0.09, domBox.height / Math.max(1, viewBox.height)));

  const baseOverlay: GuideOverlay = {
    symbol: facts.suggestedSymbol,
    shapeKind: facts.suggestedShapeKind,
    x: domCx,
    y: domCy,
    scale: Math.min(0.55, Math.max(0.12, Math.max(domWR, domHR))),
    widthRatio: domWR,
    heightRatio: domHR,
    rotation:
      facts.suggestedShapeKind === 'oval' || facts.suggestedShapeKind === 'teardrop'
        ? Math.abs(facts.dominantAngleDeg) > 12 && Math.abs(facts.dominantAngleDeg) < 78
          ? facts.dominantAngleDeg
          : 0
        : 0,
  };

  switch (facts.suggestedShapeKind) {
    case 'oval': {
      const orientEn = facts.aspectRatio >= 1.15 ? 'Wide Oval' : 'Tall Oval';
      const orientUr = facts.aspectRatio >= 1.15 ? 'چوڑی بیضوی شکل' : 'لمبی بیضوی شکل';
      return {
        patternSymbol: 'Oval',
        patternType: 'shape',
        shapeKind: 'oval',
        labelEn: orientEn,
        labelUr: orientUr,
        titleEn: `Draw a ${orientEn} Shape`,
        titleUr: `${orientUr} (Oval) بنائیں`,
        instructionEn: 'Follow the dashed oval guide smoothly all the way around.',
        instructionUr: 'ڈیش والی بیضوی (Oval) گائیڈ کے ساتھ پوری شکل مکمل کریں۔',
        guideOverlay: baseOverlay,
      };
    }
    case 'circle':
      return {
        patternSymbol: '○',
        patternType: 'shape',
        shapeKind: 'circle',
        labelEn: 'Circle',
        labelUr: 'گول دائرہ',
        titleEn: 'Draw a Smooth Circle',
        titleUr: 'ایک گول دائرہ (Circle) بنائیں',
        instructionEn: 'Trace around the dashed circle guide cleanly until both ends meet.',
        instructionUr: 'ڈیش والے گول دائرے کے ساتھ ملا کر مکمل گولائی بنائیں۔',
        guideOverlay: baseOverlay,
      };
    case 'triangle': {
      const inverted = facts.bottomWidthRatio < facts.topWidthRatio * 0.7;
      return {
        patternSymbol: '△',
        patternType: 'shape',
        shapeKind: 'triangle',
        labelEn: 'Triangle',
        labelUr: 'تکون',
        titleEn: 'Draw a Triangle Shape',
        titleUr: 'تکون (Triangle) کی شکل بنائیں',
        instructionEn: 'Trace the three connected sides along the dashed triangle guide.',
        instructionUr: 'تکون کی تینوں لکیریں آپس میں ملا کر مکمل بنائیں۔',
        guideOverlay: { ...baseOverlay, rotation: inverted ? 180 : 0 },
      };
    }
    case 'teardrop':
      return {
        patternSymbol: 'Drop',
        patternType: 'shape',
        shapeKind: 'teardrop',
        labelEn: 'Teardrop / Leaf',
        labelUr: 'قطرہ / پتہ',
        titleEn: 'Draw a Teardrop / Leaf Shape',
        titleUr: 'قطرے یا پتے جیسی شکل بنائیں',
        instructionEn: 'Curve gently from the pointed tip around the rounded base.',
        instructionUr: 'نوک سے شروع کر کے گولائی میں پتے یا قطرے کی شکل بنائیں۔',
        guideOverlay: baseOverlay,
      };
    case 'crescent':
      return {
        patternSymbol: '☾',
        patternType: 'shape',
        shapeKind: 'crescent',
        labelEn: 'Crescent',
        labelUr: 'ہلال شکل',
        titleEn: 'Draw a Curved Crescent Shape',
        titleUr: 'ہلال چاند جیسی مڑی ہوئی شکل بنائیں',
        instructionEn: 'Sweep two matching curves that meet cleanly at both tips.',
        instructionUr: 'دو مڑی ہوئی لکیریں دونوں سروں پر ملا کر ہلال جیسی شکل بنائیں۔',
        guideOverlay: baseOverlay,
      };
    case 'diamond':
      return {
        patternSymbol: '◇',
        patternType: 'shape',
        shapeKind: 'diamond',
        labelEn: 'Diamond',
        labelUr: 'ہیرا شکل',
        titleEn: 'Draw a Diamond Shape',
        titleUr: 'ہیرے (Diamond) جیسی شکل بنائیں',
        instructionEn: 'Connect four gentle angled sides around the diamond guide.',
        instructionUr: 'چاروں کنارے ملا کر ہیرے جیسی شکل مکمل کریں۔',
        guideOverlay: baseOverlay,
      };
    case 'rectangle':
      return {
        patternSymbol: '▭',
        patternType: 'shape',
        shapeKind: 'rectangle',
        labelEn: 'Rectangle',
        labelUr: 'مستطیل',
        titleEn: 'Draw a Rectangle Block',
        titleUr: 'مستطیل (Rectangle) کی شکل بنائیں',
        instructionEn: 'Trace the steady sides along the rectangular guide box.',
        instructionUr: 'مستطیل گائیڈ کے مطابق سیدھی لکیریں ملائیں۔',
        guideOverlay: baseOverlay,
      };
    case 'arch':
      return {
        patternSymbol: '⌒',
        patternType: 'shape',
        shapeKind: 'arch',
        labelEn: 'Arch Curve',
        labelUr: 'کمان لکیر',
        titleEn: 'Draw a Smooth Arch Curve',
        titleUr: 'اوپر کمان (Arch) جیسی گول لکیر بنائیں',
        instructionEn: 'Arch smoothly up and over along the dashed curve.',
        instructionUr: 'ڈیش والی کمان کے ساتھ اوپر سے گول لکیر کھینچیں۔',
        guideOverlay: baseOverlay,
      };
    case 'wave':
      return {
        patternSymbol: '~',
        patternType: 'shape',
        shapeKind: 'wave',
        labelEn: 'Wave Line',
        labelUr: 'لہر دار لکیر',
        titleEn: 'Draw a Gentle Wave Line',
        titleUr: 'لہراتی ہوئی (~) لکیر بنائیں',
        instructionEn: 'Glide smoothly up and down like a gentle water wave.',
        instructionUr: 'پانی کی لہر کی طرح نرم لہراتی لکیر بنائیں۔',
        guideOverlay: baseOverlay,
      };
    case 'line':
      return {
        patternSymbol: facts.suggestedSymbol,
        patternType: 'shape',
        shapeKind: 'line',
        labelEn: 'Straight Line',
        labelUr: 'سیدھی لکیر',
        titleEn: 'Draw Connecting Straight Lines',
        titleUr: 'جوڑنے والی سیدھی لکیریں بنائیں',
        instructionEn: 'Pull the pencil steadily from one point to the next.',
        instructionUr: 'ایک سرے سے دوسرے سرے تک سیدھی لکیر کھینچیں۔',
        guideOverlay: baseOverlay,
      };
    case 'text':
    default: {
      const sym = facts.suggestedSymbol || String(stepNum);
      const isLetter = /^[A-Za-z]$/.test(sym);
      return {
        patternSymbol: sym,
        patternType: isLetter ? 'letter' : 'digit',
        shapeKind: 'text',
        labelEn: isLetter ? `Letter "${sym}"` : `Number "${sym}"`,
        labelUr: isLetter ? `حرف "${sym}"` : `نمبر "${sym}"`,
        titleEn: isLetter
          ? `Draw a Letter "${sym}" Curve`
          : `Draw a Number "${sym}" Shape`,
        titleUr: isLetter
          ? `انگریزی حرف "${sym}" جیسی لکیر بنائیں`
          : `نمبر "${sym}" کی شکل بنائیں`,
        instructionEn: `Follow the dashed "${sym}" guide carefully from start to finish.`,
        instructionUr: `ڈیش والی "${sym}" گائیڈ کے ساتھ آہستہ آہستہ بنائیں۔`,
        guideOverlay: baseOverlay,
      };
    }
  }
}

/**
 * Infers a matching geometric shapeKind from an existing step symbol/title
 * so built-in templates and AI steps automatically render crisp dashed geometric
 * guides (Oval, Circle, Triangle, Teardrop, Crescent, Arch, Wave, etc.) when appropriate.
 */
export function inferGuideShapeKind(
  symbol: string,
  patternType: PatternType,
  titleEn?: string
): GuideShapeKind {
  const sym = (symbol || '').trim();
  const title = (titleEn || '').toLowerCase();

  if (sym === '○' || sym.toLowerCase() === 'circle') return 'circle';
  if (sym === '⬭' || sym.toLowerCase() === 'oval') return 'oval';
  if (sym === '△' || sym === '▽' || sym === '^' || sym === '<' || sym === '>') return 'triangle';
  if (sym.toLowerCase() === 'drop' || sym === '💧') return 'teardrop';
  if (sym === '☾') return 'crescent';
  if (sym === '♡') return 'heart';
  if (sym === '◇') return 'diamond';
  if (sym === '▭') return 'rectangle';
  if (sym === '⌒') return 'arch';
  if (sym === '☆' || sym === '★') return 'star';
  if (sym === '~') return 'wave';
  if (sym === '/' || sym === '—') return 'line';

  // If patternType is 'shape' and title mentions a clear shape, use geometric guide
  if (patternType === 'shape') {
    if (title.includes('oval') || title.includes('egg')) return 'oval';
    if (title.includes('circle') || title.includes('round')) return 'circle';
    if (title.includes('triangle') || title.includes('beak') || title.includes('cone')) return 'triangle';
    if (title.includes('leaf') || title.includes('teardrop') || title.includes('drop') || title.includes('pear')) return 'teardrop';
    if (title.includes('crescent') || title.includes('moon')) return 'crescent';
    if (title.includes('heart')) return 'heart';
    if (title.includes('diamond')) return 'diamond';
    if (title.includes('rect') || title.includes('trunk') || title.includes('box')) return 'rectangle';
    if (title.includes('arch') || title.includes('dome') || title.includes('rainbow')) return 'arch';
    if (title.includes('wave') || title.includes('ripple')) return 'wave';
    if (title.includes('star')) return 'star';
  }

  return 'text';
}

/**
 * Enriches any step's guideOverlay with exact bounding-box ratios from its assigned
 * strokes so geometric guides (Oval, Circle, Triangle, Teardrop, etc.) hug the real artwork!
 */
export function refineStepsWithGeometry(
  viewBox: BoundingBox,
  strokes: VectorStroke[],
  steps: DrawingStep[]
): DrawingStep[] {
  const strokeMap = new Map(strokes.map((s) => [s.id, s]));

  return steps.map((step) => {
    const stepStrokes = step.strokeIds
      .map((id) => strokeMap.get(id))
      .filter((s): s is VectorStroke => Boolean(s));

    if (stepStrokes.length === 0) return step;

    const allPts = stepStrokes.flatMap((s) => s.points);
    const box = computeBox(allPts);
    const widthRatio = Math.min(0.88, Math.max(0.08, box.width / Math.max(1, viewBox.width)));
    const heightRatio = Math.min(0.88, Math.max(0.08, box.height / Math.max(1, viewBox.height)));
    const cx = Math.min(0.9, Math.max(0.1, (box.x + box.width / 2 - viewBox.x) / Math.max(1, viewBox.width)));
    const cy = Math.min(0.9, Math.max(0.1, (box.y + box.height / 2 - viewBox.y) / Math.max(1, viewBox.height)));

    const inferredKind =
      step.guideOverlay?.shapeKind ||
      inferGuideShapeKind(step.patternSymbol, step.patternType, step.titleEn);

    if (!step.guideOverlay && step.showGuide) {
      return {
        ...step,
        guideOverlay: {
          symbol: step.patternSymbol,
          shapeKind: inferredKind,
          x: cx,
          y: cy,
          scale: Math.min(0.55, Math.max(0.12, Math.max(widthRatio, heightRatio))),
          widthRatio,
          heightRatio,
        },
      };
    }

    if (step.guideOverlay) {
      return {
        ...step,
        guideOverlay: {
          ...step.guideOverlay,
          shapeKind: inferredKind,
          widthRatio: step.guideOverlay.widthRatio ?? widthRatio,
          heightRatio: step.guideOverlay.heightRatio ?? heightRatio,
        },
      };
    }

    return step;
  });
}
