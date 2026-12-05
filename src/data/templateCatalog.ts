import {
  ARCHETYPES_BY_CATEGORY,
  CATEGORY_PALETTES,
  TEMPLATE_CATEGORIES,
  TemplateCategory,
  VectorArchetype,
} from './categoryArchetypes';
import {
  parseSvgToStrokes,
  reconcileStepsWithStrokes,
} from '../lib/svgParser';
import {
  COMPOSITION_COUNT,
  COMPOSITION_LAYOUTS,
  composeUniqueTemplate,
  MORPH_COUNT,
  POSTURE_MORPHS,
} from '../lib/uniqueMorphEngine';
import { DrawingStep, VectorProject } from '../types/drawing';

export interface PreviewPathItem {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
  fillOpacity: number;
}

export interface TemplateCatalogEntry {
  id: string;
  category: TemplateCategory;
  indexInCategory: number; // 1..500
  code: string; // e.g. "#001"
  nameEn: string;
  nameUr: string;
  archetypeKey: string;
  paletteIndex: number;
  accessoryIndex: number; // composition index (0..6)
  morphIndex: number; // structural posture morph index (0..7)
  flipX: boolean;
  mainPattern: string;
  patterns: string[];
  detectedSummary: string;
  searchBlob: string;
}

const catalogCache = new Map<TemplateCategory, TemplateCatalogEntry[]>();
const previewPathCache = new Map<string, PreviewPathItem[]>();
const archetypeLookup = new Map<string, VectorArchetype>();

for (const cat of TEMPLATE_CATEGORIES) {
  for (const arch of ARCHETYPES_BY_CATEGORY[cat.id]) {
    archetypeLookup.set(`${cat.id}:${arch.key}`, arch);
  }
}

/**
 * Generates and memoizes structurally unique, non-repeating realistic templates for each section:
 * - Animals, Fruits, Vegetables, Fishes, Trees: 500 unique templates each (bijective species × composition × morph)
 * - Dinosaurs: strictly 30 completely distinct real dinosaur species (Triassic → Cretaceous), zero morph clones
 */
export function getTemplatesByCategory(category: TemplateCategory): TemplateCatalogEntry[] {
  const cached = catalogCache.get(category);
  if (cached) return cached;

  const archetypes = ARCHETYPES_BY_CATEGORY[category];
  const palettes = CATEGORY_PALETTES[category];
  const catMeta = TEMPLATE_CATEGORIES.find((c) => c.id === category);
  const targetCount = catMeta?.count ?? archetypes.length;
  const isPureSpeciesSection = targetCount <= archetypes.length;
  const A = archetypes.length;
  const P = palettes.length;

  const entries: TemplateCatalogEntry[] = [];

  for (let i = 0; i < targetCount; i++) {
    const archIdx = isPureSpeciesSection ? i : i % A;
    const round = isPureSpeciesSection ? 0 : Math.floor(i / A);
    const compIdx = isPureSpeciesSection ? 0 : round % COMPOSITION_COUNT;
    const morphIdx = isPureSpeciesSection ? 0 : Math.floor(round / COMPOSITION_COUNT) % MORPH_COUNT;
    const palIdx = isPureSpeciesSection ? i % P : (archIdx + round * 3) % P;

    const arch = archetypes[archIdx];
    const palette = palettes[palIdx];
    const comp = COMPOSITION_LAYOUTS[compIdx];
    const morph = POSTURE_MORPHS[morphIdx];

    const num = i + 1;
    const code = `#${String(num).padStart(3, '0')}`;

    const tagPartsEn: string[] = [];
    if (comp.tagEn) tagPartsEn.push(comp.tagEn);
    if (morph.tagEn) tagPartsEn.push(morph.tagEn);
    const nameEn = isPureSpeciesSection
      ? arch.nameEn
      : tagPartsEn.length > 0
        ? `${arch.nameEn} · ${tagPartsEn.join(' ')}`
        : `${palette.nameEn} ${arch.nameEn}`;

    const tagPartsUr: string[] = [];
    if (comp.tagUr) tagPartsUr.push(comp.tagUr);
    if (morph.tagUr) tagPartsUr.push(morph.tagUr);
    const nameUr = isPureSpeciesSection
      ? arch.nameUr
      : tagPartsUr.length > 0
        ? `${arch.nameUr} · ${tagPartsUr.join(' ')}`
        : `${palette.nameUr} ${arch.nameUr}`;

    const stepSymbols = arch.steps.map((s) => s.patternSymbol);
    const patterns = Array.from(new Set(stepSymbols));
    const detectedSummary = patterns.join(' · ');

    entries.push({
      id: `${category}-${String(num).padStart(3, '0')}`,
      category,
      indexInCategory: num,
      code,
      nameEn,
      nameUr,
      archetypeKey: arch.key,
      paletteIndex: palIdx,
      accessoryIndex: compIdx,
      morphIndex: morphIdx,
      flipX: false, // Morph & composition engine handles mirroring directly inside coordinates
      mainPattern: arch.mainPattern,
      patterns,
      detectedSummary,
      searchBlob: `${code} ${num} ${nameEn} ${nameUr} ${arch.nameEn} ${arch.nameUr} ${palette.nameEn} ${detectedSummary}`.toLowerCase(),
    });
  }

  catalogCache.set(category, entries);
  return entries;
}

