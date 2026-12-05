import {
  ArchetypePathSpec,
  ArchetypeStepSpec,
  PaletteSpec,
  TemplateCategory,
  VectorArchetype,
} from '../data/archetypes/types';
import { GuideOverlay } from '../types/drawing';

export interface ComposedPathItem {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
  fillOpacity: number;
}

export interface ComposedTemplateResult {
  paths: ComposedPathItem[];
  steps: ArchetypeStepSpec[];
  variantTagEn: string;
  variantTagUr: string;
  extraSymbols: string[];
}

export type PointWarpFn = (x: number, y: number) => [number, number];

interface PostureMorphDef {
  key: string;
  tagEn: string;
  tagUr: string;
  /** Transforms normalized 0..400 coordinates continuously so shared edges stay 100% watertight */
  warp: PointWarpFn;
  /** Approximate guide rotation delta in degrees */
  guideRotDelta: number;
  /** Whether horizontally mirrored */
  mirrored: boolean;
}

/**
 * 8 distinct, continuous, watertight posture/proportion warps in 400x400 canvas space.
 * Because every coordinate in every path of a subject passes through the exact same smooth
 * C-infinity mapping, all touching seams and overlapping joints stay 100% locked together.
 */
export const POSTURE_MORPHS: PostureMorphDef[] = [
  {
    key: 'classic',
    tagEn: '',
    tagUr: '',
    warp: (x, y) => [x, y],
    guideRotDelta: 0,
    mirrored: false,
  },
  {
    key: 'slender',
    tagEn: 'Tall',
    tagUr: 'لمبا',
    warp: (x, y) => {
      const dx = x - 200;
      const dy = y - 205;
      return [200 + dx * 0.86, 200 + dy * 1.07];
    },
    guideRotDelta: 0,
    mirrored: false,
  },
  {
    key: 'plump',
    tagEn: 'Broad',
    tagUr: 'چوڑا',
    warp: (x, y) => {
      const dx = x - 200;
      const dy = y - 200;
      return [200 + dx * 1.09, 206 + dy * 0.89];
    },
    guideRotDelta: 0,
    mirrored: false,
  },
  {
    key: 'lean-forward',
    tagEn: 'Dynamic',
    tagUr: 'متحرک',
    warp: (x, y) => {
      const dx = x - 200;
      const dy = y - 210;
      // Gentle forward shear: upper body leans slightly right while base stays planted
      const nx = 200 + dx * 0.96 - dy * 0.13;
      const ny = 205 + dy * 0.96;
      return [nx, ny];
    },
    guideRotDelta: 7,
    mirrored: false,
  },
  {
    key: 'tilt-right',
    tagEn: 'Right Tilt',
    tagUr: 'دائیں جھکاؤ',
    warp: (x, y) => {
      const a = (10 * Math.PI) / 180;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const dx = (x - 200) * 0.94;
      const dy = (y - 205) * 0.94;
      return [200 + dx * c - dy * s, 205 + dx * s + dy * c];
    },
    guideRotDelta: 10,
    mirrored: false,
  },
  {
    key: 'tilt-left',
    tagEn: 'Left Tilt',
    tagUr: 'بائیں جھکاؤ',
    warp: (x, y) => {
      const a = (-10 * Math.PI) / 180;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const dx = (x - 200) * 0.94;
      const dy = (y - 205) * 0.94;
      return [200 + dx * c - dy * s, 205 + dx * s + dy * c];
    },
    guideRotDelta: -10,
    mirrored: false,
  },
  {
    key: 'graceful-sway',
    tagEn: 'Curved Sway',
    tagUr: 'لہراتا ہوا',
    warp: (x, y) => {
      const dx = x - 200;
      const dy = y - 200;
      const sway = Math.sin((dy / 160) * Math.PI) * 14;
      return [200 + dx * 0.94 + sway, 200 + dy * 0.96];
    },
    guideRotDelta: 4,
    mirrored: false,
  },
  {
    key: 'mirrored-pose',
    tagEn: 'Reverse Pose',
    tagUr: 'الٹا رخ',
    warp: (x, y) => {
      const mx = 400 - x;
      const dx = mx - 200;
      const dy = y - 205;
      // Mirror + subtle slender uplift so it's structurally distinct even on symmetric fruits/trees
      return [200 + dx * 0.92 - dy * 0.08, 202 + dy * 1.01];
    },
    guideRotDelta: -5,
    mirrored: true,
  },
];

export const MORPH_COUNT = POSTURE_MORPHS.length;

interface CompositionDef {
  key: string;
  tagEn: string;
  tagUr: string;
}

/**
 * 7 genuinely distinct multi-object & realistic habitat compositions per category:
 *  0: Solo Study
 *  1: Parent & Baby / Mini Companion (2 distinct scales in painter's order)
 *  2: Twin Pair Duo (2 balanced subjects facing each other)
 *  3: Grounded Habitat Stage (rich category-specific foreground/stage)
 *  4: Scenic Horizon & Sky (rich category-specific full backdrop)
 *  5: Botanical / Nature Frame Vignette (arch frame + hero + accent)
 *  6: Family / Harvest Trio (3 subjects arranged in back-to-front depth)
 */
export const COMPOSITION_LAYOUTS: CompositionDef[] = [
  { key: 'solo', tagEn: '', tagUr: '' },
  { key: 'parent-baby', tagEn: 'With Companion', tagUr: 'ساتھی کے ساتھ' },
  { key: 'twin-pair', tagEn: 'Twin Pair', tagUr: 'جوڑی' },
  { key: 'habitat-stage', tagEn: 'Habitat Scene', tagUr: 'قدرتی ماحول' },
  { key: 'scenic-horizon', tagEn: 'Scenic View', tagUr: 'منظر نامہ' },
  { key: 'framed-vignette', tagEn: 'Nature Frame', tagUr: 'قدرتی فریم' },
  { key: 'trio-cluster', tagEn: 'Trio Scene', tagUr: 'تین کا گروپ' },
];

export const COMPOSITION_COUNT = COMPOSITION_LAYOUTS.length;

function fmt(n: number): string {
  const r = Math.round(n * 10) / 10;
  return Object.is(r, -0) ? '0' : String(r);
}

/**
 * Converts an SVG elliptical arc (x1,y1 -> x2,y2) into 1..4 exact cubic Bezier segments
 * so that non-affine warps (shear, tilt, stretch, S-sway) deform circular eyes/curves
 * seamlessly with zero gaps or angle artifacts.
 */
