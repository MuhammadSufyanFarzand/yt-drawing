import { VectorProject, VectorStroke } from '../types/drawing';

export interface ColorablePart {
  id: string;
  labelEn: string;
  labelUr: string;
  strokeIds: string[];
  currentColor: string;
  defaultColor: string;
  isOutline?: boolean;
}

export interface SwatchColor {
  hex: string;
  name: string;
}

export const COLOR_BOX_SWATCHES: SwatchColor[] = [
  // Reds & Pinks
  { hex: '#DC2626', name: 'Crimson Red' },
  { hex: '#EF4444', name: 'Bright Red' },
  { hex: '#F43F5E', name: 'Rose' },
  { hex: '#EC4899', name: 'Hot Pink' },
  { hex: '#FDA4AF', name: 'Blush Pink' },
  { hex: '#FB7185', name: 'Coral' },
  // Oranges & Yellows
  { hex: '#EA580C', name: 'Deep Orange' },
  { hex: '#F97316', name: 'Tangerine' },
  { hex: '#F59E0B', name: 'Amber Gold' },
  { hex: '#FACC15', name: 'Sunflower' },
  { hex: '#FDE047', name: 'Lemon' },
  { hex: '#FEF08A', name: 'Soft Cream' },
  // Greens
  { hex: '#15803D', name: 'Forest Green' },
  { hex: '#16A34A', name: 'Leaf Green' },
  { hex: '#22C55E', name: 'Meadow Green' },
  { hex: '#84CC16', name: 'Lime' },
  { hex: '#10B981', name: 'Emerald' },
  { hex: '#14B8A6', name: 'Teal' },
  // Blues & Purples
  { hex: '#0284C7', name: 'Ocean Blue' },
  { hex: '#38BDF8', name: 'Sky Blue' },
  { hex: '#2563EB', name: 'Royal Blue' },
  { hex: '#4F46E5', name: 'Indigo' },
  { hex: '#7C3AED', name: 'Violet' },
  { hex: '#A855F7', name: 'Lavender' },
  // Naturals & Neutrals
  { hex: '#78350F', name: 'Dark Bark' },
  { hex: '#92400E', name: 'Warm Brown' },
  { hex: '#B45309', name: 'Ochre' },
  { hex: '#D97706', name: 'Honey' },
  { hex: '#CBD5E1', name: 'Silver Grey' },
  { hex: '#64748B', name: 'Slate Grey' },
  { hex: '#1E293B', name: 'Charcoal Ink' },
  { hex: '#FFFFFF', name: 'Pure White' },
];

const ID_LABEL_MAP: Array<[RegExp, string, string]> = [
  [/fire|flame|ember|spark/i, 'Fire Breath', 'آگ کے شعلے'],
  [/tongue/i, 'Tongue', 'زبان'],
  [/frill|crest|sail|plate|spike|horn|dome|spine|scute/i, 'Crest / Plates / Horns', 'کلغی / سینگ / پلیٹس'],
  [/jaw|teeth|tooth|mouth/i, 'Jaws / Teeth', 'جبڑا / دانت'],
  [/egg|crack/i, 'Egg Shell', 'انڈے کا خول'],
  [/flip|paddle/i, 'Flippers', 'تیرنے والے پر'],
  [/armor|club|osteoderm/i, 'Armor / Tail Club', 'بکتر / دُم'],
  [/body|torso|belly|shell|hull/i, 'Body', 'جسم'],
  [/head|face|skull|crown/i, 'Head', 'سر'],
  [/wing|feather|plume/i, 'Wing / Feathers', 'پر'],
  [/beak|bill|snout|nose|trunk/i, 'Beak / Nose', 'چونچ / ناک'],
  [/ear/i, 'Ears', 'کان'],
  [/tail|fluke|fin/i, 'Tail / Fin', 'دُم / پر'],
  [/eye|pupil|iris/i, 'Eyes', 'آنکھیں'],
  [/leg|foot|feet|paw|hoof|claw|arm/i, 'Legs / Claws', 'پاؤں / پنجے'],
  [/leaf|leaves|foliage|frond|bush|canopy|crown|blossom/i, 'Leaves / Canopy', 'پتے / شاخیں'],
  [/stem|stalk|twig|branch/i, 'Stem / Branch', 'ڈنٹھل / شاخ'],
  [/bark|wood/i, 'Tree Trunk', 'تنا'],
  [/fruit|apple|mango|pear|peach|orange|berry|banana|melon|grape|cherry|pine/i, 'Main Fruit', 'پھل'],
  [/rind|skin|peel/i, 'Outer Rind', 'چھلکا'],
  [/flesh|pulp|slice|inside|inner/i, 'Inner Flesh', 'اندرونی حصہ'],
  [/seed|pip|spot|dot|stripe|band|patch/i, 'Spots / Seeds', 'بیج / دھبے'],
  [/petal|flower|fl/i, 'Flower', 'پھول'],
  [/sun|moon|star/i, 'Sky Accent', 'سورج / چاند'],
  [/cloud/i, 'Cloud', 'بادل'],
  [/grass|hill|ground|meadow/i, 'Grass / Ground', 'گھاس / زمین'],
  [/water|wave|ripple|bubble|dew/i, 'Water / Dew', 'پانی / قطرے'],
  [/mane|collar|cheek|chest|throat|neck/i, 'Chest / Neck', 'گردن / سینہ'],
  [/cap|hat|top|calyx/i, 'Top Cap', 'اوپری حصہ'],
  [/tentacle/i, 'Tentacles', 'بازو'],
];

