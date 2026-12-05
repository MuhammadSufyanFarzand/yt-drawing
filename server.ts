import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please check your Settings > Secrets panel.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('400') || msg.includes('403') || msg.includes('API_KEY_INVALID')) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 700 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}

interface StrokeSummaryInput {
  id: string;
  index: number;
  bbox: { x: number; y: number; width: number; height: number };
  closed: boolean;
  length: number;
  fill?: string;
  geometryHint?: {
    aspectRatio: number;
    fillRatio: number;
    circularity: number;
    suggestedShape: string;
    suggestedSymbol: string;
  };
}

const VALID_GUIDE_SHAPES = new Set([
  'text',
  'oval',
  'circle',
  'triangle',
  'teardrop',
  'crescent',
  'heart',
  'diamond',
  'rectangle',
  'arch',
  'star',
  'wave',
  'line',
]);

const app = express();
app.use(express.json({ limit: '18mb' }));

app.post('/api/analyze-patterns', async (req, res) => {
  try {
    const { imageBase64, strokes, viewBox, projectName } = req.body as {
      imageBase64?: string;
      strokes?: StrokeSummaryInput[];
      viewBox?: { x: number; y: number; width: number; height: number };
      projectName?: string;
    };

    if (!imageBase64 || !Array.isArray(strokes) || strokes.length === 0 || !viewBox) {
      res.status(400).json({ error: 'Missing required vector image preview or stroke metadata.' });
      return;
    }

    const ai = getGeminiClient();

    const normalizedStrokeList = strokes.map((s) => ({
      strokeNumber: s.index + 1,
      id: s.id,
      normX: Number(((s.bbox.x + s.bbox.width / 2 - viewBox.x) / Math.max(1, viewBox.width)).toFixed(2)),
      normY: Number(((s.bbox.y + s.bbox.height / 2 - viewBox.y) / Math.max(1, viewBox.height)).toFixed(2)),
      normW: Number((s.bbox.width / Math.max(1, viewBox.width)).toFixed(2)),
      normH: Number((s.bbox.height / Math.max(1, viewBox.height)).toFixed(2)),
      closed: s.closed,
      length: Math.round(s.length),
      geometryHint: s.geometryHint,
    }));

    const promptText = [
      `You are an expert children's drawing teacher who breaks vector illustrations down into genuinely matching VISUAL SHAPES, ABC LETTERS, or DIGITS so kids instantly see what shape belongs in each spot!`,
      `IMPORTANT: Do NOT force numbers when a real geometric shape or English letter is a MUCH closer visual match! Pick whichever genuinely matches the contour best:`,
      `- Geometric SHAPES (set patternType="shape" and guideShapeKind to the exact shape):`,
      `  * oval (symbol "Oval") — elongated body, head, fruit, petal, eye, ear`,
      `  * circle (symbol "○") — round head, eye, sun, orange, berry, wheel`,
      `  * triangle (symbol "△") — beak, ear, pine crown, carrot, watermelon slice, fin`,
      `  * teardrop (symbol "Drop") — leaf, pear, droplet, wing tip, strawberry, flame`,
      `  * arch (symbol "⌒") — curved back, shell dome, hill, rainbow arc`,
      `  * crescent (symbol "☾") — banana, moon, curved horn, smiling fin`,
      `  * heart (symbol "♡") — apple top, peach, leaf pair, nose`,
      `  * diamond (symbol "◇") — kite, fish body, pointed petal`,
      `  * rectangle (symbol "▭") — tree trunk, stem, box`,
      `  * wave (symbol "~") — water ripples, wavy tail, flowing mane`,
      `  * star (symbol "☆") — calyx, blossom, sparkle`,
      `- ABC LETTERS (set patternType="letter", guideShapeKind="text"): A, B, C, D, G, J, L, M, O, P, S, U, V, W, Y (e.g. "C" for curved cheek/ear, "U" for bowl/belly/wing, "S" for swan neck/stem, "V" for beak/branch, "M"/"W" for grass/crown, "D" for wing/shell, "J" for tail/hook).`,
      `- DIGITS (set patternType="digit", guideShapeKind="text"): 0, 1, 2, 3, 6, 7, 8, 9 — ONLY when the contour genuinely resembles that digit (e.g. "2" for duck/swan neck, "3" for butterfly wing/cloud/ears, "6"/"9" for snail/elephant trunk, "8" for pear/snowman/owl body).`,
      `Analyze the attached annotated vector drawing${projectName ? ` ("${projectName}")` : ''}. Each stroke is drawn in a distinct color and labeled with #1, #2, #3... matching the stroke metadata + geometric hints below.`,
      `Rules:`,
      `1. Group ALL stroke IDs into 4 to 8 clear, logical kid-friendly drawing steps (main body/silhouette first, then secondary shapes like head/wings/leaves/fins, then small details like eyes/seeds/veins).`,
      `2. EVERY single stroke id from the input list MUST appear in exactly one step's strokeIds array. Never invent stroke IDs.`,
      `3. Always set showGuide: true and provide accurate guideShapeKind, anchorX, anchorY, guideWidthRatio, guideHeightRatio, and guideRotation so the dashed guide shape aligns right on top of the strokes being drawn!`,
      `4. Write warm, crystal-clear titles and 1-sentence instructions in BOTH English (titleEn, instructionEn) and natural Urdu (titleUr, instructionUr) explicitly naming the shape/letter/digit (e.g. "Draw a Wide Oval Body" / "بیضوی (Oval) جسم بنائیں", "Add a Triangle Beak" / "تکون (Triangle) چونچ بنائیں", "Curve a Letter C Ear" / "حرف C جیسا کان بنائیں").`,
      ``,
      `Stroke metadata:`,
      JSON.stringify(normalizedStrokeList),
    ].join('\n');

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/png',
                data: imageBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subjectNameEn: { type: Type.STRING, description: 'Short friendly name of what is drawn.' },
              subjectNameUr: { type: Type.STRING, description: 'Short friendly Urdu name.' },
              detectedSummary: {
                type: Type.STRING,
                description: 'Compact dot-separated list of detected shapes, letters, or digits like "Oval · C · △ · ○"',
              },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    patternSymbol: {
                      type: Type.STRING,
                      description: 'Short symbol for the matched shape, letter, or digit: "Oval", "○", "△", "Drop", "⌒", "☾", "♡", "◇", "▭", "~", "☆", or a letter "A"-"Z" or digit "0"-"9". Max 4 chars.',
                    },
                    patternType: {
                      type: Type.STRING,
                      description: 'One of: shape, letter, digit, detail',
                    },
                    guideShapeKind: {
                      type: Type.STRING,
                      description: 'One of: oval, circle, triangle, teardrop, crescent, heart, diamond, rectangle, arch, star, wave, line, text',
                    },
                    titleEn: { type: Type.STRING },
                    titleUr: { type: Type.STRING },
                    instructionEn: { type: Type.STRING },
                    instructionUr: { type: Type.STRING },
                    strokeIds: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    anchorX: { type: Type.NUMBER },
                    anchorY: { type: Type.NUMBER },
                    showGuide: { type: Type.BOOLEAN },
                    guideSymbol: { type: Type.STRING },
                    guideScale: { type: Type.NUMBER },
                    guideWidthRatio: { type: Type.NUMBER },
                    guideHeightRatio: { type: Type.NUMBER },
                    guideRotation: { type: Type.NUMBER },
                    guideFlipX: { type: Type.BOOLEAN },
                    durationSec: { type: Type.NUMBER },
                  },
                  required: [
                    'patternSymbol',
                    'patternType',
                    'guideShapeKind',
                    'titleEn',
                    'titleUr',
                    'instructionEn',
                    'instructionUr',
                    'strokeIds',
                    'anchorX',
                    'anchorY',
                    'showGuide',
                  ],
                },
              },
            },
            required: ['subjectNameEn', 'subjectNameUr', 'detectedSummary', 'steps'],
          },
        },
      })
    );

    const rawText = (response.text ?? '{}')
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    const parsed = JSON.parse(rawText || '{}');

    // Ensure every stroke ID is valid and accounted for
    const validIds = new Set(strokes.map((s) => s.id));
    const usedIds = new Set<string>();

    const sanitizedSteps = (Array.isArray(parsed.steps) ? parsed.steps : [])
      .map((step: Record<string, unknown>, idx: number) => {
        const filteredIds = (Array.isArray(step.strokeIds) ? step.strokeIds : [])
          .map(String)
          .filter((id) => validIds.has(id) && !usedIds.has(id));
        filteredIds.forEach((id) => usedIds.add(id));

        const patternTypeRaw = String(step.patternType || 'shape');
        const patternType = ['digit', 'letter', 'shape', 'detail', 'color'].includes(patternTypeRaw)
          ? patternTypeRaw
          : 'shape';

        const shapeKindRaw = String(step.guideShapeKind || 'text').toLowerCase();
        const shapeKind = VALID_GUIDE_SHAPES.has(shapeKindRaw) ? shapeKindRaw : 'text';

        const ax = Math.min(0.9, Math.max(0.1, Number(step.anchorX) || 0.5));
        const ay = Math.min(0.9, Math.max(0.1, Number(step.anchorY) || 0.5));
        const symbol = String(step.patternSymbol || String(idx + 1)).slice(0, 4);
        const showGuide = Boolean(step.showGuide);

        const wr = Number(step.guideWidthRatio);
        const hr = Number(step.guideHeightRatio);

        return {
          id: `ai-step-${idx + 1}`,
          stepNumber: idx + 1,
          patternSymbol: symbol,
          patternType,
          titleEn: String(step.titleEn || `Draw "${symbol}" Shape`),
          titleUr: String(step.titleUr || `"${symbol}" شکل بنائیں`),
          instructionEn: String(step.instructionEn || 'Trace along the guide line slowly.'),
          instructionUr: String(step.instructionUr || 'گائیڈ لکیر کے ساتھ آہستہ آہستہ بنائیں۔'),
          strokeIds: filteredIds,
          anchorX: ax,
          anchorY: ay,
          showGuide,
          guideOverlay: showGuide
            ? {
                symbol: String(step.guideSymbol || symbol).slice(0, 4),
                shapeKind,
                x: ax,
                y: ay,
                scale: Math.min(0.55, Math.max(0.1, Number(step.guideScale) || 0.26)),
                widthRatio: Number.isFinite(wr) && wr > 0.05 ? Math.min(0.88, wr) : undefined,
                heightRatio: Number.isFinite(hr) && hr > 0.05 ? Math.min(0.88, hr) : undefined,
                rotation: Number(step.guideRotation) || 0,
                flipX: Boolean(step.guideFlipX),
              }
            : undefined,
          durationSec: Math.min(5, Math.max(1.5, Number(step.durationSec) || 2.6)),
        };
      })
      .filter((s: { strokeIds: string[] }) => s.strokeIds.length > 0);

    // Distribute any missed strokes to their spatially nearest step so complex SVGs draw every piece naturally
    const strokeNormMap = new Map(
      normalizedStrokeList.map((s) => [s.id, s])
    );
    const missedIds = strokes.map((s) => s.id).filter((id) => !usedIds.has(id));
    if (missedIds.length > 0) {
      if (sanitizedSteps.length > 0) {
        for (const mid of missedIds) {
          const info = strokeNormMap.get(mid);
          if (!info) {
            sanitizedSteps[sanitizedSteps.length - 1].strokeIds.push(mid);
            continue;
          }
          let bestIdx = sanitizedSteps.length - 1;
          let bestDist = Infinity;
          for (let si = 0; si < sanitizedSteps.length; si++) {
            const st = sanitizedSteps[si];
            const d = Math.hypot(info.normX - st.anchorX, info.normY - st.anchorY);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = si;
            }
          }
          sanitizedSteps[bestIdx].strokeIds.push(mid);
        }
      } else {
        sanitizedSteps.push({
          id: 'ai-step-1',
          stepNumber: 1,
          patternSymbol: '1',
          patternType: 'shape',
          titleEn: 'Trace the Drawing Outline',
          titleUr: 'ڈرائنگ کی لکیر بنائیں',
          instructionEn: 'Follow the pencil smoothly to complete the drawing.',
          instructionUr: 'پنسل کے ساتھ تصویر مکمل کریں۔',
          strokeIds: missedIds,
          anchorX: 0.5,
          anchorY: 0.5,
          showGuide: false,
          durationSec: 3.5,
        });
      }
    }

    // Re-number sequentially and scale duration so every single stroke is visibly drawn piece-by-piece
    sanitizedSteps.forEach((s: { stepNumber: number; strokeIds: string[]; durationSec: number }, idx: number) => {
      s.stepNumber = idx + 1;
      const countBasedDur = Math.min(9.5, Math.max(2.0, s.strokeIds.length * 0.45 + 1.2));
      s.durationSec = Math.max(s.durationSec, countBasedDur);
    });

    res.json({
      subjectNameEn: parsed.subjectNameEn || projectName || 'Vector Drawing',
      subjectNameUr: parsed.subjectNameUr || 'ویکٹر ڈرائنگ',
      detectedSummary:
        parsed.detectedSummary ||
        sanitizedSteps.map((s: { patternSymbol: string }) => s.patternSymbol).join(' · '),
      steps: sanitizedSteps,
    });
  } catch (err) {
    console.error('Error in /api/analyze-patterns:', err);
    const msg = err instanceof Error ? err.message : 'Pattern analysis failed.';
    res.status(500).json({ error: msg });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NumDraw Studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