function arcToCubicSegments(
  x1: number,
  y1: number,
  rxIn: number,
  ryIn: number,
  phiDeg: number,
  largeArcFlag: number,
  sweepFlag: number,
  x2: number,
  y2: number
): Array<[number, number, number, number, number, number]> {
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (rx < 1e-6 || ry < 1e-6 || (Math.abs(x1 - x2) < 1e-6 && Math.abs(y1 - y2) < 1e-6)) {
    return [[x1, y1, x2, y2, x2, y2]];
  }

  const phi = (phiDeg * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);

  const dx2 = (x1 - x2) / 2;
  const dy2 = (y1 - y2) / 2;
  const x1p = cosPhi * dx2 + sinPhi * dy2;
  const y1p = -sinPhi * dx2 + cosPhi * dy2;

  const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lambda > 1) {
    const s = Math.sqrt(lambda);
    rx *= s;
    ry *= s;
  }

  const rxSq = rx * rx;
  const rySq = ry * ry;
  const x1pSq = x1p * x1p;
  const y1pSq = y1p * y1p;

  const num = Math.max(0, rxSq * rySq - rxSq * y1pSq - rySq * x1pSq);
  const den = rxSq * y1pSq + rySq * x1pSq;
  const coef = (largeArcFlag === sweepFlag ? -1 : 1) * Math.sqrt(den > 1e-12 ? num / den : 0);

  const cxp = coef * ((rx * y1p) / ry);
  const cyp = coef * (-(ry * x1p) / rx);

  const cx = cosPhi * cxp - sinPhi * cyp + (x1 + x2) / 2;
  const cy = sinPhi * cxp + cosPhi * cyp + (y1 + y2) / 2;

  const vecAngle = (ux: number, uy: number, vx: number, vy: number): number => {
    const dot = ux * vx + uy * vy;
    const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    const ratio = len > 1e-12 ? Math.max(-1, Math.min(1, dot / len)) : 1;
    const sign = ux * vy - uy * vx < 0 ? -1 : 1;
    return sign * Math.acos(ratio);
  };

  const ux = (x1p - cxp) / rx;
  const uy = (y1p - cyp) / ry;
  const vx = (-x1p - cxp) / rx;
  const vy = (-y1p - cyp) / ry;

  const theta1 = vecAngle(1, 0, ux, uy);
  let dTheta = vecAngle(ux, uy, vx, vy);
  if (!sweepFlag && dTheta > 0) dTheta -= 2 * Math.PI;
  if (sweepFlag && dTheta < 0) dTheta += 2 * Math.PI;

  const segCount = Math.max(1, Math.ceil(Math.abs(dTheta) / (Math.PI / 2)));
  const delta = dTheta / segCount;
  const alpha = (4 / 3) * Math.tan(delta / 4);

  const mapEll = (t: number): [number, number] => {
    const ct = Math.cos(t);
    const st = Math.sin(t);
    return [
      cx + cosPhi * rx * ct - sinPhi * ry * st,
      cy + sinPhi * rx * ct + cosPhi * ry * st,
    ];
  };

  const mapDeriv = (t: number): [number, number] => {
    const ct = Math.cos(t);
    const st = Math.sin(t);
    return [
      -cosPhi * rx * st - sinPhi * ry * ct,
      -sinPhi * rx * st + cosPhi * ry * ct,
    ];
  };

  const out: Array<[number, number, number, number, number, number]> = [];
  for (let i = 0; i < segCount; i++) {
    const t1 = theta1 + i * delta;
    const t2 = t1 + delta;
    const [p1x, p1y] = mapEll(t1);
    const [p2x, p2y] = mapEll(t2);
    const [d1x, d1y] = mapDeriv(t1);
    const [d2x, d2y] = mapDeriv(t2);
    out.push([
      p1x + alpha * d1x,
      p1y + alpha * d1y,
      p2x - alpha * d2x,
      p2y - alpha * d2y,
      p2x,
      p2y,
    ]);
  }
  return out;
}

