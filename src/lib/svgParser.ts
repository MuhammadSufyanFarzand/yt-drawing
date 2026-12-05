import { BoundingBox, DrawingStep, Point2D, VectorStroke } from '../types/drawing';
import {
  classifyStrokeGroupPattern,
  refineStepsWithGeometry,
} from './patternDetector';

const SVG_NS = 'http://www.w3.org/2000/svg';

function parseViewBox(svgEl: SVGSVGElement): BoundingBox {
  const vbAttr = svgEl.getAttribute('viewBox');
  if (vbAttr) {
    const parts = vbAttr
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => !Number.isNaN(n));
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { x: parts[0], y: parts[1], width: parts[2], height: parts[3] };
    }
  }
  const width = parseFloat(svgEl.getAttribute('width') || '400') || 400;
  const height = parseFloat(svgEl.getAttribute('height') || '400') || 400;
  return { x: 0, y: 0, width, height };
}

/**
 * Splits a compound SVG path `d` string (which may contain multiple M/m subpaths)
 * into clean individual subpath strings, properly resolving relative `m` start
 * coordinates into absolute `M x y` commands so each piece draws separately
 * with zero stray jump lines between disconnected shapes.
 */
function splitPathIntoSubpaths(d: string): Array<{ d: string; closed: boolean }> {
  const tokenRegex = /([a-zA-Z])|([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)/g;
  const tokens: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = tokenRegex.exec(d)) !== null) {
    tokens.push(m[0]);
  }
  if (tokens.length === 0) return [];

  const subpaths: Array<{ parts: string[]; closed: boolean }> = [];
  let current: { parts: string[]; closed: boolean } | null = null;

  let curX = 0;
  let curY = 0;
  let startX = 0;
  let startY = 0;

  let i = 0;
  let cmd = '';

  const readNum = (): number => {
    if (i >= tokens.length) return 0;
    const val = parseFloat(tokens[i++]);
    return Number.isFinite(val) ? val : 0;
  };

  const hasMoreNums = (): boolean =>
    i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i]);

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++];
    } else if (!cmd) {
      i++;
      continue;
    }

    if (cmd === 'M' || cmd === 'm') {
      const isRel = cmd === 'm';
      let firstPair = true;
      while (hasMoreNums()) {
        const x = readNum();
        const y = readNum();
        if (firstPair) {
          curX = isRel ? curX + x : x;
          curY = isRel ? curY + y : y;
          startX = curX;
          startY = curY;
          if (current && current.parts.length > 0) {
            subpaths.push(current);
          }
          current = { parts: [`M ${curX} ${curY}`], closed: false };
          firstPair = false;
        } else {
          // Subsequent coordinate pairs after M/m are implicit L/l commands
          curX = isRel ? curX + x : x;
          curY = isRel ? curY + y : y;
          current?.parts.push(`L ${curX} ${curY}`);
        }
      }
      cmd = isRel ? 'l' : 'L';
      continue;
    }

    if (!current) {
      current = { parts: [`M ${curX} ${curY}`], closed: false };
    }

    if (cmd === 'Z' || cmd === 'z') {
      current.parts.push('Z');
      current.closed = true;
      curX = startX;
      curY = startY;
      cmd = '';
      continue;
    }

    if (cmd === 'L' || cmd === 'l') {
      const isRel = cmd === 'l';
      while (hasMoreNums()) {
        const x = readNum();
        const y = readNum();
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`L ${curX} ${curY}`);
      }
    } else if (cmd === 'H' || cmd === 'h') {
      const isRel = cmd === 'h';
      while (hasMoreNums()) {
        const x = readNum();
        curX = isRel ? curX + x : x;
        current.parts.push(`L ${curX} ${curY}`);
      }
    } else if (cmd === 'V' || cmd === 'v') {
      const isRel = cmd === 'v';
      while (hasMoreNums()) {
        const y = readNum();
        curY = isRel ? curY + y : y;
        current.parts.push(`L ${curX} ${curY}`);
      }
    } else if (cmd === 'C' || cmd === 'c') {
      const isRel = cmd === 'c';
      while (hasMoreNums()) {
        const x1 = readNum();
        const y1 = readNum();
        const x2 = readNum();
        const y2 = readNum();
        const x = readNum();
        const y = readNum();
        const ax1 = isRel ? curX + x1 : x1;
        const ay1 = isRel ? curY + y1 : y1;
        const ax2 = isRel ? curX + x2 : x2;
        const ay2 = isRel ? curY + y2 : y2;
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`C ${ax1} ${ay1} ${ax2} ${ay2} ${curX} ${curY}`);
      }
    } else if (cmd === 'S' || cmd === 's') {
      const isRel = cmd === 's';
      while (hasMoreNums()) {
        const x2 = readNum();
        const y2 = readNum();
        const x = readNum();
        const y = readNum();
        const ax2 = isRel ? curX + x2 : x2;
        const ay2 = isRel ? curY + y2 : y2;
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`S ${ax2} ${ay2} ${curX} ${curY}`);
      }
    } else if (cmd === 'Q' || cmd === 'q') {
      const isRel = cmd === 'q';
      while (hasMoreNums()) {
        const x1 = readNum();
        const y1 = readNum();
        const x = readNum();
        const y = readNum();
        const ax1 = isRel ? curX + x1 : x1;
        const ay1 = isRel ? curY + y1 : y1;
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`Q ${ax1} ${ay1} ${curX} ${curY}`);
      }
    } else if (cmd === 'T' || cmd === 't') {
      const isRel = cmd === 't';
      while (hasMoreNums()) {
        const x = readNum();
        const y = readNum();
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`T ${curX} ${curY}`);
      }
    } else if (cmd === 'A' || cmd === 'a') {
      const isRel = cmd === 'a';
      while (hasMoreNums()) {
        const rx = readNum();
        const ry = readNum();
        const rot = readNum();
        const largeArc = readNum();
        const sweep = readNum();
        const x = readNum();
        const y = readNum();
        curX = isRel ? curX + x : x;
        curY = isRel ? curY + y : y;
        current.parts.push(`A ${rx} ${ry} ${rot} ${largeArc} ${sweep} ${curX} ${curY}`);
      }
    } else {
      // Unknown command, skip stray numbers
      while (hasMoreNums()) readNum();
    }
  }

  if (current && current.parts.length > 0) {
    subpaths.push(current);
  }

  return subpaths
    .filter((sp) => sp.parts.length >= 2)
    .map((sp) => ({
      d: sp.parts.join(' '),
      closed: sp.closed,
    }));
}

