import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Download,
  Eye,
  EyeOff,
  Grid2x2,
  ImagePlus,
  Palette,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import {
  AspectRatio,
  PaperTheme,
  VectorProject,
  VideoSettings,
} from '../types/drawing';
import {
  buildTimeline,
  getCanvasDimensions,
  hitTestStrokeAtCanvasPoint,
  preloadBackgroundImage,
  renderDrawingFrame,
} from '../lib/drawingEngine';
import {
  importBackgroundImageFile,
  QUICK_RGB_SWATCHES,
} from '../lib/backgroundPresets';
import { ExportVideoResult } from '../lib/videoExporter';

interface DrawingStageProps {
  project: VectorProject;
  settings: VideoSettings;
  currentTimeSec: number;
  isPlaying: boolean;
  highlightedStrokeIds?: string[];
  forceColorPreview?: boolean;
  isColorBoxOpen?: boolean;
  onToggleColorBox?: () => void;
  onCanvasPickStroke?: (strokeId: string) => void;
  onTimeChange: (sec: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onJumpToStep: (stepIndex: number) => void;
  onUpdateSettings: (patch: Partial<VideoSettings>) => void;
  isExporting: boolean;
  exportProgress: number;
  onCancelExport: () => void;
  exportedVideo: ExportVideoResult | null;
  onDismissExportedVideo: () => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${rem.toFixed(1).padStart(4, '0')}`;
}

export function DrawingStage({
  project,
  settings,
  currentTimeSec,
  isPlaying,
  highlightedStrokeIds,
  forceColorPreview,
  isColorBoxOpen,
  onToggleColorBox,
  onCanvasPickStroke,
  onTimeChange,
  onTogglePlay,
  onReset,
  onJumpToStep,
  onUpdateSettings,
  isExporting,
  exportProgress,
  onCancelExport,
  exportedVideo,
  onDismissExportedVideo,
}: DrawingStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgFileInputRef = useRef<HTMLInputElement | null>(null);
  const lastOpaqueThemeRef = useRef<PaperTheme>('custom');
  const [bgImageTick, setBgImageTick] = useState(0);
  const [bgUploadError, setBgUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (settings.paperTheme !== 'transparent') {
      lastOpaqueThemeRef.current = settings.paperTheme;
    }
  }, [settings.paperTheme]);

  useEffect(() => {
    if (!settings.customBgImageUrl) return;
    let cancelled = false;
    void preloadBackgroundImage(settings.customBgImageUrl)
      .then(() => {
        if (!cancelled) setBgImageTick((t) => t + 1);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [settings.customBgImageUrl]);

  const timeline = useMemo(
    () => buildTimeline(project, settings),
    [project, settings]
  );

  const dims = useMemo(
    () => getCanvasDimensions(settings.aspectRatio),
    [settings.aspectRatio]
  );

  // Determine active step index from currentTimeSec
  const activeStepIndex = useMemo(() => {
    for (const seg of timeline.segments) {
      if (currentTimeSec <= seg.endSec) {
        return seg.stepIndex;
      }
    }
    return Math.max(0, project.steps.length - 1);
  }, [timeline, currentTimeSec, project.steps.length]);

  // Paint frame whenever time, project, settings, or Color Box selection changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width !== dims.width || canvas.height !== dims.height) {
      canvas.width = dims.width;
      canvas.height = dims.height;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderDrawingFrame(ctx, dims.width, dims.height, project, settings, currentTimeSec, {
      highlightedStrokeIds,
      forceColorPreview,
      precomputedTimeline: timeline,
    });
  }, [
    project,
    settings,
    currentTimeSec,
    dims,
    timeline,
    highlightedStrokeIds,
    forceColorPreview,
    bgImageTick,
  ]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isColorBoxOpen && !isPlaying && onCanvasPickStroke && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * dims.width;
      const cy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * dims.height;
      const hit = hitTestStrokeAtCanvasPoint(cx, cy, dims.width, dims.height, project, settings);
      if (hit) {
        onCanvasPickStroke(hit.id);
        return;
      }
    }
    onTogglePlay();
  };

  const handlePrevStep = () => {
    const target = Math.max(0, activeStepIndex - 1);
    onJumpToStep(target);
  };

  const handleNextStep = () => {
    const target = Math.min(project.steps.length - 1, activeStepIndex + 1);
    onJumpToStep(target);
  };

  const aspects: Array<{ id: AspectRatio; label: string }> = [
    { id: '9:16', label: '9:16 FB Shorts' },
    { id: '16:9', label: '16:9 YouTube' },
    { id: '1:1', label: '1:1 Square' },
  ];

  const durationPresets: Array<{ value: number | null; label: string }> = [
    { value: 10, label: '10s' },
    { value: 20, label: '20s' },
    { value: 30, label: '30s' },
    { value: null, label: 'Auto' },
  ];

  const areOverlaysVisible =
    !settings.hideOverlays &&
    (settings.showGuideHints || settings.showPatternBadge || settings.showStepCaptions);

  const handleToggleShapesVisibility = () => {
    const nextHide = areOverlaysVisible;
    onUpdateSettings({
      hideOverlays: nextHide,
      showGuideHints: !nextHide,
      showPatternBadge: !nextHide,
      showStepCaptions: !nextHide,
    });
  };

  const isTransparentBg = settings.paperTheme === 'transparent';

  const handleToggleTransparentBg = () => {
    if (isTransparentBg) {
      onUpdateSettings({ paperTheme: lastOpaqueThemeRef.current || 'custom' });
    } else {
      onUpdateSettings({ paperTheme: 'transparent' });
    }
  };

  const handleStageBgImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBgUploadError(null);
    try {
      const { dataUrl, name } = await importBackgroundImageFile(file);
      onUpdateSettings({
        paperTheme: 'image',
        customBgImageUrl: dataUrl,
        customBgImageName: name,
      });
      setBgImageTick((t) => t + 1);
    } catch (err) {
      setBgUploadError(
        err instanceof Error ? err.message : 'Could not import background image.'
      );
    }
  };

  const aspectContainerClass =
    settings.aspectRatio === '9:16'
      ? 'w-full max-w-[315px] sm:max-w-[340px] aspect-[9/16]'
      : settings.aspectRatio === '1:1'
        ? 'w-full max-w-[500px] aspect-square'
        : 'w-full aspect-video';

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      {/* Stage Canvas Viewport */}
      <div className="relative bg-slate-100/80 p-4 sm:p-5 flex flex-col items-center justify-center min-h-[420px] sm:min-h-[520px]">
        <div
          className={`relative ${aspectContainerClass} mx-auto rounded-lg overflow-hidden shadow-sm border border-slate-200/90 ${
            isTransparentBg ? 'transparent-checkerboard' : 'bg-white'
          }`}
        >
          <canvas
            ref={canvasRef}
            width={dims.width}
            height={dims.height}
            onClick={handleCanvasClick}
            className={`w-full h-full block ${
              isColorBoxOpen && !isPlaying ? 'cursor-crosshair' : 'cursor-pointer'
            }`}
          />

          {/* Recording Progress Overlay */}
          {isExporting && (
            <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white">
              <p className="font-display text-lg font-semibold">
                Recording Drawing Video
              </p>
              <p className="text-sm text-slate-300 mt-1">
                Capturing smooth step-by-step strokes at {dims.width}×{dims.height}
              </p>
              <div className="w-full max-w-xs h-2 bg-slate-700 rounded-full overflow-hidden mt-5">
                <div
                  className="h-full bg-blue-500 transition-all duration-150"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
              <div className="flex items-center gap-4 mt-3">
                <span className="font-mono-tabular text-sm font-medium text-slate-200">
                  {exportProgress}%
                </span>
                <button
                  type="button"
                  onClick={onCancelExport}
                  className="text-xs font-medium text-slate-300 hover:text-white underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exported Video Ready Bar */}
      {exportedVideo && (
        <div className="px-5 py-4 bg-emerald-50/70 border-t border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-emerald-950">
              Video Ready for Download
            </p>
            <p className="text-xs text-emerald-800 mt-0.5 truncate">
              {exportedVideo.fileName} · {exportedVideo.durationSec.toFixed(1)}s · {(exportedVideo.blob.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={exportedVideo.url}
              download={exportedVideo.fileName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download Video
            </a>
            <button
              type="button"
              onClick={onDismissExportedVideo}
              aria-label="Close download bar"
              className="p-2 text-emerald-700 hover:text-emerald-950 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Playback Transport & Timeline Scrubber */}
      <div className="px-5 py-4 border-t border-slate-200 space-y-3.5 bg-white">
        {/* Step-Marker Timeline */}
        <div className="space-y-1.5">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={timeline.totalDurationSec}
              step={0.02}
              value={Math.min(currentTimeSec, timeline.totalDurationSec)}
              onChange={(e) => onTimeChange(parseFloat(e.target.value))}
              aria-label="Drawing video timeline"
              className="w-full studio-range cursor-pointer"
            />
          </div>

          {/* Clickable pattern jump markers directly below scrubber (hidden in Pure Drawing Mode) */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            {areOverlaysVisible ? (
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                {project.steps.map((step, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => onJumpToStep(idx)}
                      title={`Jump to Step ${idx + 1}: ${step.titleEn}`}
                      className={`px-2 py-0.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-orange-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {idx + 1}. {step.patternSymbol}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs text-slate-400">
                {settings.language === 'ur'
                  ? 'صرف ڈرائنگ موڈ آن ہے (تمام ٹیکسٹ اور شیپس ہائیڈ ہیں)'
                  : 'Pure Drawing Mode (top banner, shapes & bottom track hidden)'}
              </span>
            )}
            <span className="font-mono-tabular text-xs text-slate-500 whitespace-nowrap shrink-0">
              {dims.width}×{dims.height} · {formatTime(currentTimeSec)} / {formatTime(timeline.totalDurationSec)}
            </span>
          </div>
        </div>

        {/* Transport Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Play / Step Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrevStep}
              title="Previous Step"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              title="Next Step"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onReset}
              title="Restart from Beginning"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleToggleShapesVisibility}
              title={
                areOverlaysVisible
                  ? 'Hide all shapes, characters, and captions — show pure drawing only'
                  : 'Show shapes, characters, and step guides again'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !areOverlaysVisible
                  ? 'bg-orange-600 text-white border-orange-600 hover:bg-orange-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {areOverlaysVisible ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>
                    {settings.language === 'ur' ? 'شیپس ہائیڈ کریں' : 'Hide Shapes'}
                  </span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {settings.language === 'ur' ? 'شیپس دکھائیں' : 'Show Shapes'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleTransparentBg}
              title={
                isTransparentBg
                  ? 'Transparent background active — click to restore solid background'
                  : 'Make drawing background transparent (alpha WebM export)'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isTransparentBg
                  ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span>{isTransparentBg ? 'Transparent On' : 'Transparent BG'}</span>
            </button>

            {onToggleColorBox && (
              <button
                type="button"
                onClick={onToggleColorBox}
                title="Open Side Color Box to customize part colors"
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isColorBoxOpen
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Color Box</span>
              </button>
            )}
          </div>

          {/* Aspect Ratio + Duration Selectors */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-0.5 p-1 bg-slate-100 rounded-lg">
              {aspects.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onUpdateSettings({ aspectRatio: a.id })}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    settings.aspectRatio === a.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>

            <div
              className="flex items-center gap-0.5 p-1 bg-slate-100 rounded-lg"
              aria-label="Video duration presets"
            >
              {durationPresets.map((preset) => {
                const isSelected = settings.targetDurationSec === preset.value;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ targetDurationSec: preset.value })
                    }
                    title={
                      preset.value === null
                        ? 'Auto duration based on drawing speed'
                        : `Set exact video duration to ${preset.value} seconds`
                    }
                    className={`px-2.5 py-1 text-xs font-mono-tabular font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-orange-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Background Strip: Default RGB Colors + Import Background Image */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">
              {settings.language === 'ur' ? 'بیک گراؤنڈ (RGB):' : 'RGB BG:'}
            </span>
            {QUICK_RGB_SWATCHES.map((preset) => {
              const isSelected =
                settings.paperTheme === 'custom' &&
                (preset.gradient
                  ? settings.customBgGradient === preset.gradient
                  : !settings.customBgGradient &&
                    settings.customBgColor.toUpperCase() ===
                      preset.color.toUpperCase());
              const swatchBg = preset.gradient
                ? `linear-gradient(135deg, ${preset.gradient})`
                : preset.color;
              return (
                <button
                  key={preset.name}
                  type="button"
                  title={preset.name}
                  onClick={() =>
                    onUpdateSettings({
                      paperTheme: 'custom',
                      customBgColor: preset.color,
                      customBgGradient: preset.gradient,
                    })
                  }
                  className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform hover:scale-110 cursor-pointer shrink-0 ${
                    isSelected
                      ? 'ring-2 ring-blue-600 ring-offset-1 border-slate-500'
                      : 'border-slate-300'
                  }`}
                  style={{ background: swatchBg }}
                >
                  {isSelected && (
                    <Check
                      className={`w-3 h-3 ${
                        preset.isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    />
                  )}
                </button>
              );
            })}

            <label
              title="Pick any custom RGB color"
              className="w-6 h-6 rounded-full border border-slate-300 overflow-hidden cursor-pointer shrink-0 hover:scale-110 transition-transform bg-white"
            >
              <input
                type="color"
                value={
                  /^#[0-9A-F]{6}$/i.test(settings.customBgColor)
                    ? settings.customBgColor
                    : '#DBEAFE'
                }
                onChange={(e) =>
                  onUpdateSettings({
                    paperTheme: 'custom',
                    customBgColor: e.target.value.toUpperCase(),
                    customBgGradient: null,
                  })
                }
                className="w-8 h-8 -m-1 cursor-pointer border-0 p-0 bg-transparent"
              />
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={bgFileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleStageBgImageUpload(e)}
              className="hidden"
            />
            {settings.customBgImageUrl && (
              <div className="inline-flex items-center gap-1.5 pl-1 pr-1.5 py-0.5 rounded-lg border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ paperTheme: 'image' })}
                  title="Use imported background image"
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-1.5 py-0.5 rounded cursor-pointer ${
                    settings.paperTheme === 'image'
                      ? 'text-blue-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <img
                    src={settings.customBgImageUrl}
                    alt="BG"
                    className="w-5 h-5 rounded object-cover border border-slate-300"
                  />
                  <span className="max-w-[90px] truncate">
                    {settings.customBgImageName || 'BG Image'}
                  </span>
                </button>
                <button
                  type="button"
                  title="Remove background image"
                  onClick={() =>
                    onUpdateSettings({
                      paperTheme:
                        settings.paperTheme === 'image'
                          ? 'custom'
                          : settings.paperTheme,
                      customBgImageUrl: null,
                      customBgImageName: null,
                    })
                  }
                  className="p-0.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => bgFileInputRef.current?.click()}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                settings.paperTheme === 'image'
                  ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>
                {settings.language === 'ur'
                  ? 'بیک گراؤنڈ امیج'
                  : settings.customBgImageUrl
                    ? 'Change BG Image'
                    : 'Import BG Image'}
              </span>
            </button>
          </div>
        </div>
        {bgUploadError && (
          <p className="text-xs text-red-600">{bgUploadError}</p>
        )}
      </div>
    </div>
  );
}