export function getTotalTemplateCount(): number {
  return TEMPLATE_CATEGORIES.reduce((sum, c) => sum + c.count, 0);
}

/**
 * Fast, memoized path list rendered in strict back-to-front painter's z-order
 * for inline SVG gallery thumbnails.
 */
export function getTemplatePreviewPaths(entry: TemplateCatalogEntry): PreviewPathItem[] {
  const cached = previewPathCache.get(entry.id);
  if (cached) return cached;

  const arch = archetypeLookup.get(`${entry.category}:${entry.archetypeKey}`);
  if (!arch) return [];

  const palette =
    CATEGORY_PALETTES[entry.category][entry.paletteIndex] ||
    CATEGORY_PALETTES[entry.category][0];

  const composed = composeUniqueTemplate(
    arch,
    palette,
    entry.morphIndex,
    entry.accessoryIndex,
    entry.category
  );

  previewPathCache.set(entry.id, composed.paths);
  return composed.paths;
}

/**
 * Builds a complete, 100% drawable VectorProject with exact painter-ordered strokes,
 * watertight morphed geometry, and bilingual English + Urdu steps on demand.
 */
export function buildProjectFromTemplate(entry: TemplateCatalogEntry): VectorProject {
  const arch = archetypeLookup.get(`${entry.category}:${entry.archetypeKey}`);
  if (!arch) {
    throw new Error(`Unknown template archetype: ${entry.archetypeKey}`);
  }

  const palette =
    CATEGORY_PALETTES[entry.category][entry.paletteIndex] ||
    CATEGORY_PALETTES[entry.category][0];

  const composed = composeUniqueTemplate(
    arch,
    palette,
    entry.morphIndex,
    entry.accessoryIndex,
    entry.category
  );

  const pathElements = composed.paths
    .map(
      (p) =>
        `  <path id="${p.id}" d="${p.d}" fill="${p.fill}" fill-opacity="${p.fillOpacity}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`
    )
    .join('\n');

  const svgRaw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">\n${pathElements}\n</svg>`;

  const { viewBox, strokes } = parseSvgToStrokes(svgRaw);

  const resolveStrokeIds = (baseIds: string[]): string[] => {
    const out: string[] = [];
    for (const pid of baseIds) {
      const matched = strokes.filter(
        (s) => s.id === pid || s.id.startsWith(`${pid}-p`)
      );
      for (const m of matched) {
        if (!out.includes(m.id)) out.push(m.id);
      }
    }
    return out;
  };

  const steps: DrawingStep[] = composed.steps.map((st, idx) => ({
    id: `${entry.id}-s${idx + 1}`,
    stepNumber: idx + 1,
    patternSymbol: st.patternSymbol,
    patternType: st.patternType,
    titleEn: st.titleEn,
    titleUr: st.titleUr,
    instructionEn: st.instructionEn,
    instructionUr: st.instructionUr,
    strokeIds: resolveStrokeIds(st.pathIds),
    anchorX: st.anchorX,
    anchorY: st.anchorY,
    showGuide: st.showGuide,
    guideOverlay: st.guideOverlay ? { ...st.guideOverlay } : undefined,
    durationSec: st.durationSec,
  }));

  const completeSteps = reconcileStepsWithStrokes(viewBox, strokes, steps);
  const catMeta = TEMPLATE_CATEGORIES.find((c) => c.id === entry.category);

  const allSymbols = Array.from(
    new Set([...entry.patterns, ...composed.extraSymbols].filter(Boolean))
  );
  const detectedSummary = allSymbols.join(' · ') || entry.detectedSummary;

  return {
    id: entry.id,
    name: `${entry.nameEn} ${entry.code}`,
    nameUr: `${entry.nameUr} ${entry.code}`,
    subtitle: `${catMeta?.labelEn ?? 'Template'} ${entry.code} · Learn with ${detectedSummary}`,
    svgRaw,
    viewBox,
    strokes,
    steps: completeSteps,
    detectedSummary,
    source: 'sample',
    aiAnalyzed: true,
  };
}

export function getDefaultTemplateProject(): VectorProject {
  const animals = getTemplatesByCategory('animals');
  return buildProjectFromTemplate(animals[0]);
}