const TOKEN_RE = /[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g;

/**
 * Parses any SVG path string (M/m, L/l, H/h, V/v, C/c, S/s, Q/q, T/t, A/a, Z/z),
 * converts arcs to exact cubic Beziers, warps every anchor and control point through `warpFn`,
 * and returns a clean, watertight absolute SVG path string.
 */
export function warpSvgPathD(d: string, warpFn: PointWarpFn): string {
  const tokens = d.match(TOKEN_RE);
  if (!tokens || tokens.length === 0) return d;

  const out: string[] = [];
  let i = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let lastCubicCtrlX = 0;
  let lastCubicCtrlY = 0;
  let lastQuadCtrlX = 0;
  let lastQuadCtrlY = 0;
  let prevCmd = '';

  const isCmd = (tok: string) => /^[a-zA-Z]$/.test(tok);
  const nextNum = (): number => {
    const val = parseFloat(tokens[i++]);
    return Number.isFinite(val) ? val : 0;
  };

  while (i < tokens.length) {
    if (isCmd(tokens[i])) {
      cmd = tokens[i++];
    } else if (!cmd) {
      break;
    }

    const rel = cmd === cmd.toLowerCase();
    const C = cmd.toUpperCase();

    if (C === 'Z') {
      out.push('Z');
      cx = startX;
      cy = startY;
      prevCmd = 'Z';
      cmd = '';
      continue;
    }

    if (C === 'M') {
      const nx = nextNum() + (rel ? cx : 0);
      const ny = nextNum() + (rel ? cy : 0);
      const [wx, wy] = warpFn(nx, ny);
      out.push(`M ${fmt(wx)} ${fmt(wy)}`);
      cx = nx;
      cy = ny;
      startX = nx;
      startY = ny;
      prevCmd = 'M';
      // Subsequent coordinate pairs after M are implicit L/l
      cmd = rel ? 'l' : 'L';
      continue;
    }

    if (C === 'L') {
      const nx = nextNum() + (rel ? cx : 0);
      const ny = nextNum() + (rel ? cy : 0);
      const [wx, wy] = warpFn(nx, ny);
      out.push(`L ${fmt(wx)} ${fmt(wy)}`);
      cx = nx;
      cy = ny;
      prevCmd = 'L';
      continue;
    }

    if (C === 'H') {
      const nx = nextNum() + (rel ? cx : 0);
      const [wx, wy] = warpFn(nx, cy);
      out.push(`L ${fmt(wx)} ${fmt(wy)}`);
      cx = nx;
      prevCmd = 'L';
      continue;
    }

    if (C === 'V') {
      const ny = nextNum() + (rel ? cy : 0);
      const [wx, wy] = warpFn(cx, ny);
      out.push(`L ${fmt(wx)} ${fmt(wy)}`);
      cy = ny;
      prevCmd = 'L';
      continue;
    }

    if (C === 'C') {
      const x1 = nextNum() + (rel ? cx : 0);
      const y1 = nextNum() + (rel ? cy : 0);
      const x2 = nextNum() + (rel ? cx : 0);
      const y2 = nextNum() + (rel ? cy : 0);
      const x = nextNum() + (rel ? cx : 0);
      const y = nextNum() + (rel ? cy : 0);
      const [wx1, wy1] = warpFn(x1, y1);
      const [wx2, wy2] = warpFn(x2, y2);
      const [wx, wy] = warpFn(x, y);
      out.push(`C ${fmt(wx1)} ${fmt(wy1)}, ${fmt(wx2)} ${fmt(wy2)}, ${fmt(wx)} ${fmt(wy)}`);
      lastCubicCtrlX = x2;
      lastCubicCtrlY = y2;
      cx = x;
      cy = y;
      prevCmd = 'C';
      continue;
    }

    if (C === 'S') {
      const x1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cx - lastCubicCtrlX : cx;
      const y1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cy - lastCubicCtrlY : cy;
      const x2 = nextNum() + (rel ? cx : 0);
      const y2 = nextNum() + (rel ? cy : 0);
      const x = nextNum() + (rel ? cx : 0);
      const y = nextNum() + (rel ? cy : 0);
      const [wx1, wy1] = warpFn(x1, y1);
      const [wx2, wy2] = warpFn(x2, y2);
      const [wx, wy] = warpFn(x, y);
      out.push(`C ${fmt(wx1)} ${fmt(wy1)}, ${fmt(wx2)} ${fmt(wy2)}, ${fmt(wx)} ${fmt(wy)}`);
      lastCubicCtrlX = x2;
      lastCubicCtrlY = y2;
      cx = x;
      cy = y;
      prevCmd = 'S';
      continue;
    }

    if (C === 'Q') {
      const x1 = nextNum() + (rel ? cx : 0);
      const y1 = nextNum() + (rel ? cy : 0);
      const x = nextNum() + (rel ? cx : 0);
      const y = nextNum() + (rel ? cy : 0);
      const [wx1, wy1] = warpFn(x1, y1);
      const [wx, wy] = warpFn(x, y);
      out.push(`Q ${fmt(wx1)} ${fmt(wy1)}, ${fmt(wx)} ${fmt(wy)}`);
      lastQuadCtrlX = x1;
      lastQuadCtrlY = y1;
      cx = x;
      cy = y;
      prevCmd = 'Q';
      continue;
    }

    if (C === 'T') {
      const x1 = prevCmd === 'Q' || prevCmd === 'T' ? 2 * cx - lastQuadCtrlX : cx;
      const y1 = prevCmd === 'Q' || prevCmd === 'T' ? 2 * cy - lastQuadCtrlY : cy;
      const x = nextNum() + (rel ? cx : 0);
      const y = nextNum() + (rel ? cy : 0);
      const [wx1, wy1] = warpFn(x1, y1);
      const [wx, wy] = warpFn(x, y);
      out.push(`Q ${fmt(wx1)} ${fmt(wy1)}, ${fmt(wx)} ${fmt(wy)}`);
      lastQuadCtrlX = x1;
      lastQuadCtrlY = y1;
      cx = x;
      cy = y;
      prevCmd = 'T';
      continue;
    }

    if (C === 'A') {
      const rx = nextNum();
      const ry = nextNum();
      const rot = nextNum();
      const largeArc = nextNum();
      const sweep = nextNum();
      const x = nextNum() + (rel ? cx : 0);
      const y = nextNum() + (rel ? cy : 0);
      const cubics = arcToCubicSegments(cx, cy, rx, ry, rot, largeArc, sweep, x, y);
      for (const [c1x, c1y, c2x, c2y, ex, ey] of cubics) {
        const [wx1, wy1] = warpFn(c1x, c1y);
        const [wx2, wy2] = warpFn(c2x, c2y);
        const [wex, wey] = warpFn(ex, ey);
        out.push(`C ${fmt(wx1)} ${fmt(wy1)}, ${fmt(wx2)} ${fmt(wy2)}, ${fmt(wex)} ${fmt(wey)}`);
      }
      cx = x;
      cy = y;
      prevCmd = 'A';
      continue;
    }

    // Unknown command fallback
    break;
  }

  return out.join(' ');
}

function resolveFillColor(role: ArchetypePathSpec['fillRole'], palette: PaletteSpec): string {
  switch (role) {
    case 'primary':
      return palette.primary;
    case 'secondary':
      return palette.secondary;
    case 'accent':
      return palette.accent;
    case 'leaf':
      return palette.leaf;
    case 'white':
      return '#FFFFFF';
    case 'ink':
      return '#1E293B';
    case 'fire-outer':
      return '#EA580C';
    case 'fire-mid':
      return '#FACC15';
    case 'fire-core':
      return '#FEF9C3';
    case 'mouth':
      return '#7F1D1D';
    case 'tongue':
      return '#E11D48';
    case 'bone':
      return '#F5F0E1';
    case 'none':
    default:
      return 'none';
  }
}

/** Composes warpB(warpA(x, y)) */
function composeWarps(warpA: PointWarpFn, warpB: PointWarpFn): PointWarpFn {
  return (x, y) => {
    const [ax, ay] = warpA(x, y);
    return warpB(ax, ay);
  };
}

/** Creates an affine placement transform: scales around (200, 200), optionally mirrors, and places at (cx, cy). */
function placeTransform(
  cx: number,
  cy: number,
  scaleX: number,
  scaleY: number = scaleX,
  mirrorX = false
): PointWarpFn {
  return (x, y) => {
    const dx = (mirrorX ? 200 - x : x - 200) * scaleX;
    const dy = (y - 200) * scaleY;
    return [cx + dx, cy + dy];
  };
}

function warpArchetypePaths(
  archPaths: ArchetypePathSpec[],
  palette: PaletteSpec,
  warpFn: PointWarpFn,
  idPrefix: string,
  strokeScale = 1
): ComposedPathItem[] {
  return archPaths.map((spec) => ({
    id: idPrefix ? `${idPrefix}${spec.id}` : spec.id,
    d: warpSvgPathD(spec.d, warpFn),
    stroke: spec.stroke ?? '#1E293B',
    strokeWidth: Math.max(2.4, Math.round((spec.strokeWidth ?? 5.5) * strokeScale * 10) / 10),
    fill: resolveFillColor(spec.fillRole, palette),
    fillOpacity: spec.fillOpacity ?? 1,
  }));
}

function transformAnchorAndGuide(
  st: ArchetypeStepSpec,
  warpFn: PointWarpFn,
  scaleApprox: number,
  rotDelta: number,
  mirrored: boolean
): { anchorX: number; anchorY: number; guideOverlay?: GuideOverlay } {
  const [ax, ay] = warpFn(st.anchorX * 400, st.anchorY * 400);
  const clamp01 = (v: number) => Math.max(0.06, Math.min(0.94, v));

  let guideOverlay: GuideOverlay | undefined;
  if (st.guideOverlay) {
    const [gx, gy] = warpFn(st.guideOverlay.x * 400, st.guideOverlay.y * 400);
    const baseRot = st.guideOverlay.rotation ?? 0;
    const finalRot = mirrored ? -baseRot + rotDelta : baseRot + rotDelta;
    guideOverlay = {
      ...st.guideOverlay,
      x: clamp01(gx / 400),
      y: clamp01(gy / 400),
      scale: Math.max(0.08, st.guideOverlay.scale * scaleApprox),
      flipX: mirrored ? !st.guideOverlay.flipX : st.guideOverlay.flipX,
      rotation: finalRot !== 0 ? finalRot : undefined,
    };
  }

  return {
    anchorX: clamp01(ax / 400),
    anchorY: clamp01(ay / 400),
    guideOverlay,
  };
}

interface HabitatBundle {
  bgPaths: ComposedPathItem[];
  fgPaths: ComposedPathItem[];
  step: ArchetypeStepSpec;
  symbol: string;
}

/**
 * Category-specific realistic habitat stages (drawn in strict back-to-front painter's z-order:
 * bgPaths go BEFORE the hero, fgPaths go AFTER the hero so overlapping occlusion looks natural).
 */
function buildHabitatStage(category: TemplateCategory, palette: PaletteSpec): HabitatBundle {
  if (category === 'fruits') {
    // Realistic wooden orchard serving bowl behind & front rim overlapping fruit base
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-bowl-in',
        d: 'M 56 286 C 122 264, 278 264, 344 286 C 324 342, 266 364, 200 364 C 134 364, 76 342, 56 286 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.5,
        fill: '#C89B6E',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-bowl-body',
        d: 'M 56 286 C 122 308, 278 308, 344 286 C 330 344, 276 372, 200 372 C 124 372, 70 344, 56 286 Z',
        stroke: '#5C3A21',
        strokeWidth: 5,
        fill: '#9C6644',
        fillOpacity: 1,
      },
      {
        id: 'fg-bowl-foot',
        d: 'M 142 368 C 162 378, 238 378, 258 368 L 248 384 L 152 384 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.5,
        fill: '#7F4F24',
        fillOpacity: 1,
      },
      {
        id: 'fg-bowl-grain',
        d: 'M 98 326 C 148 340, 252 340, 302 326',
        stroke: '#5C3A21',
        strokeWidth: 3.2,
        fill: 'none',
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: 'U',
      step: {
        patternSymbol: 'U',
        patternType: 'letter',
        titleEn: 'Place in a "U" Wooden Fruit Bowl',
        titleUr: 'نیچے لکڑی کا "U" پھلوں کا پیالہ بنائیں',
        instructionEn: 'Draw a curved wooden orchard bowl cradling the fruit cleanly at the base.',
        instructionUr: 'پھل کے نیچے خوبصورت لکڑی کا پیالہ بنائیں۔',
        pathIds: ['bg-bowl-in', 'fg-bowl-body', 'fg-bowl-foot', 'fg-bowl-grain'],
        anchorX: 0.5,
        anchorY: 0.84,
        showGuide: true,
        guideOverlay: { symbol: 'U', x: 0.5, y: 0.82, scale: 0.24 },
        durationSec: 2.2,
      },
    };
  }

  if (category === 'vegetables') {
    // Rich garden soil ridge & farm wooden rail behind + sprouting leaves at front
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-fence',
        d: 'M 38 258 L 362 258 M 38 294 L 362 294 M 74 234 L 74 328 M 326 234 L 326 328',
        stroke: '#78350F',
        strokeWidth: 4.5,
        fill: 'none',
        fillOpacity: 1,
      },
      {
        id: 'bg-soil',
        d: 'M 28 334 C 110 304, 290 304, 372 334 L 372 384 L 28 384 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.8,
        fill: '#A98467',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-soil-clod1',
        d: 'M 64 358 C 98 344, 146 346, 178 360',
        stroke: '#5C3A21',
        strokeWidth: 3.5,
        fill: 'none',
        fillOpacity: 1,
      },
      {
        id: 'fg-sprout',
        d: 'M 304 352 C 296 326, 312 316, 322 332 C 330 318, 346 324, 336 352',
        stroke: '#166534',
        strokeWidth: 3.8,
        fill: palette.leaf,
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: 'M',
      step: {
        patternSymbol: 'M',
        patternType: 'letter',
        titleEn: 'Add Farm Soil Ridge & Sprouts',
        titleUr: 'نیچے کھیت کی مٹی اور چھوٹے پودے بنائیں',
        instructionEn: 'Ground the vegetable in a warm garden soil bed with rustic farm rails.',
        instructionUr: 'سبزی کے نیچے کھیت کی مٹی اور لکڑی کی باڑ بنائیں۔',
        pathIds: ['bg-fence', 'bg-soil', 'fg-soil-clod1', 'fg-sprout'],
        anchorX: 0.5,
        anchorY: 0.86,
        showGuide: false,
        durationSec: 2.2,
      },
    };
  }

  if (category === 'fishes') {
    // Ocean coral reef arch + swaying sea kelp fronds
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-seabed',
        d: 'M 26 340 C 112 314, 288 318, 374 342 L 374 384 L 26 384 Z',
        stroke: '#92400E',
        strokeWidth: 4.5,
        fill: '#FDE68A',
        fillOpacity: 1,
      },
      {
        id: 'bg-kelp1',
        d: 'M 64 344 C 48 296, 84 256, 66 206 C 56 184, 72 174, 82 198 C 96 246, 68 292, 82 344 Z',
        stroke: '#065F46',
        strokeWidth: 4,
        fill: '#10B981',
        fillOpacity: 1,
      },
      {
        id: 'bg-coral',
        d: 'M 304 344 C 296 306, 278 282, 290 264 C 302 254, 314 274, 316 292 C 324 266, 344 258, 350 278 C 354 294, 336 312, 338 344 Z',
        stroke: '#9F1239',
        strokeWidth: 4,
        fill: '#FB7185',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-pebbles',
        d: 'M 142 356 A 18 10 0 1 0 178 356 A 18 10 0 1 0 142 356 Z',
        stroke: '#475569',
        strokeWidth: 3.6,
        fill: '#94A3B8',
        fillOpacity: 1,
      },
      {
        id: 'fg-bubble1',
        d: 'M 320 96 A 12 12 0 1 0 344 96 A 12 12 0 1 0 320 96 Z',
        stroke: '#0284C7',
        strokeWidth: 3.5,
        fill: '#E0F2FE',
        fillOpacity: 1,
      },
      {
        id: 'fg-bubble2',
        d: 'M 340 62 A 7 7 0 1 0 354 62 A 7 7 0 1 0 340 62 Z',
        stroke: '#0284C7',
        strokeWidth: 3.2,
        fill: '#E0F2FE',
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: 'S',
      step: {
        patternSymbol: 'S',
        patternType: 'letter',
        titleEn: 'Add Ocean Coral Reef & Kelp',
        titleUr: 'سمندری مرجان اور گھاس بنائیں',
        instructionEn: 'Frame the sea floor with sandy dunes, swaying S-curve kelp, and coral.',
        instructionUr: 'نیچے سمندری ریت، لہر دار پودے اور مرجان کی چٹانیں بنائیں۔',
        pathIds: ['bg-seabed', 'bg-kelp1', 'bg-coral', 'fg-pebbles', 'fg-bubble1', 'fg-bubble2'],
        anchorX: 0.2,
        anchorY: 0.72,
        showGuide: true,
        guideOverlay: { symbol: 'S', x: 0.18, y: 0.68, scale: 0.18 },
        durationSec: 2.3,
      },
    };
  }

  if (category === 'trees') {
    // Rolling park hill + winding stone garden pathway
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-hill-far',
        d: 'M 24 316 C 110 264, 240 272, 376 312 L 376 382 L 24 382 Z',
        stroke: '#166534',
        strokeWidth: 4.5,
        fill: '#86EFAC',
        fillOpacity: 1,
      },
      {
        id: 'bg-hill-near',
        d: 'M 24 342 C 130 310, 270 314, 376 344 L 376 384 L 24 384 Z',
        stroke: '#166534',
        strokeWidth: 4.5,
        fill: '#4ADE80',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-path',
        d: 'M 178 336 C 192 352, 168 368, 148 384 L 246 384 C 232 366, 214 352, 220 336 Z',
        stroke: '#78350F',
        strokeWidth: 3.8,
        fill: '#E7E5E4',
        fillOpacity: 1,
      },
      {
        id: 'fg-bush-l',
        d: 'M 54 356 C 46 334, 72 322, 86 334 C 98 322, 122 336, 114 356 Z',
        stroke: '#14532D',
        strokeWidth: 3.8,
        fill: palette.leaf,
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: 'S',
      step: {
        patternSymbol: 'S',
        patternType: 'letter',
        titleEn: 'Draw Park Hills & Stone Path',
        titleUr: 'باغ کی پہاڑیاں اور پتھر کا راستہ بنائیں',
        instructionEn: 'Ground the tree on layered green meadow hills with a curving garden trail.',
        instructionUr: 'درخت کے نیچے ہری پہاڑیاں اور خوبصورت راستہ بنائیں۔',
        pathIds: ['bg-hill-far', 'bg-hill-near', 'fg-path', 'fg-bush-l'],
        anchorX: 0.5,
        anchorY: 0.86,
        showGuide: false,
        durationSec: 2.2,
      },
    };
  }

  // Animals: Lush layered meadow hills + grass tufts + wildflowers
  const bgPaths: ComposedPathItem[] = [
    {
      id: 'bg-meadow-back',
      d: 'M 26 322 C 120 278, 280 282, 374 322 L 374 382 L 26 382 Z',
      stroke: '#166534',
      strokeWidth: 4.5,
      fill: '#86EFAC',
      fillOpacity: 1,
    },
    {
      id: 'bg-meadow-front',
      d: 'M 26 346 C 140 322, 260 322, 374 346 L 374 384 L 26 384 Z',
      stroke: '#15803D',
      strokeWidth: 4.5,
      fill: '#4ADE80',
      fillOpacity: 1,
    },
  ];
  const fgPaths: ComposedPathItem[] = [
    {
      id: 'fg-grass-l',
      d: 'M 54 362 L 64 330 L 76 354 L 88 326 L 98 362',
      stroke: '#14532D',
      strokeWidth: 3.8,
      fill: 'none',
      fillOpacity: 1,
    },
    {
      id: 'fg-flower-r',
      d: 'M 326 364 L 326 334',
      stroke: '#14532D',
      strokeWidth: 3.6,
      fill: 'none',
      fillOpacity: 1,
    },
    {
      id: 'fg-bloom-r',
      d: 'M 315 326 A 11 11 0 1 0 337 326 A 11 11 0 1 0 315 326 Z',
      stroke: '#B45309',
      strokeWidth: 3.4,
      fill: '#FACC15',
      fillOpacity: 1,
    },
  ];
  return {
    bgPaths,
    fgPaths,
    symbol: 'W',
    step: {
      patternSymbol: 'W',
      patternType: 'letter',
      titleEn: 'Add "W" Meadow Grass & Flowers',
      titleUr: 'نیچے قدرتی "W" گھاس اور پھول بنائیں',
      instructionEn: 'Ground the animal on a rolling green meadow with W-shaped grass blades.',
      instructionUr: 'جانور کے نیچے سرسبز گھاس کا میدان اور جنگلی پھول بنائیں۔',
      pathIds: ['bg-meadow-back', 'bg-meadow-front', 'fg-grass-l', 'fg-flower-r', 'fg-bloom-r'],
      anchorX: 0.2,
      anchorY: 0.86,
      showGuide: true,
      guideOverlay: { symbol: 'W', x: 0.2, y: 0.86, scale: 0.14 },
      durationSec: 2.2,
    },
  };
}

