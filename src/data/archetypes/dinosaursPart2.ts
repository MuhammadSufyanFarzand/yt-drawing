import { VectorArchetype } from './types';

/**
 * Part 2 of 2: Realistic Paleo-Illustration Dinosaurs (Species 16–30).
 *
 * Anatomical Rules:
 * - Seamless unified outer silhouettes: near legs, hips, neck, and skull flow
 *   continuously with ZERO detached cut-off seam lines across thighs or shoulders.
 * - Delicate open anatomical muscle/joint fold lines (fillRole: 'none') define 3D musculature.
 * - Far limbs sit behind the torso in darker shaded fillRole: 'secondary'.
 * - Features heroic standing stances, head-down charging poses, feathered hunters,
 *   gliding Archaeopteryx, Fire-Breathing Dimetrodon, and a Fire-Sparking Baby Dino Hatchling.
 */
export const DINOSAUR_ARCHETYPES_PART2: VectorArchetype[] = [
  // 16. Pachycephalosaurus (Head-Down Charging Battering Ram)
  {
    key: 'pachycephalosaurus',
    category: 'dinosaurs',
    nameEn: 'Pachycephalosaurus',
    nameUr: 'پیکی سیفالو سارس',
    mainPattern: 'C',
    accessorySpot: { x: 326, y: 84 },
    paths: [
      // Shaded far hind leg pushing off in a charge
      { id: 'far-leg', d: 'M 226 244 C 242 274, 246 300, 266 328 L 244 336 C 250 342, 266 344, 286 338 L 298 332 C 292 324, 282 322, 276 318 C 266 294, 266 266, 248 238 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 150 220 C 138 232, 134 244, 132 254 L 140 256 L 146 242 L 158 232 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // SEAMLESS lowered charging neck + arched muscular back + stiff balance tail + integrated near hind leg!
      {
        id: 'body-silhouette',
        d: 'M 54 198 C 62 178, 86 168, 114 174 C 138 180, 158 176, 186 168 C 224 156, 268 164, 308 178 C 336 188, 360 192, 384 188 C 360 206, 328 216, 288 218 C 264 220, 248 234, 232 256 C 218 278, 212 308, 206 338 L 222 348 L 166 350 C 160 344, 166 334, 182 330 L 188 302 C 192 280, 178 262, 172 246 C 148 244, 128 234, 112 222 C 94 224, 72 222, 58 214 C 50 210, 50 204, 54 198 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Thick bony skull dome cap (smoothly merged into forehead)
      { id: 'skull-dome', d: 'M 66 184 C 72 150, 108 134, 136 154 C 148 164, 148 180, 134 186 C 114 182, 88 180, 66 184 Z', fillRole: 'bone', strokeWidth: 4.8 },
      // Bony spike nodules ringing the back of the skull dome
      { id: 'dome-knobs', d: 'M 134 158 L 148 150 L 142 166 Z M 142 168 L 158 164 L 146 178 Z M 138 180 L 152 182 L 138 190 Z', fillRole: 'bone', strokeWidth: 2.8 },
      // Contoured underbelly
      { id: 'belly', d: 'M 122 222 C 138 236, 158 242, 178 242 C 176 230, 168 220, 152 216 C 138 214, 128 216, 122 222 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Near arm tucked forward (open shoulder seam)
      { id: 'near-arm', d: 'M 158 216 C 144 228, 136 244, 134 258 L 142 262 L 148 250 L 152 262 L 158 256 L 160 240 C 166 234, 170 228, 174 222', fillRole: 'primary', strokeWidth: 4 },
      { id: 'foot-claws', d: 'M 166 348 L 152 354 L 168 340 Z M 182 349 L 172 356 L 188 344 Z M 216 346 L 228 352 L 218 338 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical thigh, flank, neck & tail tendon lines
      { id: 'muscle-lines', d: 'M 190 198 C 214 198, 232 214, 232 242 M 184 248 C 196 266, 200 286, 196 306 M 256 186 C 292 192, 330 196, 362 194 M 156 186 C 170 194, 176 206, 176 218 M 56 208 C 74 210, 94 208, 108 202', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 94 188 A 6.5 6 0 1 0 107 188 A 6.5 6 0 1 0 94 188 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 98 188 A 2.8 4 0 1 0 103.6 188 A 2.8 4 0 1 0 98 188 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 97.5 186 A 1.6 1.6 0 1 0 100.7 186 A 1.6 1.6 0 1 0 97.5 186 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 64 198 A 2.8 2 0 1 0 69.6 198 A 2.8 2 0 1 0 64 198 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Draw Charging Body & Integrated Leg', titleUr: 'حملے کے انداز میں جسم اور ٹانگ بنائیں', instructionEn: 'Flow smoothly from the lowered head across the muscular back, stiff tail, and hind leg.', instructionUr: 'جھکے ہوئے سر سے کمر، سیدھی دُم اور مضبوط ٹانگ ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.56, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'C', x: 0.52, y: 0.52, scale: 0.34, rotation: 90 }, durationSec: 2.7 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Crown with Thick Bone Dome & Knobs', titleUr: 'سر پر سخت ہڈی کا گنبد اور نوکیں بنائیں', instructionEn: 'Cap the skull with the thick battering-ram dome, bony spikes, eye, and muscle folds.', instructionUr: 'سر کے اوپر مضبوط ہڈی کا گنبد، کانٹے اور آنکھ بنائیں۔', pathIds: ['skull-dome', 'dome-knobs', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.28, anchorY: 0.44, showGuide: true, guideOverlay: { symbol: 'D', x: 0.28, y: 0.44, scale: 0.22, rotation: -90 }, durationSec: 2.3 },
    ],
  },

  // 17. Iguanodon (Heroic Upright Standing Stance with Thumb Spike)
  {
    key: 'iguanodon',
    category: 'dinosaurs',
    nameEn: 'Iguanodon',
    nameUr: 'اگوانوڈون',
    mainPattern: '5',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Shaded far hind leg standing firm
      { id: 'far-leg', d: 'M 244 260 C 258 290, 258 316, 274 342 L 252 348 C 258 354, 274 356, 294 352 L 304 346 C 298 338, 290 336, 284 332 C 276 306, 282 280, 266 254 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 164 188 C 142 198, 128 214, 122 228 L 132 232 L 146 214 L 170 204 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // SEAMLESS heroic standing horse-head + strong neck + upright chest + sweeping tail + near hind leg!
      {
        id: 'body-silhouette',
        d: 'M 102 104 C 110 82, 134 70, 162 72 C 184 74, 198 86, 206 108 C 216 136, 224 166, 246 190 C 278 216, 326 226, 382 214 C 352 246, 314 260, 272 260 C 256 270, 240 288, 232 316 C 228 332, 222 346, 224 358 L 238 364 L 184 366 C 178 360, 184 350, 198 346 L 204 322 C 206 300, 188 282, 186 258 C 166 246, 158 218, 166 184 C 172 158, 174 134, 160 124 C 140 128, 118 128, 106 122 C 98 118, 98 110, 102 104 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Contoured underbelly
      { id: 'belly', d: 'M 170 192 C 174 222, 182 246, 196 256 C 198 238, 196 214, 190 190 C 182 188, 174 188, 170 192 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Muscular near forearm raised forward (open shoulder seam)
      { id: 'near-arm', d: 'M 186 190 C 166 206, 150 222, 140 242 L 152 248 L 160 238 L 166 246 L 176 230 C 184 220, 192 212, 200 204', fillRole: 'primary', strokeWidth: 4.4 },
      // Famous conical ivory thumb dagger spike!
      { id: 'thumb-spike', d: 'M 146 232 L 120 218 L 140 242 Z', fillRole: 'bone', strokeWidth: 3.4 },
      { id: 'foot-claws', d: 'M 184 364 L 170 370 L 186 356 Z M 200 365 L 190 372 L 206 360 Z M 234 362 L 246 368 L 236 354 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical muscle & skin creases
      { id: 'muscle-lines', d: 'M 206 218 C 228 218, 246 234, 246 260 M 196 262 C 208 280, 212 298, 208 318 M 186 126 C 196 146, 200 168, 196 186 M 266 230 C 300 238, 336 236, 364 226 M 102 114 C 122 116, 142 114, 156 108', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 152 92 A 6.5 6 0 1 0 165 92 A 6.5 6 0 1 0 152 92 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 156 92 A 2.8 4 0 1 0 161.6 92 A 2.8 4 0 1 0 156 92 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 155.5 90 A 1.6 1.6 0 1 0 158.7 90 A 1.6 1.6 0 1 0 155.5 90 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 112 100 A 3 2 0 1 0 118 100 A 3 2 0 1 0 112 100 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: '5', patternType: 'digit', titleEn: 'Draw Upright Iguanodon Silhouette', titleUr: 'سیدھے کھڑے اگوانوڈون کا مکمل جسم بنائیں', instructionEn: 'Sweep from the horse-like snout down the proud chest, tail, and integrated hind leg.', instructionUr: 'چہرے سے گردن، سینے، دُم اور ٹانگ کو ایک ہموار شکل میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'foot-claws'], anchorX: 0.56, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: '5', x: 0.52, y: 0.52, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Thumb Dagger Spike & Details', titleUr: 'انگوٹھے کا تیز کانٹا اور تفصیلات بنائیں', instructionEn: 'Draw the raised forearm with Iguanodon’s iconic thumb spike, muscle lines, and eye.', instructionUr: 'بازو پر اگوانوڈون کا خاص نوکیلا کانٹا، آنکھ اور پٹھے بنائیں۔', pathIds: ['near-arm', 'thumb-spike', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.38, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.34, y: 0.56, scale: 0.14, rotation: -60 }, durationSec: 2.3 },
    ],
  },

  // 18. Corythosaurus (Graceful Walking Crest-Helmet Dinosaur)
  {
    key: 'corythosaurus',
    category: 'dinosaurs',
    nameEn: 'Corythosaurus',
    nameUr: 'کورتھوسارس',
    mainPattern: 'D',
    accessorySpot: { x: 326, y: 80 },
    paths: [
      // Shaded far hind leg
      { id: 'far-leg', d: 'M 248 258 C 260 288, 260 314, 276 340 L 254 348 C 260 354, 276 356, 296 352 L 306 346 C 300 338, 292 336, 286 332 C 278 306, 282 278, 268 252 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 158 214 C 142 228, 132 246, 128 262 L 136 266 L 146 244 L 166 226 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // Iconic tall semicircular helmet crest seamlessly rising from skull
      { id: 'helmet-crest', d: 'M 122 86 C 122 50, 166 42, 186 70 C 194 84, 188 104, 174 114 C 158 104, 138 96, 122 86 Z', fillRole: 'accent', strokeWidth: 4.6 },
      { id: 'crest-ribs', d: 'M 136 84 C 144 66, 160 60, 172 72 M 148 92 C 156 76, 170 72, 178 86', fillRole: 'none', strokeWidth: 2.5 },
      // SEAMLESS graceful S-neck + duck-billed head + arched body + long tail + integrated near leg!
      {
        id: 'body-silhouette',
        d: 'M 94 112 C 102 94, 122 82, 146 84 C 166 86, 178 100, 182 122 C 186 150, 198 176, 224 186 C 266 196, 322 206, 384 198 C 354 232, 316 250, 272 254 C 254 266, 238 286, 230 314 C 226 332, 220 346, 222 358 L 236 364 L 182 366 C 176 360, 182 350, 196 346 L 202 320 C 204 298, 188 280, 184 256 C 162 246, 152 222, 156 190 C 160 164, 162 140, 148 128 C 130 132, 110 130, 98 126 C 90 122, 90 116, 94 112 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Contoured underbelly
      { id: 'belly', d: 'M 160 202 C 164 228, 174 248, 190 256 C 192 240, 190 218, 182 198 C 174 196, 166 198, 160 202 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Graceful near forelimb (open shoulder merge)
      { id: 'near-arm', d: 'M 178 202 C 160 218, 148 238, 142 260 L 152 264 L 158 250 L 164 258 L 170 240 C 178 230, 186 222, 192 214', fillRole: 'primary', strokeWidth: 4 },
      { id: 'foot-claws', d: 'M 182 364 L 168 370 L 184 356 Z M 198 365 L 188 372 L 204 360 Z M 232 362 L 244 368 L 234 354 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical muscle & skin creases
      { id: 'muscle-lines', d: 'M 204 214 C 226 214, 244 232, 244 258 M 194 260 C 206 278, 210 296, 206 316 M 168 134 C 178 154, 182 174, 180 192 M 264 220 C 300 226, 336 224, 366 212 M 94 120 C 114 122, 134 120, 148 114', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 138 100 A 6 5.5 0 1 0 150 100 A 6 5.5 0 1 0 138 100 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 141.5 100 A 2.5 3.8 0 1 0 146.5 100 A 2.5 3.8 0 1 0 141.5 100 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 141 98 A 1.5 1.5 0 1 0 144 98 A 1.5 1.5 0 1 0 141 98 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 104 110 A 2.8 2 0 1 0 109.6 110 A 2.8 2 0 1 0 104 110 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Draw Graceful Body & Walking Leg', titleUr: 'نازک گردن، جسم اور ٹانگ بنائیں', instructionEn: 'Flow along the duck-billed head, S-neck, long tail, and seamlessly joined hind leg.', instructionUr: 'بطخ نما چہرے سے گردن، دُم اور ٹانگ کو ایک ہی لکیر میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.56, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: 'S', x: 0.5, y: 0.54, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Crown with Ribbed Helmet Crest', titleUr: 'سر پر خوبصورت تاج اور آنکھ بنائیں', instructionEn: 'Add the tall semicircular helmet crest with ridges, muscle lines, and bright eye.', instructionUr: 'سر پر بڑا گول تاج، پٹھوں کی لکیریں اور آنکھ بنائیں۔', pathIds: ['helmet-crest', 'crest-ribs', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.38, anchorY: 0.22, showGuide: true, guideOverlay: { symbol: 'D', x: 0.38, y: 0.22, scale: 0.2, rotation: -90 }, durationSec: 2.3 },
    ],
  },

  // 19. Styracosaurus (Fierce Sunburst-Spiked Frill & Long Nasal Horn)
  {
    key: 'styracosaurus',
    category: 'dinosaurs',
    nameEn: 'Styracosaurus',
    nameUr: 'اسٹائراکو سارس',
    mainPattern: 'W',
    accessorySpot: { x: 326, y: 80 },
    paths: [
      // Shaded far quadruped legs
      { id: 'far-leg1', d: 'M 180 264 C 176 294, 178 318, 174 344 L 204 344 C 208 318, 210 290, 210 264 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 268 256 C 276 288, 274 316, 270 344 L 300 344 C 304 316, 302 286, 294 256 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Dramatic 6-spike sunburst frill crown radiating behind frill
      { id: 'frill-spikes', d: 'M 142 120 L 122 54 L 160 112 Z M 164 114 L 168 44 L 182 114 Z M 184 120 L 214 58 L 196 130 Z M 196 136 L 238 96 L 204 150 Z M 202 154 L 240 134 L 202 168 Z M 196 172 L 228 168 L 190 184 Z', fillRole: 'bone', strokeWidth: 3.6 },
      // SEAMLESS armored barrel body + tail + integrated near hind & front legs!
      {
        id: 'body-silhouette',
        d: 'M 156 174 C 194 146, 260 148, 302 180 C 328 200, 352 220, 384 228 C 358 246, 330 254, 300 258 C 292 282, 286 316, 286 354 L 250 354 C 248 326, 246 298, 246 274 C 224 280, 198 278, 182 270 C 182 298, 180 328, 178 354 L 144 354 C 144 322, 144 292, 150 264 C 142 246, 142 198, 156 174 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Shield-like bone frill plate
      { id: 'frill-plate', d: 'M 128 156 C 128 124, 146 106, 174 110 C 196 116, 208 140, 204 166 C 200 190, 180 208, 156 212 C 142 214, 132 208, 128 198 Z', fillRole: 'secondary', strokeWidth: 4.6 },
      { id: 'frill-marks', d: 'M 148 130 C 166 126, 184 138, 184 160 C 184 178, 172 192, 156 196', fillRole: 'none', strokeWidth: 2.8 },
      // Sculpted Styracosaurus head with sharp parrot beak
      { id: 'head', d: 'M 58 206 C 64 186, 80 174, 100 162 C 116 148, 138 148, 152 160 C 162 176, 160 200, 148 216 C 128 232, 98 236, 72 230 C 56 226, 52 216, 58 206 Z', fillRole: 'primary', strokeWidth: 5 },
      // Iconic long straight upright nasal horn
      { id: 'nasal-horn', d: 'M 72 184 L 46 92 L 90 176 Z', fillRole: 'bone', strokeWidth: 4.2 },
      { id: 'beak-line', d: 'M 56 216 C 76 222, 102 222, 124 214', fillRole: 'none', strokeWidth: 3.4 },
      { id: 'toenails', d: 'M 144 348 C 148 342, 154 342, 156 354 M 160 348 C 164 342, 170 342, 172 354 M 250 348 C 254 342, 260 342, 262 354 M 266 348 C 270 342, 276 342, 278 354', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical hip, shoulder & rib creases
      { id: 'muscle-lines', d: 'M 246 274 C 246 242, 260 216, 282 208 M 182 270 C 186 244, 194 226, 206 218 M 214 180 C 222 208, 222 234, 216 254 M 236 180 C 242 208, 242 230, 236 248', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 106 186 A 6.5 6 0 1 0 119 186 A 6.5 6 0 1 0 106 186 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 110 186 A 2.8 3.8 0 1 0 115.6 186 A 2.8 3.8 0 1 0 110 186 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 109.5 184 A 1.6 1.6 0 1 0 112.7 184 A 1.6 1.6 0 1 0 109.5 184 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 72 200 A 3 2.2 0 1 0 78 200 A 3 2.2 0 1 0 72 200 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Heavy Body & Seamless Legs', titleUr: 'مضبوط جسم اور جڑی ہوئی ٹانگیں بنائیں', instructionEn: 'Shape the powerful quadruped back, tail, and integrated sturdy legs in one piece.', instructionUr: 'طاقتور کمر، دُم اور چاروں ٹانگوں کو ہمواری سے بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'muscle-lines'], anchorX: 0.58, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.58, y: 0.54, scale: 0.34 }, durationSec: 2.6 },
      { patternSymbol: 'W', patternType: 'letter', titleEn: 'Crown with Sunburst Spikes & Nasal Horn', titleUr: 'کانٹے دار ڈھال اور لمبا سینگ بنائیں', instructionEn: 'Add the dramatic 6-spike sunburst frill, sculpted beaked skull, and tall nose horn.', instructionUr: 'سر پر چھ نوکیلے کانٹوں کی ڈھال، چہرہ اور لمبا ناک کا سینگ بنائیں۔', pathIds: ['frill-spikes', 'frill-plate', 'frill-marks', 'head', 'nasal-horn', 'beak-line', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.36, anchorY: 0.36, showGuide: true, guideOverlay: { symbol: 'W', x: 0.42, y: 0.3, scale: 0.24, rotation: 180 }, durationSec: 2.7 },
    ],
  },

  // 20. Kentrosaurus (Spiked-Armor Stegosaurid with Shoulder & Tail Spikes)
  {
    key: 'kentrosaurus',
    category: 'dinosaurs',
    nameEn: 'Kentrosaurus',
    nameUr: 'کینٹروسارس',
    mainPattern: 'M',
    accessorySpot: { x: 84, y: 80 },
    paths: [
      // Shaded far legs
      { id: 'far-leg1', d: 'M 152 266 C 150 294, 152 318, 148 344 L 176 344 C 178 318, 180 292, 180 266 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      { id: 'far-leg2', d: 'M 234 246 C 242 282, 240 314, 236 344 L 266 344 C 270 314, 268 280, 260 246 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      // Far row of neck plates & tail spikes behind spine
      { id: 'back-plates-far', d: 'M 134 196 L 146 156 L 160 186 Z M 170 176 L 188 128 L 204 166 Z M 216 164 L 244 106 L 244 164 Z M 266 172 L 306 116 L 288 180 Z M 308 188 L 352 140 L 326 198 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // Front plates transitioning into long rear spikes along near ridge
      { id: 'front-plates', d: 'M 118 206 L 128 172 L 142 198 Z M 152 184 L 168 136 L 188 172 Z M 196 166 L 218 112 L 232 162 Z', fillRole: 'accent', strokeWidth: 4.2 },
      { id: 'rear-spikes', d: 'M 244 164 L 282 100 L 268 172 Z M 286 178 L 332 122 L 306 188 Z M 322 196 L 372 154 L 340 206 Z M 350 212 L 386 190 L 364 220 Z', fillRole: 'bone', strokeWidth: 3.8 },
      // SEAMLESS small low head + high-arched armored back + spiked tail + integrated near front & hind legs!
      {
        id: 'body-silhouette',
        d: 'M 52 246 C 58 232, 74 224, 92 224 C 108 214, 128 198, 154 182 C 194 156, 248 156, 290 182 C 324 202, 354 216, 384 224 C 354 238, 320 242, 282 244 C 270 274, 264 314, 264 354 L 228 354 C 226 322, 224 290, 224 264 C 202 274, 174 274, 156 268 C 156 298, 154 328, 152 354 L 120 354 C 120 324, 120 296, 126 268 C 110 264, 94 260, 82 258 C 66 262, 54 258, 52 246 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Famous long defensive shoulder spike projecting forward-outward
      { id: 'shoulder-spike', d: 'M 134 242 L 88 274 L 146 258 Z', fillRole: 'bone', strokeWidth: 3.6 },
      { id: 'toenails', d: 'M 120 348 C 124 342, 130 342, 132 354 M 136 348 C 140 342, 146 342, 148 354 M 228 348 C 232 342, 238 342, 240 354 M 244 348 C 248 342, 254 342, 256 354', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical muscle & skin creases
      { id: 'muscle-lines', d: 'M 224 264 C 224 232, 238 206, 262 198 M 156 268 C 160 246, 168 230, 178 220 M 192 184 C 198 212, 198 238, 192 256 M 288 210 C 318 220, 344 226, 368 226 M 54 252 C 66 254, 80 252, 90 248', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 74 236 A 4.8 4.4 0 1 0 83.6 236 A 4.8 4.4 0 1 0 74 236 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 77 236 A 2 2.8 0 1 0 81 236 A 2 2.8 0 1 0 77 236 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 76.5 234.5 A 1.2 1.2 0 1 0 78.9 234.5 A 1.2 1.2 0 1 0 76.5 234.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Arched Body & Integrated Legs', titleUr: 'کمان جیسی کمر اور ٹانگیں بنائیں', instructionEn: 'Draw the low head, high-arched back, tail, and seamless sturdy legs in one flow.', instructionUr: 'جھکے سر سے اونچی کمر، دُم اور ٹانگیں بغیر کٹ کے بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.54, anchorY: 0.62, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.54, y: 0.62, scale: 0.34 }, durationSec: 2.6 },
      { patternSymbol: 'M', patternType: 'letter', titleEn: 'Arm with Plates & Razor Spikes', titleUr: 'کمر کی پلیٹیں اور لمبے تیز کانٹے بنائیں', instructionEn: 'Add front diamond plates transitioning into long rear tail spikes and the shoulder spike.', instructionUr: 'آگے کی پلیٹیں، پیچھے کے لمبے کانٹے اور کندھے کا کانٹا بنائیں۔', pathIds: ['back-plates-far', 'front-plates', 'rear-spikes', 'shoulder-spike'], anchorX: 0.58, anchorY: 0.36, showGuide: true, guideOverlay: { symbol: 'M', x: 0.58, y: 0.36, scale: 0.28 }, durationSec: 2.5 },
    ],
  },

  // 21. Fire-Breathing Dimetrodon (Stalking Sail-Back Blasting Dragon Fire!)
  {
    key: 'dimetrodon',
    category: 'dinosaurs',
    nameEn: 'Fire-Breathing Dimetrodon',
    nameUr: 'آگ اُگلتا ڈائی میٹروڈون',
    mainPattern: 'D',
    accessorySpot: { x: 332, y: 80 },
    paths: [
      // Shaded far sprawling legs
      { id: 'far-leg1', d: 'M 178 272 C 170 298, 166 318, 158 340 L 188 340 C 194 318, 198 296, 200 274 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      { id: 'far-leg2', d: 'M 278 274 C 284 298, 286 318, 294 340 L 266 340 C 262 318, 260 296, 256 274 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      // Towering ribbed dorsal sail fan
      { id: 'sail', d: 'M 148 216 C 148 122, 186 68, 232 68 C 276 68, 304 128, 298 224 C 254 214, 196 212, 148 216 Z', fillRole: 'accent', strokeWidth: 4.8 },
      { id: 'sail-ribs', d: 'M 170 214 L 172 104 M 192 212 L 198 78 M 216 212 L 226 68 M 242 214 L 254 78 M 266 218 L 278 108 M 284 222 L 292 150', fillRole: 'none', strokeWidth: 3 },
      // Blazing 3-layer fire stream roaring out of fanged jaws!
      { id: 'fire-outer', d: 'M 102 222 C 74 212, 48 198, 20 202 C 36 216, 20 226, 16 240 C 36 244, 24 260, 26 274 C 50 264, 72 260, 104 252 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 3.8 },
      { id: 'fire-mid', d: 'M 104 228 C 82 222, 60 214, 42 220 C 54 230, 38 238, 36 250 C 56 248, 76 248, 104 244 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 2.8 },
      { id: 'fire-core', d: 'M 106 232 C 90 230, 74 228, 64 236 C 76 242, 92 242, 106 238 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      { id: 'fire-sparks', d: 'M 24 188 A 3.5 3.5 0 1 0 31 188 A 3.5 3.5 0 1 0 24 188 Z M 44 282 A 3 3 0 1 0 50 282 A 3 3 0 1 0 44 282 Z', fillRole: 'fire-mid', stroke: '#EA580C', strokeWidth: 2 },
      // Wide-open crimson jaws + tongue + serrated saber fangs
      { id: 'mouth-in', d: 'M 86 218 C 110 218, 134 222, 146 236 C 132 250, 110 256, 92 254 C 98 242, 96 230, 86 218 Z', fillRole: 'mouth', strokeWidth: 3.8 },
      { id: 'tongue', d: 'M 104 250 C 116 240, 130 238, 140 244 C 130 250, 116 254, 104 250 Z', fillRole: 'tongue', strokeWidth: 2.2 },
      { id: 'teeth-up', d: 'M 90 222 L 96 234 L 102 223 L 108 235 L 114 224 L 121 234 L 128 225', fillRole: 'bone', strokeWidth: 2.2 },
      { id: 'teeth-low', d: 'M 96 252 L 102 243 L 108 252 L 114 244 L 120 251 L 127 244', fillRole: 'bone', strokeWidth: 2 },
      // SEAMLESS roaring skull + muscular low torso + long sweeping tail + integrated near front & hind legs!
      {
        id: 'body-silhouette',
        d: 'M 84 208 C 92 192, 114 184, 138 190 C 154 194, 166 206, 180 212 C 218 206, 262 208, 298 224 C 330 238, 356 266, 384 284 C 350 294, 316 292, 282 284 C 280 306, 276 328, 282 350 L 244 352 C 238 344, 242 336, 250 332 L 246 300 C 244 290, 238 286, 224 288 C 204 290, 186 288, 174 282 C 166 304, 162 328, 162 350 L 124 352 C 120 344, 126 336, 136 332 L 140 302 C 140 286, 134 274, 126 262 C 110 262, 94 260, 88 254 C 86 246, 98 246, 112 246 C 128 246, 140 242, 146 234 C 136 226, 110 222, 86 222 C 78 220, 78 214, 84 208 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      { id: 'claws', d: 'M 124 350 L 112 356 L 126 342 Z M 138 351 L 128 358 L 142 344 Z M 244 350 L 232 356 L 246 342 Z M 258 351 L 248 358 L 262 344 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical limb & torso muscle folds
      { id: 'muscle-lines', d: 'M 244 288 C 244 264, 256 246, 274 242 M 172 282 C 174 260, 182 246, 194 240 M 204 226 C 212 246, 212 264, 206 276 M 226 228 C 232 248, 232 264, 226 276 M 302 252 C 330 264, 352 276, 370 284', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 124 204 A 6.5 6 0 1 0 137 204 A 6.5 6 0 1 0 124 204 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 128 204 A 2.6 4.4 0 1 0 133.2 204 A 2.6 4.4 0 1 0 128 204 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 127.5 202 A 1.5 1.5 0 1 0 130.5 202 A 1.5 1.5 0 1 0 127.5 202 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 94 208 A 2.8 2 0 1 0 99.6 208 A 2.8 2 0 1 0 94 208 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Draw Towering Ribbed Sail Fan', titleUr: 'کمر پر بڑا رگ دار پنکھا بنائیں', instructionEn: 'Arch the massive fan sail above the spine and draw its sharp vertical support spines.', instructionUr: 'کمر کے اوپر بڑا گول پنکھا اور اس کی سیدھی ہڈیاں بنائیں۔', pathIds: ['sail', 'sail-ribs'], anchorX: 0.56, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: 'D', x: 0.56, y: 0.34, scale: 0.32, rotation: -90 }, durationSec: 2.3 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Stalking Body, Legs & Fangs', titleUr: 'شکاری جسم، ٹانگیں اور تیز دانت بنائیں', instructionEn: 'Flow the roaring skull, low body, tail, and integrated legs with fangs and muscle creases.', instructionUr: 'کھلے جبڑے، دانت، جسم اور جڑی ہوئی ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'mouth-in', 'tongue', 'teeth-up', 'teeth-low', 'body-silhouette', 'claws', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.56, anchorY: 0.68, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.56, y: 0.68, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Blast Roaring Fire & Sparks', titleUr: 'منہ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Sweep three bright layers of blazing flames and sparks shooting from the jaws!', instructionUr: 'جبڑے سے نکلتی آگ کے تین رنگین شعلے اور چنگاریاں بنائیں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core', 'fire-sparks'], anchorX: 0.14, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: 'S', x: 0.16, y: 0.58, scale: 0.18, rotation: 90 }, durationSec: 2.2 },
    ],
  },

  // 22. Therizinosaurus (Towering Upright Feathered Scythe-Claw Giant)
  {
    key: 'therizinosaurus',
    category: 'dinosaurs',
    nameEn: 'Therizinosaurus',
    nameUr: 'تھیری زینو سارس',
    mainPattern: '6',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Shaded far sturdy hind leg
      { id: 'far-leg', d: 'M 250 264 C 260 294, 260 320, 272 346 L 250 354 C 258 360, 274 362, 294 358 L 304 352 C 298 344, 290 340, 284 334 C 278 308, 282 282, 268 258 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Far raised feathered arm + 3 giant scythe claws behind torso
      { id: 'far-arm', d: 'M 184 180 C 160 184, 138 196, 122 212 L 134 220 C 150 208, 168 200, 188 196 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      { id: 'far-claws', d: 'M 124 210 C 98 202, 74 206, 56 220 C 78 214, 102 216, 126 218 Z M 126 216 C 98 216, 76 226, 60 242 C 82 232, 104 226, 128 222 Z', fillRole: 'bone', strokeWidth: 3 },
      // SEAMLESS tall upright swan-neck + small beaked head + big potbelly feathered body + short tail + near leg!
      {
        id: 'body-silhouette',
        d: 'M 148 56 C 160 44, 184 44, 196 58 C 206 78, 208 112, 222 146 C 242 178, 274 206, 304 236 C 330 258, 356 274, 382 276 C 350 294, 314 294, 276 280 C 262 288, 248 306, 240 328 C 236 342, 232 354, 234 364 L 248 370 L 194 372 C 188 366, 194 356, 208 352 L 214 328 C 216 306, 198 292, 188 276 C 168 258, 162 222, 174 184 C 184 152, 186 112, 178 82 C 166 84, 150 82, 142 74 C 138 68, 142 60, 148 56 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Soft feathered chest/belly plume patch
      { id: 'belly-feathers', d: 'M 176 196 C 176 232, 184 262, 204 276 C 208 254, 208 224, 200 194 C 192 190, 182 192, 176 196 Z', fillRole: 'accent', strokeWidth: 2.6 },
      // Muscular feathered near arm sweeping forward (open shoulder seam)
      { id: 'near-arm', d: 'M 206 184 C 178 200, 152 220, 134 242 L 152 252 C 170 232, 192 216, 218 202', fillRole: 'primary', strokeWidth: 4.5 },
      // Iconic THREE massive curved scythe-blade claws on near hand!
      { id: 'near-claws', d: 'M 136 240 C 102 232, 72 240, 44 262 C 74 250, 106 248, 140 248 Z M 142 246 C 108 248, 80 264, 56 290 C 86 272, 114 260, 146 254 Z M 148 252 C 120 264, 96 286, 80 314 C 104 292, 128 274, 152 258 Z', fillRole: 'bone', strokeWidth: 3.4 },
      { id: 'foot-claws', d: 'M 194 370 L 180 376 L 196 362 Z M 210 371 L 200 378 L 216 366 Z M 244 368 L 256 374 L 246 360 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open feather texture tufts & anatomical hip/neck creases
      { id: 'muscle-lines', d: 'M 218 232 C 240 232, 256 248, 256 274 M 204 278 C 216 296, 220 314, 216 332 M 234 172 C 246 188, 256 202, 264 214 M 252 198 C 266 214, 276 226, 286 236 M 192 104 C 198 124, 200 144, 198 164 M 142 68 C 154 70, 168 68, 178 64', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 170 58 A 5 4.8 0 1 0 180 58 A 5 4.8 0 1 0 170 58 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 173 58 A 2.2 3.2 0 1 0 177.4 58 A 2.2 3.2 0 1 0 173 58 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 172.5 56.5 A 1.3 1.3 0 1 0 175.1 56.5 A 1.3 1.3 0 1 0 172.5 56.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '6', patternType: 'digit', titleEn: 'Draw Towering Standing Silhouette', titleUr: 'اونچا کھڑا جسم اور لمبی گردن بنائیں', instructionEn: 'Trace from the small beaked head down the long neck, feathered belly, tail, and integrated leg.', instructionUr: 'چھوٹے سر سے لمبی گردن، پر دار جسم، دُم اور ٹانگ ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'body-silhouette', 'belly-feathers', 'foot-claws', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.56, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: '6', x: 0.56, y: 0.54, scale: 0.36 }, durationSec: 2.7 },
      { patternSymbol: 'E', patternType: 'letter', titleEn: 'Slash Giant Triple Scythe Claws', titleUr: 'تین بہت لمبے درانتی جیسے پنجے بنائیں', instructionEn: 'Draw both feathered arms holding out Therizinosaurus’s iconic giant curved scythe claws!', instructionUr: 'دونوں بازوؤں پر تھیری زینو سارس کے لمبے مڑے ہوئے پنجے بنائیں۔', pathIds: ['far-arm', 'far-claws', 'near-arm', 'near-claws'], anchorX: 0.28, anchorY: 0.62, showGuide: true, guideOverlay: { symbol: 'E', x: 0.28, y: 0.64, scale: 0.24, rotation: 180 }, durationSec: 2.4 },
    ],
  },

  // 23. Gallimimus (High-Speed Sprinting Ostrich-Dinosaur)
  {
    key: 'gallimimus',
    category: 'dinosaurs',
    nameEn: 'Gallimimus',
    nameUr: 'گیلی مائمس',
    mainPattern: '7',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Far sprinting leg stretched forward mid-stride
      { id: 'far-leg', d: 'M 206 238 C 192 264, 178 282, 152 308 L 134 316 C 140 324, 156 322, 168 312 L 194 282 C 208 268, 220 252, 224 236 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      { id: 'far-arm', d: 'M 164 202 C 144 214, 134 230, 134 246 L 142 248 L 152 230 L 172 214 Z', fillRole: 'secondary', strokeWidth: 3.4 },
      // SEAMLESS streamlined beak + outstretched S-neck + horizontal runner torso + whip tail + powerful near leg!
      {
        id: 'body-silhouette',
        d: 'M 54 114 C 68 102, 88 96, 108 100 C 122 104, 128 118, 132 138 C 138 164, 156 176, 188 178 C 234 178, 294 176, 384 150 C 350 184, 304 204, 256 212 C 242 228, 240 256, 252 288 C 260 310, 272 332, 286 350 L 302 354 L 254 360 C 248 354, 254 346, 266 342 L 244 304 C 234 286, 218 270, 206 250 C 178 246, 156 232, 146 210 C 132 184, 120 156, 114 134 C 98 134, 74 132, 58 126 C 50 124, 50 118, 54 114 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Sleek underbelly
      { id: 'belly', d: 'M 156 212 C 166 232, 186 244, 208 244 C 204 232, 194 222, 178 216 C 168 212, 160 212, 156 212 Z', fillRole: 'accent', strokeWidth: 2.4 },
      // Feathered tucked running arm (open shoulder merge)
      { id: 'near-arm', d: 'M 176 200 C 158 216, 150 236, 152 256 L 160 258 L 164 244 L 170 254 L 172 234 C 178 224, 184 216, 190 208', fillRole: 'primary', strokeWidth: 3.8 },
      { id: 'foot-claws', d: 'M 254 358 L 240 364 L 256 350 Z M 270 358 L 262 366 L 278 352 Z M 298 352 L 310 358 L 300 344 Z', fillRole: 'bone', strokeWidth: 2.2 },
      // Open anatomical sprinting leg tendons & tail motion lines
      { id: 'muscle-lines', d: 'M 204 202 C 228 202, 246 216, 248 242 M 224 252 C 238 272, 248 292, 256 312 M 266 188 C 304 186, 340 176, 368 164 M 122 134 C 128 156, 138 176, 152 192 M 56 120 C 74 122, 94 120, 108 116', fillRole: 'none', strokeWidth: 2.6 },
      { id: 'eye-ring', d: 'M 90 108 A 5.5 5.2 0 1 0 101 108 A 5.5 5.2 0 1 0 90 108 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 93.2 108 A 2.4 3.4 0 1 0 98 108 A 2.4 3.4 0 1 0 93.2 108 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 92.8 106.5 A 1.4 1.4 0 1 0 95.6 106.5 A 1.4 1.4 0 1 0 92.8 106.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '7', patternType: 'digit', titleEn: 'Draw Streamlined Running Silhouette', titleUr: 'تیز دوڑتا ہوا جسم اور لمبی دُم بنائیں', instructionEn: 'Sweep from the slender beak through the S-neck, horizontal back, whip tail, and sprinting leg.', instructionUr: 'چونچ، لمبی گردن، سیدھی دُم اور دوڑتی ٹانگ کو ایک روانی میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.56, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '7', x: 0.54, y: 0.48, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: 'V', patternType: 'letter', titleEn: 'Add Sharp Eye & Muscle Tendons', titleUr: 'چوکس آنکھ اور دوڑ کے پٹھے بنائیں', instructionEn: 'Finish the ostrich-like beak crease, alert golden eye, and athletic leg tendons.', instructionUr: 'تیز آنکھ، چونچ کی لکیر اور ٹانگوں کے پٹھے بنائیں۔', pathIds: ['muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.24, anchorY: 0.3, showGuide: true, guideOverlay: { symbol: 'V', x: 0.22, y: 0.3, scale: 0.14, rotation: 90 }, durationSec: 2 },
    ],
  },

  // 24. Compsognathus (Alert Nimble Standing Mini-Hunter with Ultra-Long Tail)
  {
    key: 'compsognathus',
    category: 'dinosaurs',
    nameEn: 'Compsognathus',
    nameUr: 'کامپسوگنیتھس',
    mainPattern: '2',
    accessorySpot: { x: 326, y: 80 },
    paths: [
      // Shaded far agile hind leg
      { id: 'far-leg', d: 'M 218 260 C 228 286, 228 310, 240 336 L 222 344 C 228 350, 242 352, 258 346 L 266 340 C 260 334, 254 332, 248 328 C 242 304, 244 280, 234 256 Z', fillRole: 'secondary', strokeWidth: 4 },
      { id: 'far-arm', d: 'M 152 216 C 138 226, 132 238, 130 248 L 138 250 L 144 236 L 158 226 Z', fillRole: 'secondary', strokeWidth: 3.2 },
      // SEAMLESS pointed skull + delicate swan-curve neck + sleek agile body + ultra-long high-sweeping tail + near leg!
      {
        id: 'body-silhouette',
        d: 'M 74 120 C 86 106, 108 100, 128 106 C 142 110, 148 124, 150 144 C 154 174, 166 196, 196 204 C 246 212, 306 188, 378 112 C 352 174, 304 222, 244 238 C 226 250, 214 274, 206 306 C 202 324, 198 340, 200 354 L 214 360 L 166 362 C 160 356, 166 348, 178 344 L 184 316 C 186 294, 172 276, 168 254 C 148 242, 142 218, 144 188 C 146 164, 142 144, 130 134 C 112 136, 92 134, 78 130 C 70 128, 70 124, 74 120 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      { id: 'belly', d: 'M 148 202 C 150 226, 158 244, 172 252 C 174 236, 172 216, 166 198 C 158 196, 152 198, 148 202 Z', fillRole: 'accent', strokeWidth: 2.2 },
      // Delicate clawed forelimb (open shoulder merge)
      { id: 'near-arm', d: 'M 164 204 C 148 218, 140 234, 138 250 L 146 252 L 150 242 L 154 250 L 158 234 C 164 226, 170 218, 176 212', fillRole: 'primary', strokeWidth: 3.6 },
      { id: 'foot-claws', d: 'M 166 360 L 154 366 L 168 352 Z M 180 361 L 172 368 L 186 356 Z M 210 358 L 222 364 L 212 350 Z', fillRole: 'bone', strokeWidth: 2 },
      // Delicate dorsal stripes & open anatomical muscle lines
      { id: 'muscle-lines', d: 'M 186 218 C 206 218, 220 232, 220 256 M 176 260 C 186 278, 190 296, 188 314 M 242 216 C 288 202, 330 174, 362 136 M 136 142 C 142 162, 146 180, 146 196 M 76 126 C 94 128, 114 126, 128 122', fillRole: 'none', strokeWidth: 2.5 },
      { id: 'eye-ring', d: 'M 108 114 A 5.5 5 0 1 0 119 114 A 5.5 5 0 1 0 108 114 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 111.5 114 A 2.2 3.5 0 1 0 115.9 114 A 2.2 3.5 0 1 0 111.5 114 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 111 112.5 A 1.3 1.3 0 1 0 113.6 112.5 A 1.3 1.3 0 1 0 111 112.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 84 118 A 2.2 1.6 0 1 0 88.4 118 A 2.2 1.6 0 1 0 84 118 Z', fillRole: 'ink', strokeWidth: 1.4 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Sleek Standing Body & Long Tail', titleUr: 'پتلا جسم اور لمبی لہراتی دُم بنائیں', instructionEn: 'Flow from the sharp pointed skull down the curved neck, long balance tail, and nimble leg.', instructionUr: 'تیز چہرے سے گردن، بہت لمبی دُم اور چست ٹانگ ایک ساتھ بنائیں۔', pathIds: ['far-leg', 'far-arm', 'body-silhouette', 'belly', 'near-arm', 'foot-claws'], anchorX: 0.56, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: '2', x: 0.52, y: 0.52, scale: 0.34 }, durationSec: 2.6 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Add Alert Eye & Agile Tendons', titleUr: 'چوکس آنکھ اور جسم کی لکیریں بنائیں', instructionEn: 'Finish the fierce little eye, nostril, jaw crease, and slender muscle lines.', instructionUr: 'چمکدار شکاری آنکھ اور باریک لکیریں بنائیں۔', pathIds: ['muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.28, anchorY: 0.3, showGuide: true, guideOverlay: { symbol: 'S', x: 0.34, y: 0.38, scale: 0.18 }, durationSec: 2 },
    ],
  },

  // 25. Baryonyx (Crouched Riverbank Fish-Hunter with Crocodile Jaws & Giant Hook Claw)
  {
    key: 'baryonyx',
    category: 'dinosaurs',
    nameEn: 'Baryonyx',
    nameUr: 'بیری اونکس',
    mainPattern: '2',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Shaded far hind leg crouched low
      { id: 'far-leg', d: 'M 244 248 C 258 278, 260 306, 278 336 L 256 344 C 262 350, 278 352, 298 346 L 308 340 C 302 332, 294 330, 288 324 C 280 298, 282 272, 266 244 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-arm', d: 'M 170 210 C 150 222, 136 238, 130 256 L 140 260 L 154 238 L 178 222 Z', fillRole: 'secondary', strokeWidth: 3.8 },
      // Open crocodile-like crimson jaws + tongue + fine conical fish-catching teeth
      { id: 'mouth-in', d: 'M 42 152 C 74 148, 108 148, 132 162 C 112 176, 78 182, 48 180 C 56 170, 52 160, 42 152 Z', fillRole: 'mouth', strokeWidth: 3.8 },
      { id: 'tongue', d: 'M 66 176 C 84 166, 106 164, 122 168 C 106 176, 86 180, 66 176 Z', fillRole: 'tongue', strokeWidth: 2.2 },
      { id: 'teeth-up', d: 'M 48 154 L 53 164 L 58 154 L 64 164 L 70 154 L 76 164 L 82 154 L 88 164 L 94 155 L 101 163 L 108 156', fillRole: 'bone', strokeWidth: 2 },
      { id: 'teeth-low', d: 'M 54 178 L 60 170 L 66 178 L 72 170 L 78 178 L 84 170 L 90 177 L 97 170 L 104 176', fillRole: 'bone', strokeWidth: 1.9 },
      // SEAMLESS long crocodile snout + muscular arched neck + crouched predator back + heavy tail + integrated near leg!
      {
        id: 'body-silhouette',
        d: 'M 42 142 C 56 130, 88 122, 118 118 C 138 116, 156 124, 172 140 C 194 162, 224 168, 266 170 C 308 172, 348 164, 384 140 C 362 182, 326 208, 282 222 C 264 236, 248 258, 238 290 C 234 312, 226 334, 228 350 L 242 358 L 186 360 C 180 354, 186 344, 200 340 L 208 312 C 210 290, 192 272, 188 248 C 166 238, 154 214, 156 186 C 156 168, 150 158, 134 164 C 110 180, 74 186, 48 184 C 42 178, 52 174, 72 174 C 96 174, 118 170, 130 160 C 114 152, 78 152, 46 154 C 36 152, 36 146, 42 142 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      { id: 'belly', d: 'M 164 198 C 168 222, 178 240, 194 248 C 196 232, 194 214, 186 196 C 178 194, 170 194, 164 198 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Powerful fishing forelimb reaching downward (open shoulder merge)
      { id: 'near-arm', d: 'M 186 198 C 166 218, 152 240, 144 266 L 158 272 L 166 258 L 174 268 L 180 246 C 188 234, 196 224, 204 214', fillRole: 'primary', strokeWidth: 4.4 },
      // Baryonyx's signature GIANT curved 12-inch hooked thumb claw!
      { id: 'giant-hook-claw', d: 'M 146 262 C 124 270, 108 288, 102 312 C 118 296, 134 282, 154 272 Z', fillRole: 'bone', strokeWidth: 3.4 },
      { id: 'foot-claws', d: 'M 186 358 L 172 364 L 188 350 Z M 202 359 L 192 366 L 208 354 Z M 238 356 L 250 362 L 240 348 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical muscle & skin creases
      { id: 'muscle-lines', d: 'M 210 204 C 232 206, 250 222, 250 248 M 198 252 C 210 270, 214 288, 210 308 M 268 194 C 304 196, 336 184, 364 162 M 162 152 C 174 166, 178 182, 176 196 M 92 128 C 112 124, 130 126, 142 136', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 122 134 A 6.5 5.8 0 1 0 135 134 A 6.5 5.8 0 1 0 122 134 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 126 134 A 2.5 4.2 0 1 0 131 134 A 2.5 4.2 0 1 0 126 134 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 125.5 132 A 1.5 1.5 0 1 0 128.5 132 A 1.5 1.5 0 1 0 125.5 132 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 60 138 C 64 134, 70 134, 72 139 C 68 141, 62 141, 60 138 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Crouched Body & Crocodile Skull', titleUr: 'مگرمچھ جیسا چہرہ اور شکاری جسم بنائیں', instructionEn: 'Trace the long crocodile snout, crouched back, heavy tail, and integrated hind leg.', instructionUr: 'لمبے مگرمچھ نما جبڑے سے کمر، دُم اور ٹانگ ایک روانی میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'mouth-in', 'tongue', 'teeth-up', 'teeth-low', 'body-silhouette', 'belly', 'foot-claws'], anchorX: 0.54, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: '2', x: 0.52, y: 0.52, scale: 0.34 }, durationSec: 2.8 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Giant Hook Claw & Eye Details', titleUr: 'بڑا مڑا ہوا پنجہ اور آنکھ بنائیں', instructionEn: 'Draw the muscular fishing arm with Baryonyx’s massive curved hook claw, muscle folds, and eye.', instructionUr: 'مچھلی پکڑنے والا بڑا مڑا ہوا پنجہ، آنکھ اور پٹھے بنائیں۔', pathIds: ['near-arm', 'giant-hook-claw', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.34, anchorY: 0.7, showGuide: true, guideOverlay: { symbol: 'C', x: 0.32, y: 0.72, scale: 0.16, rotation: 30 }, durationSec: 2.3 },
    ],
  },

  // 26. Archaeopteryx (Mid-Flight Gliding Feathered Dino-Bird)
  {
    key: 'archaeopteryx',
    category: 'dinosaurs',
    nameEn: 'Archaeopteryx',
    nameUr: 'آرکیوپٹیرکس',
    mainPattern: 'M',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Far outstretched feathered wing soaring behind body
      { id: 'far-wing', d: 'M 192 178 C 166 132, 134 90, 92 66 C 84 84, 96 104, 114 116 C 102 126, 114 142, 132 146 C 126 160, 140 174, 162 182 Z', fillRole: 'secondary', strokeWidth: 4.2 },
      { id: 'far-wing-feathers', d: 'M 114 116 L 154 140 M 132 146 L 166 160', fillRole: 'none', strokeWidth: 2.2 },
      // Far wingtip dinosaur claws
      { id: 'far-wing-claws', d: 'M 122 86 L 112 68 L 130 82 Z M 136 96 L 128 78 L 142 94 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Long feathered frond dinosaur tail streaming behind
      { id: 'tail-frond', d: 'M 250 220 C 292 246, 336 276, 380 306 C 354 316, 316 300, 274 268 C 258 254, 244 238, 236 226 Z', fillRole: 'accent', strokeWidth: 4.4 },
      { id: 'tail-shaft', d: 'M 244 224 C 288 254, 332 280, 372 302 M 286 246 L 266 258 M 314 264 L 292 278 M 342 282 L 320 296', fillRole: 'none', strokeWidth: 2.4 },
      // Shaded far tucked talon leg
      { id: 'far-leg', d: 'M 218 242 C 216 264, 210 282, 198 296 L 210 302 L 222 286 C 228 272, 232 256, 232 242 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // SEAMLESS toothed beak head + slender neck + aerodynamic feathered torso + integrated near tucked leg!
      {
        id: 'body-silhouette',
        d: 'M 72 178 C 86 164, 110 156, 130 162 C 146 166, 158 176, 174 182 C 204 184, 234 198, 256 222 C 254 244, 240 262, 224 276 C 216 292, 206 306, 194 318 L 174 316 C 180 308, 188 302, 194 294 C 198 282, 198 268, 192 256 C 170 248, 152 232, 144 210 C 132 198, 118 194, 102 196 C 88 196, 74 192, 70 186 C 68 182, 70 180, 72 178 Z',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Magnificent sweeping near feathered wing overlapping shoulder smoothly
      {
        id: 'near-wing',
        d: 'M 178 194 C 212 146, 260 100, 326 68 C 334 94, 320 120, 300 136 C 314 148, 300 168, 280 176 C 292 188, 276 206, 252 212 C 234 222, 206 220, 182 210',
        fillRole: 'primary',
        strokeWidth: 4.8,
      },
      // Layered primary & secondary wing feather vanes
      { id: 'near-wing-feathers', d: 'M 200 198 C 236 160, 278 122, 318 86 M 214 204 C 250 176, 282 152, 300 136 M 228 208 C 254 194, 270 184, 280 176 M 242 154 C 254 134, 274 114, 294 98', fillRole: 'none', strokeWidth: 2.6 },
      // Three iconic dinosaur claws on the leading edge of the near wing!
      { id: 'near-wing-claws', d: 'M 252 114 L 258 92 L 266 108 Z M 268 104 L 278 82 L 282 98 Z M 284 94 L 296 76 L 298 90 Z', fillRole: 'bone', strokeWidth: 2.6 },
      { id: 'foot-claws', d: 'M 176 316 L 162 320 L 178 308 Z M 188 318 L 178 328 L 194 314 Z M 198 316 L 204 328 L 202 310 Z', fillRole: 'bone', strokeWidth: 2.2 },
      // Tiny reptilian teeth along beak + anatomical chest/thigh creases
      { id: 'beak-teeth', d: 'M 74 186 C 90 186, 108 184, 120 180 M 82 186 L 85 191 L 88 186 M 94 185 L 97 190 L 100 185 M 106 184 L 109 189 L 112 183', fillRole: 'none', strokeWidth: 2.2 },
      { id: 'muscle-lines', d: 'M 192 256 C 206 254, 220 262, 224 276 M 156 218 C 166 232, 178 242, 192 246', fillRole: 'none', strokeWidth: 2.5 },
      { id: 'eye-ring', d: 'M 106 172 A 5.5 5 0 1 0 117 172 A 5.5 5 0 1 0 106 172 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 109.5 172 A 2.2 3.2 0 1 0 113.9 172 A 2.2 3.2 0 1 0 109.5 172 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 109 170.5 A 1.3 1.3 0 1 0 111.6 170.5 A 1.3 1.3 0 1 0 109 170.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Gliding Dino-Bird Body & Tail', titleUr: 'اُڑتے ہوئے جسم اور پر دار دُم بنائیں', instructionEn: 'Draw the toothed beak, streamlined torso, tucked talons, and long feathered tail frond.', instructionUr: 'دانتوں والی چونچ، ہلکا جسم اور لمبی پر دار دُم بنائیں۔', pathIds: ['tail-frond', 'tail-shaft', 'far-leg', 'body-silhouette', 'foot-claws', 'beak-teeth', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.46, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.46, y: 0.54, scale: 0.28, rotation: 20 }, durationSec: 2.6 },
      { patternSymbol: 'M', patternType: 'letter', titleEn: 'Spread Feathered Wings & Wing Claws', titleUr: 'پھیلے ہوئے پر اور پروں کے پنجے بنائیں', instructionEn: 'Sweep both wide layered feathered wings and add Archaeopteryx’s dinosaur wing claws.', instructionUr: 'دونوں بڑے پر، پروں کی لکیریں اور ان کے نوکیلے پنجے بنائیں۔', pathIds: ['far-wing', 'far-wing-feathers', 'far-wing-claws', 'near-wing', 'near-wing-feathers', 'near-wing-claws'], anchorX: 0.58, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: 'M', x: 0.54, y: 0.34, scale: 0.32 }, durationSec: 2.6 },
    ],
  },

  // 27. Oviraptor (Alert Upright Crested Parrot-Beak Dinosaur)
  {
    key: 'oviraptor',
    category: 'dinosaurs',
    nameEn: 'Oviraptor',
    nameUr: 'اووی ریپٹر',
    mainPattern: 'S',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Shaded far agile hind leg
      { id: 'far-leg', d: 'M 244 260 C 256 290, 256 316, 270 342 L 250 350 C 256 356, 272 358, 290 352 L 300 346 C 294 338, 286 336, 280 332 C 272 306, 276 280, 264 254 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      { id: 'far-arm', d: 'M 158 206 C 138 220, 128 238, 126 258 L 136 262 L 148 238 L 166 218 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // Tall dramatic cassowary-like head crest
      { id: 'head-crest', d: 'M 104 94 C 102 62, 134 46, 160 66 C 172 76, 174 96, 164 110 C 146 102, 124 98, 104 94 Z', fillRole: 'accent', strokeWidth: 4.6 },
      { id: 'crest-detail', d: 'M 118 86 C 126 68, 144 64, 156 80', fillRole: 'none', strokeWidth: 2.5 },
      // Feathered fan tip at end of tail
      { id: 'tail-fan', d: 'M 328 190 C 350 170, 374 164, 386 176 C 384 196, 366 214, 340 218 C 330 210, 326 198, 328 190 Z', fillRole: 'accent', strokeWidth: 4 },
      // SEAMLESS parrot-beaked head + graceful upright S-neck + feathered back + tail + integrated near hind leg!
      {
        id: 'body-silhouette',
        d: 'M 94 112 C 98 96, 114 86, 138 88 C 156 90, 168 104, 172 126 C 178 156, 190 180, 222 188 C 266 196, 314 196, 358 188 C 336 220, 304 242, 268 250 C 250 264, 236 286, 228 314 C 224 332, 218 346, 220 358 L 234 364 L 180 366 C 174 360, 180 350, 194 346 L 200 320 C 202 298, 186 280, 182 256 C 160 244, 150 220, 154 188 C 156 164, 154 140, 140 128 C 126 134, 110 136, 98 130 C 90 124, 90 118, 94 112 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      { id: 'belly', d: 'M 158 202 C 162 226, 172 246, 188 254 C 190 238, 188 218, 180 198 C 172 196, 164 198, 158 202 Z', fillRole: 'accent', strokeWidth: 2.5 },
      // Feathered near arm sweeping down & forward (open shoulder merge)
      { id: 'near-arm', d: 'M 178 200 C 158 218, 146 240, 142 266 L 154 270 L 160 256 L 166 266 L 174 242 C 182 230, 188 220, 194 210', fillRole: 'primary', strokeWidth: 4.2 },
      { id: 'arm-feathers', d: 'M 150 238 C 162 242, 170 248, 174 256 M 156 226 C 168 230, 176 236, 182 244', fillRole: 'none', strokeWidth: 2.2 },
      { id: 'foot-claws', d: 'M 180 364 L 166 370 L 182 356 Z M 196 365 L 186 372 L 202 360 Z M 230 362 L 242 368 L 232 354 Z', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical muscle folds & parrot-beak line
      { id: 'muscle-lines', d: 'M 202 214 C 224 214, 242 230, 242 256 M 192 260 C 204 278, 208 296, 204 316 M 160 134 C 170 154, 174 174, 172 192 M 266 218 C 296 220, 324 214, 348 202 M 94 120 C 106 126, 122 124, 134 118', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 124 104 A 6 5.6 0 1 0 136 104 A 6 5.6 0 1 0 124 104 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 127.5 104 A 2.5 3.8 0 1 0 132.5 104 A 2.5 3.8 0 1 0 127.5 104 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 127 102 A 1.5 1.5 0 1 0 130 102 A 1.5 1.5 0 1 0 127 102 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Draw Upright Feathered Body & Leg', titleUr: 'سیدھا کھڑا جسم اور ٹانگ بنائیں', instructionEn: 'Flow smoothly from the parrot beak down the upright S-neck, tail, and integrated hind leg.', instructionUr: 'طوطے جیسی چونچ سے گردن، دُم اور ٹانگ ایک ہمواری میں بنائیں۔', pathIds: ['far-leg', 'far-arm', 'tail-fan', 'body-silhouette', 'belly', 'near-arm', 'arm-feathers', 'foot-claws'], anchorX: 0.56, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'S', x: 0.5, y: 0.54, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Crown with Tall Crest & Bright Eye', titleUr: 'سر کا اونچا تاج اور تیز آنکھ بنائیں', instructionEn: 'Add Oviraptor’s tall rounded head crest, sharp eye, and natural muscle folds.', instructionUr: 'سر پر اونچا گول تاج، آنکھ اور پٹھوں کی لکیریں بنائیں۔', pathIds: ['head-crest', 'crest-detail', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.34, anchorY: 0.22, showGuide: true, guideOverlay: { symbol: 'D', x: 0.34, y: 0.22, scale: 0.18, rotation: -90 }, durationSec: 2.2 },
    ],
  },

  // 28. Amargasaurus (Heroic Walking Sauropod with Twin Parallel Rows of Long Neck Spines)
  {
    key: 'amargasaurus',
    category: 'dinosaurs',
    nameEn: 'Amargasaurus',
    nameUr: 'امارگاسارس',
    mainPattern: 'W',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Shaded far sauropod pillar legs
      { id: 'far-leg1', d: 'M 176 264 C 174 294, 176 318, 172 344 L 200 344 C 204 318, 206 290, 206 264 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 256 260 C 262 290, 260 318, 256 344 L 284 344 C 288 318, 288 290, 282 260 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      // Far parallel row of long curved neck & back spines
      { id: 'neck-spines-far', d: 'M 102 152 L 106 88 L 114 148 Z M 116 154 L 128 74 L 130 152 Z M 134 158 L 154 70 L 148 158 Z M 152 162 L 180 78 L 166 164 Z M 172 166 L 204 94 L 186 168 Z M 192 168 L 224 114 L 206 170 Z', fillRole: 'secondary', strokeWidth: 3 },
      // Near parallel row of dramatic curved neck spines!
      { id: 'neck-spines-near', d: 'M 96 154 L 94 94 L 108 150 Z M 110 156 L 116 78 L 124 154 Z M 126 160 L 142 74 L 140 160 Z M 144 164 L 168 80 L 158 166 Z M 164 168 L 194 96 L 178 170 Z M 184 170 L 214 118 L 198 172 Z', fillRole: 'accent', strokeWidth: 3.6 },
      // SEAMLESS small sloped sauropod head + long arched neck + massive barrel torso + whip tail + integrated pillar legs!
      {
        id: 'body-silhouette',
        d: 'M 38 182 C 44 166, 60 158, 78 160 C 102 154, 134 156, 168 166 C 210 162, 258 168, 294 198 C 324 222, 354 240, 386 238 C 356 262, 318 266, 282 260 C 276 286, 272 318, 272 354 L 238 354 C 236 326, 234 298, 234 274 C 214 280, 190 280, 174 272 C 174 300, 172 328, 170 354 L 136 354 C 136 324, 136 294, 142 266 C 128 248, 120 222, 108 202 C 92 192, 68 196, 48 194 C 38 194, 34 188, 38 182 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      { id: 'toenails', d: 'M 136 348 C 140 342, 146 342, 148 354 M 152 348 C 156 342, 162 342, 164 354 M 238 348 C 242 342, 248 342, 250 354 M 254 348 C 258 342, 264 342, 266 354', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical sauropod muscle folds & skin creases
      { id: 'muscle-lines', d: 'M 234 274 C 234 242, 248 216, 270 208 M 174 272 C 178 246, 186 228, 198 218 M 204 188 C 212 214, 212 238, 206 256 M 226 188 C 232 214, 232 236, 226 254 M 102 182 C 118 194, 130 212, 140 232 M 40 188 C 54 190, 68 188, 78 184', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 62 170 A 4.8 4.4 0 1 0 71.6 170 A 4.8 4.4 0 1 0 62 170 Z', fillRole: 'fire-mid', strokeWidth: 2 },
      { id: 'eye-pupil', d: 'M 65 170 A 2 2.8 0 1 0 69 170 A 2 2.8 0 1 0 65 170 Z', fillRole: 'ink', strokeWidth: 1.2 },
      { id: 'eye-gleam', d: 'M 64.5 168.5 A 1.2 1.2 0 1 0 66.9 168.5 A 1.2 1.2 0 1 0 64.5 168.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Sauropod Body & Pillar Legs', titleUr: 'بھاری جسم، گردن اور مضبوط ٹانگیں بنائیں', instructionEn: 'Flow from the slender head across the arched neck, heavy torso, whip tail, and pillar legs.', instructionUr: 'چھوٹے سر سے گردن، بھاری جسم، لمبی دُم اور ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam'], anchorX: 0.56, anchorY: 0.62, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.54, y: 0.6, scale: 0.34 }, durationSec: 2.7 },
      { patternSymbol: 'W', patternType: 'letter', titleEn: 'Raise Twin Parallel Neck Spines', titleUr: 'گردن پر لمبے کانٹوں کی دو قطاریں بنائیں', instructionEn: 'Draw Amargasaurus’s signature double row of long curved dorsal spines along the neck.', instructionUr: 'گردن اور کمر پر لمبے نوکیلے کانٹوں کی دوہری قطار بنائیں۔', pathIds: ['neck-spines-far', 'neck-spines-near'], anchorX: 0.38, anchorY: 0.3, showGuide: true, guideOverlay: { symbol: 'W', x: 0.38, y: 0.3, scale: 0.24, rotation: 180 }, durationSec: 2.4 },
    ],
  },

  // 29. Protoceratops (Sturdy Standing Desert Hornless Ceratopsian)
  {
    key: 'protoceratops',
    category: 'dinosaurs',
    nameEn: 'Protoceratops',
    nameUr: 'پروٹو سیراٹاپس',
    mainPattern: 'D',
    accessorySpot: { x: 326, y: 80 },
    paths: [
      // Shaded far sturdy desert legs
      { id: 'far-leg1', d: 'M 170 264 C 166 292, 168 316, 164 342 L 194 342 C 198 316, 200 290, 200 264 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      { id: 'far-leg2', d: 'M 258 258 C 266 288, 264 316, 260 342 L 290 342 C 294 316, 292 288, 284 258 Z', fillRole: 'secondary', strokeWidth: 4.4 },
      // SEAMLESS compact muscular body + deep leaf-shaped tail + integrated near front & hind legs!
      {
        id: 'body-silhouette',
        d: 'M 152 178 C 190 156, 250 156, 290 184 C 322 204, 354 202, 384 218 C 360 246, 326 254, 292 256 C 284 282, 278 314, 278 352 L 242 352 C 240 326, 238 298, 238 274 C 216 280, 192 278, 176 270 C 176 298, 174 326, 172 352 L 138 352 C 138 322, 138 292, 144 266 C 136 248, 136 200, 152 178 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Wide swept-back smooth bone frill (hornless ceratopsian hallmark)
      { id: 'frill', d: 'M 126 164 C 130 120, 162 96, 194 106 C 212 114, 218 140, 208 168 C 198 194, 176 210, 152 214 C 138 216, 128 208, 126 196 Z', fillRole: 'secondary', strokeWidth: 4.6 },
      { id: 'frill-fenestra', d: 'M 150 128 C 170 122, 192 136, 190 160 C 188 180, 174 194, 156 196', fillRole: 'none', strokeWidth: 2.8 },
      // Deep powerful skull with sharp hooked desert parrot beak & cheek flange
      { id: 'head', d: 'M 54 204 C 60 180, 80 166, 102 158 C 120 150, 142 152, 154 166 C 164 184, 160 208, 146 222 C 126 236, 94 238, 68 232 C 52 226, 48 216, 54 204 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'beak-line', d: 'M 52 214 C 72 222, 98 222, 122 214', fillRole: 'none', strokeWidth: 3.4 },
      { id: 'toenails', d: 'M 138 346 C 142 340, 148 340, 150 352 M 154 346 C 158 340, 164 340, 166 352 M 242 346 C 246 340, 252 340, 254 352 M 258 346 C 262 340, 268 340, 270 352', fillRole: 'bone', strokeWidth: 2.4 },
      // Open anatomical limb & torso muscle creases
      { id: 'muscle-lines', d: 'M 238 274 C 238 242, 252 216, 274 208 M 176 270 C 180 244, 188 228, 200 220 M 208 184 C 216 210, 216 234, 210 254 M 298 222 C 326 226, 350 226, 370 222', fillRole: 'none', strokeWidth: 2.8 },
      { id: 'eye-ring', d: 'M 102 184 A 6.5 6 0 1 0 115 184 A 6.5 6 0 1 0 102 184 Z', fillRole: 'fire-mid', strokeWidth: 2.2 },
      { id: 'eye-pupil', d: 'M 106 184 A 2.8 3.8 0 1 0 111.6 184 A 2.8 3.8 0 1 0 106 184 Z', fillRole: 'ink', strokeWidth: 1.4 },
      { id: 'eye-gleam', d: 'M 105.5 182 A 1.5 1.5 0 1 0 108.5 182 A 1.5 1.5 0 1 0 105.5 182 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 70 196 A 3 2.2 0 1 0 76 196 A 3 2.2 0 1 0 70 196 Z', fillRole: 'ink', strokeWidth: 1.6 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Sturdy Body & Integrated Legs', titleUr: 'مضبوط جسم اور جڑی ہوئی ٹانگیں بنائیں', instructionEn: 'Shape the compact desert torso, deep paddle tail, and seamless sturdy legs.', instructionUr: 'مضبوط جسم، چوڑی دُم اور چاروں ٹانگیں ایک ساتھ بنائیں۔', pathIds: ['far-leg1', 'far-leg2', 'body-silhouette', 'toenails', 'muscle-lines'], anchorX: 0.58, anchorY: 0.58, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.58, y: 0.56, scale: 0.34 }, durationSec: 2.6 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Add Swept Frill & Hooked Parrot Beak', titleUr: 'پیچھے پھیلی ڈھال اور تیز چونچ بنائیں', instructionEn: 'Draw the wide hornless shield frill, deep beaked skull, and bright reptilian eye.', instructionUr: 'سر کے پیچھے بڑی ڈھال، طوطے جیسی چونچ اور آنکھ بنائیں۔', pathIds: ['frill', 'frill-fenestra', 'head', 'beak-line', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.34, anchorY: 0.44, showGuide: true, guideOverlay: { symbol: 'D', x: 0.36, y: 0.42, scale: 0.24 }, durationSec: 2.5 },
    ],
  },

  // 30. Fire-Sparking Baby Dino Hatchling (Bursting from Cracked Prehistoric Egg!)
  {
    key: 'dino-hatchling',
    category: 'dinosaurs',
    nameEn: 'Fire-Sparking Baby Dino',
    nameUr: 'آگ اُگلتا ننھا ڈائناسور',
    mainPattern: '0',
    accessorySpot: { x: 326, y: 74 },
    paths: [
      // Cracked top egg shell cap popped back onto baby's crown
      { id: 'egg-cap', d: 'M 176 92 C 188 58, 224 46, 256 60 C 276 70, 286 90, 286 108 L 266 96 L 246 112 L 228 92 L 208 106 L 192 88 Z', fillRole: 'bone', strokeWidth: 4.4 },
      // Cute blazing flame & sparks puffed from the roaring baby dino!
      { id: 'fire-outer', d: 'M 128 158 C 100 148, 72 134, 42 138 C 58 152, 40 162, 30 176 C 54 178, 46 196, 54 208 C 80 198, 106 190, 132 182 Z', fillRole: 'fire-outer', stroke: '#9A3412', strokeWidth: 3.8 },
      { id: 'fire-mid', d: 'M 130 164 C 108 158, 86 150, 66 158 C 78 168, 62 176, 62 188 C 84 186, 106 182, 132 176 Z', fillRole: 'fire-mid', stroke: '#B45309', strokeWidth: 2.8 },
      { id: 'fire-core', d: 'M 132 168 C 116 166, 100 164, 90 172 C 102 178, 118 178, 134 174 Z', fillRole: 'fire-core', stroke: 'none', strokeWidth: 0 },
      { id: 'fire-sparks', d: 'M 38 122 A 3.5 3.5 0 1 0 45 122 A 3.5 3.5 0 1 0 38 122 Z M 56 218 A 3 3 0 1 0 62 218 A 3 3 0 1 0 56 218 Z M 76 126 A 2.8 2.8 0 1 0 81.6 126 A 2.8 2.8 0 1 0 76 126 Z', fillRole: 'fire-mid', stroke: '#EA580C', strokeWidth: 2 },
      // Open crimson baby jaws + tongue + tiny sharp milk-fangs
      { id: 'mouth-in', d: 'M 116 152 C 142 150, 170 154, 186 168 C 170 184, 146 190, 124 186 C 130 174, 128 162, 116 152 Z', fillRole: 'mouth', strokeWidth: 3.8 },
      { id: 'tongue', d: 'M 138 182 C 150 172, 166 170, 178 176 C 166 184, 152 186, 138 182 Z', fillRole: 'tongue', strokeWidth: 2.2 },
      { id: 'teeth-up', d: 'M 122 156 L 128 166 L 134 156 L 140 166 L 147 157 L 154 166 L 161 158', fillRole: 'bone', strokeWidth: 2.2 },
      { id: 'teeth-low', d: 'M 130 184 L 136 176 L 142 184 L 148 176 L 155 183 L 162 176', fillRole: 'bone', strokeWidth: 2 },
      // Far tiny clawed hand resting on egg rim
      { id: 'far-arm', d: 'M 164 218 C 150 228, 142 240, 142 252 L 154 254 L 162 240 L 174 230 Z', fillRole: 'secondary', strokeWidth: 3.6 },
      // SEAMLESS expressive baby T-Rex head + arched neck + torso rising naturally from the cracked eggshell!
      {
        id: 'body-silhouette',
        d: 'M 114 142 C 122 114, 152 94, 192 92 C 234 90, 268 112, 276 146 C 282 172, 278 206, 286 244 C 244 268, 196 268, 164 244 C 168 220, 172 198, 164 188 C 146 194, 128 194, 118 186 C 116 178, 128 178, 144 178 C 162 178, 178 174, 184 166 C 174 158, 146 156, 118 156 C 110 154, 110 148, 114 142 Z',
        fillRole: 'primary',
        strokeWidth: 5,
      },
      // Cute dorsal spine ridges down baby's neck
      { id: 'neck-ridges', d: 'M 268 134 L 284 136 L 274 148 Z M 274 154 L 292 158 L 278 170 Z M 276 176 L 294 182 L 280 194 Z', fillRole: 'accent', strokeWidth: 3 },
      // Near tiny clawed arm gripping the cracked egg rim (open shoulder merge)
      { id: 'near-arm', d: 'M 228 214 C 216 228, 206 242, 202 256 L 214 260 L 222 248 L 228 258 L 236 242 C 242 232, 246 224, 248 216', fillRole: 'primary', strokeWidth: 4.2 },
      // Large realistic jagged cracked prehistoric eggshell bottom (foreground layer overlapping baby's lower torso!)
      {
        id: 'egg-shell',
        d: 'M 130 232 L 154 256 L 178 234 L 204 262 L 232 236 L 258 260 L 284 234 L 306 254 C 314 304, 286 358, 220 364 C 154 358, 124 304, 130 232 Z',
        fillRole: 'bone',
        strokeWidth: 5,
      },
      // Realistic prehistoric egg speckles & hairline shell cracks
      { id: 'egg-cracks', d: 'M 178 234 L 186 276 L 172 296 M 258 260 L 248 294 L 266 312 M 164 316 A 8 6 0 1 0 180 316 A 8 6 0 1 0 164 316 Z M 224 328 A 10 7 0 1 0 244 328 A 10 7 0 1 0 224 328 Z M 274 282 A 6 5 0 1 0 286 282 A 6 5 0 1 0 274 282 Z', fillRole: 'accent', strokeWidth: 2.6 },
      // Open anatomical brow & neck creases
      { id: 'muscle-lines', d: 'M 164 114 C 184 106, 208 110, 222 124 M 234 166 C 244 186, 248 206, 244 226', fillRole: 'none', strokeWidth: 2.6 },
      // Big fierce-yet-expressive reptilian baby eye + nostril
      { id: 'eye-ring', d: 'M 184 128 A 10 9.5 0 1 0 204 128 A 10 9.5 0 1 0 184 128 Z', fillRole: 'fire-mid', strokeWidth: 2.6 },
      { id: 'eye-pupil', d: 'M 190 128 A 4 6.8 0 1 0 198 128 A 4 6.8 0 1 0 190 128 Z', fillRole: 'ink', strokeWidth: 1.5 },
      { id: 'eye-gleam', d: 'M 189 124 A 2.6 2.6 0 1 0 194.2 124 A 2.6 2.6 0 1 0 189 124 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'nostril', d: 'M 130 138 C 134 134, 140 134, 142 139 C 138 141, 132 141, 130 138 Z', fillRole: 'ink', strokeWidth: 1.8 },
    ],
    steps: [
      { patternSymbol: '0', patternType: 'digit', titleEn: 'Draw Cracked Prehistoric Eggshell', titleUr: 'ٹوٹا ہوا قدیم انڈا اور اس کے خول بنائیں', instructionEn: 'Draw the jagged cracked bottom eggshell with speckles and the popped top shell cap.', instructionUr: 'نیچے کا ٹوٹا ہوا انڈا، دراڑیں اور اوپر کا خول بنائیں۔', pathIds: ['egg-cap', 'egg-shell', 'egg-cracks'], anchorX: 0.54, anchorY: 0.74, showGuide: true, guideOverlay: { symbol: '0', x: 0.54, y: 0.74, scale: 0.32 }, durationSec: 2.3 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Draw Roaring Baby Dino Hatching Out', titleUr: 'انڈے سے نکلتا ننھا ڈائناسور بنائیں', instructionEn: 'Draw the baby T-Rex rising from the egg with open fanged jaws, claws, ridges, and bright eye.', instructionUr: 'انڈے سے نکلتا ہوا ننھا ڈائناسور، دانت، پنجے اور آنکھ بنائیں۔', pathIds: ['far-arm', 'mouth-in', 'tongue', 'teeth-up', 'teeth-low', 'body-silhouette', 'neck-ridges', 'near-arm', 'muscle-lines', 'eye-ring', 'eye-pupil', 'eye-gleam', 'nostril'], anchorX: 0.52, anchorY: 0.44, showGuide: true, guideOverlay: { symbol: 'C', x: 0.5, y: 0.42, scale: 0.28 }, durationSec: 2.7 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Puff Blazing Baby Fire & Sparks', titleUr: 'ننھے منہ سے نکلتی آگ کے شعلے بنائیں', instructionEn: 'Add three vivid layers of fiery flames and sparks bursting from the baby dino’s jaws!', instructionUr: 'ننھے ڈائناسور کے منہ سے آگ کے شعلے اور چنگاریاں بنائیں۔', pathIds: ['fire-outer', 'fire-mid', 'fire-core', 'fire-sparks'], anchorX: 0.2, anchorY: 0.42, showGuide: true, guideOverlay: { symbol: 'S', x: 0.2, y: 0.42, scale: 0.18, rotation: 90 }, durationSec: 2.2 },
    ],
  },
];
