import { DrawingStep, VectorProject } from '../types/drawing';
import { parseSvgToStrokes } from '../lib/svgParser';

interface SampleBlueprint {
  id: string;
  name: string;
  nameUr: string;
  subtitle: string;
  detectedSummary: string;
  svgRaw: string;
  steps: DrawingStep[];
}

const SAMPLE_BLUEPRINTS: SampleBlueprint[] = [
  {
    id: 'duck-from-2',
    name: 'Little Duck from "2"',
    nameUr: 'نمبر 2 سے بطخ بنائیں',
    subtitle: 'Starts with a big curved 2, then adds C, 3, and 0',
    detectedSummary: '2 · C · 3 · 0 · ~',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Big Number 2 forming head, neck and floating base -->
      <path id="duck-num-2" data-pattern="2"
        d="M 118 118 C 122 72, 206 70, 208 122 C 210 165, 134 218, 114 274 L 292 274"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 2: Back & Tail Curve connecting top of 2 into duck body -->
      <path id="duck-body-fill" data-pattern="C"
        d="M 118 118 C 102 152, 110 185, 138 202 C 122 225, 112 248, 114 274 L 292 274 C 316 246, 326 210, 314 176 C 282 192, 244 194, 206 184 C 194 166, 208 144, 208 122 C 206 70, 122 72, 118 118 Z"
        fill="#FDE047" fill-opacity="0.92" stroke="none" />
      <path id="duck-back-curve" data-pattern="C"
        d="M 206 184 C 244 196, 286 194, 316 174 C 326 212, 314 248, 292 274"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <path id="duck-chest-curve" data-pattern="C"
        d="M 118 118 C 102 150, 108 184, 138 202"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" />
      <!-- Step 3: Wing shaped like a gentle 3 -->
      <path id="duck-wing-3" data-pattern="3"
        d="M 184 206 C 228 200, 248 220, 218 232 C 248 236, 236 260, 186 254"
        fill="#FACC15" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: Beak shaped like < -->
      <path id="duck-beak" data-pattern="<"
        d="M 114 128 L 72 142 L 114 156 Z"
        fill="#FB923C" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 5: Eye as a little 0 -->
      <circle id="duck-eye-0" data-pattern="0" cx="152" cy="116" r="9"
        fill="#0F172A" stroke="#0F172A" stroke-width="3" />
      <!-- Step 6: Wavy water lines -->
      <path id="duck-water-1" data-pattern="~"
        d="M 64 294 Q 100 280, 136 294 T 208 294 T 280 294 T 340 294"
        fill="none" stroke="#0284C7" stroke-width="6" stroke-linecap="round" />
      <path id="duck-water-2" data-pattern="~"
        d="M 96 320 Q 134 308, 172 320 T 248 320 T 314 320"
        fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round" />
    </svg>`,
    steps: [
      {
        id: 'duck-s1',
        stepNumber: 1,
        patternSymbol: '2',
        patternType: 'digit',
        titleEn: 'Write a Big Number "2"',
        titleUr: 'پہلے بڑا سا نمبر "2" لکھیں',
        instructionEn: 'Curve around the top and sweep down with a flat base to form the duck head and neck.',
        instructionUr: 'اوپر سے گول موڑ کر نیچے سیدھی لکیر کھینچیں — یہ بطخ کی گردن بنے گی۔',
        strokeIds: ['duck-num-2'],
        anchorX: 0.44,
        anchorY: 0.42,
        showGuide: true,
        guideOverlay: { symbol: '2', x: 0.45, y: 0.45, scale: 0.48 },
        durationSec: 3.4,
      },
      {
        id: 'duck-s2',
        stepNumber: 2,
        patternSymbol: 'C',
        patternType: 'letter',
        titleEn: 'Connect the Back & Chest',
        titleUr: 'پیٹھ اور سینے کی گولائی جوڑیں',
        instructionEn: 'Sweep a curved line from the back to the tail, then close the front chest curve.',
        instructionUr: 'پیٹھ سے دم تک اور سامنے سینے کی طرف نرم گول لکیر بنائیں۔',
        strokeIds: ['duck-back-curve', 'duck-chest-curve', 'duck-body-fill'],
        anchorX: 0.72,
        anchorY: 0.56,
        showGuide: true,
        guideOverlay: { symbol: 'C', x: 0.3, y: 0.41, scale: 0.19 },
        durationSec: 2.8,
      },
      {
        id: 'duck-s3',
        stepNumber: 3,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Draw a Number "3" Wing',
        titleUr: 'پنکھ کے لیے چھوٹا "3" لکھیں',
        instructionEn: 'Inside the body, write a soft rounded number 3 to make feathery wing scallops.',
        instructionUr: 'جسم کے اندر گول سا نمبر 3 لکھ کر بطخ کے پنکھ بنائیں۔',
        strokeIds: ['duck-wing-3'],
        anchorX: 0.54,
        anchorY: 0.58,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.54, y: 0.57, scale: 0.16 },
        durationSec: 2.4,
      },
      {
        id: 'duck-s4',
        stepNumber: 4,
        patternSymbol: '<',
        patternType: 'shape',
        titleEn: 'Add a "<" Triangle Beak',
        titleUr: 'چونچ کے لیے "<" بنائیں',
        instructionEn: 'Draw a pointy "<" shape on the left side of the head for the duck beak.',
        instructionUr: 'سر کے بائیں طرف نوکدار "<" بنا کر چونچ تیار کریں۔',
        strokeIds: ['duck-beak'],
        anchorX: 0.23,
        anchorY: 0.36,
        showGuide: true,
        guideOverlay: { symbol: '<', x: 0.24, y: 0.36, scale: 0.14 },
        durationSec: 1.9,
      },
      {
        id: 'duck-s5',
        stepNumber: 5,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Dot a Little "0" Eye',
        titleUr: 'آنکھ کے لیے چھوٹا "0" بنائیں',
        instructionEn: 'Place a neat round zero right inside the top loop of the 2.',
        instructionUr: 'نمبر 2 کے اوپری حصے میں پیاری سی گول آنکھ بنائیں۔',
        strokeIds: ['duck-eye-0'],
        anchorX: 0.38,
        anchorY: 0.29,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.38, y: 0.29, scale: 0.1 },
        durationSec: 1.5,
      },
      {
        id: 'duck-s6',
        stepNumber: 6,
        patternSymbol: '~',
        patternType: 'detail',
        titleEn: 'Add Wavy Pond Ripples',
        titleUr: 'پانی کی لہریں بنائیں',
        instructionEn: 'Draw two playful wavy lines underneath so the duck floats on water.',
        instructionUr: 'نیچے پانی کی دو لہریں بنائیں تاکہ بطخ تیرتی ہوئی لگے۔',
        strokeIds: ['duck-water-1', 'duck-water-2'],
        anchorX: 0.5,
        anchorY: 0.77,
        showGuide: false,
        durationSec: 2.3,
      },
    ],
  },
  {
    id: 'butterfly-from-3-and-8',
    name: 'Butterfly from "8" & "3"',
    nameUr: 'نمبر 8 اور 3 سے تتلی بنائیں',
    subtitle: 'Center body is an 8, both wings are mirrored 3s',
    detectedSummary: '8 · 3 · 3 · J · 0',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Tall number 8 for head + body -->
      <path id="bf-body-8" data-pattern="8"
        d="M 200 132 C 176 132, 176 174, 200 176 C 174 198, 176 286, 200 288 C 224 286, 226 198, 200 176 C 224 174, 224 132, 200 132 Z"
        fill="#F59E0B" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 2: Right wing shaped like a huge 3 -->
      <path id="bf-right-wing-3" data-pattern="3"
        d="M 218 158 C 296 86, 356 146, 304 206 C 350 246, 294 316, 218 268"
        fill="#38BDF8" fill-opacity="0.88" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 3: Left wing shaped like a backwards 3 -->
      <path id="bf-left-wing-3" data-pattern="3"
        d="M 182 158 C 104 86, 44 146, 96 206 C 50 246, 106 316, 182 268"
        fill="#38BDF8" fill-opacity="0.88" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: J-shaped antennae -->
      <path id="bf-ant-left" data-pattern="J"
        d="M 190 132 C 178 92, 152 78, 144 92"
        fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round" />
      <path id="bf-ant-right" data-pattern="J"
        d="M 210 132 C 222 92, 248 78, 256 92"
        fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round" />
      <!-- Step 5: Decorative 0 spots on wings -->
      <circle id="bf-dot-1" data-pattern="0" cx="278" cy="166" r="18"
        fill="#FDE047" stroke="#1E293B" stroke-width="5" />
      <circle id="bf-dot-2" data-pattern="0" cx="122" cy="166" r="18"
        fill="#FDE047" stroke="#1E293B" stroke-width="5" />
      <circle id="bf-dot-3" data-pattern="0" cx="272" cy="248" r="13"
        fill="#FB7185" stroke="#1E293B" stroke-width="4.5" />
      <circle id="bf-dot-4" data-pattern="0" cx="128" cy="248" r="13"
        fill="#FB7185" stroke="#1E293B" stroke-width="4.5" />
    </svg>`,
    steps: [
      {
        id: 'bf-s1',
        stepNumber: 1,
        patternSymbol: '8',
        patternType: 'digit',
        titleEn: 'Start with a Tall Number "8"',
        titleUr: 'درمیان میں لمبا نمبر "8" لکھیں',
        instructionEn: 'Draw a neat figure-8 in the center: small top loop for the head, long lower loop for the body.',
        instructionUr: 'درمیان میں 8 بنائیں: اوپر چھوٹا دائرہ سر کے لیے اور نیچے لمبا جسم کے لیے۔',
        strokeIds: ['bf-body-8'],
        anchorX: 0.5,
        anchorY: 0.52,
        showGuide: true,
        guideOverlay: { symbol: '8', x: 0.5, y: 0.53, scale: 0.36 },
        durationSec: 2.9,
      },
      {
        id: 'bf-s2',
        stepNumber: 2,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Write a Big "3" on the Right',
        titleUr: 'دائیں طرف بڑا سا "3" لکھیں',
        instructionEn: 'Attach a bubbly number 3 to the right side of the 8 to create the right wings.',
        instructionUr: '8 کے دائیں جانب بڑا گول نمبر 3 لکھ کر دائیں پر بنائیں۔',
        strokeIds: ['bf-right-wing-3'],
        anchorX: 0.72,
        anchorY: 0.52,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.72, y: 0.52, scale: 0.44 },
        durationSec: 2.8,
      },
      {
        id: 'bf-s3',
        stepNumber: 3,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Mirror a Backwards "3" on the Left',
        titleUr: 'بائیں طرف الٹا "3" بنائیں',
        instructionEn: 'Draw a flipped number 3 on the left side to match the right wings.',
        instructionUr: 'بائیں طرف الٹا 3 بنا کر تتلی کے دونوں پر مکمل کریں۔',
        strokeIds: ['bf-left-wing-3'],
        anchorX: 0.28,
        anchorY: 0.52,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.28, y: 0.52, scale: 0.44, flipX: true },
        durationSec: 2.8,
      },
      {
        id: 'bf-s4',
        stepNumber: 4,
        patternSymbol: 'J',
        patternType: 'letter',
        titleEn: 'Curl Two "J" Antennae',
        titleUr: 'اوپر دو مڑے ہوئے انٹینا بنائیں',
        instructionEn: 'Add two curved little hooks on top of the head.',
        instructionUr: 'سر کے اوپر دو باریک مڑی ہوئی لکیریں بنائیں۔',
        strokeIds: ['bf-ant-left', 'bf-ant-right'],
        anchorX: 0.5,
        anchorY: 0.24,
        showGuide: true,
        guideOverlay: { symbol: 'J', x: 0.58, y: 0.25, scale: 0.14, flipX: true },
        durationSec: 2.0,
      },
      {
        id: 'bf-s5',
        stepNumber: 5,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Decorate with "0" Wing Dots',
        titleUr: 'پروں پر "0" کے رنگین دائرے بنائیں',
        instructionEn: 'Draw four friendly circular zeros inside the upper and lower wing lobes.',
        instructionUr: 'پروں کے اندر چار گول دائرے بنا کر تتلی کو سجائیں۔',
        strokeIds: ['bf-dot-1', 'bf-dot-2', 'bf-dot-3', 'bf-dot-4'],
        anchorX: 0.7,
        anchorY: 0.42,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.7, y: 0.42, scale: 0.14 },
        durationSec: 2.6,
      },
    ],
  },
  {
    id: 'cat-from-6-and-0',
    name: 'Happy Cat from "6" & "0"',
    nameUr: 'نمبر 6 اور 0 سے بلی بنائیں',
    subtitle: 'Big 6 makes the seated body and tail, 0 makes the cute head',
    detectedSummary: '6 · 0 · ^ · 3 · =',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Big 6 forming back, seated belly and curled tail -->
      <path id="cat-body-6" data-pattern="6"
        d="M 248 168 C 166 174, 130 236, 148 292 C 168 342, 266 340, 272 280 C 276 232, 212 216, 174 246 C 154 264, 160 302, 198 308"
        fill="#FED7AA" fill-opacity="0.9" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <path id="cat-tail-curl" data-pattern="6"
        d="M 264 306 C 314 316, 338 270, 316 238 C 304 222, 286 232, 292 248"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" />
      <!-- Step 2: Big 0 for cat head -->
      <circle id="cat-head-0" data-pattern="0" cx="204" cy="146" r="54"
        fill="#FDBA74" stroke="#1E293B" stroke-width="7.5" />
      <!-- Step 3: Two ^ triangle ears -->
      <path id="cat-ear-left" data-pattern="^"
        d="M 158 118 L 154 66 L 194 96"
        fill="#FB923C" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path id="cat-ear-right" data-pattern="^"
        d="M 214 96 L 254 66 L 250 118"
        fill="#FB923C" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: Eyes + sideways 3 mouth -->
      <circle id="cat-eye-l" data-pattern="0" cx="184" cy="138" r="6.5" fill="#0F172A" stroke="#0F172A" stroke-width="2" />
      <circle id="cat-eye-r" data-pattern="0" cx="224" cy="138" r="6.5" fill="#0F172A" stroke="#0F172A" stroke-width="2" />
      <path id="cat-mouth-3" data-pattern="3"
        d="M 184 162 C 188 176, 202 174, 204 160 C 206 174, 220 176, 224 162"
        fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 5: Whiskers like = -->
      <path id="cat-whisker-l1" data-pattern="=" d="M 156 150 L 118 144" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
      <path id="cat-whisker-l2" data-pattern="=" d="M 156 162 L 118 168" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
      <path id="cat-whisker-r1" data-pattern="=" d="M 252 150 L 290 144" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
      <path id="cat-whisker-r2" data-pattern="=" d="M 252 162 L 290 168" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" />
    </svg>`,
    steps: [
      {
        id: 'cat-s1',
        stepNumber: 1,
        patternSymbol: '6',
        patternType: 'digit',
        titleEn: 'Write a Big Rounded "6"',
        titleUr: 'بڑا سا گول نمبر "6" لکھیں',
        instructionEn: 'Draw a curvy number 6 for the cozy seated kitty body, plus a swishing tail hook.',
        instructionUr: 'بیٹھی ہوئی بلی کا جسم بنانے کے لیے بڑا سا 6 اور پیچھے مڑی ہوئی دم بنائیں۔',
        strokeIds: ['cat-body-6', 'cat-tail-curl'],
        anchorX: 0.52,
        anchorY: 0.65,
        showGuide: true,
        guideOverlay: { symbol: '6', x: 0.52, y: 0.65, scale: 0.42 },
        durationSec: 3.3,
      },
      {
        id: 'cat-s2',
        stepNumber: 2,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Draw a Round "0" Head',
        titleUr: 'اوپر گول "0" سر بنائیں',
        instructionEn: 'Place a neat circle zero right on top of the 6 for the cat head.',
        instructionUr: '6 کے اوپر گول دائرہ بنا کر بلی کا سر تیار کریں۔',
        strokeIds: ['cat-head-0'],
        anchorX: 0.51,
        anchorY: 0.36,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.51, y: 0.36, scale: 0.28 },
        durationSec: 2.3,
      },
      {
        id: 'cat-s3',
        stepNumber: 3,
        patternSymbol: '^',
        patternType: 'shape',
        titleEn: 'Add Two "^" Pointy Ears',
        titleUr: 'دو تکون "^" کان بنائیں',
        instructionEn: 'Draw two sharp tent shapes on top of the circle for perky ears.',
        instructionUr: 'سر کے دونوں کونوں پر تکون شکل کے کان بنائیں۔',
        strokeIds: ['cat-ear-left', 'cat-ear-right'],
        anchorX: 0.51,
        anchorY: 0.22,
        showGuide: true,
        guideOverlay: { symbol: '^', x: 0.42, y: 0.22, scale: 0.14 },
        durationSec: 2.1,
      },
      {
        id: 'cat-s4',
        stepNumber: 4,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Draw Eyes & a Sideways "3" Smile',
        titleUr: 'آنکھیں اور لیٹا ہوا "3" منہ بنائیں',
        instructionEn: 'Dot two tiny eyes and write a sleeping number 3 to make a cute cat smile.',
        instructionUr: 'دو چھوٹی آنکھیں اور لیٹا ہوا 3 لکھ کر بلی کی مسکراہٹ بنائیں۔',
        strokeIds: ['cat-eye-l', 'cat-eye-r', 'cat-mouth-3'],
        anchorX: 0.51,
        anchorY: 0.41,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.51, y: 0.42, scale: 0.12, rotation: 90 },
        durationSec: 2.2,
      },
      {
        id: 'cat-s5',
        stepNumber: 5,
        patternSymbol: '=',
        patternType: 'detail',
        titleEn: 'Finish with "=" Whiskers',
        titleUr: 'دونوں طرف مونچھیں بنائیں',
        instructionEn: 'Add two short straight lines on each cheek like equals signs.',
        instructionUr: 'گالوں کے دونوں طرف دو دو سیدھی لکیریں کھینچیں۔',
        strokeIds: ['cat-whisker-l1', 'cat-whisker-l2', 'cat-whisker-r1', 'cat-whisker-r2'],
        anchorX: 0.34,
        anchorY: 0.39,
        showGuide: false,
        durationSec: 2.0,
      },
    ],
  },
  {
    id: 'fish-from-2-and-3',
    name: 'Ocean Fish from "2" & "3"',
    nameUr: 'نمبر 2 اور 3 سے مچھلی بنائیں',
    subtitle: 'Uses a sweeping 2, a 3 tail fin, a C gill, and 0 bubbles',
    detectedSummary: '2 · C · 3 · 0',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Sweeping number 2 forming top arch and lower belly line -->
      <path id="fish-num-2" data-pattern="2"
        d="M 86 196 C 122 108, 250 104, 286 196 C 244 276, 128 282, 86 196 Z"
        fill="#60A5FA" fill-opacity="0.88" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 2: Big 3 for the wavy tail fin -->
      <path id="fish-tail-3" data-pattern="3"
        d="M 284 196 C 322 146, 356 156, 326 196 C 356 236, 322 248, 284 196 Z"
        fill="#F472B6" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 3: C-curve gill and top fin -->
      <path id="fish-gill-c" data-pattern="C"
        d="M 164 148 C 142 178, 142 214, 164 244"
        fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" />
      <path id="fish-top-fin" data-pattern="C"
        d="M 166 130 C 188 90, 232 96, 236 138"
        fill="#FBBF24" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: 0 Eye + rising 0 bubbles -->
      <circle id="fish-eye-0" data-pattern="0" cx="126" cy="182" r="10" fill="#0F172A" stroke="#0F172A" stroke-width="3" />
      <circle id="fish-bubble-1" data-pattern="0" cx="62" cy="156" r="11" fill="#BAE6FD" stroke="#0284C7" stroke-width="4.5" />
      <circle id="fish-bubble-2" data-pattern="0" cx="48" cy="120" r="8" fill="#BAE6FD" stroke="#0284C7" stroke-width="4" />
      <circle id="fish-bubble-3" data-pattern="0" cx="66" cy="88" r="6" fill="#BAE6FD" stroke="#0284C7" stroke-width="3.5" />
    </svg>`,
    steps: [
      {
        id: 'fish-s1',
        stepNumber: 1,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Trace an Oval "0" Fish Body',
        titleUr: 'مچھلی کے جسم کے لیے بڑا "0" بنائیں',
        instructionEn: 'Draw a smooth stretched almond-oval shape across the middle of the page.',
        instructionUr: 'درمیان میں بیضوی "0" جیسا مچھلی کا جسم بنائیں۔',
        strokeIds: ['fish-num-2'],
        anchorX: 0.46,
        anchorY: 0.49,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.46, y: 0.49, scale: 0.44, rotation: 90 },
        durationSec: 2.9,
      },
      {
        id: 'fish-s2',
        stepNumber: 2,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Add a Number "3" Tail Fin',
        titleUr: 'دم کے لیے نمبر "3" لکھیں',
        instructionEn: 'Draw a bouncy number 3 at the back end to create a fluttery tail.',
        instructionUr: 'پچھلے سرے پر نمبر 3 بنا کر خوبصورت دم تیار کریں۔',
        strokeIds: ['fish-tail-3'],
        anchorX: 0.8,
        anchorY: 0.49,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.8, y: 0.49, scale: 0.25 },
        durationSec: 2.4,
      },
      {
        id: 'fish-s3',
        stepNumber: 3,
        patternSymbol: 'C',
        patternType: 'letter',
        titleEn: 'Curve a "C" Gill & Top Fin',
        titleUr: '"C" سے گلپھڑا اور اوپری پر بنائیں',
        instructionEn: 'Trace a tall letter C inside the body for the gill, plus a curved top fin.',
        instructionUr: 'جسم کے اندر "C" لکیر اور اوپر سنہری پر بنائیں۔',
        strokeIds: ['fish-gill-c', 'fish-top-fin'],
        anchorX: 0.42,
        anchorY: 0.47,
        showGuide: true,
        guideOverlay: { symbol: 'C', x: 0.39, y: 0.49, scale: 0.22 },
        durationSec: 2.3,
      },
      {
        id: 'fish-s4',
        stepNumber: 4,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Pop in "0" Eye & Water Bubbles',
        titleUr: 'آنکھ اور پانی کے بلبلے "0" بنائیں',
        instructionEn: 'Draw one dark zero for the eye and three floating zero bubbles.',
        instructionUr: 'ایک گہری آنکھ اور تین تیرتے ہوئے پانی کے بلبلے بنائیں۔',
        strokeIds: ['fish-eye-0', 'fish-bubble-1', 'fish-bubble-2', 'fish-bubble-3'],
        anchorX: 0.22,
        anchorY: 0.38,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.16, y: 0.38, scale: 0.12 },
        durationSec: 2.5,
      },
    ],
  },
  {
    id: 'bird-from-2-and-3',
    name: 'Songbird from "2" & "3"',
    nameUr: 'نمبر 2 اور 3 سے چڑیا بنائیں',
    subtitle: 'Number 2 creates the head & perch, 3 makes the wing feathers',
    detectedSummary: '2 · C · 3 · > · 0',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Clear number 2 forming head, back and branch -->
      <path id="bird-num-2" data-pattern="2"
        d="M 120 112 C 138 66, 224 68, 222 126 C 220 182, 146 218, 118 268 L 304 268"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 2: Rounded belly C curve -->
      <path id="bird-belly-fill" data-pattern="C"
        d="M 120 112 C 92 154, 108 228, 182 238 C 232 244, 272 214, 294 176 C 266 178, 238 166, 222 146 C 226 80, 142 66, 120 112 Z"
        fill="#34D399" fill-opacity="0.9" stroke="none" />
      <path id="bird-belly-c" data-pattern="C"
        d="M 120 112 C 94 156, 110 228, 184 238 C 234 244, 274 214, 294 176 L 236 168"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 3: Number 3 wing feathers -->
      <path id="bird-wing-3" data-pattern="3"
        d="M 164 152 C 214 144, 232 168, 198 182 C 232 192, 214 218, 162 208"
        fill="#10B981" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: Beak + legs -->
      <path id="bird-beak" data-pattern="<"
        d="M 116 106 L 80 120 L 112 134 Z"
        fill="#F59E0B" stroke="#1E293B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <path id="bird-leg-1" data-pattern="11" d="M 176 238 L 170 268" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round" />
      <path id="bird-leg-2" data-pattern="11" d="M 206 238 L 212 268" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round" />
      <!-- Step 5: Eye 0 -->
      <circle id="bird-eye-0" data-pattern="0" cx="156" cy="112" r="8.5" fill="#0F172A" stroke="#0F172A" stroke-width="3" />
    </svg>`,
    steps: [
      {
        id: 'bird-s1',
        stepNumber: 1,
        patternSymbol: '2',
        patternType: 'digit',
        titleEn: 'Write the Number "2"',
        titleUr: 'شروعات نمبر "2" سے کریں',
        instructionEn: 'Draw a crisp number 2 — its top curve is the bird head and its flat bottom becomes a tree branch!',
        instructionUr: 'صاف نمبر 2 لکھیں — اوپری گولائی سر اور نچلی سیدھی لکیر شاخ بن جائے گی۔',
        strokeIds: ['bird-num-2'],
        anchorX: 0.45,
        anchorY: 0.43,
        showGuide: true,
        guideOverlay: { symbol: '2', x: 0.46, y: 0.44, scale: 0.46 },
        durationSec: 3.3,
      },
      {
        id: 'bird-s2',
        stepNumber: 2,
        patternSymbol: 'C',
        patternType: 'letter',
        titleEn: 'Sweep a "C" Belly & Tail',
        titleUr: 'پیٹ اور دم کی گولائی بنائیں',
        instructionEn: 'Curve a big letter C down around the belly and sweep out to a pointy tail.',
        instructionUr: 'پیٹ کے گرد بڑی C لکیر کھینچ کر دم تک ملائیں۔',
        strokeIds: ['bird-belly-c', 'bird-belly-fill'],
        anchorX: 0.42,
        anchorY: 0.56,
        showGuide: true,
        guideOverlay: { symbol: 'C', x: 0.34, y: 0.46, scale: 0.28 },
        durationSec: 2.7,
      },
      {
        id: 'bird-s3',
        stepNumber: 3,
        patternSymbol: '3',
        patternType: 'digit',
        titleEn: 'Add a Number "3" Wing',
        titleUr: 'پنکھ کے لیے "3" لکھیں',
        instructionEn: 'Tuck a cozy number 3 right in the middle for feathered wings.',
        instructionUr: 'جسم کے بیچ میں گول 3 لکھ کر پنکھ بنائیں۔',
        strokeIds: ['bird-wing-3'],
        anchorX: 0.49,
        anchorY: 0.45,
        showGuide: true,
        guideOverlay: { symbol: '3', x: 0.49, y: 0.45, scale: 0.16 },
        durationSec: 2.2,
      },
      {
        id: 'bird-s4',
        stepNumber: 4,
        patternSymbol: '11',
        patternType: 'digit',
        titleEn: 'Add Beak & "11" Little Legs',
        titleUr: 'چونچ اور "11" جیسی دو ٹانگیں بنائیں',
        instructionEn: 'Draw a small triangle beak and two straight number 1 legs standing on the branch.',
        instructionUr: 'تکون چونچ اور شاخ پر کھڑی دو سیدھی ٹانگیں بنائیں۔',
        strokeIds: ['bird-beak', 'bird-leg-1', 'bird-leg-2'],
        anchorX: 0.47,
        anchorY: 0.63,
        showGuide: true,
        guideOverlay: { symbol: '11', x: 0.48, y: 0.63, scale: 0.12 },
        durationSec: 2.3,
      },
      {
        id: 'bird-s5',
        stepNumber: 5,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Finish with a Bright "0" Eye',
        titleUr: 'پیاری سی "0" آنکھ بنائیں',
        instructionEn: 'Place a neat circle eye inside the upper curve of the 2.',
        instructionUr: 'اوپر گول آنکھ بنا کر چڑیا مکمل کریں۔',
        strokeIds: ['bird-eye-0'],
        anchorX: 0.39,
        anchorY: 0.28,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.39, y: 0.28, scale: 0.1 },
        durationSec: 1.5,
      },
    ],
  },
  {
    id: 'elephant-from-2-and-6',
    name: 'Baby Elephant from "2" & "6"',
    nameUr: 'نمبر 2 اور 6 سے ہاتھی بنائیں',
    subtitle: 'Curved 2 forms the trunk, C makes the floppy ear, 11 makes legs',
    detectedSummary: '2 · C · 11 · 0',
    svgRaw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Step 1: Big 2-like curve for forehead and curled trunk -->
      <path id="ele-trunk-2" data-pattern="2"
        d="M 164 126 C 110 120, 88 168, 92 238 C 94 274, 66 278, 62 254 C 58 238, 76 238, 76 250"
        fill="none" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 2: Big rounded back & body -->
      <path id="ele-body" data-pattern="6"
        d="M 164 126 C 242 114, 320 156, 322 232 L 322 296 L 278 296 L 278 256 L 214 256 L 214 296 L 166 296 L 166 236 C 142 236, 126 226, 114 206"
        fill="#CBD5E1" fill-opacity="0.92" stroke="#1E293B" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 3: Big C floppy ear -->
      <path id="ele-ear-c" data-pattern="C"
        d="M 186 146 C 244 134, 256 218, 198 224 C 174 226, 168 202, 178 184"
        fill="#94A3B8" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Step 4: Tail & Eye 0 -->
      <path id="ele-tail" data-pattern="J"
        d="M 322 214 C 344 220, 350 242, 342 258"
        fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round" />
      <circle id="ele-eye-0" data-pattern="0" cx="144" cy="168" r="8" fill="#0F172A" stroke="#0F172A" stroke-width="2.5" />
    </svg>`,
    steps: [
      {
        id: 'ele-s1',
        stepNumber: 1,
        patternSymbol: '2',
        patternType: 'digit',
        titleEn: 'Curve a Trunk like "2"',
        titleUr: 'سونڈ کے لیے "2" جیسی لکیر بنائیں',
        instructionEn: 'Sweep down from the forehead and curl the tip upward for a playful elephant trunk.',
        instructionUr: 'ماتھے سے نیچے آ کر آخر میں اوپر کی طرف مڑی ہوئی سونڈ بنائیں۔',
        strokeIds: ['ele-trunk-2'],
        anchorX: 0.25,
        anchorY: 0.48,
        showGuide: true,
        guideOverlay: { symbol: '2', x: 0.26, y: 0.5, scale: 0.32, flipX: true },
        durationSec: 2.8,
      },
      {
        id: 'ele-s2',
        stepNumber: 2,
        patternSymbol: '11',
        patternType: 'digit',
        titleEn: 'Arch the Back & Sturdy Legs',
        titleUr: 'پیٹھ کی گولائی اور مضبوط ٹانگیں بنائیں',
        instructionEn: 'Draw a big dome for the back and boxy pillar legs underneath.',
        instructionUr: 'بڑی گول پیٹھ اور نیچے مضبوط ٹانگیں بنائیں۔',
        strokeIds: ['ele-body'],
        anchorX: 0.62,
        anchorY: 0.56,
        showGuide: true,
        guideOverlay: { symbol: '11', x: 0.62, y: 0.68, scale: 0.16 },
        durationSec: 3.2,
      },
      {
        id: 'ele-s3',
        stepNumber: 3,
        patternSymbol: 'C',
        patternType: 'letter',
        titleEn: 'Draw a Big Floppy "C" Ear',
        titleUr: 'بڑا کان بنانے کے لیے "C" بنائیں',
        instructionEn: 'Trace a wide backward C shape in the middle for the elephant ear.',
        instructionUr: 'درمیان میں بڑا الٹا "C" بنا کر ہاتھی کا کان بنائیں۔',
        strokeIds: ['ele-ear-c'],
        anchorX: 0.53,
        anchorY: 0.46,
        showGuide: true,
        guideOverlay: { symbol: 'C', x: 0.52, y: 0.46, scale: 0.22, flipX: true },
        durationSec: 2.4,
      },
      {
        id: 'ele-s4',
        stepNumber: 4,
        patternSymbol: '0',
        patternType: 'digit',
        titleEn: 'Add the "0" Eye & Little Tail',
        titleUr: 'آنکھ "0" اور چھوٹی دم بنائیں',
        instructionEn: 'Finish with a smiling round eye and a cute flicking tail at the back.',
        instructionUr: 'آخر میں گول آنکھ اور پیچھے چھوٹی سی دم شامل کریں۔',
        strokeIds: ['ele-tail', 'ele-eye-0'],
        anchorX: 0.36,
        anchorY: 0.42,
        showGuide: true,
        guideOverlay: { symbol: '0', x: 0.36, y: 0.42, scale: 0.1 },
        durationSec: 2.0,
      },
    ],
  },
];

export function loadSampleProjects(): VectorProject[] {
  return SAMPLE_BLUEPRINTS.map((bp) => {
    const { viewBox, strokes } = parseSvgToStrokes(bp.svgRaw);
    return {
      id: bp.id,
      name: bp.name,
      nameUr: bp.nameUr,
      subtitle: bp.subtitle,
      svgRaw: bp.svgRaw,
      viewBox,
      strokes,
      steps: bp.steps,
      detectedSummary: bp.detectedSummary,
      source: 'sample',
      aiAnalyzed: false,
    };
  });
}