/**
 * Scenic Horizon & Sky backdrop (Composition 4): category-authentic full scene behind the subject.
 */
function buildScenicHorizon(category: TemplateCategory, palette: PaletteSpec): HabitatBundle {
  if (category === 'fruits') {
    // Leafy orchard branch arching across top + sunny sky disc
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-sun-orch',
        d: 'M 42 74 A 24 24 0 1 0 90 74 A 24 24 0 1 0 42 74 Z',
        stroke: '#D97706',
        strokeWidth: 4,
        fill: '#FDE047',
        fillOpacity: 1,
      },
      {
        id: 'bg-bough',
        d: 'M 28 118 C 122 86, 266 72, 372 96 L 372 114 C 266 94, 126 106, 28 136 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.5,
        fill: '#8D5524',
        fillOpacity: 1,
      },
      {
        id: 'bg-bough-l1',
        d: 'M 294 84 C 318 46, 360 48, 358 84 C 338 92, 312 92, 294 84 Z',
        stroke: '#14532D',
        strokeWidth: 4,
        fill: palette.leaf,
        fillOpacity: 1,
      },
      {
        id: 'bg-bough-l2',
        d: 'M 94 114 C 66 134, 62 164, 96 164 C 114 150, 114 128, 94 114 Z',
        stroke: '#14532D',
        strokeWidth: 4,
        fill: palette.leaf,
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths: [],
      symbol: 'C',
      step: {
        patternSymbol: 'C',
        patternType: 'letter',
        titleEn: 'Add Orchard Branch & Morning Sun',
        titleUr: 'باغ کی شاخ اور صبح کا سورج بنائیں',
        instructionEn: 'Draw a sunlit orchard tree bough with fresh leaves arching above the fruit.',
        instructionUr: 'پھل کے پیچھے باغ کی ٹہنی، پتے اور سورج بنائیں۔',
        pathIds: ['bg-sun-orch', 'bg-bough', 'bg-bough-l1', 'bg-bough-l2'],
        anchorX: 0.5,
        anchorY: 0.24,
        showGuide: false,
        durationSec: 2.2,
      },
    };
  }

  if (category === 'vegetables') {
    // Rustic wooden kitchen chopping board behind + herb sprig
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-board',
        d: 'M 42 264 L 318 264 C 332 264, 340 274, 340 288 L 340 356 C 340 368, 330 376, 316 376 L 46 376 C 32 376, 26 366, 26 354 L 26 286 C 26 272, 32 264, 42 264 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.8,
        fill: '#DEB887',
        fillOpacity: 1,
      },
      {
        id: 'bg-board-handle',
        d: 'M 338 302 L 370 302 C 378 302, 382 310, 382 320 C 382 330, 378 338, 370 338 L 338 338 Z',
        stroke: '#5C3A21',
        strokeWidth: 4.5,
        fill: '#C89B6E',
        fillOpacity: 1,
      },
      {
        id: 'bg-board-hole',
        d: 'M 354 320 A 6 6 0 1 0 366 320 A 6 6 0 1 0 354 320 Z',
        stroke: '#5C3A21',
        strokeWidth: 3,
        fill: '#FCFBF7',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-herb',
        d: 'M 48 352 C 74 342, 92 332, 114 316 M 66 344 C 58 326, 76 320, 82 336 M 88 334 C 98 348, 114 340, 104 324',
        stroke: '#15803D',
        strokeWidth: 3.6,
        fill: 'none',
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: '0',
      step: {
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Add Wooden Kitchen Board & Herbs',
        titleUr: 'لکڑی کا کچن بورڈ اور پودینہ بنائیں',
        instructionEn: 'Stage the fresh harvest on a wooden chef board with a garden herb sprig.',
        instructionUr: 'سبزی کے نیچے لکڑی کا بورڈ اور ہری پتی بنائیں۔',
        pathIds: ['bg-board', 'bg-board-handle', 'bg-board-hole', 'fg-herb'],
        anchorX: 0.5,
        anchorY: 0.82,
        showGuide: false,
        durationSec: 2.2,
      },
    };
  }

  if (category === 'fishes') {
    // Deep ocean waves + rising bubble trail + seabed starfish
    const bgPaths: ComposedPathItem[] = [
      {
        id: 'bg-wave-top',
        d: 'M 24 66 C 72 44, 122 86, 174 64 C 226 42, 276 86, 326 64 C 348 54, 364 58, 376 66',
        stroke: '#0284C7',
        strokeWidth: 4.5,
        fill: 'none',
        fillOpacity: 1,
      },
      {
        id: 'bg-sand-wave',
        d: 'M 24 344 C 132 320, 268 322, 376 346 L 376 384 L 24 384 Z',
        stroke: '#B45309',
        strokeWidth: 4.2,
        fill: '#FEF3C7',
        fillOpacity: 1,
      },
      {
        id: 'bg-starfish',
        d: 'M 314 338 L 322 354 L 340 356 L 326 366 L 330 380 L 314 372 L 298 380 L 302 366 L 288 356 L 306 354 Z',
        stroke: '#C2410C',
        strokeWidth: 3.5,
        fill: '#FB923C',
        fillOpacity: 1,
      },
    ];
    const fgPaths: ComposedPathItem[] = [
      {
        id: 'fg-b1',
        d: 'M 52 126 A 12 12 0 1 0 76 126 A 12 12 0 1 0 52 126 Z',
        stroke: '#0284C7',
        strokeWidth: 3.5,
        fill: '#E0F2FE',
        fillOpacity: 1,
      },
      {
        id: 'fg-b2',
        d: 'M 74 92 A 8 8 0 1 0 90 92 A 8 8 0 1 0 74 92 Z',
        stroke: '#0284C7',
        strokeWidth: 3.2,
        fill: '#E0F2FE',
        fillOpacity: 1,
      },
    ];
    return {
      bgPaths,
      fgPaths,
      symbol: '~',
      step: {
        patternSymbol: '~',
        patternType: 'shape',
        titleEn: 'Add Ocean Waves & Starfish',
        titleUr: 'سمندر کی لہریں اور سٹار فش بنائیں',
        instructionEn: 'Draw rolling surface waves above and a sandy ocean floor with a starfish.',
        instructionUr: 'اوپر سمندری لہریں اور نیچے ریت پر سٹار فش بنائیں۔',
        pathIds: ['bg-wave-top', 'bg-sand-wave', 'bg-starfish', 'fg-b1', 'fg-b2'],
        anchorX: 0.5,
        anchorY: 0.16,
        showGuide: true,
        guideOverlay: { symbol: '~', x: 0.5, y: 0.16, scale: 0.18 },
        durationSec: 2.2,
      },
    };
  }

  // Animals & Trees: Distant mountain ridge + morning sun + soft cloud
  const bgPaths: ComposedPathItem[] = [
    {
      id: 'bg-sun-sky',
      d: 'M 42 74 A 24 24 0 1 0 90 74 A 24 24 0 1 0 42 74 Z',
      stroke: '#D97706',
      strokeWidth: 4,
      fill: '#FDE047',
      fillOpacity: 1,
    },
    {
      id: 'bg-cloud-sky',
      d: 'M 258 84 C 248 68, 268 50, 286 58 C 298 38, 334 42, 336 62 C 356 64, 356 88, 334 88 L 268 88 C 260 88, 256 86, 258 84 Z',
      stroke: '#64748B',
      strokeWidth: 4,
      fill: '#FFFFFF',
      fillOpacity: 1,
    },
    {
      id: 'bg-mtn-1',
      d: 'M 24 334 L 122 224 L 222 334 Z',
      stroke: '#475569',
      strokeWidth: 4.2,
      fill: '#CBD5E1',
      fillOpacity: 1,
    },
    {
      id: 'bg-mtn-2',
      d: 'M 176 334 L 282 214 L 376 334 Z',
      stroke: '#475569',
      strokeWidth: 4.2,
      fill: '#94A3B8',
      fillOpacity: 1,
    },
    {
      id: 'bg-ground-line',
      d: 'M 24 334 L 376 334 L 376 382 L 24 382 Z',
      stroke: '#166534',
      strokeWidth: 4.2,
      fill: '#86EFAC',
      fillOpacity: 1,
    },
  ];
  return {
    bgPaths,
    fgPaths: [],
    symbol: '^',
    step: {
      patternSymbol: '^',
      patternType: 'shape',
      titleEn: 'Sketch "^" Mountain Horizon & Sky',
      titleUr: 'پیچھے "^" پہاڑ، سورج اور بادل بنائیں',
      instructionEn: 'Draw triangular mountain peaks, bright morning sun, and soft clouds behind.',
      instructionUr: 'پس منظر میں پہاڑوں کی چوٹیاں، سورج اور نرم بادل بنائیں۔',
      pathIds: ['bg-sun-sky', 'bg-cloud-sky', 'bg-mtn-1', 'bg-mtn-2', 'bg-ground-line'],
      anchorX: 0.7,
      anchorY: 0.62,
      showGuide: true,
      guideOverlay: { symbol: '^', x: 0.7, y: 0.68, scale: 0.22 },
      durationSec: 2.3,
    },
  };
}