function inferPartLabelsFromId(
  strokeId: string,
  stepTitleEn?: string,
  stepTitleUr?: string,
  fallbackIndex?: number
): { en: string; ur: string } {
  const cleanId = strokeId.replace(/-p\d+$/, '');
  for (const [regex, en, ur] of ID_LABEL_MAP) {
    if (regex.test(cleanId)) {
      return { en, ur };
    }
  }
  if (stepTitleEn) {
    // Strip leading verb like "Draw a ... " to create a crisp part name
    const shortEn = stepTitleEn
      .replace(/^(draw|add|sketch|trace|start with|create|curve|build|shape)\s+(a|an|the)?\s*/i, '')
      .replace(/["'“”]/g, '')
      .trim();
    if (shortEn.length >= 2 && shortEn.length <= 28) {
      return {
        en: shortEn,
        ur: stepTitleUr || `حصہ ${fallbackIndex ?? 1}`,
      };
    }
  }
  return {
    en: `Part ${fallbackIndex ?? 1}`,
    ur: `حصہ ${fallbackIndex ?? 1}`,
  };
}

function normalizeHex(color: string): string {
  const c = (color || '').trim();
  if (!c || c === 'none' || c === 'transparent') return '#1E293B';
  if (/^#[0-9a-f]{6}$/i.test(c)) return c.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(c)) {
    return `#${c[1]}${c[1]}${c[2]}${c[2]}${c[3]}${c[3]}`.toUpperCase();
  }
  const rgb = c.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgb) {
    const hex = [rgb[1], rgb[2], rgb[3]]
      .map((n) => Math.max(0, Math.min(255, parseInt(n, 10))).toString(16).padStart(2, '0'))
      .join('');
    return `#${hex}`.toUpperCase();
  }
  return c;
}

function isPureWhiteHighlight(stroke: VectorStroke): boolean {
  const fill = (stroke.originalFill ?? stroke.fill ?? '').trim().toLowerCase();
  const isWhite =
    fill === '#fff' ||
    fill === '#ffffff' ||
    fill === 'white' ||
    fill === 'rgb(255, 255, 255)';
  return isWhite && !stroke.hasExplicitStroke && stroke.length < 130;
}

/**
 * Extracts intuitive, per-part ColorablePart entries from any VectorProject
 * (all 2,500 built-in templates AND any uploaded SVG or AI-vectorized image)
 * so users can select each region of the illustration and assign custom colors.
 */
export function extractColorableParts(project: VectorProject): ColorablePart[] {
  const stepByStrokeId = new Map<string, { idx: number; titleEn: string; titleUr: string }>();
  project.steps.forEach((step, idx) => {
    for (const sid of step.strokeIds) {
      stepByStrokeId.set(sid, { idx, titleEn: step.titleEn, titleUr: step.titleUr });
    }
  });

  // Group fillable strokes by (stepIndex + inferred label + originalFill) so paired elements
  // like two ears, twin petals, or scattered seeds color cleanly together, while distinct parts
  // like Body, Head, Wing, Beak, Leaf each get their own individual Color Box row!
  const grouped = new Map<string, ColorablePart>();
  const usedNames = new Map<string, number>();

  let partCounter = 1;
  for (const s of project.strokes) {
    const hasFill = Boolean(s.fill && s.fill !== 'none' && s.fill !== 'transparent');
    if (!hasFill || s.points.length < 3) continue;
    if (isPureWhiteHighlight(s)) continue; // keep tiny specular eye sparkles white automatically

    const stepInfo = stepByStrokeId.get(s.id);
    const defaultCol = normalizeHex(s.originalFill ?? s.fill);
    const currentCol = normalizeHex(s.fill);
    const baseLabel = s.partLabel
      ? { en: s.partLabel, ur: stepInfo?.titleUr || s.partLabel }
      : inferPartLabelsFromId(s.id, stepInfo?.titleEn, stepInfo?.titleUr, partCounter);

    const groupKey = `${stepInfo?.idx ?? 'x'}::${baseLabel.en}::${defaultCol}`;
    const existing = grouped.get(groupKey);
    if (existing) {
      existing.strokeIds.push(s.id);
    } else {
      const seenCount = (usedNames.get(baseLabel.en) ?? 0) + 1;
      usedNames.set(baseLabel.en, seenCount);
      const uniqueEn = seenCount > 1 ? `${baseLabel.en} ${seenCount}` : baseLabel.en;
      const uniqueUr = seenCount > 1 ? `${baseLabel.ur} ${seenCount}` : baseLabel.ur;

      grouped.set(groupKey, {
        id: `part-${partCounter}`,
        labelEn: uniqueEn,
        labelUr: uniqueUr,
        strokeIds: [s.id],
        currentColor: currentCol,
        defaultColor: defaultCol,
      });
      partCounter++;
    }
  }

  const parts = Array.from(grouped.values());

  // Add Outline Ink entry at the end so users can also customize line art color
  const outlinedStrokes = project.strokes.filter((s) => s.hasExplicitStroke);
  if (outlinedStrokes.length > 0) {
    const primaryOutline = outlinedStrokes[0];
    parts.push({
      id: 'part-outline-ink',
      labelEn: 'Outline Lines',
      labelUr: 'آؤٹ لائن رنگ',
      strokeIds: outlinedStrokes.map((s) => s.id),
      currentColor: normalizeHex(primaryOutline.stroke),
      defaultColor: normalizeHex(primaryOutline.originalStroke ?? primaryOutline.stroke),
      isOutline: true,
    });
  }

  return parts;
}
