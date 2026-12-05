import { VectorArchetype } from './types';

/**
 * Part 2 of 2: Dome-heads, Ornithopods, Crested Hadrosaurs, Spiked Ceratopsians,
 * Permian Sail-backs, Giant Clawed, Fast Runners, Feathered Dino-Birds & Hatchling (Species 16–30).
 * Strict back-to-front painter's z-order with 100% watertight closed contours.
 */
export const DINOSAUR_ARCHETYPES_PART2: VectorArchetype[] = [
  // 16. Pachycephalosaurus
  {
    key: 'pachycephalosaurus',
    category: 'dinosaurs',
    nameEn: 'Pachycephalosaurus',
    nameUr: 'پاکی سیفالوسارس (گنبد سر)',
    mainPattern: '⌒',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 206 250 L 218 338 L 244 338 L 234 250 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-tail', d: 'M 122 162 C 154 156, 198 164, 238 182 C 284 196, 330 200, 374 194 C 340 226, 294 242, 246 250 C 216 268, 166 266, 144 240 C 126 220, 120 186, 122 162 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-arm', d: 'M 142 216 L 122 252 L 136 258 L 154 226 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'near-leg', d: 'M 174 228 C 172 270, 188 304, 180 348 L 154 352 L 204 356 L 210 340 C 216 300, 222 260, 210 228 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'dome-skull', d: 'M 56 144 C 54 102, 102 88, 134 112 C 146 124, 144 156, 128 172 C 106 184, 68 180, 52 166 C 46 158, 48 150, 56 144 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'thick-dome', d: 'M 64 134 C 66 96, 112 90, 132 118 C 118 134, 86 138, 64 134 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'skull-knobs', d: 'M 124 128 L 146 118 L 136 138 L 152 138 L 136 150', fillRole: 'none', strokeWidth: 4 },
      { id: 'eye', d: 'M 90 148 A 6.5 6.5 0 1 0 103 148 A 6.5 6.5 0 1 0 90 148 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 93 145.5 A 2 2 0 1 0 97 145.5 A 2 2 0 1 0 93 145.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '⌒', patternType: 'shape', titleEn: 'Draw Thick Domed Skull & Knobs', titleUr: 'مضبوط گنبد نما سر اور ابھار بنائیں', instructionEn: 'Draw the helmet-thick dome head with bony studs along the rim.', instructionUr: 'ہیلمٹ جیسا گول سر اور کنارے پر کانٹے بنائیں۔', pathIds: ['dome-skull', 'thick-dome', 'skull-knobs', 'eye', 'eye-gleam'], anchorX: 0.25, anchorY: 0.34, showGuide: true, guideOverlay: { symbol: '⌒', shapeKind: 'arch', x: 0.24, y: 0.3, scale: 0.2 }, durationSec: 2.5 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Balanced Body & Stiff Tail', titleUr: 'متوازن جسم اور سیدھی دُم بنائیں', instructionEn: 'Connect the charging body with a straight horizontal tail.', instructionUr: 'جسم اور پیچھے سیدھی دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.56, anchorY: 0.52, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.56, y: 0.52, scale: 0.34 }, durationSec: 2.4 },
      { patternSymbol: 'L', patternType: 'letter', titleEn: 'Add Strong Hind Legs & Arms', titleUr: 'مضبوط ٹانگیں اور بازو بنائیں', instructionEn: 'Finish with fast bipedal legs and small front arms.', instructionUr: 'نیچے دو ٹانگیں اور آگے چھوٹے بازو مکمل کریں۔', pathIds: ['far-leg', 'near-leg', 'near-arm'], anchorX: 0.48, anchorY: 0.74, showGuide: false, durationSec: 2.1 },
    ],
  },

  // 17. Iguanodon
  {
    key: 'iguanodon',
    category: 'dinosaurs',
    nameEn: 'Iguanodon (Thumb Spike)',
    nameUr: 'اگوانوڈون (انگوٹھا کانٹا)',
    mainPattern: 'Oval',
    accessorySpot: { x: 320, y: 76 },
    paths: [
      { id: 'far-leg', d: 'M 218 248 L 224 340 L 252 340 L 246 248 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-tail', d: 'M 118 142 C 154 148, 198 168, 242 178 C 288 188, 336 196, 376 204 C 340 230, 294 242, 250 250 C 218 270, 162 270, 138 240 C 122 216, 118 176, 110 152 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-arm', d: 'M 140 218 L 114 278 L 136 284 L 160 232 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'thumb-spike', d: 'M 116 266 L 88 250 L 112 278 Z', fillRole: 'white', strokeWidth: 4 },
      { id: 'near-leg', d: 'M 186 226 C 182 270, 196 306, 188 348 L 162 352 L 216 356 L 222 340 C 228 298, 232 258, 220 226 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head', d: 'M 42 138 C 56 110, 96 98, 126 110 C 138 120, 136 144, 122 156 C 98 164, 64 162, 44 152 C 36 148, 36 142, 42 138 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'mouth', d: 'M 46 148 C 68 150, 88 150, 102 146', fillRole: 'none', strokeWidth: 3 },
      { id: 'eye', d: 'M 88 124 A 6.5 6.5 0 1 0 101 124 A 6.5 6.5 0 1 0 88 124 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 91 121.5 A 2 2 0 1 0 95 121.5 A 2 2 0 1 0 91 121.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Robust Body & Heavy Tail', titleUr: 'مضبوط جسم اور بھاری دُم بنائیں', instructionEn: 'Sketch the large herbivore body with a thick counterbalancing tail.', instructionUr: 'بڑا مضبوط جسم اور لمبی دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.56, anchorY: 0.52, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.56, y: 0.52, scale: 0.36 }, durationSec: 2.5 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Famous Thumb Spike & Arm', titleUr: 'مشہور نوکیلا انگوٹھا اور بازو بنائیں', instructionEn: 'Draw the sturdy front arm tipped with Iguanodon’s sharp thumb spike.', instructionUr: 'اگلے بازو پر تیز تکون جیسا انگوٹھا کانٹا بنائیں۔', pathIds: ['near-arm', 'thumb-spike'], anchorX: 0.3, anchorY: 0.66, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.26, y: 0.66, scale: 0.12, rotation: -60 }, durationSec: 2.2 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Horse-Like Head & Strong Legs', titleUr: 'لمبا چہرہ اور مضبوط ٹانگیں بنائیں', instructionEn: 'Finish with the browsing head, bright eye, and strong hind legs.', instructionUr: 'سر، آنکھ اور مضبوط ٹانگیں مکمل کریں۔', pathIds: ['head', 'mouth', 'eye', 'eye-gleam', 'far-leg', 'near-leg'], anchorX: 0.36, anchorY: 0.54, showGuide: false, durationSec: 2.3 },
    ],
  },

  // 18. Corythosaurus
  {
    key: 'corythosaurus',
    category: 'dinosaurs',
    nameEn: 'Corythosaurus (Helmet)',
    nameUr: 'کوری تھوسارس (ہیلمٹ تاج)',
    mainPattern: 'D',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'helmet-crest', d: 'M 74 114 C 74 62, 134 54, 148 98 C 148 114, 136 124, 120 124 Z', fillRole: 'accent', strokeWidth: 5 },
      { id: 'crest-pattern', d: 'M 94 110 C 96 82, 122 78, 132 104', fillRole: 'none', strokeWidth: 3.5 },
      { id: 'far-leg', d: 'M 212 248 L 220 338 L 246 338 L 238 248 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-tail', d: 'M 122 138 C 150 156, 174 182, 214 182 C 260 182, 312 198, 372 214 C 334 234, 288 246, 250 252 C 218 270, 166 268, 146 240 C 128 216, 122 174, 114 148 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-arm', d: 'M 142 216 L 118 268 L 134 274 L 156 228 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'near-leg', d: 'M 182 228 C 178 270, 192 306, 186 348 L 160 352 L 212 356 L 218 340 C 224 300, 228 260, 216 228 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head', d: 'M 48 134 C 62 112, 98 104, 126 112 C 138 122, 136 144, 120 154 C 96 162, 66 158, 48 148 C 42 144, 42 138, 48 134 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'eye', d: 'M 94 126 A 6.5 6.5 0 1 0 107 126 A 6.5 6.5 0 1 0 94 126 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 97 123.5 A 2 2 0 1 0 101 123.5 A 2 2 0 1 0 97 123.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Draw Round "D" Helmet Crest', titleUr: 'سر پر گول ہیلمٹ جیسا تاج بنائیں', instructionEn: 'Draw the tall semicircular cassowary-like helmet crest on the head.', instructionUr: 'سر کے اوپر بڑا گول ہیلمٹ تاج اور چونچ بنائیں۔', pathIds: ['helmet-crest', 'crest-pattern', 'head', 'eye', 'eye-gleam'], anchorX: 0.27, anchorY: 0.28, showGuide: true, guideOverlay: { symbol: 'D', x: 0.28, y: 0.24, scale: 0.2, rotation: -90 }, durationSec: 2.5 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Sweep Duck-Billed Body & Tail', titleUr: 'جسم اور لمبی دُم بنائیں', instructionEn: 'Draw the smooth arched back and long balancing tail.', instructionUr: 'ہموار جسم اور لمبی دُم مکمل کریں۔', pathIds: ['body-tail'], anchorX: 0.56, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.56, y: 0.54, scale: 0.34 }, durationSec: 2.4 },
      { patternSymbol: 'L', patternType: 'letter', titleEn: 'Add Legs & Slender Arms', titleUr: 'ٹانگیں اور بازو بنائیں', instructionEn: 'Finish with sturdy legs and delicate front arms.', instructionUr: 'ٹانگیں اور اگلے بازو بنائیں۔', pathIds: ['far-leg', 'near-leg', 'near-arm'], anchorX: 0.48, anchorY: 0.74, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 19. Styracosaurus
  {
    key: 'styracosaurus',
    category: 'dinosaurs',
    nameEn: 'Styracosaurus (Spiked Frill)',
    nameUr: 'سٹائریکوسارس (کانٹوں والا تاج)',
    mainPattern: '☆',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'frill-spikes', d: 'M 122 114 L 98 64 L 140 100 L 146 46 L 166 96 L 194 56 L 186 112 L 222 92 L 192 140 L 218 144 L 184 176 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'far-leg1', d: 'M 172 256 L 168 336 L 196 336 L 198 256 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'far-leg2', d: 'M 254 256 L 256 336 L 284 336 L 282 256 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-tail', d: 'M 148 188 C 184 158, 248 158, 286 188 C 314 210, 338 232, 366 244 C 334 256, 304 260, 282 264 C 244 276, 178 276, 150 256 C 134 242, 134 204, 148 188 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg1', d: 'M 150 240 L 146 346 L 178 346 L 180 244 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg2', d: 'M 232 234 L 232 346 L 266 346 L 266 238 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'frill-base', d: 'M 118 148 C 122 108, 156 92, 178 108 C 194 122, 196 156, 182 184 C 170 206, 148 214, 128 206 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'head', d: 'M 62 204 C 66 174, 98 148, 134 150 C 152 154, 156 180, 150 206 C 142 226, 112 234, 82 228 C 66 224, 58 216, 62 204 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'tall-nose-horn', d: 'M 66 184 C 54 148, 42 122, 34 102 C 56 126, 72 152, 82 178 Z', fillRole: 'white', strokeWidth: 4.5 },
      { id: 'eye', d: 'M 104 184 A 7.5 7.5 0 1 0 119 184 A 7.5 7.5 0 1 0 104 184 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 107.5 181.5 A 2.4 2.4 0 1 0 112.3 181.5 A 2.4 2.4 0 1 0 107.5 181.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '☆', patternType: 'shape', titleEn: 'Draw Starburst Spiked Crown Frill', titleUr: 'ستارے جیسے کانٹوں والا تاج بنائیں', instructionEn: 'Radiate six long dramatic horns around the royal neck frill.', instructionUr: 'گردن کے پیچھے لمبے کانٹوں کا شاہی تاج بنائیں۔', pathIds: ['frill-spikes', 'frill-base'], anchorX: 0.4, anchorY: 0.3, showGuide: true, guideOverlay: { symbol: '☆', shapeKind: 'star', x: 0.4, y: 0.3, scale: 0.28 }, durationSec: 2.7 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Single Tall Nose Horn & Head', titleUr: 'ناک پر ایک لمبا سینگ اور چہرہ بنائیں', instructionEn: 'Draw the beaked head crowned by one towering nose horn.', instructionUr: 'ناک پر ایک بڑا تیز سینگ اور چہرہ بنائیں۔', pathIds: ['head', 'tall-nose-horn', 'eye', 'eye-gleam'], anchorX: 0.22, anchorY: 0.46, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.16, y: 0.38, scale: 0.16, rotation: -20 }, durationSec: 2.3 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Draw Sturdy Body & Four Legs', titleUr: 'مضبوط جسم اور چار ٹانگیں بنائیں', instructionEn: 'Complete the heavy quadruped body, tail, and pillar legs.', instructionUr: 'مضبوط جسم، دُم اور چار ٹانگیں مکمل کریں۔', pathIds: ['body-tail', 'far-leg1', 'far-leg2', 'near-leg1', 'near-leg2'], anchorX: 0.58, anchorY: 0.64, showGuide: false, durationSec: 2.4 },
    ],
  },

  // 20. Kentrosaurus
  {
    key: 'kentrosaurus',
    category: 'dinosaurs',
    nameEn: 'Kentrosaurus (Spiked)',
    nameUr: 'کینٹروسارس (شانے پر کانٹا)',
    mainPattern: '△',
    accessorySpot: { x: 84, y: 74 },
    paths: [
      { id: 'back-plates', d: 'M 118 184 L 114 148 L 138 158 Z M 148 164 L 154 118 L 178 134 Z M 184 156 L 198 106 L 218 130 Z', fillRole: 'accent', strokeWidth: 4 },
      { id: 'tail-spikes', d: 'M 228 160 L 254 106 L 252 168 Z M 262 174 L 300 124 L 284 186 Z M 298 194 L 344 152 L 318 206 Z M 334 210 L 378 184 L 348 224 Z', fillRole: 'white', strokeWidth: 4 },
      { id: 'far-leg1', d: 'M 142 266 L 138 338 L 164 338 L 166 266 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'far-leg2', d: 'M 238 262 L 242 338 L 270 338 L 266 262 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body', d: 'M 94 234 C 106 188, 152 152, 212 154 C 264 156, 306 196, 366 222 C 328 236, 294 246, 266 262 C 228 274, 156 274, 118 256 C 102 248, 92 242, 94 234 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'shoulder-spike', d: 'M 148 228 L 106 194 L 160 212 Z', fillRole: 'white', strokeWidth: 4.5 },
      { id: 'near-leg1', d: 'M 118 244 L 114 348 L 146 348 L 148 248 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg2', d: 'M 214 230 L 216 348 L 252 348 L 252 234 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head', d: 'M 42 238 C 46 218, 72 212, 98 220 C 106 226, 106 244, 94 252 C 76 260, 52 256, 42 246 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'eye', d: 'M 64 232 A 5.5 5.5 0 1 0 75 232 A 5.5 5.5 0 1 0 64 232 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 66.5 230 A 1.8 1.8 0 1 0 70.1 230 A 1.8 1.8 0 1 0 66.5 230 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '⌒', patternType: 'shape', titleEn: 'Draw Arched Body & Small Head', titleUr: 'کمان جیسا جسم اور چھوٹا سر بنائیں', instructionEn: 'Sweep the armored African stegosaurid back and slender tail.', instructionUr: 'گول کمر، لمبی دُم اور چھوٹا سر بنائیں۔', pathIds: ['body', 'head', 'eye', 'eye-gleam'], anchorX: 0.5, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: '⌒', shapeKind: 'arch', x: 0.5, y: 0.52, scale: 0.34 }, durationSec: 2.5 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Long Tail Spikes & Shoulder Spike', titleUr: 'لمبے کانٹے اور شانے کا کانٹا بنائیں', instructionEn: 'Add narrow front plates, long spear-like tail spikes, and the iconic shoulder spike.', instructionUr: 'کمر پر پلیٹیں، دُم پر لمبے کانٹے اور شانے پر بڑا کانٹا بنائیں۔', pathIds: ['back-plates', 'tail-spikes', 'shoulder-spike'], anchorX: 0.62, anchorY: 0.38, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.72, y: 0.4, scale: 0.16 }, durationSec: 2.6 },
      { patternSymbol: '11', patternType: 'digit', titleEn: 'Add Four Sturdy Legs', titleUr: 'چار مضبوط ٹانگیں بنائیں', instructionEn: 'Finish with short forelegs and tall hind legs.', instructionUr: 'چاروں مضبوط ٹانگیں مکمل کریں۔', pathIds: ['far-leg1', 'far-leg2', 'near-leg1', 'near-leg2'], anchorX: 0.48, anchorY: 0.76, showGuide: false, durationSec: 2.1 },
    ],
  },

  // 21. Dimetrodon
  {
    key: 'dimetrodon',
    category: 'dinosaurs',
    nameEn: 'Dimetrodon (Fan Sail)',
    nameUr: 'ڈائیمیٹروڈون (پنکھا کمر)',
    mainPattern: 'D',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      { id: 'fan-sail', d: 'M 118 228 C 110 104, 266 96, 272 224 Z', fillRole: 'accent', strokeWidth: 5.5 },
      { id: 'sail-spines', d: 'M 142 224 L 138 140 M 168 224 L 166 116 M 196 224 L 196 108 M 224 224 L 226 118 M 250 224 L 252 144', fillRole: 'none', strokeWidth: 3.5 },
      { id: 'far-leg1', d: 'M 134 274 L 122 332 L 150 332 L 158 274 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 238 274 L 246 332 L 274 332 L 264 274 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'body-tail', d: 'M 104 234 C 138 214, 236 212, 276 234 C 314 252, 344 268, 376 276 C 342 292, 304 294, 270 286 C 232 296, 148 296, 114 278 C 98 268, 96 244, 104 234 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg1', d: 'M 118 266 C 102 292, 102 324, 96 344 L 132 344 L 146 272 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'near-leg2', d: 'M 220 264 C 228 294, 232 322, 238 344 L 270 344 L 254 268 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'head', d: 'M 28 242 C 42 212, 86 206, 114 222 C 124 234, 122 264, 108 276 C 84 284, 48 280, 32 268 L 76 260 L 28 254 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'eye', d: 'M 78 234 A 6.5 6.5 0 1 0 91 234 A 6.5 6.5 0 1 0 78 234 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 81 231.5 A 2 2 0 1 0 85 231.5 A 2 2 0 1 0 81 231.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Draw Huge Half-Circle "D" Sail', titleUr: 'بڑا نصف دائرہ "D" پنکھا بنائیں', instructionEn: 'Draw the dramatic curved Permian back sail with radiating spines.', instructionUr: 'کمر کے اوپر بڑا پنکھے جیسا بادبان بنائیں۔', pathIds: ['fan-sail', 'sail-spines'], anchorX: 0.48, anchorY: 0.4, showGuide: true, guideOverlay: { symbol: 'D', x: 0.48, y: 0.4, scale: 0.34, rotation: -90 }, durationSec: 2.6 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Shape Low Lizard Body & Tail', titleUr: 'لمبا جسم اور زمین سے جڑی دُم بنائیں', instructionEn: 'Draw the low powerful body tapering into a long sweeping tail.', instructionUr: 'نیچے لمبا جسم اور دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.56, anchorY: 0.66, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.56, y: 0.66, scale: 0.36 }, durationSec: 2.3 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Fierce Head & Sprawling Legs', titleUr: 'مضبوط چہرہ اور چار ٹانگیں بنائیں', instructionEn: 'Finish with the deep toothed jaw, eye, and four sprawling legs.', instructionUr: 'چہرہ، آنکھ اور چاروں ٹانگیں مکمل کریں۔', pathIds: ['head', 'eye', 'eye-gleam', 'far-leg1', 'far-leg2', 'near-leg1', 'near-leg2'], anchorX: 0.32, anchorY: 0.72, showGuide: false, durationSec: 2.3 },
    ],
  },

  // 22. Therizinosaurus
  {
    key: 'therizinosaurus',
    category: 'dinosaurs',
    nameEn: 'Therizinosaurus (Giant Claws)',
    nameUr: 'تھیری زینوسارس (لمبے پنجے)',
    mainPattern: '6',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 210 264 L 216 346 L 246 346 L 240 264 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-neck', d: 'M 140 86 C 166 94, 184 134, 210 166 C 248 182, 286 216, 336 246 C 310 264, 276 270, 246 274 C 214 292, 162 288, 146 254 C 134 222, 134 156, 128 104 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'belly-plume', d: 'M 152 246 C 174 276, 216 280, 244 268 C 214 266, 178 258, 152 246 Z', fillRole: 'accent', strokeWidth: 3.5 },
      { id: 'near-leg', d: 'M 176 244 L 172 354 L 208 354 L 210 248 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'arm', d: 'M 150 184 L 114 218 L 128 232 L 166 202 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'claws', d: 'M 118 214 C 82 222, 54 244, 38 272 C 60 256, 86 238, 122 228 Z M 122 224 C 90 238, 66 262, 52 292 C 74 272, 98 252, 128 236 Z M 128 232 C 102 250, 82 276, 72 304 C 92 284, 112 262, 134 242 Z', fillRole: 'white', strokeWidth: 3.8 },
      { id: 'head', d: 'M 94 94 C 104 74, 134 68, 152 82 C 158 92, 152 108, 136 112 C 118 114, 98 108, 94 94 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'eye', d: 'M 122 88 A 5.5 5.5 0 1 0 133 88 A 5.5 5.5 0 1 0 122 88 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 124.5 86 A 1.8 1.8 0 1 0 128.1 86 A 1.8 1.8 0 1 0 124.5 86 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '6', patternType: 'digit', titleEn: 'Draw Upright "6" Neck & Pot Belly', titleUr: 'اونچی گردن اور گول پیٹ والا جسم بنائیں', instructionEn: 'Sweep a tall feathered neck down into a wide herbivore torso.', instructionUr: 'اونچی گردن، چوڑا جسم اور دُم بنائیں۔', pathIds: ['body-neck', 'belly-plume'], anchorX: 0.52, anchorY: 0.5, showGuide: true, guideOverlay: { symbol: '6', x: 0.5, y: 0.5, scale: 0.36 }, durationSec: 2.5 },
      { patternSymbol: '☾', patternType: 'shape', titleEn: 'Add Three Giant Scythe Claws', titleUr: 'تین بہت لمبے درانتی جیسے پنجے بنائیں', instructionEn: 'Draw the long arm with three huge curved crescent claws.', instructionUr: 'آگے لمبے بازو پر تین بڑے مڑے ہوئے پنجے بنائیں۔', pathIds: ['arm', 'claws'], anchorX: 0.24, anchorY: 0.64, showGuide: true, guideOverlay: { symbol: '☾', shapeKind: 'crescent', x: 0.22, y: 0.66, scale: 0.22, rotation: 30 }, durationSec: 2.5 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Add Small Beaked Head & Heavy Legs', titleUr: 'چھوٹا سر اور مضبوط ٹانگیں بنائیں', instructionEn: 'Finish with the small grazing head, eye, and sturdy hind legs.', instructionUr: 'چھوٹا سر، آنکھ اور مضبوط ٹانگیں مکمل کریں۔', pathIds: ['head', 'eye', 'eye-gleam', 'far-leg', 'near-leg'], anchorX: 0.44, anchorY: 0.58, showGuide: false, durationSec: 2.2 },
    ],
  },

  // 23. Gallimimus
  {
    key: 'gallimimus',
    category: 'dinosaurs',
    nameEn: 'Gallimimus (Fast Runner)',
    nameUr: 'گیلی میمس (شتر مرغ ڈائناسور)',
    mainPattern: '2',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 200 226 L 230 278 L 208 336 L 236 346 L 222 332 L 246 274 L 218 220 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'body-tail', d: 'M 116 102 C 132 132, 134 176, 174 180 C 218 174, 286 164, 372 146 C 332 182, 276 206, 224 222 C 194 238, 152 236, 138 210 C 122 180, 120 140, 102 110 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'near-arm', d: 'M 142 200 L 116 238 L 128 244 L 154 210 Z', fillRole: 'primary', strokeWidth: 4 },
      { id: 'near-leg', d: 'M 176 212 C 178 256, 198 282, 174 344 L 144 352 L 188 354 L 194 338 C 214 282, 212 248, 200 212 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'head', d: 'M 54 96 C 72 82, 102 82, 120 96 C 124 106, 114 116, 94 116 C 74 116, 56 108, 54 96 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'eye', d: 'M 86 96 A 5.5 5.5 0 1 0 97 96 A 5.5 5.5 0 1 0 86 96 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 88.5 94 A 1.8 1.8 0 1 0 92.1 94 A 1.8 1.8 0 1 0 88.5 94 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Slim Ostrich-Like Neck & Tail', titleUr: 'پتلی شتر مرغ جیسی گردن اور دُم بنائیں', instructionEn: 'Sweep a slender upright neck and long racing balance tail.', instructionUr: 'لمبی پتلی گردن اور تیز دوڑنے والی دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.54, anchorY: 0.44, showGuide: true, guideOverlay: { symbol: '2', x: 0.48, y: 0.44, scale: 0.34 }, durationSec: 2.4 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Add Beaked Bird-Like Head', titleUr: 'پرندے جیسا چونچ والا سر بنائیں', instructionEn: 'Draw the small toothless beaked head and alert eye.', instructionUr: 'آگے چھوٹا چونچ والا سر اور آنکھ بنائیں۔', pathIds: ['head', 'eye', 'eye-gleam'], anchorX: 0.22, anchorY: 0.24, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.22, y: 0.24, scale: 0.14, rotation: -90 }, durationSec: 1.9 },
      { patternSymbol: 'L', patternType: 'letter', titleEn: 'Draw Long Sprinting Legs', titleUr: 'لمبی تیز دوڑنے والی ٹانگیں بنائیں', instructionEn: 'Add extra-long athletic running legs in mid-stride.', instructionUr: 'نیچے لمبی دوڑتی ہوئی ٹانگیں اور بازو مکمل کریں۔', pathIds: ['far-leg', 'near-leg', 'near-arm'], anchorX: 0.5, anchorY: 0.72, showGuide: false, durationSec: 2.2 },
    ],
  },

  // 24. Compsognathus
  {
    key: 'compsognathus',
    category: 'dinosaurs',
    nameEn: 'Compsognathus (Tiny)',
    nameUr: 'کومپسوگنیتھس (ننھا ڈائناسور)',
    mainPattern: 'S',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 190 250 L 210 296 L 194 342 L 218 346 L 226 294 L 208 248 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'body-tail', d: 'M 134 156 C 154 172, 166 202, 202 204 C 242 204, 286 168, 338 112 C 328 164, 286 218, 224 242 C 194 256, 158 256, 144 232 C 132 212, 134 182, 124 166 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'near-arm', d: 'M 146 218 L 126 244 L 136 250 L 156 226 Z', fillRole: 'primary', strokeWidth: 4 },
      { id: 'near-leg', d: 'M 166 232 C 166 270, 184 294, 168 346 L 146 350 L 184 352 L 190 338 C 204 296, 202 262, 192 232 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'head', d: 'M 72 154 C 86 138, 118 134, 140 148 C 146 158, 138 172, 120 176 C 100 178, 78 170, 72 154 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'eye', d: 'M 108 152 A 6 6 0 1 0 120 152 A 6 6 0 1 0 108 152 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 110.5 149.5 A 2 2 0 1 0 114.5 149.5 A 2 2 0 1 0 110.5 149.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Curve Nimble Body & Perched Tail', titleUr: 'ننھا جسم اور اوپر اٹھی دُم بنائیں', instructionEn: 'Draw the tiny sprinter body with a high curved tail.', instructionUr: 'چھوٹا چست جسم اور اوپر مڑی ہوئی لمبی دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.56, anchorY: 0.48, showGuide: true, guideOverlay: { symbol: 'S', x: 0.56, y: 0.48, scale: 0.32 }, durationSec: 2.4 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Add Curious Small Head & Eye', titleUr: 'چھوٹا سر اور چمکدار آنکھ بنائیں', instructionEn: 'Draw the dainty pointed head and big bright eye.', instructionUr: 'نوکیلا چھوٹا سر اور روشن آنکھ بنائیں۔', pathIds: ['head', 'eye', 'eye-gleam'], anchorX: 0.27, anchorY: 0.39, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.27, y: 0.39, scale: 0.16 }, durationSec: 2.0 },
      { patternSymbol: 'L', patternType: 'letter', titleEn: 'Add Quick Bird-Like Legs', titleUr: 'پتلی تیز ٹانگیں بنائیں', instructionEn: 'Finish with nimble running legs and tiny hands.', instructionUr: 'پتلی تیز ٹانگیں اور چھوٹے ہاتھ مکمل کریں۔', pathIds: ['far-leg', 'near-leg', 'near-arm'], anchorX: 0.46, anchorY: 0.74, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 25. Baryonyx
  {
    key: 'baryonyx',
    category: 'dinosaurs',
    nameEn: 'Baryonyx (Fish Hunter)',
    nameUr: 'بیری اونیکس (مچھلی شکاری)',
    mainPattern: '2',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 212 250 L 222 338 L 248 338 L 240 250 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-tail', d: 'M 130 156 C 166 154, 212 168, 254 176 C 300 184, 342 184, 376 168 C 346 208, 302 230, 254 240 C 222 258, 172 258, 148 232 C 130 212, 126 178, 130 156 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-arm', d: 'M 148 216 L 120 264 L 138 272 L 164 226 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'hook-claw', d: 'M 122 258 C 102 264, 92 282, 98 296 C 108 286, 118 274, 132 268 Z', fillRole: 'white', strokeWidth: 4 },
      { id: 'near-leg', d: 'M 180 226 C 176 268, 194 304, 184 348 L 158 352 L 210 356 L 216 340 C 224 298, 226 258, 216 226 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head', d: 'M 24 166 C 48 148, 98 134, 142 142 C 154 150, 154 174, 138 184 C 106 192, 58 188, 28 178 C 20 174, 20 168, 24 166 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'jaw', d: 'M 28 174 C 60 178, 94 176, 122 170', fillRole: 'none', strokeWidth: 3 },
      { id: 'eye', d: 'M 106 156 A 6.5 6.5 0 1 0 119 156 A 6.5 6.5 0 1 0 106 156 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 109 153.5 A 2 2 0 1 0 113 153.5 A 2 2 0 1 0 109 153.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Draw Sleek River-Hunter Body', titleUr: 'شکاری جسم اور لمبی دُم بنائیں', instructionEn: 'Draw the streamlined spinosaurid body and balanced tail.', instructionUr: 'لمبا جسم اور مضبوط دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.58, anchorY: 0.5, showGuide: true, guideOverlay: { symbol: '2', x: 0.56, y: 0.5, scale: 0.34 }, durationSec: 2.4 },
      { patternSymbol: '△', patternType: 'shape', titleEn: 'Shape Long Crocodile Snout', titleUr: 'لمبا مگرمچھ جیسا جبڑا بنائیں', instructionEn: 'Draw the long narrow fish-snatching jaws with a curved jaw line.', instructionUr: 'مچھلیاں پکڑنے والا لمبا منہ اور آنکھ بنائیں۔', pathIds: ['head', 'jaw', 'eye', 'eye-gleam'], anchorX: 0.22, anchorY: 0.42, showGuide: true, guideOverlay: { symbol: '△', shapeKind: 'triangle', x: 0.22, y: 0.42, scale: 0.2, rotation: -90 }, durationSec: 2.3 },
      { patternSymbol: 'C', patternType: 'letter', titleEn: 'Add Huge Hooked Claw & Legs', titleUr: 'بڑا مڑا ہوا پنجہ اور ٹانگیں بنائیں', instructionEn: 'Draw Baryonyx’s giant curved fish-hook thumb claw and sturdy legs.', instructionUr: 'بازو پر بڑا مڑا ہوا پنجہ اور مضبوط ٹانگیں مکمل کریں۔', pathIds: ['near-arm', 'hook-claw', 'far-leg', 'near-leg'], anchorX: 0.44, anchorY: 0.72, showGuide: true, guideOverlay: { symbol: 'C', x: 0.28, y: 0.7, scale: 0.14 }, durationSec: 2.3 },
    ],
  },

  // 26. Archaeopteryx
  {
    key: 'archaeopteryx',
    category: 'dinosaurs',
    nameEn: 'Archaeopteryx (Feathered)',
    nameUr: 'آرکیوپٹیرکس (پروں والا)',
    mainPattern: 'Drop',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      { id: 'tail-fan', d: 'M 228 214 C 272 178, 326 146, 372 140 C 366 172, 336 206, 286 230 C 260 242, 238 240, 228 214 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'tail-veins', d: 'M 244 218 L 354 156 M 252 224 L 348 178', fillRole: 'none', strokeWidth: 3 },
      { id: 'far-wing', d: 'M 192 184 C 216 122, 266 84, 316 84 C 296 134, 268 176, 224 198 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'body', d: 'M 134 156 C 156 158, 198 172, 234 196 C 246 210, 240 238, 218 248 C 188 260, 152 246, 140 218 C 132 196, 128 172, 134 156 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'near-wing', d: 'M 176 196 C 138 136, 94 94, 42 96 C 64 152, 98 198, 148 222 C 166 228, 178 216, 176 196 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'wing-feathers', d: 'M 64 114 L 154 192 M 58 136 L 146 204 M 74 162 L 140 212', fillRole: 'none', strokeWidth: 3 },
      { id: 'legs', d: 'M 188 248 L 178 302 L 158 318 M 178 302 L 190 322 M 210 246 L 214 298 L 198 316 M 214 298 L 228 316', fillRole: 'none', strokeWidth: 4.5 },
      { id: 'head', d: 'M 86 144 C 102 126, 130 124, 148 140 C 152 152, 144 166, 124 168 C 106 168, 86 158, 86 144 Z', fillRole: 'primary', strokeWidth: 4.5 },
      { id: 'eye', d: 'M 116 144 A 6 6 0 1 0 128 144 A 6 6 0 1 0 116 144 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 118.5 141.5 A 2 2 0 1 0 122.5 141.5 A 2 2 0 1 0 118.5 141.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'M', patternType: 'letter', titleEn: 'Draw Feathered "M" Wings', titleUr: 'پروں والے بڑے بازو بنائیں', instructionEn: 'Spread two feathered early-bird wings with crisp feather lines.', instructionUr: 'دونوں طرف پروں والے خوبصورت بازو بنائیں۔', pathIds: ['far-wing', 'near-wing', 'wing-feathers'], anchorX: 0.46, anchorY: 0.36, showGuide: true, guideOverlay: { symbol: 'M', x: 0.46, y: 0.36, scale: 0.38 }, durationSec: 2.6 },
      { patternSymbol: 'Drop', patternType: 'shape', titleEn: 'Add Body & Fanned Feather Tail', titleUr: 'جسم اور پروں والی پنکھا دُم بنائیں', instructionEn: 'Draw the compact body and long feathered dino-bird tail.', instructionUr: 'درمیانی جسم اور پروں سے بھری دُم بنائیں۔', pathIds: ['body', 'tail-fan', 'tail-veins'], anchorX: 0.62, anchorY: 0.52, showGuide: true, guideOverlay: { symbol: 'Drop', shapeKind: 'teardrop', x: 0.76, y: 0.48, scale: 0.22, rotation: 55 }, durationSec: 2.4 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Add Toothed Beak Head & Claws', titleUr: 'سر، آنکھ اور پنجے بنائیں', instructionEn: 'Finish with the agile head, bright eye, and perched legs.', instructionUr: 'سر، چمکدار آنکھ اور پاؤں مکمل کریں۔', pathIds: ['head', 'eye', 'eye-gleam', 'legs'], anchorX: 0.4, anchorY: 0.56, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 27. Oviraptor
  {
    key: 'oviraptor',
    category: 'dinosaurs',
    nameEn: 'Oviraptor (Crested)',
    nameUr: 'اوی ریپٹر (تاج والا پرندہ)',
    mainPattern: '2',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg', d: 'M 206 244 L 222 338 L 246 338 L 234 244 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'tail-fan', d: 'M 294 152 C 330 124, 366 128, 374 152 C 362 178, 328 192, 294 184 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'body-neck', d: 'M 120 112 C 142 132, 152 178, 194 184 C 242 184, 286 168, 326 154 C 304 192, 266 222, 224 236 C 194 252, 154 248, 138 220 C 122 192, 122 148, 110 120 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'wing-arm', d: 'M 142 204 C 116 218, 108 244, 122 254 C 138 254, 154 238, 160 214 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'near-leg', d: 'M 174 222 C 174 266, 192 298, 180 348 L 154 352 L 202 354 L 208 338 C 218 296, 218 256, 206 222 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'crest', d: 'M 72 104 C 66 64, 108 54, 126 88 C 128 102, 116 112, 102 112 Z', fillRole: 'accent', strokeWidth: 4.5 },
      { id: 'head', d: 'M 60 116 C 68 96, 102 88, 126 102 C 134 114, 130 134, 114 140 C 92 144, 70 138, 60 126 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'eye', d: 'M 94 112 A 6.5 6.5 0 1 0 107 112 A 6.5 6.5 0 1 0 94 112 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 97 109.5 A 2 2 0 1 0 101 109.5 A 2 2 0 1 0 97 109.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '2', patternType: 'digit', titleEn: 'Curve "2" Neck & Feathered Tail Fan', titleUr: 'نمبر "2" جیسی گردن اور پروں والی دُم بنائیں', instructionEn: 'Draw the bird-like arched neck, slim body, and fanned tail plumes.', instructionUr: 'پرندے جیسی گردن اور پروں سے سجی دُم بنائیں۔', pathIds: ['body-neck', 'tail-fan'], anchorX: 0.56, anchorY: 0.46, showGuide: true, guideOverlay: { symbol: '2', x: 0.5, y: 0.46, scale: 0.34 }, durationSec: 2.5 },
      { patternSymbol: 'D', patternType: 'letter', titleEn: 'Add High Head Crest & Parrot Beak', titleUr: 'اونچا تاج اور طوطے جیسی چونچ بنائیں', instructionEn: 'Crown the short parrot-beaked skull with a bold dome crest.', instructionUr: 'سر پر اونچا تاج، چونچ اور آنکھ بنائیں۔', pathIds: ['crest', 'head', 'eye', 'eye-gleam'], anchorX: 0.24, anchorY: 0.27, showGuide: true, guideOverlay: { symbol: 'D', x: 0.24, y: 0.22, scale: 0.16, rotation: -90 }, durationSec: 2.3 },
      { patternSymbol: 'Drop', patternType: 'shape', titleEn: 'Add Feathered Arms & Runner Legs', titleUr: 'پروں والے بازو اور تیز ٹانگیں بنائیں', instructionEn: 'Finish with wing-like arms and fast slender legs.', instructionUr: 'پروں والے بازو اور دوڑنے والی ٹانگیں مکمل کریں۔', pathIds: ['wing-arm', 'far-leg', 'near-leg'], anchorX: 0.46, anchorY: 0.72, showGuide: false, durationSec: 2.1 },
    ],
  },

  // 28. Amargasaurus
  {
    key: 'amargasaurus',
    category: 'dinosaurs',
    nameEn: 'Amargasaurus (Spined Neck)',
    nameUr: 'امارگاسارس (کانٹے دار گردن)',
    mainPattern: 'W',
    accessorySpot: { x: 318, y: 74 },
    paths: [
      { id: 'neck-spines', d: 'M 94 148 L 106 74 L 116 154 L 130 68 L 138 164 L 156 76 L 160 176 L 182 94 L 182 184 L 204 118 L 204 188 Z', fillRole: 'accent', strokeWidth: 4 },
      { id: 'far-leg1', d: 'M 176 254 L 174 340 L 200 340 L 202 254 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'far-leg2', d: 'M 250 252 L 252 340 L 278 340 L 276 252 Z', fillRole: 'secondary', strokeWidth: 5 },
      { id: 'body-neck', d: 'M 86 154 C 122 156, 152 184, 186 184 C 228 170, 266 178, 294 206 C 322 230, 348 242, 376 244 C 344 260, 308 264, 278 264 C 242 278, 182 276, 152 250 C 126 226, 108 192, 80 176 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg1', d: 'M 156 242 L 154 348 L 184 348 L 186 246 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg2', d: 'M 230 238 L 232 348 L 264 348 L 262 242 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head', d: 'M 40 162 C 52 146, 76 144, 92 156 C 98 166, 92 180, 74 182 C 56 184, 36 174, 40 162 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'eye', d: 'M 64 162 A 5.5 5.5 0 1 0 75 162 A 5.5 5.5 0 1 0 64 162 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 66.5 160 A 1.8 1.8 0 1 0 70.1 160 A 1.8 1.8 0 1 0 66.5 160 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: 'W', patternType: 'letter', titleEn: 'Draw Tall "W" Neck Spines', titleUr: 'گردن پر اونچے "W" کانٹے بنائیں', instructionEn: 'Draw the dramatic tall parallel rows of spines along the neck.', instructionUr: 'گردن کے اوپر لمبے سیدھے کانٹوں کی قطار بنائیں۔', pathIds: ['neck-spines'], anchorX: 0.38, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: 'W', x: 0.38, y: 0.32, scale: 0.24, rotation: 180 }, durationSec: 2.5 },
      { patternSymbol: 'S', patternType: 'letter', titleEn: 'Sweep Sauropod Body & Tail', titleUr: 'جسم اور لمبی دُم بنائیں', instructionEn: 'Draw the sweeping neck, rounded body, and tapering tail.', instructionUr: 'لمبی گردن، جسم اور دُم بنائیں۔', pathIds: ['body-neck', 'head', 'eye', 'eye-gleam'], anchorX: 0.54, anchorY: 0.54, showGuide: true, guideOverlay: { symbol: 'S', x: 0.54, y: 0.54, scale: 0.34, rotation: 90 }, durationSec: 2.5 },
      { patternSymbol: '11', patternType: 'digit', titleEn: 'Add Four Column Legs', titleUr: 'چار مضبوط ٹانگیں بنائیں', instructionEn: 'Finish with four strong sauropod legs.', instructionUr: 'چاروں ستون جیسی ٹانگیں مکمل کریں۔', pathIds: ['far-leg1', 'far-leg2', 'near-leg1', 'near-leg2'], anchorX: 0.54, anchorY: 0.74, showGuide: false, durationSec: 2.1 },
    ],
  },

  // 29. Protoceratops
  {
    key: 'protoceratops',
    category: 'dinosaurs',
    nameEn: 'Protoceratops (Desert)',
    nameUr: 'پروٹوسیراٹاپس (صحرائی)',
    mainPattern: '♡',
    accessorySpot: { x: 320, y: 74 },
    paths: [
      { id: 'far-leg1', d: 'M 176 264 L 172 334 L 196 334 L 198 264 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'far-leg2', d: 'M 248 262 L 250 334 L 274 334 L 272 262 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'body-tail', d: 'M 148 198 C 182 174, 238 174, 276 198 C 306 218, 336 220, 368 206 C 344 242, 308 256, 274 264 C 238 276, 182 276, 152 256 C 138 242, 138 212, 148 198 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'near-leg1', d: 'M 156 248 L 152 342 L 180 342 L 182 252 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'near-leg2', d: 'M 228 242 L 230 342 L 258 342 L 256 246 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'heart-frill', d: 'M 116 164 C 118 118, 162 104, 184 128 C 198 146, 196 180, 178 204 C 164 220, 142 224, 124 214 Z', fillRole: 'accent', strokeWidth: 5 },
      { id: 'head', d: 'M 54 214 C 58 182, 92 158, 128 164 C 146 170, 150 198, 142 220 C 132 238, 98 242, 68 232 C 56 228, 52 222, 54 214 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'parrot-beak', d: 'M 54 214 C 46 226, 56 238, 72 232 C 74 224, 66 216, 54 214 Z', fillRole: 'white', strokeWidth: 4 },
      { id: 'eye', d: 'M 98 194 A 7 7 0 1 0 112 194 A 7 7 0 1 0 98 194 Z', fillRole: 'ink', strokeWidth: 2.5 },
      { id: 'eye-gleam', d: 'M 101 191.5 A 2.2 2.2 0 1 0 105.4 191.5 A 2.2 2.2 0 1 0 101 191.5 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
    ],
    steps: [
      { patternSymbol: '♡', patternType: 'shape', titleEn: 'Draw Broad Hornless Frill & Beak', titleUr: 'چوڑی ڈھال اور طوطا چونچ بنائیں', instructionEn: 'Draw the hornless desert dinosaur’s wide frill and sharp parrot beak.', instructionUr: 'بغیر سینگوں والی چوڑی ڈھال، سر اور طوطا چونچ بنائیں۔', pathIds: ['heart-frill', 'head', 'parrot-beak', 'eye', 'eye-gleam'], anchorX: 0.32, anchorY: 0.46, showGuide: true, guideOverlay: { symbol: '♡', shapeKind: 'heart', x: 0.38, y: 0.42, scale: 0.22 }, durationSec: 2.5 },
      { patternSymbol: 'Oval', patternType: 'shape', titleEn: 'Shape Compact Body & High Tail', titleUr: 'مضبوط جسم اور اونچی دُم بنائیں', instructionEn: 'Draw the sturdy compact desert body and deep sweeping tail.', instructionUr: 'مضبوط جسم اور پیچھے دُم بنائیں۔', pathIds: ['body-tail'], anchorX: 0.6, anchorY: 0.56, showGuide: true, guideOverlay: { symbol: 'Oval', shapeKind: 'oval', x: 0.6, y: 0.56, scale: 0.32 }, durationSec: 2.3 },
      { patternSymbol: '11', patternType: 'digit', titleEn: 'Add Four Agile Legs', titleUr: 'چار چست ٹانگیں بنائیں', instructionEn: 'Finish with four sturdy legs ready for desert sand.', instructionUr: 'چاروں مضبوط ٹانگیں مکمل کریں۔', pathIds: ['far-leg1', 'far-leg2', 'near-leg1', 'near-leg2'], anchorX: 0.52, anchorY: 0.74, showGuide: false, durationSec: 2.0 },
    ],
  },

  // 30. Baby Dino Hatchling (Dinosaur Egg)
  {
    key: 'dino-hatchling',
    category: 'dinosaurs',
    nameEn: 'Baby Dino Hatchling',
    nameUr: 'انڈے سے نکلتا ننھا ڈائناسور',
    mainPattern: '0',
    accessorySpot: { x: 80, y: 74 },
    paths: [
      { id: 'egg-back', d: 'M 102 224 L 128 202 L 154 224 L 182 198 L 210 222 L 240 200 L 268 222 L 298 206 L 304 248 L 96 248 Z', fillRole: 'secondary', strokeWidth: 4.5 },
      { id: 'baby-body', d: 'M 142 186 C 142 152, 168 134, 200 134 C 232 134, 258 152, 258 186 L 264 256 L 136 256 Z', fillRole: 'primary', strokeWidth: 5 },
      { id: 'baby-head', d: 'M 122 124 C 122 76, 164 56, 208 62 C 254 68, 278 96, 274 134 C 270 166, 238 182, 196 182 C 154 182, 122 162, 122 124 Z', fillRole: 'primary', strokeWidth: 5.5 },
      { id: 'head-spikes', d: 'M 224 64 L 244 42 L 248 74 Z M 252 78 L 278 66 L 268 96 Z M 268 102 L 292 100 L 274 122 Z', fillRole: 'accent', strokeWidth: 4 },
      { id: 'smile', d: 'M 146 150 C 166 164, 196 164, 214 150', fillRole: 'none', strokeWidth: 4 },
      { id: 'eye-l', d: 'M 152 116 A 11 11 0 1 0 174 116 A 11 11 0 1 0 152 116 Z', fillRole: 'ink', strokeWidth: 3 },
      { id: 'eye-l-g', d: 'M 156 112 A 3.5 3.5 0 1 0 163 112 A 3.5 3.5 0 1 0 156 112 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'eye-r', d: 'M 206 116 A 11 11 0 1 0 228 116 A 11 11 0 1 0 206 116 Z', fillRole: 'ink', strokeWidth: 3 },
      { id: 'eye-r-g', d: 'M 210 112 A 3.5 3.5 0 1 0 217 112 A 3.5 3.5 0 1 0 210 112 Z', fillRole: 'white', stroke: 'none', strokeWidth: 0 },
      { id: 'egg-front', d: 'M 98 224 L 128 248 L 158 218 L 188 248 L 218 218 L 248 248 L 276 222 L 302 238 C 306 312, 260 364, 200 364 C 140 364, 94 312, 98 224 Z', fillRole: 'white', strokeWidth: 5.5 },
      { id: 'egg-spots', d: 'M 142 294 A 12 10 0 1 0 166 294 A 12 10 0 1 0 142 294 Z M 234 304 A 14 11 0 1 0 262 304 A 14 11 0 1 0 234 304 Z M 192 332 A 10 8 0 1 0 212 332 A 10 8 0 1 0 192 332 Z', fillRole: 'accent', strokeWidth: 3 },
    ],
    steps: [
      { patternSymbol: 'U', patternType: 'letter', titleEn: 'Draw Cracked "U" Dinosaur Egg', titleUr: 'ٹوٹا ہوا "U" ڈائناسور کا انڈا بنائیں', instructionEn: 'Draw the big oval egg shell with zig-zag cracked edges.', instructionUr: 'انڈے کا نچلا حصہ اور ٹوٹے ہوئے زگ زیگ کنارے بنائیں۔', pathIds: ['egg-back', 'egg-front', 'egg-spots'], anchorX: 0.5, anchorY: 0.72, showGuide: true, guideOverlay: { symbol: 'U', x: 0.5, y: 0.72, scale: 0.34 }, durationSec: 2.6 },
      { patternSymbol: '0', patternType: 'digit', titleEn: 'Add Peeking Baby Dino Head', titleUr: 'انڈے سے جھانکتا ننھا سر بنائیں', instructionEn: 'Draw the cute round baby dinosaur head peeking out of the shell.', instructionUr: 'انڈے کے اندر سے جھانکتا گول سر اور جسم بنائیں۔', pathIds: ['baby-body', 'baby-head', 'head-spikes'], anchorX: 0.5, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: '0', x: 0.5, y: 0.3, scale: 0.28 }, durationSec: 2.5 },
      { patternSymbol: '○', patternType: 'shape', titleEn: 'Add Big Happy Eyes & Smile', titleUr: 'بڑی خوش آنکھیں اور مسکراہٹ بنائیں', instructionEn: 'Finish with twin sparkling eyes and a joyful baby smile.', instructionUr: 'دو بڑی چمکدار آنکھیں اور پیاری مسکراہٹ مکمل کریں۔', pathIds: ['eye-l', 'eye-l-g', 'eye-r', 'eye-r-g', 'smile'], anchorX: 0.48, anchorY: 0.32, showGuide: true, guideOverlay: { symbol: '○', shapeKind: 'circle', x: 0.48, y: 0.32, scale: 0.14 }, durationSec: 2.0 },
    ],
  },
];