/**
 * Framed Nature Vignette (Composition 5): Elegant botanical/nature arch frame behind hero
 * with a clean contrasting accent ribbon at the base.
 */
function buildFramedVignette(category: TemplateCategory, palette: PaletteSpec): HabitatBundle {
  const frameFill =
    category === 'fishes'
      ? '#E0F2FE'
      : category === 'fruits'
        ? '#FEF9C3'
        : category === 'vegetables'
          ? '#ECFCCB'
          : '#F0FDF4';
  const frameStroke =
    category === 'fishes' ? '#0369A1' : category === 'fruits' ? '#B45309' : '#15803D';

  const bgPaths: ComposedPathItem[] = [
    {
      id: 'bg-arch-frame',
      d: 'M 48 358 L 48 188 C 48 92, 114 34, 200 34 C 286 34, 352 92, 352 188 L 352 358 Z',
      stroke: frameStroke,
      strokeWidth: 5,
      fill: frameFill,
      fillOpacity: 1,
    },
    {
      id: 'bg-arch-inner',
      d: 'M 64 344 L 64 192 C 64 108, 122 52, 200 52 C 278 52, 336 108, 336 192 L 336 344 Z',
      stroke: frameStroke,
      strokeWidth: 2.8,
      fill: 'none',
      fillOpacity: 1,
    },
  ];
  const fgPaths: ComposedPathItem[] = [
    {
      id: 'fg-leaf-l',
      d: 'M 54 344 C 28 318, 38 286, 72 296 C 84 316, 74 338, 54 344 Z',
      stroke: '#14532D',
      strokeWidth: 3.8,
      fill: palette.leaf,
      fillOpacity: 1,
    },
    {
      id: 'fg-leaf-r',
      d: 'M 346 344 C 372 318, 362 286, 328 296 C 316 316, 326 338, 346 344 Z',
      stroke: '#14532D',
      strokeWidth: 3.8,
      fill: palette.leaf,
      fillOpacity: 1,
    },
  ];
  return {
    bgPaths,
    fgPaths,
    symbol: 'U',
    step: {
      patternSymbol: 'U',
      patternType: 'letter',
      titleEn: 'Frame with a Botanical Arch',
      titleUr: 'قدرتی محراب والا فریم بنائیں',
      instructionEn: 'Draw a classic upright botanical arch frame with twin corner leaves.',
      instructionUr: 'تصویر کے گرد خوبصورت محراب کا فریم اور پتے بنائیں۔',
      pathIds: ['bg-arch-frame', 'bg-arch-inner', 'fg-leaf-l', 'fg-leaf-r'],
      anchorX: 0.5,
      anchorY: 0.14,
      showGuide: false,
      durationSec: 2.1,
    },
  };
}

