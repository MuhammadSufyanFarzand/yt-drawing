import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActiveNavSection, TopBar } from './components/TopBar';
import { DrawingStage } from './components/DrawingStage';
import { ControlDeck, DeckTab } from './components/ControlDeck';
import { SampleGallery } from './components/SampleGallery';
import { WorksheetView } from './components/WorksheetView';
import { TemplateCategory } from './data/categoryArchetypes';
import { extractColorableParts } from './lib/colorParts';
import {
  buildProjectFromTemplate,
  getDefaultTemplateProject,
  TemplateCatalogEntry,
} from './data/templateCatalog';
import { reconcileStepsWithStrokes } from './lib/svgParser';
import { analyzeVectorPatternsWithAI } from './lib/apiClient';
import { buildTimeline } from './lib/drawingEngine';
import {
  exportDrawingVideo,
  ExportVideoResult,
} from './lib/videoExporter';
import {
  DrawingStep,
  VectorProject,
  VideoSettings,
} from './types/drawing';

const DEFAULT_SETTINGS: VideoSettings = {
  aspectRatio: '9:16',
  paperTheme: 'custom',
  customBgColor: '#DBEAFE',
  customBgGradient: '#FFE4E6,#DCFCE7,#DBEAFE',
  customBgImageUrl: null,
  customBgImageName: null,
  customBgImageFit: 'cover',
  customBgImageOpacity: 1,
  drawingTool: 'pencil',
  language: 'both',
  targetDurationSec: 20,
  speedMultiplier: 1,
  stepPauseSec: 0.15,
  hideOverlays: false,
  showPatternBadge: true,
  showGuideHints: true,
  showStepCaptions: true,
  revealColorsAtEnd: true,
  enableSoundFx: true,
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('animals');
  const [project, setProject] = useState<VectorProject>(() => getDefaultTemplateProject());
  const [settings, setSettings] = useState<VideoSettings>(DEFAULT_SETTINGS);
  const [activeSection, setActiveSection] = useState<ActiveNavSection>('studio');
  const [activeDeckTab, setActiveDeckTab] = useState<DeckTab>('patterns');

  // Side Color Box state (default colors stay intact; users can customize any part)
  const [selectedColorPartId, setSelectedColorPartId] = useState<string | null>(null);
  const [liveColorPreview, setLiveColorPreview] = useState<boolean>(true);

  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);

  // AI pattern analysis state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Video export state
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [exportedVideo, setExportedVideo] = useState<ExportVideoResult | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  const colorableParts = useMemo(() => extractColorableParts(project), [project]);

  const activeColorPart = useMemo(() => {
    if (colorableParts.length === 0) return null;
    if (selectedColorPartId) {
      const found = colorableParts.find((p) => p.id === selectedColorPartId);
      if (found) return found;
    }
    return colorableParts[0];
  }, [colorableParts, selectedColorPartId]);

  const isColorBoxOpen = activeSection === 'studio' && activeDeckTab === 'colors';
  const forceColorPreview = isColorBoxOpen && liveColorPreview && !isPlaying && !isExporting;
  const highlightedStrokeIds =
    isColorBoxOpen && !isPlaying && !isExporting && activeColorPart && !activeColorPart.isOutline
      ? activeColorPart.strokeIds
      : undefined;

  const timeline = useMemo(
    () => buildTimeline(project, settings),
    [project, settings]
  );

  // Clean up object URL when exported video changes or unmounts
  useEffect(() => {
    return () => {
      if (exportedVideo?.url) {
        URL.revokeObjectURL(exportedVideo.url);
      }
    };
  }, [exportedVideo]);

  // Smooth 60fps animation loop when playing
  useEffect(() => {
    if (!isPlaying || isExporting || activeSection !== 'studio') return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.08, (now - lastTs) / 1000);
      lastTs = now;

      setCurrentTimeSec((prev) => {
        const next = prev + dt;
        if (next >= timeline.totalDurationSec) {
          setIsPlaying(false);
          return timeline.totalDurationSec;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isExporting, activeSection, timeline.totalDurationSec]);

  // Compute current active step index
  const activeStepIndex = useMemo(() => {
    for (const seg of timeline.segments) {
      if (currentTimeSec <= seg.endSec) return seg.stepIndex;
    }
    return Math.max(0, project.steps.length - 1);
  }, [timeline, currentTimeSec, project.steps.length]);

  const handleSelectTemplate = useCallback((entry: TemplateCatalogEntry) => {
    try {
      const nextProj = buildProjectFromTemplate(entry);
      setSelectedCategory(entry.category);
      setProject(nextProj);
      if (entry.category === 'dinosaurs') {
        setSettings((prev) =>
          prev.targetDurationSec === 30
            ? prev
            : { ...prev, targetDurationSec: 30 }
        );
      }
      setSelectedColorPartId(null);
      setExportedVideo(null);
      setCurrentTimeSec(0);
      setIsPlaying(true);
      setAnalysisError(null);
      setActiveSection('studio');
    } catch (err) {
      setAnalysisError(
        err instanceof Error ? err.message : 'Could not load template.'
      );
    }
  }, []);

  const handleOpenColorBox = useCallback(() => {
    setActiveDeckTab((prev) => {
      const next = prev === 'colors' ? 'patterns' : 'colors';
      if (next === 'colors') {
        setIsPlaying(false);
        setLiveColorPreview(true);
      }
      return next;
    });
  }, []);

  const handleSelectDeckTab = useCallback((tab: DeckTab) => {
    setActiveDeckTab(tab);
    if (tab === 'colors') {
      setIsPlaying(false);
    }
  }, []);

  const handleApplyPartColor = useCallback(
    (strokeIds: string[], color: string, isOutline?: boolean) => {
      const targetSet = new Set(strokeIds);
      setIsPlaying(false);
      setProject((prev) => ({
        ...prev,
        strokes: prev.strokes.map((s) => {
          if (!targetSet.has(s.id)) return s;
          return isOutline ? { ...s, stroke: color } : { ...s, fill: color };
        }),
      }));
    },
    []
  );

  const handleResetDefaultColors = useCallback(() => {
    setProject((prev) => ({
      ...prev,
      strokes: prev.strokes.map((s) => ({
        ...s,
        fill: s.originalFill ?? s.fill,
        stroke: s.originalStroke ?? s.stroke,
      })),
    }));
  }, []);

  const handleCanvasPickStroke = useCallback(
    (strokeId: string) => {
      const matched = colorableParts.find(
        (part) => !part.isOutline && part.strokeIds.includes(strokeId)
      );
      if (matched) {
        setSelectedColorPartId(matched.id);
        setActiveDeckTab('colors');
        setIsPlaying(false);
      }
    },
    [colorableParts]
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((wasPlaying) => {
      if (!wasPlaying && currentTimeSec >= timeline.totalDurationSec - 0.05) {
        setCurrentTimeSec(0);
      }
      return !wasPlaying;
    });
  }, [currentTimeSec, timeline.totalDurationSec]);

  const handleReset = useCallback(() => {
    setCurrentTimeSec(0);
    setIsPlaying(true);
  }, []);

  const handleJumpToStep = useCallback(
    (stepIndex: number) => {
      const seg = timeline.segments.find(
        (s) => s.kind === 'step' && s.stepIndex === stepIndex
      );
      if (seg) {
        setCurrentTimeSec(seg.startSec);
        setIsPlaying(true);
      }
    },
    [timeline]
  );

  const handleUpdateSettings = useCallback(
    (patch: Partial<VideoSettings>) => {
      const normalizedPatch: Partial<VideoSettings> = { ...patch };

      // Keep master hideOverlays in strict lockstep with the 3 overlay flags
      if (patch.hideOverlays === true) {
        normalizedPatch.showGuideHints = false;
        normalizedPatch.showPatternBadge = false;
        normalizedPatch.showStepCaptions = false;
      } else if (patch.hideOverlays === false) {
        normalizedPatch.showGuideHints = true;
        normalizedPatch.showPatternBadge = true;
        normalizedPatch.showStepCaptions = true;
      } else if (
        patch.showGuideHints !== undefined ||
        patch.showPatternBadge !== undefined ||
        patch.showStepCaptions !== undefined
      ) {
        const nextGuides = patch.showGuideHints ?? settings.showGuideHints;
        const nextBadge = patch.showPatternBadge ?? settings.showPatternBadge;
        const nextCaptions = patch.showStepCaptions ?? settings.showStepCaptions;
        normalizedPatch.hideOverlays = !nextGuides && !nextBadge && !nextCaptions;
      }

      const timingChanged =
        normalizedPatch.targetDurationSec !== undefined ||
        normalizedPatch.speedMultiplier !== undefined ||
        normalizedPatch.stepPauseSec !== undefined ||
        normalizedPatch.revealColorsAtEnd !== undefined ||
        normalizedPatch.hideOverlays !== undefined ||
        normalizedPatch.showGuideHints !== undefined ||
        normalizedPatch.showPatternBadge !== undefined ||
        normalizedPatch.showStepCaptions !== undefined;

      const next = { ...settings, ...normalizedPatch };
      setSettings(next);
      // Clear any previously recorded video so users never download a stale version
      setExportedVideo(null);

      if (timingChanged) {
        const oldTotal = Math.max(0.1, buildTimeline(project, settings).totalDurationSec);
        const newTotal = Math.max(0.1, buildTimeline(project, next).totalDurationSec);
        setCurrentTimeSec((cur) => {
          if (normalizedPatch.targetDurationSec !== undefined && cur >= oldTotal - 0.05) {
            return 0;
          }
          return Math.min(newTotal, (cur / oldTotal) * newTotal);
        });
        if (normalizedPatch.targetDurationSec !== undefined) {
          setIsPlaying(true);
        }
      }
    },
    [project, settings]
  );

  const handleUpdateStep = useCallback(
    (stepId: string, patch: Partial<DrawingStep>) => {
      setProject((prev) => {
        const nextSteps = prev.steps.map((s) =>
          s.id === stepId ? { ...s, ...patch } : s
        );
        return {
          ...prev,
          steps: nextSteps,
          detectedSummary: nextSteps.map((s) => s.patternSymbol).join(' · '),
        };
      });
    },
    []
  );

  const handleReorderStep = useCallback(
    (index: number, direction: 'up' | 'down') => {
      setProject((prev) => {
        const target = direction === 'up' ? index - 1 : index + 1;
        if (target < 0 || target >= prev.steps.length) return prev;
        const nextSteps = [...prev.steps];
        const [moved] = nextSteps.splice(index, 1);
        nextSteps.splice(target, 0, moved);
        nextSteps.forEach((s, i) => {
          s.stepNumber = i + 1;
        });
        return {
          ...prev,
          steps: nextSteps,
          detectedSummary: nextSteps.map((s) => s.patternSymbol).join(' · '),
        };
      });
    },
    []
  );

  const runAiPatternDetection = useCallback(async (targetProject: VectorProject) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await analyzeVectorPatternsWithAI(
        targetProject.viewBox,
        targetProject.strokes,
        targetProject.name
      );
      setProject((prev) => {
        if (prev.id !== targetProject.id) return prev;
        const completeSteps = reconcileStepsWithStrokes(
          prev.viewBox,
          prev.strokes,
          result.steps
        );
        return {
          ...prev,
          name: result.subjectNameEn || prev.name,
          nameUr: result.subjectNameUr || prev.nameUr,
          detectedSummary: result.detectedSummary,
          steps: completeSteps,
          aiAnalyzed: true,
        };
      });
      setCurrentTimeSec(0);
      setIsPlaying(true);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'Could not detect patterns with AI. Please try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const handleExportVideo = useCallback(async () => {
    if (isExporting) return;
    setActiveSection('studio');
    setIsPlaying(false);
    setIsExporting(true);
    setExportProgress(0);
    setExportedVideo(null);

    const controller = new AbortController();
    exportAbortRef.current = controller;

    try {
      const result = await exportDrawingVideo(
        project,
        settings,
        (pct) => setExportProgress(pct),
        controller.signal
      );
      setExportedVideo(result);
    } catch (err) {
      if (!(err instanceof Error && err.message.includes('cancelled'))) {
        setAnalysisError(
          err instanceof Error ? err.message : 'Video export failed in this browser.'
        );
      }
    } finally {
      setIsExporting(false);
      exportAbortRef.current = null;
    }
  }, [isExporting, project, settings]);

  const handleCancelExport = useCallback(() => {
    exportAbortRef.current?.abort();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <TopBar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onExportVideo={handleExportVideo}
        isExporting={isExporting}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        {activeSection === 'studio' && (
          <div className="space-y-6">
            {/* Two-Zone Educational Sandbox Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Zone (~66%): Interactive Drawing Video Stage */}
              <div className="lg:col-span-8 flex flex-col gap-5">
                <DrawingStage
                  project={project}
                  settings={settings}
                  currentTimeSec={currentTimeSec}
                  isPlaying={isPlaying}
                  highlightedStrokeIds={highlightedStrokeIds}
                  forceColorPreview={forceColorPreview}
                  isColorBoxOpen={isColorBoxOpen}
                  onToggleColorBox={handleOpenColorBox}
                  onCanvasPickStroke={handleCanvasPickStroke}
                  onTimeChange={(sec) => {
                    setIsPlaying(false);
                    setCurrentTimeSec(sec);
                  }}
                  onTogglePlay={handleTogglePlay}
                  onReset={handleReset}
                  onJumpToStep={handleJumpToStep}
                  onUpdateSettings={handleUpdateSettings}
                  isExporting={isExporting}
                  exportProgress={exportProgress}
                  onCancelExport={handleCancelExport}
                  exportedVideo={exportedVideo}
                  onDismissExportedVideo={() => setExportedVideo(null)}
                />

                <SampleGallery
                  activeProjectId={project.id}
                  selectedCategory={selectedCategory}
                  language={settings.language}
                  compact
                  onSelectCategory={setSelectedCategory}
                  onSelectTemplate={handleSelectTemplate}
                  onOpenFullCatalog={(cat) => {
                    setSelectedCategory(cat);
                    setActiveSection('samples');
                  }}
                />
              </div>

              {/* Right Zone (~34%): Pattern Sequencer, Side Color Box & Video Style Deck */}
              <div className="lg:col-span-4 lg:max-h-[880px]">
                <ControlDeck
                  project={project}
                  settings={settings}
                  activeStepIndex={activeStepIndex}
                  activeTab={activeDeckTab}
                  onSelectTab={handleSelectDeckTab}
                  colorableParts={colorableParts}
                  selectedColorPartId={activeColorPart?.id ?? null}
                  liveColorPreview={liveColorPreview}
                  onToggleLiveColorPreview={setLiveColorPreview}
                  onSelectColorPart={(partId) => {
                    setSelectedColorPartId(partId);
                    setIsPlaying(false);
                  }}
                  onApplyPartColor={handleApplyPartColor}
                  onResetDefaultColors={handleResetDefaultColors}
                  isAnalyzing={isAnalyzing}
                  analysisError={analysisError}
                  onJumpToStep={handleJumpToStep}
                  onAnalyzeWithAI={() => void runAiPatternDetection(project)}
                  onUpdateStep={handleUpdateStep}
                  onReorderStep={handleReorderStep}
                  onUpdateSettings={handleUpdateSettings}
                />
              </div>
            </div>
          </div>
        )}

        {activeSection === 'samples' && (
          <SampleGallery
            activeProjectId={project.id}
            selectedCategory={selectedCategory}
            language={settings.language}
            onSelectCategory={setSelectedCategory}
            onSelectTemplate={handleSelectTemplate}
          />
        )}

        {activeSection === 'worksheet' && (
          <WorksheetView
            project={project}
            language={settings.language}
            onBackToStudio={() => setActiveSection('studio')}
          />
        )}

        {activeSection === 'guide' && (
          <section className="max-w-4xl mx-auto space-y-8 py-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-slate-900">
                How Number-Pattern Drawing Videos Work
              </h1>
              <p className="text-base text-slate-600 mt-2 leading-relaxed">
                Children learn to draw much faster when complex outlines are broken into familiar numbers and shapes they already know how to write — like 2, 3, 6, 8, 0, and C.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <p className="font-mono-tabular text-xs font-semibold text-blue-600">
                  01. Pick a Unique Template
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  6 Sections · Including 30 Dinosaurs
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Browse 500 unique templates each in Animals, Fruits, Vegetables, Fishes, and Trees — plus 30 distinct real dinosaur species with clean painter&apos;s layer occlusion.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <p className="font-mono-tabular text-xs font-semibold text-orange-600">
                  02. Customize Guides, Colors &amp; BG
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Show/Hide Shapes &amp; Custom BG
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Hide shapes in one click for pure drawing, recolor any part in the Color Box, or switch to a Transparent or Custom solid/gradient background.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <p className="font-mono-tabular text-xs font-semibold text-emerald-600">
                  03. Export Shorts &amp; Worksheet
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  9:16 Facebook Shorts Ready
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Set exact 10s, 20s, or 30s duration, choose 9:16 vertical Shorts, 16:9 landscape, or 1:1 square, and export a smooth tutorial video (alpha WebM for transparent BG) or printable worksheet.
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Ready to create your next drawing video?
                </h3>
                <p className="text-sm text-slate-600 mt-0.5 font-urdu" dir="rtl">
                  اپنی پسند کا ٹیمپلیٹ منتخب کریں، رنگ اور بیک گراؤنڈ تبدیل کریں اور بچوں کے لیے آسان ڈرائنگ ویڈیو بنائیں۔
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSection('samples')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse All Templates
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