function shapeToSubpaths(el: Element): Array<{ d: string; closed: boolean }> {
  const tag = el.tagName.toLowerCase();

  if (tag === 'path') {
    const d = el.getAttribute('d')?.trim();
    if (!d) return [];
    const split = splitPathIntoSubpaths(d);
    if (split.length > 0) return split;
    return [{ d, closed: /[zZ]\s*$/.test(d) }];
  }

  if (tag === 'circle') {
    const cx = parseFloat(el.getAttribute('cx') || '0');
    const cy = parseFloat(el.getAttribute('cy') || '0');
    const r = parseFloat(el.getAttribute('r') || '0');
    if (r <= 0) return [];
    const d = `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
    return [{ d, closed: true }];
  }

  if (tag === 'ellipse') {
    const cx = parseFloat(el.getAttribute('cx') || '0');
    const cy = parseFloat(el.getAttribute('cy') || '0');
    const rx = parseFloat(el.getAttribute('rx') || '0');
    const ry = parseFloat(el.getAttribute('ry') || '0');
    if (rx <= 0 || ry <= 0) return [];
    const d = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
    return [{ d, closed: true }];
  }

  if (tag === 'rect') {
    const x = parseFloat(el.getAttribute('x') || '0');
    const y = parseFloat(el.getAttribute('y') || '0');
    const w = parseFloat(el.getAttribute('width') || '0');
    const h = parseFloat(el.getAttribute('height') || '0');
    if (w <= 0 || h <= 0) return [];
    const rx = Math.min(parseFloat(el.getAttribute('rx') || '0') || 0, w / 2);
    const ry = Math.min(parseFloat(el.getAttribute('ry') || String(rx)) || rx, h / 2);
    if (rx > 0 || ry > 0) {
      const d = `M ${x + rx} ${y} L ${x + w - rx} ${y} Q ${x + w} ${y} ${x + w} ${y + ry} L ${x + w} ${y + h - ry} Q ${x + w} ${y + h} ${x + w - rx} ${y + h} L ${x + rx} ${y + h} Q ${x} ${y + h} ${x} ${y + h - ry} L ${x} ${y + ry} Q ${x} ${y} ${x + rx} ${y} Z`;
      return [{ d, closed: true }];
    }
    return [{ d: `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`, closed: true }];
  }

  if (tag === 'line') {
    const x1 = parseFloat(el.getAttribute('x1') || '0');
    const y1 = parseFloat(el.getAttribute('y1') || '0');
    const x2 = parseFloat(el.getAttribute('x2') || '0');
    const y2 = parseFloat(el.getAttribute('y2') || '0');
    return [{ d: `M ${x1} ${y1} L ${x2} ${y2}`, closed: false }];
  }

  if (tag === 'polyline' || tag === 'polygon') {
    const raw = (el.getAttribute('points') || '').trim();
    if (!raw) return [];
    const nums = raw
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => !Number.isNaN(n));
    if (nums.length < 4) return [];
    const cmds: string[] = [`M ${nums[0]} ${nums[1]}`];
    for (let i = 2; i < nums.length - 1; i += 2) {
      cmds.push(`L ${nums[i]} ${nums[i + 1]}`);
    }
    if (tag === 'polygon') cmds.push('Z');
    return [{ d: cmds.join(' '), closed: tag === 'polygon' }];
  }

  return [];
}

function getInheritedAttr(el: Element, attr: string): string | null {
  let current: Element | null = el;
  while (current && current.tagName.toLowerCase() !== 'svg') {
    const val = current.getAttribute(attr);
    if (val !== null && val !== '') return val;
    const style = current.getAttribute('style');
    if (style) {
      const match = style.match(new RegExp(`(?:^|;)\\s*${attr}\\s*:\\s*([^;]+)`, 'i'));
      if (match?.[1]) return match[1].trim();
    }
    current = current.parentElement;
  }
  return current?.getAttribute(attr) ?? null;
}

function resolveColorStyle(
  el: Element,
  computed: CSSStyleDeclaration,
  prop: 'fill' | 'stroke'
): string | null {
  const attrVal = getInheritedAttr(el, prop);
  if (attrVal && attrVal !== 'inherit' && !attrVal.startsWith('url(')) {
    return attrVal.trim();
  }
  const compVal = computed[prop];
  if (compVal && compVal !== 'none' && !compVal.startsWith('url(')) {
    return compVal.trim();
  }
  if (attrVal?.startsWith('url(') || compVal?.startsWith('url(')) {
    // Gradient/pattern fallback: try resolving first stop color from referenced gradient
    const raw = attrVal || compVal || '';
    const refId = raw.match(/url\(#([^)]+)\)/)?.[1];
    if (refId) {
      const gradEl = (el as SVGElement).ownerSVGElement?.getElementById(refId);
      const stop = gradEl?.querySelector('stop');
      const stopColor =
        stop?.getAttribute('stop-color') ||
        stop?.getAttribute('style')?.match(/stop-color\s*:\s*([^;]+)/i)?.[1];
      if (stopColor) return stopColor.trim();
    }
    return prop === 'fill' ? '#60A5FA' : '#1E293B';
  }
  return attrVal;
}

function computePointsBBox(points: Point2D[]): BoundingBox {
  if (points.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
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
    x: minX,
    y: minY,
    width: Math.max(0.5, maxX - minX),
    height: Math.max(0.5, maxY - minY),
  };
}

/**
 * Expands <use href="#id" x="..." y="..." /> references into concrete <g> clones
 * so symbols and reused SVG shapes are parsed and drawn just like regular paths.
 */
function expandUseElements(host: SVGSVGElement) {
  const uses = Array.from(host.querySelectorAll('use'));
  for (const useEl of uses) {
    if (useEl.closest('defs, clipPath, mask')) continue;
    const href = useEl.getAttribute('href') || useEl.getAttribute('xlink:href');
    if (!href || !href.startsWith('#')) continue;
    const targetId = href.slice(1);
    const refEl = host.getElementById(targetId);
    if (!refEl) continue;

    const g = document.createElementNS(SVG_NS, 'g');
    const x = parseFloat(useEl.getAttribute('x') || '0') || 0;
    const y = parseFloat(useEl.getAttribute('y') || '0') || 0;
    const existingTransform = useEl.getAttribute('transform') || '';
    const combinedTransform = [
      existingTransform,
      x !== 0 || y !== 0 ? `translate(${x}, ${y})` : '',
    ]
      .filter(Boolean)
      .join(' ');
    if (combinedTransform) g.setAttribute('transform', combinedTransform);

    for (const attr of ['fill', 'stroke', 'stroke-width', 'opacity', 'style', 'class']) {
      const val = useEl.getAttribute(attr);
      if (val) g.setAttribute(attr, val);
    }

    const clone = refEl.cloneNode(true) as Element;
    clone.removeAttribute('id');
    g.appendChild(clone);
    useEl.parentNode?.replaceChild(g, useEl);
  }
}

/**
 * Parses ANY SVG markup into densely sampled, subpath-split VectorStroke entries
 * with exact browser SVG geometry, CSS <style> resolution, and guaranteed unique IDs.
 */
export function parseSvgToStrokes(svgText: string): {
  viewBox: BoundingBox;
  strokes: VectorStroke[];
} {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) {
    throw new Error('Invalid SVG: could not find <svg> root element.');
  }

  let viewBox = parseViewBox(svgEl);

  // Mount an off-screen SVG host in DOM briefly to sample exact path points, CSS styles, & CTM transforms.
  // CRITICAL: Do NOT set visibility:hidden on host because CSS visibility is inherited by all child paths!
  const host = document.createElementNS(SVG_NS, 'svg');
  host.setAttribute('viewBox', `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
  host.setAttribute('width', String(viewBox.width));
  host.setAttribute('height', String(viewBox.height));
  host.style.position = 'fixed';
  host.style.left = '-99999px';
  host.style.top = '-99999px';
  host.style.visibility = 'visible';
  host.style.opacity = '1';
  host.style.pointerEvents = 'none';

  const importedRoot = document.importNode(svgEl, true);
  while (importedRoot.firstChild) {
    host.appendChild(importedRoot.firstChild);
  }
  document.body.appendChild(host);

  const strokes: VectorStroke[] = [];
  const usedStrokeIds = new Set<string>();

  try {
    expandUseElements(host);

    const shapeSelector = 'path, circle, ellipse, rect, line, polyline, polygon';
    const elements = Array.from(host.querySelectorAll(shapeSelector));

    const rootCTM = host.getScreenCTM();
    const invRootCTM = rootCTM ? rootCTM.inverse() : null;

    const minDim = Math.max(1, Math.min(viewBox.width, viewBox.height));
    const minVisibleLen = Math.max(0.01, minDim * 0.0012);
    const defaultStrokeW = Math.max(minDim * 0.012, 0.8);

    // Reusable scratch path mounted in host for accurate subpath sampling
    const scratchPath = document.createElementNS(SVG_NS, 'path');
    host.appendChild(scratchPath);

    let strokeIdx = 0;

    for (const el of elements) {
      if (el === scratchPath) continue;
      if (el.closest('defs, clipPath, mask, symbol')) continue;

      const computed = window.getComputedStyle(el);
      const display = getInheritedAttr(el, 'display') || computed.display;
      const explicitVis = getInheritedAttr(el, 'visibility');
      const visibility = explicitVis || computed.visibility;
      const opacity = parseFloat(getInheritedAttr(el, 'opacity') || computed.opacity || '1');
      if (display === 'none' || visibility === 'hidden' || opacity === 0) continue;

      const resolvedFill = resolveColorStyle(el, computed, 'fill');
      const resolvedStroke = resolveColorStyle(el, computed, 'stroke');

      const hasExplicitStroke = Boolean(
        resolvedStroke &&
          resolvedStroke !== 'none' &&
          resolvedStroke !== 'transparent' &&
          resolvedStroke !== 'rgba(0, 0, 0, 0)'
      );
      const hasVisibleFill = Boolean(
        resolvedFill &&
          resolvedFill !== 'none' &&
          resolvedFill !== 'transparent' &&
          resolvedFill !== 'rgba(0, 0, 0, 0)'
      );

      // Skip completely invisible elements (neither stroke nor fill)
      if (!hasExplicitStroke && !hasVisibleFill) continue;

      // Skip pure full-canvas solid background rects (only if they have no visible border)
      if (el.tagName.toLowerCase() === 'rect' && !hasExplicitStroke) {
        const rw = parseFloat(el.getAttribute('width') || '0');
        const rh = parseFloat(el.getAttribute('height') || '0');
        if (rw >= viewBox.width * 0.94 && rh >= viewBox.height * 0.94) {
          continue;
        }
      }

      const subpaths = shapeToSubpaths(el);
      if (subpaths.length === 0) continue;

      // Compute relative transform matrix into root viewBox coordinates
      let relMatrix: DOMMatrix | null = null;
      try {
        const elCTM = (el as SVGGraphicsElement).getScreenCTM();
        if (elCTM && invRootCTM) {
          relMatrix = invRootCTM.multiply(elCTM);
        }
      } catch {
        relMatrix = null;
      }

      const rawStrokeWidth = parseFloat(
        getInheritedAttr(el, 'stroke-width') || computed.strokeWidth || '0'
      );
      const rawFillOpacity = parseFloat(
        getInheritedAttr(el, 'fill-opacity') || computed.fillOpacity || '1'
      );

      // Account for matrix scale on stroke-width
      const matScale = relMatrix
        ? Math.hypot(relMatrix.a, relMatrix.b) || 1
        : 1;
      const effectiveWidth =
        rawStrokeWidth > 0 ? rawStrokeWidth * matScale : defaultStrokeW;

      const effectiveStroke = hasExplicitStroke ? resolvedStroke! : '#1E293B';
      const effectiveFill = hasVisibleFill ? resolvedFill! : 'none';
      const baseId = el.getAttribute('id')?.trim() || '';
      const labelHint =
        el.getAttribute('data-pattern') || el.getAttribute('data-label') || undefined;

      // Sample EVERY subpath individually so compound paths draw completely piece by piece
      for (let subIdx = 0; subIdx < subpaths.length; subIdx++) {
        const sub = subpaths[subIdx];
        scratchPath.setAttribute('d', sub.d);

        let totalLen = 0;
        try {
          totalLen = scratchPath.getTotalLength();
        } catch {
          continue;
        }
        if (!Number.isFinite(totalLen) || totalLen < minVisibleLen) continue;

        const targetStepLen = Math.max(0.35, minDim * 0.008);
        const sampleCount = Math.min(360, Math.max(20, Math.ceil(totalLen / targetStepLen)));
        const points: Point2D[] = [];

        for (let i = 0; i <= sampleCount; i++) {
          const dist = (i / sampleCount) * totalLen;
          const pt = scratchPath.getPointAtLength(dist);
          if (relMatrix) {
            const x = pt.x * relMatrix.a + pt.y * relMatrix.c + relMatrix.e;
            const y = pt.x * relMatrix.b + pt.y * relMatrix.d + relMatrix.f;
            points.push({ x, y });
          } else {
            points.push({ x: pt.x, y: pt.y });
          }
        }

        let arcLength = 0;
        for (let i = 1; i < points.length; i++) {
          arcLength += Math.hypot(
            points[i].x - points[i - 1].x,
            points[i].y - points[i - 1].y
          );
        }
        if (arcLength < minVisibleLen) continue;

        // Guarantee globally unique ID
        let candidateId =
          baseId && subpaths.length === 1
            ? baseId
            : baseId
              ? `${baseId}-p${subIdx + 1}`
              : `stroke-${strokeIdx + 1}`;
        while (usedStrokeIds.has(candidateId)) {
          candidateId = `${candidateId}-${strokeIdx + 1}`;
        }
        usedStrokeIds.add(candidateId);

        strokes.push({
          id: candidateId,
          index: strokeIdx,
          d: sub.d,
          points,
          length: arcLength,
          bbox: computePointsBBox(points),
          stroke: effectiveStroke,
          strokeWidth: effectiveWidth,
          hasExplicitStroke,
          fill: effectiveFill,
          fillOpacity:
            (Number.isFinite(rawFillOpacity) ? rawFillOpacity : 1) *
            (Number.isFinite(opacity) ? opacity : 1),
          closed: sub.closed,
          labelHint,
          originalFill: effectiveFill,
          originalStroke: effectiveStroke,
        });

        strokeIdx++;
      }
    }

    // Recompute tight viewBox if none was declared or if strokes extend outside
    if (strokes.length > 0) {
      const allPts = strokes.flatMap((s) => s.points);
      const tight = computePointsBBox(allPts);
      const outside =
        !svgEl.getAttribute('viewBox') ||
        tight.x < viewBox.x - viewBox.width * 0.1 ||
        tight.y < viewBox.y - viewBox.height * 0.1 ||
        tight.x + tight.width > viewBox.x + viewBox.width * 1.1 ||
        tight.y + tight.height > viewBox.y + viewBox.height * 1.1;

      if (outside) {
        const pad = Math.max(tight.width, tight.height) * 0.08;
        viewBox = {
          x: tight.x - pad,
          y: tight.y - pad,
          width: tight.width + pad * 2,
          height: tight.height + pad * 2,
        };
      }
    }
  } finally {
    document.body.removeChild(host);
  }

  return { viewBox, strokes };
}

/**
 * Generates a high-contrast annotated PNG snapshot of the parsed vector strokes
 * (with subtle stroke index labels) so Gemini Vision can precisely recognize digits,
 * numbers, and patterns and map them back to exact strokeIds.
 */
export function renderAnnotatedStrokePreview(
  viewBox: BoundingBox,
  strokes: VectorStroke[]
): string {
  const size = 768;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  const pad = 56;
  const scale = Math.min(
    (size - pad * 2) / Math.max(1, viewBox.width),
    (size - pad * 2) / Math.max(1, viewBox.height)
  );
  const offsetX = (size - viewBox.width * scale) / 2 - viewBox.x * scale;
  const offsetY = (size - viewBox.height * scale) / 2 - viewBox.y * scale;

  const palette = [
    '#2563EB',
    '#EA580C',
    '#059669',
    '#7C3AED',
    '#DB2777',
    '#0284C7',
    '#D97706',
    '#4F46E5',
  ];

  // Draw light fills first for semantic recognition
  for (const s of strokes) {
    if (s.fill && s.fill !== 'none' && s.points.length > 2) {
      ctx.save();
      ctx.beginPath();
      s.points.forEach((p, idx) => {
        const px = p.x * scale + offsetX;
        const py = p.y * scale + offsetY;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (s.closed) ctx.closePath();
      ctx.fillStyle = s.fill;
      ctx.globalAlpha = 0.3;
      ctx.fill();
      ctx.restore();
    }
  }

  // Label every stroke if <= 45 strokes, otherwise label key strokes to keep preview readable
  const labelStride = strokes.length > 45 ? Math.ceil(strokes.length / 40) : 1;

  strokes.forEach((s, idx) => {
    if (s.points.length < 2) return;
    const color = palette[idx % palette.length];
    ctx.save();
    ctx.beginPath();
    s.points.forEach((p, pIdx) => {
      const px = p.x * scale + offsetX;
      const py = p.y * scale + offsetY;
      if (pIdx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2.5, Math.min(7, s.strokeWidth * scale));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    if (idx % labelStride === 0) {
      const mid = s.points[Math.floor(s.points.length * 0.35)];
      const lx = mid.x * scale + offsetX;
      const ly = mid.y * scale + offsetY;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`#${idx + 1}`, lx + 3, ly - 3);
    }
    ctx.restore();
  });

  return canvas.toDataURL('image/png').split(',')[1] || '';
}

/**
 * Local geometric heuristic step builder that guarantees EVERY single stroke is
 * ordered cleanly from primary large silhouette -> medium parts -> fine details
 * with realistic drawing time proportional to stroke count & arc length.
 */
export function buildInitialHeuristicSteps(
  viewBox: BoundingBox,
  strokes: VectorStroke[]
): DrawingStep[] {
  if (strokes.length === 0) return [];

  // Order: large foundational strokes first, then medium parts, then tiny details (eyes, dots)
  const ordered = [...strokes].sort((a, b) => {
    const scoreA = Math.sqrt(a.bbox.width * a.bbox.height) + a.length * 0.55;
    const scoreB = Math.sqrt(b.bbox.width * b.bbox.height) + b.length * 0.55;
    return scoreB - scoreA;
  });

  const targetStepCount = Math.min(8, Math.max(2, Math.min(ordered.length, 6)));
  const chunkSize = Math.ceil(ordered.length / targetStepCount);
  const steps: DrawingStep[] = [];
  const viewDiag = Math.hypot(viewBox.width, viewBox.height) || 400;

  for (let i = 0; i < ordered.length; i += chunkSize) {
    const group = ordered.slice(i, i + chunkSize);
    const stepNum = steps.length + 1;

    const allPts = group.flatMap((g) => g.points);
    const box = computePointsBBox(allPts);
    const cx = (box.x + box.width / 2 - viewBox.x) / Math.max(1, viewBox.width);
    const cy = (box.y + box.height / 2 - viewBox.y) / Math.max(1, viewBox.height);

    const isLastStep = i + chunkSize >= ordered.length;
    const detected = classifyStrokeGroupPattern(viewBox, group, stepNum, isLastStep);

    const totalLenNorm =
      group.reduce((acc, g) => acc + g.length, 0) / Math.max(1, viewDiag);
    const durationSec = Math.min(
      8.0,
      Math.max(1.8, totalLenNorm * 1.45 + group.length * 0.32)
    );

    steps.push({
      id: `step-${stepNum}`,
      stepNumber: stepNum,
      patternSymbol: detected.patternSymbol,
      patternType: detected.patternType,
      titleEn: detected.titleEn,
      titleUr: detected.titleUr,
      instructionEn: detected.instructionEn,
      instructionUr: detected.instructionUr,
      strokeIds: group.map((g) => g.id),
      anchorX: Math.min(0.88, Math.max(0.12, cx)),
      anchorY: Math.min(0.88, Math.max(0.12, cy)),
      showGuide: true,
      guideOverlay: detected.guideOverlay,
      durationSec,
    });
  }

  return refineStepsWithGeometry(viewBox, strokes, steps);
}

/**
 * Guarantees 100% of parsed VectorStrokes (including split compound subpaths like
 * `p-1-p1`, `p-1-p2`) are assigned to a drawing step so NOTHING in a vector image
 * is ever skipped or left undrawn.
 */
export function reconcileStepsWithStrokes(
  viewBox: BoundingBox,
  strokes: VectorStroke[],
  rawSteps: DrawingStep[]
): DrawingStep[] {
  if (strokes.length === 0) return [];
  if (rawSteps.length === 0) return buildInitialHeuristicSteps(viewBox, strokes);

  const strokeById = new Map(strokes.map((s) => [s.id, s]));
  const assigned = new Set<string>();

  const nextSteps: DrawingStep[] = rawSteps
    .map((step) => {
      const expanded: string[] = [];
      for (const reqId of step.strokeIds) {
        if (strokeById.has(reqId) && !assigned.has(reqId)) {
          expanded.push(reqId);
          assigned.add(reqId);
        } else {
          // Match split compound subpaths like `${reqId}-p1`, `${reqId}-p2`
          const prefix = `${reqId}-p`;
          for (const s of strokes) {
            if (s.id.startsWith(prefix) && !assigned.has(s.id)) {
              expanded.push(s.id);
              assigned.add(s.id);
            }
          }
        }
      }
      return { ...step, strokeIds: expanded };
    })
    .filter((s) => s.strokeIds.length > 0);

  if (nextSteps.length === 0) {
    return buildInitialHeuristicSteps(viewBox, strokes);
  }

  // Assign any remaining unmapped strokes to the spatially nearest step
  for (const s of strokes) {
    if (assigned.has(s.id)) continue;
    const nx = (s.bbox.x + s.bbox.width / 2 - viewBox.x) / Math.max(1, viewBox.width);
    const ny = (s.bbox.y + s.bbox.height / 2 - viewBox.y) / Math.max(1, viewBox.height);

    let bestIdx = nextSteps.length - 1;
    let bestDist = Infinity;
    for (let i = 0; i < nextSteps.length; i++) {
      const dist = Math.hypot(nx - nextSteps[i].anchorX, ny - nextSteps[i].anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    nextSteps[bestIdx].strokeIds.push(s.id);
    assigned.add(s.id);
  }

  // Re-number sequentially and ensure realistic per-step duration
  nextSteps.forEach((step, idx) => {
    step.stepNumber = idx + 1;
    const minDur = Math.min(9.5, Math.max(1.8, step.strokeIds.length * 0.45 + 1.0));
    step.durationSec = Math.max(step.durationSec || 2.4, minDur);
  });

  return refineStepsWithGeometry(viewBox, strokes, nextSteps);
}