/**
 * Composes a structurally unique template geometry from (archetype, palette, morphIndex, compIndex).
 * Guarantees strict back-to-front painter's z-order and 100% unique path IDs.
 */
export function composeUniqueTemplate(
  arch: VectorArchetype,
  palette: PaletteSpec,
  morphIndex: number,
  compIndex: number,
  category: TemplateCategory
): ComposedTemplateResult {
  const morph = POSTURE_MORPHS[morphIndex % POSTURE_MORPHS.length];
  const comp = COMPOSITION_LAYOUTS[compIndex % COMPOSITION_LAYOUTS.length];

  const tagPartsEn: string[] = [];
  const tagPartsUr: string[] = [];
  if (comp.tagEn) tagPartsEn.push(comp.tagEn);
  if (morph.tagEn) tagPartsEn.push(morph.tagEn);
  if (comp.tagUr) tagPartsUr.push(comp.tagUr);
  if (morph.tagUr) tagPartsUr.push(morph.tagUr);

  const variantTagEn = tagPartsEn.join(' · ');
  const variantTagUr = tagPartsUr.join(' · ');

  // ── Composition 0: Solo Study (pure subject with chosen posture morph) ──
  if (comp.key === 'solo') {
    const paths = warpArchetypePaths(arch.paths, palette, morph.warp, '', 1);
    const steps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, morph.warp, 1, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });
    return { paths, steps, variantTagEn, variantTagUr, extraSymbols: [] };
  }

  // ── Composition 1: Parent & Baby / Mini Companion ──
  if (comp.key === 'parent-baby') {
    const heroWarp = composeWarps(morph.warp, placeTransform(156, 198, 0.78, 0.78, false));
    // Companion placed on lower-right in front, subtly mirrored for lively interaction
    const miniWarp = composeWarps(morph.warp, placeTransform(304, 272, 0.45, 0.45, true));

    const heroPaths = warpArchetypePaths(arch.paths, palette, heroWarp, '', 0.92);
    const miniPaths = warpArchetypePaths(arch.paths, palette, miniWarp, 'mini-', 0.72);

    const heroSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, heroWarp, 0.78, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });

    const companionStep: ArchetypeStepSpec = {
      patternSymbol: arch.mainPattern,
      patternType: arch.steps[0]?.patternType ?? 'digit',
      titleEn: `Draw Little Companion ${arch.nameEn}`,
      titleUr: `ساتھ چھوٹا ${arch.nameUr} بنائیں`,
      instructionEn: `Repeat the same "${arch.mainPattern}" pattern smaller on the right to complete the pair.`,
      instructionUr: `دائیں جانب وہی "${arch.mainPattern}" پیٹرن چھوٹے سائز میں بنا کر جوڑی مکمل کریں۔`,
      pathIds: miniPaths.map((p) => p.id),
      anchorX: 0.76,
      anchorY: 0.68,
      showGuide: true,
      guideOverlay: {
        symbol: arch.mainPattern,
        x: 0.76,
        y: 0.68,
        scale: 0.16,
      },
      durationSec: 2.6,
    };

    return {
      paths: [...heroPaths, ...miniPaths],
      steps: [...heroSteps, companionStep],
      variantTagEn,
      variantTagUr,
      extraSymbols: [],
    };
  }

  // ── Composition 2: Twin Pair Duo (two balanced subjects facing softly inward) ──
  if (comp.key === 'twin-pair') {
    const leftWarp = composeWarps(morph.warp, placeTransform(126, 206, 0.61, 0.61, false));
    const rightWarp = composeWarps(morph.warp, placeTransform(276, 198, 0.61, 0.61, true));

    const leftPaths = warpArchetypePaths(arch.paths, palette, leftWarp, '', 0.84);
    const rightPaths = warpArchetypePaths(arch.paths, palette, rightWarp, 'twin-', 0.84);

    const leftSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, leftWarp, 0.62, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });

    const rightStep: ArchetypeStepSpec = {
      patternSymbol: arch.mainPattern,
      patternType: arch.steps[0]?.patternType ?? 'digit',
      titleEn: `Draw Mirrored Twin ${arch.nameEn}`,
      titleUr: `دوسرا جڑواں ${arch.nameUr} بنائیں`,
      instructionEn: `Mirror the "${arch.mainPattern}" silhouette on the right to form a balanced twin duo.`,
      instructionUr: `دائیں جانب اس کی ہوبہو جوڑی مکمل کریں۔`,
      pathIds: rightPaths.map((p) => p.id),
      anchorX: 0.69,
      anchorY: 0.5,
      showGuide: true,
      guideOverlay: {
        symbol: arch.mainPattern,
        x: 0.69,
        y: 0.5,
        scale: 0.2,
        flipX: true,
      },
      durationSec: 2.8,
    };

    return {
      paths: [...leftPaths, ...rightPaths],
      steps: [...leftSteps, rightStep],
      variantTagEn,
      variantTagUr,
      extraSymbols: [],
    };
  }

  // ── Composition 3: Grounded Habitat Stage ──
  if (comp.key === 'habitat-stage') {
    const heroWarp = composeWarps(morph.warp, placeTransform(200, 178, 0.82, 0.82, false));
    const heroPaths = warpArchetypePaths(arch.paths, palette, heroWarp, '', 0.94);
    const habitat = buildHabitatStage(category, palette);

    const heroSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, heroWarp, 0.82, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });

    // Strict back-to-front painter's order: bgPaths -> heroPaths -> fgPaths
    return {
      paths: [...habitat.bgPaths, ...heroPaths, ...habitat.fgPaths],
      steps: [...heroSteps, habitat.step],
      variantTagEn,
      variantTagUr,
      extraSymbols: habitat.symbol ? [habitat.symbol] : [],
    };
  }

  // ── Composition 4: Scenic Horizon & Sky ──
  if (comp.key === 'scenic-horizon') {
    const heroWarp = composeWarps(morph.warp, placeTransform(200, 212, 0.78, 0.78, false));
    const heroPaths = warpArchetypePaths(arch.paths, palette, heroWarp, '', 0.92);
    const scenic = buildScenicHorizon(category, palette);

    const heroSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, heroWarp, 0.78, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });

    return {
      paths: [...scenic.bgPaths, ...heroPaths, ...scenic.fgPaths],
      steps: [scenic.step, ...heroSteps],
      variantTagEn,
      variantTagUr,
      extraSymbols: scenic.symbol ? [scenic.symbol] : [],
    };
  }

  // ── Composition 5: Framed Nature Vignette ──
  if (comp.key === 'framed-vignette') {
    const heroWarp = composeWarps(morph.warp, placeTransform(200, 206, 0.74, 0.74, false));
    const heroPaths = warpArchetypePaths(arch.paths, palette, heroWarp, '', 0.9);
    const frame = buildFramedVignette(category, palette);

    const heroSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
      const tr = transformAnchorAndGuide(st, heroWarp, 0.74, morph.guideRotDelta, morph.mirrored);
      return {
        ...st,
        anchorX: tr.anchorX,
        anchorY: tr.anchorY,
        guideOverlay: tr.guideOverlay,
      };
    });

    return {
      paths: [...frame.bgPaths, ...heroPaths, ...frame.fgPaths],
      steps: [frame.step, ...heroSteps],
      variantTagEn,
      variantTagUr,
      extraSymbols: frame.symbol ? [frame.symbol] : [],
    };
  }

  // ── Composition 6: Family / Harvest Trio (strict back-to-front depth) ──
  const backLeftWarp = composeWarps(morph.warp, placeTransform(106, 166, 0.46, 0.46, false));
  const backRightWarp = composeWarps(morph.warp, placeTransform(296, 168, 0.46, 0.46, true));
  const frontHeroWarp = composeWarps(morph.warp, placeTransform(200, 246, 0.68, 0.68, false));

  const backLeftPaths = warpArchetypePaths(arch.paths, palette, backLeftWarp, 'trio1-', 0.72);
  const backRightPaths = warpArchetypePaths(arch.paths, palette, backRightWarp, 'trio2-', 0.72);
  const frontHeroPaths = warpArchetypePaths(arch.paths, palette, frontHeroWarp, '', 0.88);

  const heroSteps: ArchetypeStepSpec[] = arch.steps.map((st) => {
    const tr = transformAnchorAndGuide(st, frontHeroWarp, 0.68, morph.guideRotDelta, morph.mirrored);
    return {
      ...st,
      anchorX: tr.anchorX,
      anchorY: tr.anchorY,
      guideOverlay: tr.guideOverlay,
    };
  });

  const trioStep: ArchetypeStepSpec = {
    patternSymbol: arch.mainPattern,
    patternType: arch.steps[0]?.patternType ?? 'digit',
    titleEn: `Add Two Background ${arch.nameEn}s`,
    titleUr: `پیچھے دو چھوٹے ${arch.nameUr} بنائیں`,
    instructionEn: `Draw two smaller "${arch.mainPattern}" silhouettes behind on left and right for depth.`,
    instructionUr: `بائیں اور دائیں پیچھے دو چھوٹے ${arch.nameUr} بنا کر مکمل گروپ تیار کریں۔`,
    pathIds: [...backLeftPaths.map((p) => p.id), ...backRightPaths.map((p) => p.id)],
    anchorX: 0.28,
    anchorY: 0.42,
    showGuide: true,
    guideOverlay: {
      symbol: arch.mainPattern,
      x: 0.27,
      y: 0.42,
      scale: 0.15,
    },
    durationSec: 2.8,
  };

  // Back companions first, then front hero ON TOP so painter's occlusion hides any overlap behind hero!
  return {
    paths: [...backLeftPaths, ...backRightPaths, ...frontHeroPaths],
    steps: [trioStep, ...heroSteps],
    variantTagEn,
    variantTagUr,
    extraSymbols: [],
  };
}
