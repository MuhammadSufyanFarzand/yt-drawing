import { BoundingBox, DrawingStep, VectorStroke } from '../types/drawing';
import { renderAnnotatedStrokePreview } from './svgParser';
import { analyzeStrokeGeometry } from './patternDetector';

export interface PatternAnalysisResponse {
  subjectNameEn: string;
  subjectNameUr: string;
  detectedSummary: string;
  steps: DrawingStep[];
}

export async function analyzeVectorPatternsWithAI(
  viewBox: BoundingBox,
  strokes: VectorStroke[],
  projectName?: string
): Promise<PatternAnalysisResponse> {
  const imageBase64 = renderAnnotatedStrokePreview(viewBox, strokes);

  const response = await fetch('/api/analyze-patterns', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageBase64,
      viewBox,
      projectName,
      strokes: strokes.map((s) => {
        const geo = analyzeStrokeGeometry(s);
        return {
          id: s.id,
          index: s.index,
          bbox: s.bbox,
          closed: s.closed,
          length: s.length,
          fill: s.fill,
          geometryHint: {
            aspectRatio: geo.aspectRatio,
            fillRatio: geo.fillRatio,
            circularity: geo.unitCircularity,
            suggestedShape: geo.suggestedShapeKind,
            suggestedSymbol: geo.suggestedSymbol,
          },
        };
      }),
    }),
  });

  const text = await response.text();
  let data: Record<string, unknown> = {};
  try {
    data = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  } catch {
    throw new Error('Pattern analysis server returned an unexpected response.');
  }

  if (!response.ok) {
    throw new Error(String(data?.error || 'Pattern detection request failed.'));
  }
  return data as unknown as PatternAnalysisResponse;
}
