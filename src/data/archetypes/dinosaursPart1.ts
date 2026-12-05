import { VectorArchetype } from './types';

/**
 * Part 1 of 2: Realistic Paleo-Illustration Dinosaurs (Species 1–15).
 *
 * Anatomical Rules:
 * - Seamless unified outer silhouettes: near legs, hips, neck, and skull flow
 *   continuously with ZERO detached cut-off seam lines across thighs or shoulders.
 * - Delicate open anatomical muscle/joint fold lines (fillRole: 'none') define 3D musculature.
 * - Far limbs sit behind the torso in darker shaded fillRole: 'secondary'.
 * - Includes dynamic roaring fire-breathing predators, heroic standing giants,
 *   sprinting raptors, soaring pterosaurs, and lunging marine reptiles.
 */
export const DINOSAUR_ARCHETYPES_PART1: VectorArchetype[] = [
  // 1. Fire-Breathing Tyrannosaurus Rex
  {
    key: 'trex',
    category: 'dinosaurs',
    nameEn: 'Fire-Breathing T-Rex',
    nameUr: 'آگ اُگلتا ٹی ریکس',
    mainPattern: '2',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Far hind leg striding back (shaded behind body)
      { id: 'far-leg', d: 'M 254 256 C 266 286, 260 310, 276 334 L 254 342 C 258 348, 274 350, 294 346 L 306 340 C 302 332, 294 330, 288 326 C 282 302, 292 276, 276 250 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 178 198 C 160 202, 150 212, 146 222 L 154 224 L 164 214 L 182 210 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Blazing 3-layer fire breath blasting from roaring jaws
      { id: 'fire-outer', d: 'M 134 114 C 102 104, 70 86, 36 86 C 54 102, 34 112, 18 122 C 42 128, 30 144, 24 158 C 52 154, 62 170, 50 184 C 82 172, 108 158, 138 144 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 4 },
      { id: 'fire-mid', d: 'M 136 120 C 110 114, 84 104, 58 106 C 72 118, 52 126, 44 136 C 66 138, 62 152, 74 160 C 96 152, 118 144, 138 136 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 3 },
      { id: 'fire-core', d: 'M 138 124 C 118 122, 98 118, 84 126 C 98 134, 96 142, 114 142 C 124 140, 132 136, 140 132 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      { id: 'fire-sparks', d: 'M 28 74 A 4 4 0 1 0 36 74 A 4 4 0 1 0 28 74 Z M 44 192 A 3.5 3.5 0 1 0 51 192 A 3.5 3.5 0 1 0 44 192 Z M 74 78 A 3 3 0 1 0 80 78 A 3 3 0 1 0 74 78 Z', fillRole: 'fire-mid', stroke: '#EA580C', strokeWidth: 2 },
      // Inner roaring crimson mouth + tongue + upper/lower teeth
      { id: 'mouth-in', d: 'M 122 106 C 148 106, 178 110, 194 126 C 176 142, 150 148, 128 146 C 134 132, 134 118, 122 106 Z', fillRole: 'mouth', strokeWidth: 4 },
      { id: 'tongue', d: 'M 144 142 C 156 128, 174 126, 186 132 C 174 142, 158 146, 144 142 Z', fillRole: 'tongue', strokeWidth: 2.5 },
      { id: 'teeth-up', d: 'M 126 112 L 132 123 L 138 113 L 144 124 L 150 114 L 156 125 L 163 115 L 170 124 L 177 116', fillRole: 'bone', strokeWidth: 2.4 },
      { id: 'teeth-low', d: 'M 134 144 L 140 135 L 146 144 L 152 135 L 158 143 L 165 135 L 171 141', fillRole: 'bone', strokeWidth: 2.2 },
      // SEAMLESS unified head + neck + muscular back + sweeping tail + near hind leg + belly!
      {
        id: 'body-silhouette',
        d: 'M 120 96 C 126 78, 148 68, 174 68 C 194 68, 212 76, 224 94 C 234 116, 240 144, 260 164 C 292 184, 336 184, 382 152 C 360 194, 326 220, 286 232 C 272 246, 256 266, 248 294 C 244 312, 232 332, 234 348 L 248 356 L 194 358 C 186 352, 192 342, 206 338 L 214 316 C 218 296, 198 278, 196 254 C 176 244, 166 222, 174 196 C 180 174, 186 154, 174 146 C 154 152, 134 154, 124 146 C 122 138, 132 138, 148 138 C 166 138, 184 134, 192 124 C 182 114, 152 112, 122 112 C 114 110, 114 102, 120 96 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Contoured underbelly scales (smoothly tucked inside chest/belly/tail)
      { id: 'belly', d: 'M 178 202 C 184 226, 192 244, 206 252 C 206 236, 204 218, 198 200 C 190 198, 182 198, 178 202 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Tiny iconic two-clawed near arm (open shoulder merge)
      { id: 'near-arm', d: 'M 192 198 C 176 212, 162 222, 154 232 L 160 238 L 168 228 L 166 240 L 174 236 L 182 222 C 190 216, 198 212, 204 206', fillRole: 'primary', strokeWidth: 4.2 },
      // Sharp foot claws
      { id: 'foot-claws', d: 'M 194 356 L 180 362 L 194 348 Z M 208 357 L 198 364 L 214 352 Z M 244 354 L 256 360 L 246 346 Z', fillRole: 'bone', strokeWidth: 2.5 },
      // Open anatomical muscle & skin crease lines (NO hard cut-off across hip!)
      { id: 'muscle-lines', d: 'M 218 208 C 238 210, 256 226, 254 252 M 206 254 C 218 272, 224 288, 220 308 M 204 128 C 212 146, 214 166, 208 184 M 272 204 C 304 206, 336 196, 362 174 M 156 80 C 172 74, 192 78, 202 90', fillRole: 'none', strokeWidth: 2.8 },
      // Fierce reptilian eye + nostril
      { id: 'eye-ring', d: 'M 176 90 A 8 7 0 1 0 192 90 A 8 7 0 1 0 176 90 Z', fillRole: 'fire-mid', strokeWidth: 2.5 },
      { id: 'eye-pupil', d: 'M 181 90 A 3 5.5 0 1 0 187 90 A 3 5.5 0 1 0 181 90 Z', fillRole: 'ink', strokeWidth: 1.5 },
      { id: 'eye-gleam', d: 'M 180 87 A 2 2 0 1 0 184 87 A 2 2 0 1 0 180 87 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 130 94 C 134 90, 140 90, 142 95 C 138 97, 132 97, 130 94 Z', fillRole: 'ink', strokeWidth: 1.8 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Seamless T-Rex Silhouette', titleUr: 'ٹی ریکس کا مکمل جسم، گردن اور ٹانگ بنائیں', instructionEn: 'Flow smoothly from the roaring skull down the back, tail, and muscular leg in one piece.', instructionUr: 'سر سے گردن، کمر، دُم اور ٹانگ کو ایک ہموار لکیر میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.56, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '2', x: 0.54, y: 0.52, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: 'V', patternType: 'letter', titleEn: 'Add Roaring Jaws, Teeth & Eye', titleUr: 'کھلا جبڑا، تیز دانت اور شکاری آنکھ بنائیں', instructionEn: 'Fill the wide-open mouth with sharp fangs, tongue, muscle folds, and fierce eye.', instructionUr: 'کھلے منہ میں دانت، زبان، پٹھوں کی لکیریں اور آنکھ بنائیں۔', pathIds: ['mouth-in', 'tongue', 'teeth-up', 'teeth-low', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.42, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: 'V', x: 0.38, y: 0.32, scale: 0.16, rotation: 90 }, durationSec: 2.4 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Blast Blazing Fire Breath & Sparks', titleUr: 'منہ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Sweep three vivid layers of roaring fire flames and embers bursting from the jaws!', instructionUr: 'منہ سے آگ کے تیز شعلے اور چنگاریاں بنائیں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core', 'fire-sparks'], anchorX: 0.2, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: 'S', x: 0.2, y: 0.34, scale: 0.22, rotation: 90 }, durationSec: 2.4 },
    ],
  },

  // 2. Triceratops (Charging Realistic Stance)
  {
    key: 'triceratops',
    category: 'dinosaurs',
    nameEn: 'Triceratops',
    nameUr: 'ٹرائی سیراٹاپس',
    mainPattern: 'Oval',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      // Shaded far front & hind legs
      { id: 'far-leg1', d: 'M 170 264 C 166 294, 168 318, 162 344 L 194 344 C 198 318, 200 290, 200 264 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 262 256 C 270 288, 268 316, 264 344 L 296 344 C 300 316, 298 286, 290 256 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Far brow horn behind skull
      { id: 'brow-horn-far', d: 'M 122 146 C 102 120, 82 100, 56 88 C 72 112, 88 134, 108 156 Z', fillRole: 'bone', strokeWidth: 4 },
      // SEAMLESS muscular quadruped body + tail + integrated near hind leg + near front leg!
      {
        id: 'body-silhouette',
        d: 'M 148 168 C 188 140, 256 142, 298 176 C 324 198, 348 220, 382 230 C 354 248, 326 254, 296 258 C 288 282, 282 316, 282 354 L 244 354 C 242 326, 240 298, 240 274 C 216 280, 190 278, 174 270 C 174 298, 172 328, 170 354 L 134 354 C 134 322, 134 292, 140 264 C 132 246, 132 194, 148 168 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Iconic scalloped protective bone frill with edge knobs
      {
        id: 'frill',
        d: 'M 122 152 C 122 116, 142 88, 166 86 C 176 86, 182 96, 188 102 C 198 108, 200 120, 198 132 C 204 144, 202 158, 194 170 C 194 184, 184 196, 170 202 C 154 214, 138 214, 126 206 Z',
        fillRole: 'secondary',
        strokeWidth: 4.8,
      },
      { id: 'frill-detail', d: 'M 144 108 C 164 102, 182 118, 182 146 C 182 168, 168 188, 150 194 M 148 134 L 176 128 M 148 158 L 178 160', fillRole: 'none', strokeWidth: 2.8 },
      // Sculpted Triceratops skull + hooked beak (smoothly overlapping frill base)
      {
        id: 'head',
        d: 'M 48 206 C 54 184, 72 172, 92 160 C 108 144, 132 142, 148 154 C 158 172, 156 198, 144 216 C 124 232, 92 238, 64 232 C 48 228, 42 218, 48 206 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      { id: 'brow-horn-near', d: 'M 106 154 C 84 128, 62 112, 34 104 C 52 128, 72 146, 94 166 Z', fillRole: 'bone', strokeWidth: 4.2 },
      { id: 'nose-horn', d: 'M 64 186 L 38 164 L 54 202 Z', fillRole: 'bone', strokeWidth: 4 },
      { id: 'beak-line', d: 'M 46 216 C 68 222, 94 222, 118 214', fillRole: 'none', strokeWidth: 3.4 },
      // Elephantine ivory toenails
      { id: 'toenails', d: 'M 134 348 C 138 342, 144 342, 146 354 M 150 348 C 154 342, 160 342, 162 354 M 244 348 C 248 342, 254 342, 256 354 M 260 348 C 264 342, 270 342, 272 354', fillRole: 'bone', strokeWidth: 2.4 },
      // Natural open muscle folds along haunch, shoulder & flank (ZERO cut-off lines!)
      { id: 'muscle-lines', d: 'M 240 274 C 240 242, 254 214, 276 206 M 172 270 C 176 244, 184 226, 196 216 M 204 176 C 212 204, 212 232, 206 254 M 226 176 C 232 204, 232 228, 226 248', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 98 184 A 7 6.5 0 1 0 112 184 A 7 6.5 0 1 0 98 184 Z', fillRole: 'fire-mid', strokeWidth: 2.4 },
      { id: 'eye-pupil', d: 'M 102.5 184 A 3 4 0 1 0 108.5 184 A 3 4 0 1 0 102.5 184 Z', fillRole: 'ink', strokeWidth: 1.5 },
      { id: 'eye-gleam', d: 'M 102 182 A 1.8 1.8 0 1 0 105.6 182 A 1.8 1.8 0 1 0 102 182 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 62 200 A 3.5 2.5 0 1 0 69 200 A 3.5 2.5 0 1 0 62 200 Z', fillRole: 'ink', strokeWidth: 1.8 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Seamless Body & Pillar Legs', titleUr: 'بھاری جسم اور جڑی ہوئی ٹانگیں بنائیں', instructionEn: 'Flow the massive back, tail, and integrated sturdy legs in one continuous silhouette.', instructionUr: 'مضبوط کمر، دُم اور ٹانگوں کو بغیر کسی اضافی کٹ کے ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'muscle-lines'], anchorX: 0.56, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.58, y: 0.54, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Add Scalloped Bone Frill & Skull', titleUr: 'گردن کی مضبوط ڈھال اور چہرہ بنائیں', instructionEn: 'Draw the ribbed protective crown frill, beaked snout, and fierce eye.', instructionUr: 'سر کے پیچھے ڈھال، چونچ نما منہ اور آنکھ بنائیں۔', pathIds: ['frill', 'frill-detail', 'head', 'beak-line', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.34, anchorY: 0.44, showGuide: true, guideOverlay: { symbol: 'D', x: 0.38, y: 0.38, scale: 0.24 }, durationSec: 2.5 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Crown with Three Ivory Horns', titleUr: 'تین لمبے نوکیلے سینگ بنائیں', instructionEn: 'Add two long forward brow horns and the sharp nasal horn.', instructionUr: 'ماتھے پر دو لمبے اور ناک پر ایک تیز سینگ بنائیں۔', pathIds: ['brow-horn-far', 'brow-horn-near', 'nose-horn'], anchorX: 0.2, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.2, y: 0.34, scale: 0.16 }, durationSec: 2.1 },
    ],
  },

  // 3. Stegosaurus (Realistic Arched Profile)
  {
    key: 'stegosaurus',
    category: 'dinosaurs',
    nameEn: 'Stegosaurus',
    nameUr: 'سٹیگوسارس',
    mainPattern: '⌒',
    accessorySpot: { x: 84, y: 74 },
    paths: [
      // Back row of staggered plates (shaded secondary)
      { id: 'far-plates', d: 'M 122 184 L 116 144 L 142 150 L 144 176 Z M 162 154 L 168 102 L 200 112 L 194 148 Z M 212 146 L 234 94 L 262 110 L 246 156 Z M 266 172 L 292 136 L 312 154 L 290 186 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Front row of tall pentagonal ribbed armor plates
      { id: 'near-plates', d: 'M 100 202 L 94 172 L 116 174 L 120 194 Z M 136 168 L 138 116 L 170 120 L 166 156 Z M 184 148 L 196 86 L 230 96 L 222 148 Z M 238 156 L 262 108 L 288 126 L 270 172 Z M 286 184 L 312 156 L 328 172 L 306 198 Z', fillRole: 'accent', strokeWidth: 4.2 },
      // Four-spike thagomizer tail weapons
      { id: 'tail-spikes', d: 'M 332 204 L 368 168 L 346 212 Z M 348 212 L 384 186 L 356 222 Z M 340 218 L 376 206 L 348 228 Z', fillRole: 'bone', strokeWidth: 3.6 },
      // Far legs shaded behind body
      { id: 'far-leg1', d: 'M 142 268 C 138 298, 138 322, 134 344 L 162 344 C 166 320, 168 294, 168 268 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 248 262 C 254 294, 252 320, 250 344 L 282 344 C 284 318, 282 288, 276 260 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // SEAMLESS Stegosaurus head + neck + high arched back + tail + integrated near hind & front legs!
      {
        id: 'body-silhouette',
        d: 'M 34 242 C 40 222, 62 212, 86 216 C 102 192, 146 146, 210 144 C 264 144, 304 186, 366 214 C 336 232, 304 242, 276 254 C 266 284, 260 320, 260 354 L 222 354 C 220 322, 218 292, 220 272 C 194 278, 162 276, 146 268 C 144 298, 142 326, 140 354 L 108 354 C 108 322, 108 292, 114 264 C 98 258, 86 256, 70 260 C 50 262, 34 254, 34 242 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Plate ribs + subtle curved hip/shoulder/neck muscle folds (NO cut-off seams!)
      { id: 'muscle-lines', d: 'M 220 272 C 218 238, 230 206, 254 198 M 146 268 C 148 242, 152 228, 164 218 M 204 146 L 208 102 M 154 156 L 154 126 M 256 160 L 268 124 M 42 250 C 58 252, 74 250, 86 244 M 176 178 C 182 206, 182 232, 178 254', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'toenails', d: 'M 108 348 C 112 342, 118 342, 120 354 M 124 348 C 128 342, 134 342, 136 354 M 224 348 C 228 342, 234 342, 236 354 M 240 348 C 244 342, 250 342, 252 354', fillRole: 'bone', strokeWidth: 2.4 },
      { id: 'eye', d: 'M 58 234 A 5.5 5.5 0 1 0 69 234 A 5.5 5.5 0 1 0 58 234 Z', fillRole: 'ink', strokeWidth: 2.2 },
      { id: 'eye-gleam', d: 'M 60.5 232 A 1.8 1.8 0 1 0 64.1 232 A 1.8 1.8 0 1 0 60.5 232 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '⌒', patternType: 'shape', titleEn: 'Draw Seamless Arched Body & Legs', titleUr: 'اونچی کمر، سر اور جڑی ہوئی ٹانگیں بنائیں', instructionEn: 'Draw the small head, arched back, tapering tail, and smooth integrated legs together.', instructionUr: 'چھوٹے سر سے اونچی کمر، دُم اور ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'eye', 'eye-gleam'], anchorX: 0.5, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: '⌒', shapeKind: 'arch', x: 0.5, y: 0.52, scale: 0.36 }, durationSec: 2.8 },
      { patternSymbol: '◇', patternType: 'shape', titleEn: 'Add Double-Row Back Plates', titleUr: 'کمر پر دوہری قطار کی پلیٹیں بنائیں', instructionEn: 'Layer alternating tall ribbed armor plates down the spine with natural shading.', instructionUr: 'کمر کے اوپر دو قطاروں میں نوکیلی پلیٹیں اور لکیریں بنائیں۔', pathIds: ['far-plates', 'near-plates', 'muscle-lines'], anchorX: 0.52, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: '◇', shapeKind: 'diamond', x: 0.52, y: 0.34, scale: 0.18 }, durationSec: 2.6 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Defensive Tail Spikes', titleUr: 'دُم کے تیز کانٹے بنائیں', instructionEn: 'Finish the tail tip with sharp ivory thagomizer spikes.', instructionUr: 'دُم کے سرے پر تیز دفاعی کانٹے بنائیں۔', pathIds: ['tail-spikes'], anchorX: 0.88, anchorY: 0.5, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.88, y: 0.5, scale: 0.12 }, durationSec: 1.8 },
    ],
  },

  // 4. Brachiosaurus (Towering Upright Giant)
  {
    key: 'brachiosaurus',
    category: 'dinosaurs',
    nameEn: 'Brachiosaurus',
    nameUr: 'بریکیوسارس (لمبی گردن)',
    mainPattern: '6',
    accessorySpot: { x: 310, y: 80 },
    paths: [
      { id: 'far-leg1', d: 'M 192 248 L 194 348 L 222 348 L 224 252 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 268 270 L 270 348 L 296 348 L 296 270 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // SEAMLESS domed crest head + towering giraffe-like S-neck + sloping torso + tail + tall integrated legs!
      {
        id: 'body-silhouette',
        d: 'M 64 78 C 70 62, 86 58, 100 50 C 114 38, 134 40, 144 54 C 154 74, 164 118, 186 164 C 220 176, 266 202, 304 236 C 332 260, 358 274, 384 278 C 354 292, 322 288, 290 278 C 284 302, 282 328, 282 358 L 248 358 C 246 330, 246 302, 246 280 C 226 282, 206 276, 194 268 C 194 298, 194 328, 194 358 L 158 358 C 158 320, 158 276, 162 240 C 148 202, 134 140, 118 88 C 102 94, 80 96, 66 90 C 60 86, 60 82, 64 78 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Soft ventral throat/chest highlight + dappled skin markings
      { id: 'belly-neck', d: 'M 122 92 C 138 144, 152 198, 166 238 C 174 228, 174 202, 164 166 C 152 132, 140 106, 128 90 Z', fillRole: 'accent', strokeWidth: 2.4 },
      { id: 'spots', d: 'M 212 204 A 10 7 0 1 0 232 204 A 10 7 0 1 0 212 204 Z M 242 222 A 11 7 0 1 0 264 222 A 11 7 0 1 0 242 222 Z M 206 232 A 8 6 0 1 0 222 232 A 8 6 0 1 0 206 232 Z', fillRole: 'secondary', strokeWidth: 2.2 },
      // Natural open shoulder, hip & neck skin folds
      { id: 'muscle-lines', d: 'M 194 268 C 196 238, 198 214, 186 196 M 246 280 C 248 256, 256 238, 272 232 M 130 120 C 140 116, 148 118, 154 124 M 142 152 C 152 148, 162 150, 168 156 M 68 84 C 82 86, 98 84, 112 78', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'toenails', d: 'M 160 352 C 164 346, 170 346, 172 358 M 176 352 C 180 346, 186 346, 188 358 M 250 352 C 254 346, 260 346, 262 358 M 266 352 C 270 346, 276 346, 278 358', fillRole: 'bone', strokeWidth: 2.4 },
      { id: 'eye', d: 'M 102 64 A 5.5 5.5 0 1 0 113 64 A 5.5 5.5 0 1 0 102 64 Z', fillRole: 'ink', strokeWidth: 2.2 },
      { id: 'eye-gleam', d: 'M 104.5 62 A 1.8 1.8 0 1 0 108.1 62 A 1.8 1.8 0 1 0 104.5 62 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '6', patternType: 'digit', titleEn: 'Sweep Towering Neck & Seamless Legs', titleUr: 'اونچی گردن اور لمبی ٹانگیں ایک ساتھ بنائیں', instructionEn: 'Rise gracefully from the domed head down the long neck, sloping back, and tall pillar legs.', instructionUr: 'گول سر سے اونچی گردن، کمر اور لمبی ٹانگیں بغیر جوڑ کے بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails'], anchorX: 0.48, anchorY: 0.5, showGuide: true, guideOverlay: { symbol: '6', x: 0.46, y: 0.5, scale: 0.38 }, durationSec: 2.8 },
      { patternSymbol: '○', patternType: 'shape', titleEn: 'Add Throat Highlight, Folds & Spots', titleUr: 'گردن کی شکنیں، دھبے اور آنکھ بنائیں', instructionEn: 'Shade the underside of the neck, add natural shoulder creases, spots, and eye.', instructionUr: 'گردن کی لکیریں، قدرتی دھبے اور آنکھ مکمل کریں۔', pathIds: ['belly-neck', 'spots', 'muscle-lines', 'eye', 'eye-gleam'], anchorX: 0.46, anchorY: 0.48, showGuide: false, durationSec: 2.2 },
    ],
  },

  // 5. Diplodocus (Whip-Tail Grazing Stance)
  {
    key: 'diplodocus',
    category: 'dinosaurs',
    nameEn: 'Diplodocus',
    nameUr: 'ڈپلوڈوکس (چابک دُم)',
    mainPattern: 'S',
    accessorySpot: { x: 200, y: 74 },
    paths: [
      { id: 'far-leg1', d: 'M 150 256 L 148 338 L 174 338 L 176 256 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 228 248 L 230 338 L 256 338 L 254 248 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // SEAMLESS grazing head + sweeping low S-neck + arched hips + looping whip tail + integrated legs!
      {
        id: 'body-silhouette',
        d: 'M 26 176 C 34 162, 54 160, 70 168 C 96 180, 122 192, 148 184 C 180 156, 226 154, 256 184 C 292 218, 336 226, 376 164 C 362 216, 324 252, 266 252 C 254 278, 246 314, 244 348 L 210 348 C 210 318, 208 286, 210 264 C 190 270, 170 268, 158 262 C 156 292, 154 322, 152 348 L 122 348 C 122 316, 124 282, 130 248 C 104 222, 82 204, 56 196 C 36 196, 22 188, 26 176 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Delicate dorsal spine line & curved thigh/shoulder folds
      { id: 'muscle-lines', d: 'M 152 178 C 184 150, 224 150, 252 178 M 210 264 C 210 236, 220 212, 242 204 M 158 262 C 158 238, 162 224, 172 214 M 30 184 C 46 186, 58 184, 68 180', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'belly', d: 'M 162 256 C 178 264, 196 264, 208 258 C 196 248, 176 248, 162 256 Z', fillRole: 'accent', strokeWidth: 2.2 },
      { id: 'toenails', d: 'M 124 342 C 128 336, 134 336, 136 348 M 138 342 C 142 336, 148 336, 150 348 M 212 342 C 216 336, 222 336, 224 348 M 228 342 C 232 336, 238 336, 240 348', fillRole: 'bone', strokeWidth: 2.3 },
      { id: 'eye', d: 'M 46 174 A 5 5 0 1 0 56 174 A 5 5 0 1 0 46 174 Z', fillRole: 'ink', strokeWidth: 2 },
      { id: 'eye-gleam', d: 'M 48 172.5 A 1.6 1.6 0 1 0 51.2 172.5 A 1.6 1.6 0 1 0 48 172.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Sweep Long "S" Neck, Whip Tail & Legs', titleUr: 'لمبی گردن، چابک دُم اور جڑی ہوئی ٹانگیں بنائیں', instructionEn: 'Draw the low grazing head, arched hips, curling whip tail, and four grounded legs seamlessly.', instructionUr: 'جھکی گردن، چابک دُم اور چاروں ٹانگیں ایک ہموار خاکے میں بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails'], anchorX: 0.52, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'S', x: 0.54, y: 0.54, scale: 0.34, rotation: 90 }, durationSec: 2.8 },
      { patternSymbol: '⌒', patternType: 'shape', titleEn: 'Add Spine Ridge, Muscle Folds & Eye', titleUr: 'کمر کی لکیر، پٹھے اور آنکھ مکمل کریں', instructionEn: 'Sketch natural hip/shoulder creases, dorsal ridge, and gentle grazing eye.', instructionUr: 'کمر کی ابھری لکیر، پٹھوں کے موڑ اور آنکھ بنائیں۔', pathIds: ['belly', 'muscle-lines', 'eye', 'eye-gleam'], anchorX: 0.45, anchorY: 0.48, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 6. Velociraptor (Dynamic Sprinting Feathered Hunter)
  {
    key: 'velociraptor',
    category: 'dinosaurs',
    nameEn: 'Velociraptor',
    nameUr: 'ویلوسریپٹر (تیز شکاری)',
    mainPattern: 'S',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      // Far sprinting leg kicked back
      { id: 'far-leg', d: 'M 206 232 L 236 270 L 214 316 L 194 328 L 204 338 L 230 326 L 254 268 L 224 226 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      // Feathered tail fan
      { id: 'tail-feathers', d: 'M 308 152 C 334 134, 368 130, 382 146 C 368 164, 336 172, 306 164 Z', fillRole: 'accent', strokeWidth: 3.8 },
      // Open snapping mouth + teeth
      { id: 'mouth-in', d: 'M 40 132 L 96 132 L 88 148 L 46 146 Z', fillRole: 'mouth', strokeWidth: 3 },
      { id: 'teeth', d: 'M 46 132 L 52 140 L 58 132 L 64 140 L 70 132 L 76 139 L 82 132', fillRole: 'bone', strokeWidth: 2 },
      // SEAMLESS sprinting head + S-neck + horizontal balance tail + muscular running hind leg + curved toes!
      {
        id: 'body-silhouette',
        d: 'M 34 124 C 52 104, 88 96, 118 108 C 138 124, 152 162, 198 174 C 246 180, 304 162, 362 146 C 328 182, 276 206, 224 222 C 216 244, 212 268, 196 306 L 196 346 L 160 346 C 154 340, 160 332, 172 330 L 180 296 C 186 274, 170 256, 168 232 C 148 228, 134 212, 128 190 C 122 168, 116 148, 102 146 C 80 152, 54 152, 40 144 C 44 138, 66 140, 88 138 L 94 132 L 38 132 C 32 130, 32 126, 34 124 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Famous raised razor-sharp sickle claw on near foot
      { id: 'sickle-claw', d: 'M 174 328 C 156 322, 142 308, 136 296 C 148 298, 160 308, 174 318 Z', fillRole: 'bone', strokeWidth: 3.4 },
      // Feathered wing-arm with 3 curved claws
      { id: 'wing-arm', d: 'M 148 198 C 124 206, 104 222, 108 242 C 124 246, 144 236, 158 214', fillRole: 'accent', strokeWidth: 4 },
      { id: 'hand-claws', d: 'M 110 238 L 94 246 L 108 244 M 116 244 L 102 254 L 118 248', fillRole: 'bone', strokeWidth: 2.5 },
      // Feathered crest + open hip/thigh & tail muscle lines
      { id: 'muscle-lines', d: 'M 106 104 L 128 84 L 122 104 L 142 92 L 130 112 M 176 202 C 194 204, 208 218, 206 242 M 180 252 C 188 268, 188 286, 184 300 M 322 150 L 366 144 M 324 158 L 362 156', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 84 116 A 6.5 6 0 1 0 97 116 A 6.5 6 0 1 0 84 116 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 88.5 116 A 2.5 4.5 0 1 0 93.5 116 A 2.5 4.5 0 1 0 88.5 116 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 87.5 113.5 A 1.8 1.8 0 1 0 91.1 113.5 A 1.8 1.8 0 1 0 87.5 113.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Draw Sprinting Raptor Silhouette', titleUr: 'دوڑتا ہوا شکاری جسم اور ٹانگ بنائیں', instructionEn: 'Sweep the hunter skull, S-curved neck, balance tail, and sprinting leg in one organic flow.', instructionUr: 'سر، گردن، لمبی دُم اور دوڑتی ہوئی ٹانگ ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'tail-feathers', 'body-silhouette'], anchorX: 0.52, anchorY: 0.48, showGuide: true, guideOverlay: { symbol: 'S', x: 0.52, y: 0.46, scale: 0.34, rotation: 75 }, durationSec: 2.7 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Sickle Claw & Feathered Arm', titleUr: 'درانتی پنجہ اور پروں والا بازو بنائیں', instructionEn: 'Draw the curved sickle toe claw, feathered wing-arm, and hip muscle creases.', instructionUr: 'مڑا ہوا تیز پنجہ، پروں والا بازو اور پٹھے بنائیں۔', pathIds: ['sickle-claw', 'wing-arm', 'hand-claws', 'muscle-lines'], anchorX: 0.42, anchorY: 0.72, showGuide: true, guideOverlay: { symbol: 'C', x: 0.4, y: 0.78, scale: 0.14 }, durationSec: 2.3 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Finish Snapping Teeth & Raptor Eye', titleUr: 'تیز دانت اور شکاری آنکھ مکمل کریں', instructionEn: 'Add sharp teeth in the snapping jaws and a fierce golden predator eye.', instructionUr: 'کھلے جبڑے میں دانت اور چمکدار شکاری آنکھ بنائیں۔', pathIds: ['mouth-in', 'teeth', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.22, anchorY: 0.32, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 7. Ankylosaurus (Armored Prehistoric Tank)
  {
    key: 'ankylosaurus',
    category: 'dinosaurs',
    nameEn: 'Ankylosaurus',
    nameUr: 'اینکائیلوسارس (بکتر بند)',
    mainPattern: 'D',
    accessorySpot: { x: 84, y: 76 },
    paths: [
      // Back row of dorsal spikes peeking over shell
      { id: 'far-spikes', d: 'M 122 184 L 116 156 L 140 168 Z M 156 158 L 164 128 L 182 150 Z M 198 150 L 208 122 L 222 150 Z M 238 158 L 254 134 L 260 168 Z', fillRole: 'bone', strokeWidth: 3.6 },
      { id: 'far-leg1', d: 'M 140 268 L 136 336 L 164 336 L 166 268 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 226 268 L 228 336 L 256 336 L 254 268 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Heavy rigid tail & massive bony club weapon
      { id: 'tail-club', d: 'M 268 228 C 296 232, 322 232, 344 224 C 358 208, 382 214, 382 236 C 382 256, 358 262, 342 246 C 318 248, 290 252, 260 256 Z', fillRole: 'secondary', strokeWidth: 4.8 },
      // SEAMLESS heavy armored body + integrated stout near legs!
      {
        id: 'body-silhouette',
        d: 'M 100 226 C 108 176, 152 148, 204 148 C 254 148, 286 184, 286 242 C 282 256, 266 266, 246 270 L 244 346 L 210 346 C 210 318, 208 294, 208 274 C 186 278, 164 278, 148 274 L 146 346 L 114 346 C 114 316, 114 288, 116 268 C 102 260, 96 246, 100 226 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Armored osteoderm bands & lateral flank spikes
      { id: 'armor-studs', d: 'M 134 214 L 154 202 L 158 224 Z M 184 206 L 204 194 L 208 216 Z M 234 214 L 254 202 L 256 224 Z M 118 250 L 142 242 L 138 260 Z M 174 246 L 198 238 L 194 256 Z M 230 246 L 254 238 L 250 256 Z', fillRole: 'accent', strokeWidth: 3 },
      { id: 'shell-lines', d: 'M 146 164 C 154 198, 154 232, 148 266 M 198 154 C 204 192, 204 232, 198 268 M 244 166 C 250 198, 250 232, 244 264 M 356 222 C 366 228, 366 242, 356 248', fillRole: 'none', strokeWidth: 2.6 },
      // Horned armored skull
      { id: 'head', d: 'M 28 236 C 34 208, 66 196, 100 206 C 114 214, 116 240, 100 254 C 78 266, 44 260, 28 246 Z', fillRole: 'primary', strokeWidth: 4.8 },
      { id: 'head-horns', d: 'M 90 204 L 114 184 L 106 214 Z M 92 248 L 114 264 L 104 238 Z', fillRole: 'bone', strokeWidth: 3.4 },
      { id: 'toenails', d: 'M 116 340 C 120 334, 126 334, 128 346 M 130 340 C 134 334, 140 334, 142 346 M 212 340 C 216 334, 222 334, 224 346 M 228 340 C 232 334, 238 334, 240 346', fillRole: 'bone', strokeWidth: 2.3 },
      { id: 'eye', d: 'M 60 226 A 6 6 0 1 0 72 226 A 6 6 0 1 0 60 226 Z', fillRole: 'ink', strokeWidth: 2.2 },
      { id: 'eye-gleam', d: 'M 62.5 224 A 1.8 1.8 0 1 0 66.1 224 A 1.8 1.8 0 1 0 62.5 224 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Draw Armored Shell & Integrated Legs', titleUr: 'بکتر بند جسم اور مضبوط ٹانگیں بنائیں', instructionEn: 'Draw the heavy domed carapace flowing cleanly down into stout muscular legs.', instructionUr: 'مضبوط بکتر بند گنبد اور چاروں ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'shell-lines'], anchorX: 0.48, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'D', x: 0.48, y: 0.54, scale: 0.34, rotation: -90 }, durationSec: 2.6 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Spikes, Studs & Bone Tail Club', titleUr: 'کانٹے اور گرز والی دُم بنائیں', instructionEn: 'Armor the back with sharp bone spikes, studs, and the smashing tail club.', instructionUr: 'کمر پر کانٹے، ابھار اور بھاری گرز والی دُم بنائیں۔', pathIds: ['far-spikes', 'armor-studs', 'tail-club'], anchorX: 0.68, anchorY: 0.48, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.52, y: 0.36, scale: 0.14 }, durationSec: 2.5 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Add Horned Head & Eye', titleUr: 'سینگوں والا سر اور آنکھ مکمل کریں', instructionEn: 'Attach the wide horned armored skull and alert eye.', instructionUr: 'آگے سینگوں والا سر اور آنکھ بنا کر مکمل کریں۔', pathIds: ['head', 'head-horns', 'eye', 'eye-gleam'], anchorX: 0.2, anchorY: 0.58, showGuide: false, durationSec: 2.1 },
    ],
  },

  // 8. Fire-Breathing Spinosaurus (River King)
  {
    key: 'spinosaurus',
    category: 'dinosaurs',
    nameEn: 'Fire-Breathing Spinosaurus',
    nameUr: 'آگ اُگلتا سپائنوسارس',
    mainPattern: 'D',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      // Towering ribbed dorsal sail
      { id: 'sail', d: 'M 176 172 C 180 78, 262 66, 288 176 Z', fillRole: 'accent', strokeWidth: 4.8 },
      { id: 'sail-ribs', d: 'M 196 168 L 198 102 M 218 168 L 220 84 M 240 168 L 244 88 M 262 172 L 266 112 M 278 174 L 280 140', fillRole: 'none', strokeWidth: 3 },
      // Far hind leg & far arm
      { id: 'far-leg', d: 'M 250 258 C 260 288, 258 316, 268 342 L 246 348 L 288 348 C 286 318, 286 286, 274 252 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Blazing fire jet blasting from long crocodile jaws
      { id: 'fire-outer', d: 'M 94 148 C 68 140, 42 128, 16 132 C 30 146, 18 158, 16 172 C 38 174, 34 190, 44 202 C 66 190, 84 180, 104 170 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 3.8 },
      { id: 'fire-mid', d: 'M 98 154 C 78 148, 56 144, 38 150 C 50 160, 42 172, 56 180 C 72 174, 88 168, 102 164 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 2.6 },
      { id: 'fire-core', d: 'M 100 158 C 86 156, 72 156, 62 162 C 74 168, 86 168, 100 164 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      // Inner mouth + teeth
      { id: 'mouth-in', d: 'M 92 150 L 154 150 L 146 170 L 96 172 Z', fillRole: 'mouth', strokeWidth: 3.5 },
      { id: 'teeth', d: 'M 96 150 L 102 160 L 108 150 L 114 160 L 120 150 L 126 159 L 132 150 L 138 159 L 144 150', fillRole: 'bone', strokeWidth: 2.2 },
      // SEAMLESS crocodile head + arched neck + long body + aquatic paddle tail + integrated near hind leg!
      {
        id: 'body-silhouette',
        d: 'M 86 144 C 108 128, 138 122, 164 130 C 176 142, 182 162, 198 168 C 234 164, 272 168, 304 188 C 334 202, 362 198, 384 182 C 370 218, 336 240, 294 248 C 272 254, 254 268, 248 296 C 244 316, 238 334, 238 352 L 252 358 L 198 358 C 192 352, 198 342, 212 340 L 218 310 C 218 288, 202 272, 200 254 C 180 248, 166 232, 164 206 C 162 186, 158 176, 146 174 C 126 178, 106 178, 94 172 C 98 166, 118 166, 142 164 L 152 154 L 90 154 C 82 152, 82 146, 86 144 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Clawed river-hunting arm (open shoulder merge)
      { id: 'near-arm', d: 'M 184 220 C 166 234, 154 252, 148 268 L 156 274 L 164 262 L 164 276 L 172 268 L 176 254 C 184 242, 192 234, 198 228', fillRole: 'primary', strokeWidth: 4.2 },
      // Open hip/thigh/rib muscle creases + snout crest
      { id: 'muscle-lines', d: 'M 212 208 C 234 210, 250 226, 248 252 M 204 254 C 214 272, 218 290, 216 308 M 292 214 C 322 216, 350 208, 372 194 M 136 124 L 146 116 L 154 128', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 142 138 A 6 5.5 0 1 0 154 138 A 6 5.5 0 1 0 142 138 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 146 138 A 2.2 4 0 1 0 150.4 138 A 2.2 4 0 1 0 146 138 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 145.5 136 A 1.6 1.6 0 1 0 148.7 136 A 1.6 1.6 0 1 0 145.5 136 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Draw Tall Ribbed "D" Sail', titleUr: 'کمر کا بڑا بادبان اور لکیریں بنائیں', instructionEn: 'Sketch the towering fan sail and long vertical spine ribs along the back.', instructionUr: 'کمر کے اوپر بڑا بادبان اور اس کی سیدھی لکیریں بنائیں۔', pathIds: ['sail', 'sail-ribs'], anchorX: 0.58, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: 'D', x: 0.58, y: 0.32, scale: 0.28, rotation: -90 }, durationSec: 2.3 },
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Shape Seamless Crocodile Snout, Body & Leg', titleUr: 'مگرمچھ جیسا سر، جسم اور ٹانگ بنائیں', instructionEn: 'Flow smoothly from the long predator snout down the body, paddle tail, and strong hind leg.', instructionUr: 'لمبے منہ سے جسم، تیرنے والی دُم اور ٹانگ ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'body-silhouette', 'near-arm', 'muscle-lines', 'mouth-in', 'teeth', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.54, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: '2', x: 0.54, y: 0.54, scale: 0.32 }, durationSec: 2.8 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Blast Roaring Fire Stream', titleUr: 'منہ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Add blazing orange, yellow, and white-hot flames shooting from the open jaws.', instructionUr: 'کھلے جبڑے سے نکلتی ہوئی آگ کے شعلے بنائیں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core'], anchorX: 0.16, anchorY: 0.42, showGuide: true, guideOverlay: { symbol: 'S', x: 0.16, y: 0.42, scale: 0.18, rotation: 90 }, durationSec: 2.1 },
    ],
  },

  // 9. Parasaurolophus (Standing Proud Bipedal Pose)
  {
    key: 'parasaurolophus',
    category: 'dinosaurs',
    nameEn: 'Parasaurolophus',
    nameUr: 'پیراسارولوفس (تاج والا)',
    mainPattern: 'C',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 224 252 C 234 282, 230 314, 240 342 L 218 348 L 260 348 C 258 318, 256 284, 246 250 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 142 204 L 116 246 L 128 252 L 154 214 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Iconic sweeping hollow trumpet head crest
      { id: 'crest', d: 'M 102 96 C 142 74, 186 54, 224 46 C 228 56, 218 70, 196 82 C 164 98, 132 114, 112 122 Z', fillRole: 'accent', strokeWidth: 4.4 },
      // SEAMLESS duck-billed skull + S-neck + rounded torso + long balance tail + integrated muscular hind leg!
      {
        id: 'body-silhouette',
        d: 'M 42 134 C 54 114, 84 94, 114 96 C 128 106, 134 128, 148 152 C 168 178, 204 176, 248 182 C 294 190, 338 206, 382 214 C 346 234, 302 246, 256 254 C 238 264, 226 286, 220 314 L 222 354 L 174 354 C 168 348, 174 338, 188 336 L 194 304 C 194 280, 178 266, 176 248 C 154 240, 138 218, 132 188 C 126 164, 120 148, 108 148 C 86 156, 58 154, 44 146 C 38 142, 38 138, 42 134 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Open-shoulder slender hadrosaur forelimb
      { id: 'near-arm', d: 'M 156 212 C 140 232, 128 254, 122 272 L 136 276 C 144 256, 156 238, 168 224', fillRole: 'primary', strokeWidth: 4.2 },
      // Open hip/thigh muscle creases, crest stripe & duck-bill line
      { id: 'muscle-lines', d: 'M 188 204 C 210 206, 226 222, 224 250 M 184 256 C 192 274, 194 290, 190 308 M 44 142 C 62 146, 82 144, 96 138 M 126 98 C 158 82, 188 68, 212 58', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'belly', d: 'M 146 206 C 154 226, 166 240, 180 246 C 180 232, 176 216, 166 202 Z', fillRole: 'accent', strokeWidth: 2.2 },
      { id: 'eye', d: 'M 86 118 A 6 6 0 1 0 98 118 A 6 6 0 1 0 86 118 Z', fillRole: 'ink', strokeWidth: 2.2 },
      { id: 'eye-gleam', d: 'M 88.5 116 A 1.8 1.8 0 1 0 92.1 116 A 1.8 1.8 0 1 0 88.5 116 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Draw Standing Body, Neck & Leg', titleUr: 'کھڑا جسم، گردن اور مضبوط ٹانگ بنائیں', instructionEn: 'Sweep smoothly from the duck-billed snout down the graceful neck, tail, and muscular hind leg.', instructionUr: 'بطخ نما منہ، مڑی گردن، دُم اور ٹانگ ایک ہموار لکیر میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'near-arm', 'belly'], anchorX: 0.52, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'S', x: 0.52, y: 0.54, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Long Sweeping Trumpet Crest', titleUr: 'سر کا لمبا مڑا ہوا تاج بنائیں', instructionEn: 'Extend the iconic long curved sound crest sweeping far back behind the skull.', instructionUr: 'سر کے پیچھے لمبا خوبصورت تاج اور آنکھ مکمل کریں۔', pathIds: ['crest', 'muscle-lines', 'eye', 'eye-gleam'], anchorX: 0.4, anchorY: 0.24, showGuide: true, guideOverlay: { symbol: 'C', x: 0.42, y: 0.22, scale: 0.22, rotation: -35 }, durationSec: 2.3 },
    ],
  },

  // 10. Fire-Breathing Pteranodon (Soaring Sky Lord)
  {
    key: 'pteranodon',
    category: 'dinosaurs',
    nameEn: 'Fire-Breathing Pteranodon',
    nameUr: 'آگ اُگلتا اُڑتا ڈائناسور',
    mainPattern: 'M',
    accessorySpot: { x: 200, y: 332 },
    paths: [
      // Far swept wing behind body
      { id: 'far-wing', d: 'M 192 162 C 148 92, 90 54, 24 44 C 52 94, 86 138, 128 168 C 148 162, 170 166, 192 178 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Blazing fire jet diving from open sky-lord beak
      { id: 'fire-outer', d: 'M 94 236 C 68 254, 44 276, 22 308 C 46 298, 44 322, 42 342 C 66 322, 82 326, 94 316 C 98 292, 108 266, 118 244 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 3.8 },
      { id: 'fire-mid', d: 'M 100 242 C 80 262, 62 282, 52 308 C 70 298, 76 306, 84 298 C 92 278, 102 260, 110 246 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 2.6 },
      { id: 'fire-core', d: 'M 104 246 C 92 262, 80 278, 76 292 C 88 282, 98 266, 108 252 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      // Open roaring mouth inside long beak
      { id: 'mouth-in', d: 'M 88 228 L 154 202 L 146 226 L 106 244 Z', fillRole: 'mouth', strokeWidth: 3 },
      // SEAMLESS crested head + muscular torso + trailing clawed feet + huge near leathery wing!
      {
        id: 'body-silhouette',
        d: 'M 80 226 C 108 202, 134 182, 160 166 L 238 112 C 218 136, 198 158, 190 174 C 228 122, 294 64, 382 48 C 356 112, 314 166, 260 202 C 244 202, 232 212, 222 224 C 244 236, 266 254, 286 276 L 272 286 L 252 264 L 260 288 L 244 292 L 220 256 C 204 246, 188 232, 174 222 C 154 234, 130 244, 106 246 C 118 234, 136 222, 152 212 L 148 202 C 126 214, 104 224, 80 226 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Wing finger-bone tendons & membrane creases + thumb claw
      { id: 'wing-veins', d: 'M 204 176 C 254 134, 310 92, 368 62 M 238 158 C 266 164, 290 164, 312 154 M 220 174 C 246 184, 268 186, 288 180 M 148 138 C 110 106, 74 78, 38 56 M 286 102 L 296 86 L 302 98', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 158 178 A 6 5.5 0 1 0 170 178 A 6 5.5 0 1 0 158 178 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 162 178 A 2.2 3.8 0 1 0 166.4 178 A 2.2 3.8 0 1 0 162 178 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 161.5 176 A 1.5 1.5 0 1 0 164.5 176 A 1.5 1.5 0 1 0 161.5 176 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'M', patternType: 'letter', titleEn: 'Soar Wide "M" Wings & Crested Body', titleUr: 'پھیلے ہوئے بڑے پر اور تاج والا سر بنائیں', instructionEn: 'Sweep both huge leathery wings, sharp crest, long beak, and trailing feet in one soaring motion.', instructionUr: 'دونوں بڑے پر، نوکیلا تاج اور لمبی چونچ ایک ساتھ بنائیں۔', pathIds: ['far-wing', 'body-silhouette', 'wing-veins', 'mouth-in', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.56, anchorY: 0.36, showGuide: true, guideOverlay: { symbol: 'M', x: 0.52, y: 0.36, scale: 0.38 }, durationSec: 2.8 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Unleash Diving Fireball Breath', titleUr: 'چونچ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Paint a blazing fire jet streaming down from the roaring open beak!', instructionUr: 'کھلی چونچ سے نیچے آتے آگ کے شعلے بنائیں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core'], anchorX: 0.2, anchorY: 0.72, showGuide: true, guideOverlay: { symbol: 'S', x: 0.2, y: 0.72, scale: 0.18 }, durationSec: 2.1 },
    ],
  },

  // 11. Plesiosaurus (Graceful Ocean Swimmer)
  {
    key: 'plesiosaurus',
    category: 'dinosaurs',
    nameEn: 'Plesiosaurus',
    nameUr: 'پلیسیوسارس (سمندری)',
    mainPattern: '2',
    accessorySpot: { x: 320, y: 76 },
    paths: [
      // Shaded far flippers
      { id: 'far-flip1', d: 'M 166 254 C 138 278, 122 308, 120 334 C 146 322, 168 296, 184 264 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      { id: 'far-flip2', d: 'M 258 262 C 254 292, 260 318, 276 336 C 292 316, 294 288, 282 260 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      // SEAMLESS S-necked sea reptile + streamlined body + tail + integrated near front & rear flippers!
      {
        id: 'body-silhouette',
        d: 'M 46 86 C 58 68, 86 64, 108 74 C 122 86, 126 116, 134 150 C 142 184, 162 204, 198 194 C 242 184, 286 198, 326 232 C 348 248, 368 256, 384 256 C 358 274, 326 276, 294 270 C 308 296, 324 326, 326 356 C 296 346, 272 316, 254 280 C 232 286, 206 286, 188 280 C 194 312, 204 342, 194 366 C 166 348, 152 312, 148 268 C 128 246, 114 212, 106 164 C 100 128, 96 104, 86 98 C 68 102, 50 100, 44 92 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Pale aquatic underbelly + flipper shoulder curves + water ripples
      { id: 'belly', d: 'M 152 254 C 186 276, 232 280, 272 266 C 246 260, 196 258, 152 254 Z', fillRole: 'accent', strokeWidth: 2.2 },
      { id: 'muscle-lines', d: 'M 188 280 C 182 254, 186 236, 202 228 M 254 280 C 254 256, 264 240, 280 236 M 50 92 L 82 90 M 54 90 L 58 96 L 62 90 L 66 96 L 70 90 M 148 122 C 154 118, 160 120, 164 124 M 44 294 C 76 284, 102 296, 128 288 M 320 304 C 344 294, 362 304, 380 296', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye', d: 'M 74 78 A 5 5 0 1 0 84 78 A 5 5 0 1 0 74 78 Z', fillRole: 'ink', strokeWidth: 2 },
      { id: 'eye-gleam', d: 'M 76 76.5 A 1.6 1.6 0 1 0 79.2 76.5 A 1.6 1.6 0 1 0 76 76.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Sweep Graceful "2" Neck & Flippers', titleUr: 'لمبی گردن، جسم اور تیرنے والے پر بنائیں', instructionEn: 'Curve seamlessly from the sleek sea head down the S-neck, torso, and sculpted flippers.', instructionUr: 'سمندری سر، لمبی گردن، جسم اور چاروں پر ایک ساتھ بنائیں۔', pathIds: ['far-flip1', 'far-flip2', 'body-silhouette'], anchorX: 0.44, anchorY: 0.5, showGuide: true, guideOverlay: { symbol: '2', x: 0.4, y: 0.48, scale: 0.36 }, durationSec: 2.8 },
      { patternSymbol: '~', patternType: 'shape', titleEn: 'Add Belly Shading, Teeth & Ripples', titleUr: 'پانی کی لہریں، دانت اور آنکھ مکمل کریں', instructionEn: 'Finish with pale belly contour, flipper folds, sharp little teeth, eye, and ocean ripples.', instructionUr: 'نیچے کا رنگ، باریک دانت، آنکھ اور پانی کی لہریں بنائیں۔', pathIds: ['belly', 'muscle-lines', 'eye', 'eye-gleam'], anchorX: 0.5, anchorY: 0.68, showGuide: true, guideOverlay: { symbol: '~', shapeKind: 'wave', x: 0.5, y: 0.76, scale: 0.2 }, durationSec: 2.1 },
    ],
  },

  // 12. Mosasaurus (Lunging Ocean Apex Predator)
  {
    key: 'mosasaurus',
    category: 'dinosaurs',
    nameEn: 'Mosasaurus',
    nameUr: 'موساسارس (سمندری شکاری)',
    mainPattern: '~',
    accessorySpot: { x: 200, y: 80 },
    paths: [
      { id: 'far-flip1', d: 'M 148 232 C 132 258, 126 284, 134 302 C 154 290, 168 266, 174 238 Z', fillRole: 'secondary', strokeWidth: 4 },
      { id: 'far-flip2', d: 'M 254 226 C 248 250, 248 270, 260 282 C 272 268, 276 248, 272 226 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Terrifying gaping double-toothed marine jaws
      { id: 'mouth-in', d: 'M 24 190 L 112 184 L 106 218 L 36 226 Z', fillRole: 'mouth', strokeWidth: 3.6 },
      { id: 'tongue', d: 'M 54 218 C 72 204, 90 204, 102 212 C 88 220, 70 224, 54 218 Z', fillRole: 'tongue', strokeWidth: 2.2 },
      { id: 'teeth', d: 'M 32 190 L 38 202 L 45 189 L 52 202 L 59 188 L 66 201 L 73 188 L 80 200 L 87 187 L 94 198 M 44 224 L 50 212 L 57 223 L 64 212 L 71 222 L 78 211 L 85 220', fillRole: 'bone', strokeWidth: 2.2 },
      // SEAMLESS lunging serpentine sea monster + crescent fluke tail + sculpted near flippers!
      {
        id: 'body-silhouette',
        d: 'M 20 184 C 46 164, 88 154, 134 156 C 186 154, 244 166, 294 188 C 324 198, 352 174, 378 134 C 372 176, 362 202, 344 216 C 362 232, 372 254, 376 286 C 350 256, 324 234, 294 232 C 284 254, 290 280, 298 298 C 276 290, 262 266, 256 238 C 232 246, 204 248, 184 244 C 194 274, 206 304, 196 326 C 170 310, 154 278, 148 240 C 122 236, 98 232, 74 230 C 54 232, 36 230, 30 222 C 36 216, 68 218, 98 212 L 106 196 L 100 186 C 72 190, 44 192, 22 190 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Dorsal ridge spines, pale belly & flipper muscle folds
      { id: 'belly', d: 'M 104 226 C 148 238, 212 242, 266 230 C 230 224, 162 222, 104 226 Z', fillRole: 'accent', strokeWidth: 2.2 },
      { id: 'muscle-lines', d: 'M 122 154 L 132 144 L 142 154 L 154 144 L 166 154 L 178 146 L 190 156 L 204 148 L 216 158 L 230 152 L 242 164 M 184 244 C 176 222, 180 206, 194 200 M 256 238 C 254 220, 260 208, 272 204 M 304 208 C 326 212, 344 202, 358 184', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 94 172 A 6.5 6 0 1 0 107 172 A 6.5 6 0 1 0 94 172 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 98.5 172 A 2.5 4.2 0 1 0 103.5 172 A 2.5 4.2 0 1 0 98.5 172 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 98 170 A 1.6 1.6 0 1 0 101.2 170 A 1.6 1.6 0 1 0 98 170 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '~', patternType: 'shape', titleEn: 'Draw Lunging Sea Monster & Tail Fluke', titleUr: 'سمندری شکاری جسم، پر اور دُم بنائیں', instructionEn: 'Sweep the muscular underwater predator body, crescent tail fluke, and four paddles.', instructionUr: 'طاقتور سمندری جسم، تیرنے والے پر اور چاند جیسی دُم بنائیں۔', pathIds: ['far-flip1', 'far-flip2', 'body-silhouette', 'belly', 'muscle-lines'], anchorX: 0.54, anchorY: 0.52, showGuide: true, guideOverlay: { symbol: '~', shapeKind: 'wave', x: 0.54, y: 0.52, scale: 0.36 }, durationSec: 2.8 },
      { patternSymbol: 'V', patternType: 'letter', titleEn: 'Add Double-Toothed Jaws & Fierce Eye', titleUr: 'دہری قطار کے تیز دانت اور آنکھ بنائیں', instructionEn: 'Fill the wide-open jaws with rows of sharp teeth, tongue, and amber predator eye.', instructionUr: 'کھلے جبڑے میں تیز دانت، زبان اور شکاری آنکھ مکمل کریں۔', pathIds: ['mouth-in', 'tongue', 'teeth', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.2, anchorY: 0.52, showGuide: true, guideOverlay: { symbol: 'V', x: 0.2, y: 0.52, scale: 0.16, rotation: 90 }, durationSec: 2.2 },
    ],
  },

  // 13. Allosaurus (Heroic Upright Standing Predator — Classic Roar)
  {
    key: 'allosaurus',
    category: 'dinosaurs',
    nameEn: 'Allosaurus (Standing Roar)',
    nameUr: 'ایلوسارس (کھڑا شکاری)',
    mainPattern: '2',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 220 258 C 234 288, 228 314, 240 342 L 218 348 L 266 348 C 262 320, 260 286, 246 252 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 140 198 C 120 206, 108 220, 104 234 L 114 236 L 122 222 L 146 210 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Classic open roaring mouth with tongue & serrated teeth (standing tall, no fire)
      { id: 'mouth-in', d: 'M 56 106 C 84 106, 114 110, 130 124 C 114 140, 90 146, 66 144 C 70 130, 68 118, 56 106 Z', fillRole: 'mouth', strokeWidth: 3.8 },
      { id: 'tongue', d: 'M 78 140 C 90 128, 106 126, 120 132 C 108 140, 92 144, 78 140 Z', fillRole: 'tongue', strokeWidth: 2.4 },
      { id: 'teeth', d: 'M 62 110 L 68 121 L 74 111 L 80 122 L 86 112 L 92 122 L 98 113 L 105 121 L 112 114 M 72 142 L 78 133 L 84 142 L 90 133 L 96 141 L 103 133 L 109 139', fillRole: 'bone', strokeWidth: 2.2 },
      // SEAMLESS upright heroic standing predator silhouette (head + muscular S-neck + back + sweeping tail + near hind leg!)
      {
        id: 'body-silhouette',
        d: 'M 54 96 C 64 78, 86 70, 114 70 C 136 72, 152 84, 164 108 C 176 138, 188 166, 224 176 C 272 186, 326 176, 382 142 C 358 188, 314 218, 260 232 C 238 242, 222 262, 214 294 C 210 314, 204 334, 206 350 L 222 358 L 166 358 C 160 352, 166 342, 180 338 L 188 308 C 190 286, 174 268, 172 246 C 150 236, 138 214, 144 186 C 148 166, 148 150, 134 144 C 110 150, 82 152, 62 144 C 66 136, 86 138, 108 136 C 122 134, 132 128, 134 122 C 116 112, 86 110, 58 110 C 50 108, 50 100, 54 96 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Signature paired Allosaurus lacrimal brow horns
      { id: 'brow-crest', d: 'M 102 74 L 116 54 L 126 76 Z', fillRole: 'accent', strokeWidth: 3.6 },
      // Muscular 3-clawed near arm (open shoulder merge)
      { id: 'near-arm', d: 'M 158 198 C 140 212, 128 228, 120 246 L 128 250 L 136 238 L 134 254 L 142 248 L 148 234 L 150 248 L 158 238 C 164 224, 170 216, 176 208', fillRole: 'primary', strokeWidth: 4.2 },
      { id: 'foot-claws', d: 'M 166 356 L 152 362 L 166 348 Z M 182 357 L 172 364 L 188 352 Z M 218 356 L 230 362 L 220 348 Z', fillRole: 'bone', strokeWidth: 2.4 },
      { id: 'belly', d: 'M 150 198 C 154 220, 162 236, 176 244 C 176 228, 174 212, 168 196 Z', fillRole: 'accent', strokeWidth: 2.2 },
      // Open muscular thigh/rib/neck creases (NO detached leg box!)
      { id: 'muscle-lines', d: 'M 188 202 C 210 204, 226 220, 224 248 M 180 250 C 190 270, 194 288, 190 308 M 248 204 C 284 204, 322 192, 356 168 M 156 128 C 162 146, 164 162, 160 178', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 110 88 A 7 6.5 0 1 0 124 88 A 7 6.5 0 1 0 110 88 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 114.5 88 A 2.5 4.8 0 1 0 119.5 88 A 2.5 4.8 0 1 0 114.5 88 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 114 85.5 A 1.8 1.8 0 1 0 117.6 85.5 A 1.8 1.8 0 1 0 114 85.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 66 94 A 3.5 2.2 0 1 0 73 94 A 3.5 2.2 0 1 0 66 94 Z', fillRole: 'ink', strokeWidth: 1.8 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Upright Standing Allosaurus', titleUr: 'سیدھا کھڑا ایلوسارس اور ٹانگ بنائیں', instructionEn: 'Draw the proud standing hunter silhouette flowing smoothly into its tail and clawed legs.', instructionUr: 'کھڑے شکاری کا سر، کمر، دُم اور ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.52, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '2', x: 0.5, y: 0.52, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Brow Horn, Roaring Jaws & Eye', titleUr: 'ماتھے کا سینگ، دانت اور آنکھ مکمل کریں', instructionEn: 'Finish with Allosaurus brow crest, sharp roaring fangs, muscle creases, and amber eye.', instructionUr: 'ماتھے کی کلغی، تیز دانت، پٹھے اور شکاری آنکھ بنائیں۔', pathIds: ['brow-crest', 'mouth-in', 'tongue', 'teeth', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.28, anchorY: 0.28, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.28, y: 0.2, scale: 0.12 }, durationSec: 2.4 },
    ],
  },

  // 14. Fire-Breathing Carnotaurus (Horned Bull Predator)
  {
    key: 'carnotaurus',
    category: 'dinosaurs',
    nameEn: 'Fire-Breathing Carnotaurus',
    nameUr: 'آگ اُگلتا کارنوٹارس (سینگ والا)',
    mainPattern: 'C',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 254 252 L 278 294 L 266 336 L 246 344 L 292 346 L 300 290 L 278 248 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Far devil bull horn behind skull
      { id: 'horn-far', d: 'M 196 92 C 206 66, 224 52, 240 46 C 232 68, 222 84, 210 98 Z', fillRole: 'bone', strokeWidth: 3.8 },
      // Blazing 3-layer dragon-like fire breath
      { id: 'fire-outer', d: 'M 140 132 C 108 118, 72 98, 32 104 C 52 122, 30 134, 18 148 C 44 152, 34 170, 32 186 C 64 178, 86 184, 114 168 L 146 156 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 4 },
      { id: 'fire-mid', d: 'M 142 138 C 114 128, 86 122, 58 128 C 74 140, 56 150, 52 162 C 78 162, 102 158, 144 150 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 2.8 },
      { id: 'fire-core', d: 'M 144 142 C 122 138, 100 138, 86 146 C 104 154, 124 152, 146 148 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      { id: 'mouth-in', d: 'M 134 128 L 190 128 L 184 156 L 138 158 Z', fillRole: 'mouth', strokeWidth: 3.5 },
      { id: 'teeth', d: 'M 138 128 L 144 138 L 150 128 L 156 138 L 162 128 L 168 137 L 174 128', fillRole: 'bone', strokeWidth: 2.2 },
      // SEAMLESS deep-snouted charging bull dinosaur + stiff speed tail + integrated sprinting hind leg!
      {
        id: 'body-silhouette',
        d: 'M 130 116 C 136 92, 158 84, 188 86 C 208 92, 224 114, 240 144 C 266 172, 318 178, 382 156 C 354 198, 312 224, 266 238 C 254 260, 244 290, 238 346 L 252 356 L 196 356 C 190 348, 196 340, 210 336 L 216 300 C 218 278, 198 262, 196 242 C 176 232, 166 210, 174 182 C 178 168, 176 158, 166 156 C 152 162, 140 162, 134 156 C 138 150, 158 150, 178 146 L 184 134 L 134 134 C 128 130, 128 122, 130 116 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Prominent near curved bull horn above brow
      { id: 'horn-near', d: 'M 178 96 C 184 68, 198 52, 214 44 C 210 68, 204 86, 194 102 Z', fillRole: 'bone', strokeWidth: 4 },
      // Tiny vestigial Carnotaurus arm + dorsal osteoderm bumps + hip muscle folds
      { id: 'near-arm', d: 'M 192 204 C 182 214, 178 224, 184 228 C 192 226, 198 218, 202 208', fillRole: 'primary', strokeWidth: 3.6 },
      { id: 'muscle-lines', d: 'M 212 198 C 232 200, 248 216, 246 244 M 204 246 C 214 266, 218 282, 214 300 M 228 134 L 238 126 L 248 138 L 260 132 L 270 144 L 284 140 L 296 152 L 312 148 L 324 158', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 172 110 A 6.5 6 0 1 0 185 110 A 6.5 6 0 1 0 172 110 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 176.5 110 A 2.4 4.2 0 1 0 181.3 110 A 2.4 4.2 0 1 0 176.5 110 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 176 108 A 1.6 1.6 0 1 0 179.2 108 A 1.6 1.6 0 1 0 176 108 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Charging Horned Predator Body', titleUr: 'تیز دوڑتا جسم اور مضبوط ٹانگ بنائیں', instructionEn: 'Sweep the deep bulldog snout, ridged back, speed tail, and muscular running leg seamlessly.', instructionUr: 'گہرے چہرے، کمر، دُم اور ٹانگ کو ایک ہموار لکیر میں بنائیں۔', pathIds: ['far-leg', 'body-silhouette', 'near-arm', 'muscle-lines'], anchorX: 0.56, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '2', x: 0.56, y: 0.54, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Curved Bull Horns & Fierce Eye', titleUr: 'بیل جیسے مڑے ہوئے سینگ اور آنکھ بنائیں', instructionEn: 'Crown the brow with twin curved devil horns, toothed jaws, and glowing amber eye.', instructionUr: 'ماتھے پر دو مڑے ہوئے سینگ، دانت اور آنکھ بنائیں۔', pathIds: ['horn-far', 'horn-near', 'mouth-in', 'teeth', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.48, anchorY: 0.24, showGuide: true, guideOverlay: { symbol: 'C', x: 0.52, y: 0.2, scale: 0.16 }, durationSec: 2.2 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Unleash Fiery Dragon Roar', titleUr: 'منہ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Blast three bright layers of fire out from the roaring bull dinosaur jaws!', instructionUr: 'کھلے منہ سے نکلتی ہوئی آگ کے شعلے مکمل کریں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core'], anchorX: 0.2, anchorY: 0.4, showGuide: true, guideOverlay: { symbol: 'S', x: 0.2, y: 0.4, scale: 0.2, rotation: 90 }, durationSec: 2.2 },
    ],
  },

  // 15. Dilophosaurus (Rearing Threat Frill & Twin Crests)
  {
    key: 'dilophosaurus',
    category: 'dinosaurs',
    nameEn: 'Dilophosaurus (Frilled)',
    nameUr: 'ڈائلوفوسارس (جھالر والا)',
    mainPattern: '3',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 226 254 C 236 286, 232 316, 240 342 L 220 348 L 262 348 C 260 318, 258 286, 248 250 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      // Far flared threat frill behind neck
      { id: 'frill-far', d: 'M 140 104 C 164 80, 198 86, 202 114 C 214 128, 210 156, 190 166 C 176 178, 158 176, 146 162 Z', fillRole: 'accent', strokeWidth: 4 },
      // Signature twin thin semi-circular head crests
      { id: 'crest-twin', d: 'M 68 92 C 74 56, 108 46, 128 74 C 134 52, 156 58, 154 88 C 132 84, 98 86, 68 92 Z', fillRole: 'accent', strokeWidth: 4 },
      // Open hissing mouth + teeth + tongue
      { id: 'mouth-in', d: 'M 42 118 L 106 116 L 100 138 L 48 140 Z', fillRole: 'mouth', strokeWidth: 3.2 },
      { id: 'teeth', d: 'M 48 118 L 54 128 L 60 118 L 66 128 L 72 118 L 78 127 L 84 118 L 90 126 L 96 118', fillRole: 'bone', strokeWidth: 2 },
      // SEAMLESS slender rearing predator + sweeping tail + integrated running hind leg!
      {
        id: 'body-silhouette',
        d: 'M 36 112 C 54 92, 92 84, 126 90 C 144 104, 152 134, 166 164 C 186 184, 224 186, 266 186 C 308 184, 348 172, 382 146 C 358 188, 318 216, 266 232 C 244 242, 226 266, 218 298 L 218 352 L 172 352 C 166 346, 172 336, 186 334 L 194 300 C 194 276, 178 262, 176 242 C 154 232, 142 208, 144 176 C 142 152, 134 140, 118 138 C 94 146, 64 146, 44 138 C 48 132, 74 134, 98 130 L 104 120 L 40 120 C 34 118, 34 114, 36 112 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Flared scalloped near frill collar + ribs
      { id: 'frill-near', d: 'M 122 108 C 144 92, 172 98, 174 122 C 182 136, 176 160, 158 168 C 144 176, 128 168, 124 152 Z', fillRole: 'accent', strokeWidth: 4 },
      { id: 'near-arm', d: 'M 162 204 C 142 216, 130 232, 124 248 L 134 252 L 142 240 L 142 254 L 150 246 C 158 232, 166 222, 174 214', fillRole: 'primary', strokeWidth: 4 },
      { id: 'muscle-lines', d: 'M 134 126 L 168 118 M 136 142 L 170 142 M 134 156 L 160 162 M 188 202 C 208 206, 222 222, 220 248 M 182 250 C 190 268, 192 284, 188 302', fillRole: 'none', strokeWidth: 2.5 },
      { id: 'eye-ring', d: 'M 94 102 A 6 5.5 0 1 0 106 102 A 6 5.5 0 1 0 94 102 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 98 102 A 2.2 4 0 1 0 102.4 102 A 2.2 4 0 1 0 98 102 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 97.5 100 A 1.5 1.5 0 1 0 100.5 100 A 1.5 1.5 0 1 0 97.5 100 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Agile Standing Body & Tail', titleUr: 'چست جسم، لمبی دُم اور ٹانگ بنائیں', instructionEn: 'Draw the slender hunter skull, curving neck, long tail, and integrated hind leg together.', instructionUr: 'پتلا شکاری جسم، دُم اور ٹانگ ایک ہموار لکیر میں بنائیں۔', pathIds: ['far-leg', 'body-silhouette', 'near-arm', 'mouth-in', 'teeth', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.52, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '2', x: 0.5, y: 0.52, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: '3', patternType: 'digit', titleEn: 'Flare Scalloped Frill & Twin Crests', titleUr: 'پھیلی ہوئی جھالر اور دوہری کلغی بنائیں', instructionEn: 'Fan out the scalloped neck frill and double curved head crests with rib lines.', instructionUr: 'گردن کے گرد رنگین جھالر اور سر پر دوہری کلغی بنائیں۔', pathIds: ['frill-far', 'frill-near', 'crest-twin', 'muscle-lines'], anchorX: 0.38, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: '3', x: 0.4, y: 0.34, scale: 0.2 }, durationSec: 2.4 },
    ],
  },
];
