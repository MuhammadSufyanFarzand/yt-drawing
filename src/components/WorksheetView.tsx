import { useMemo } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import { CaptionLanguage, VectorProject } from '../types/drawing';
import { renderPrintableWorksheetDataUrl } from '../lib/drawingEngine';

interface WorksheetViewProps {
  project: VectorProject;
  language: CaptionLanguage;
  onBackToStudio: () => void;
}

export function WorksheetView({
  project,
  language,
  onBackToStudio,
}: WorksheetViewProps) {
  const worksheetUrl = useMemo(
    () => renderPrintableWorksheetDataUrl(project, language),
    [project, language]
  );

  const fileSlug =
    project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'drawing';

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToStudio}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Video Studio</span>
          </button>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Printable Step-by-Step Worksheet
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {project.name} · {project.steps.length} guided steps · Patterns: {project.detectedSummary}
          </p>
        </div>

        <a
          href={worksheetUrl}
          download={`${fileSlug}-kids-worksheet.png`}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download PNG Worksheet</span>
        </a>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 overflow-hidden">
        {worksheetUrl ? (
          <img
            src={worksheetUrl}
            alt={`Printable drawing steps worksheet for ${project.name}`}
            className="w-full h-auto rounded-lg border border-slate-100 block"
          />
        ) : (
          <div className="py-16 text-center text-sm text-slate-500">
            Unable to render worksheet preview for this vector.
          </div>
        )}
      </div>
    </section>
  );
}
