import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Palette,
  RotateCcw,
  ScanSearch,
  Trash2,
} from 'lucide-react';
import {
  CaptionLanguage,
  DrawingStep,
  DrawingTool,
  PaperTheme,
  VectorProject,
  VideoSettings,
} from '../types/drawing';
import { COLOR_BOX_SWATCHES, ColorablePart } from '../lib/colorParts';
import { SHAPE_GUIDE_PRESETS } from '../lib/patternDetector';
import {
  hexToRgb,
  importBackgroundImageFile,
  RGB_BG_PRESETS,
  rgbToHex,
} from '../lib/backgroundPresets';

export type DeckTab = 'patterns' | 'colors' | 'style';

interface ControlDeckProps {
  project: VectorProject;
  settings: VideoSettings;
  activeStepIndex: number;
  activeTab: DeckTab;
  onSelectTab: (tab: DeckTab) => void;
  colorableParts: ColorablePart[];
  selectedColorPartId: string | null;
  liveColorPreview: boolean;
  onToggleLiveColorPreview: (enabled: boolean) => void;
  onSelectColorPart: (partId: string) => void;
  onApplyPartColor: (strokeIds: string[], color: string, isOutline?: boolean) => void;
  onResetDefaultColors: () => void;
  isAnalyzing: boolean;
  analysisError: string | null;
  onJumpToStep: (idx: number) => void;
  onAnalyzeWithAI: () => void;
  onUpdateStep: (stepId: string, patch: Partial<DrawingStep>) => void;
  onReorderStep: (index: number, direction: 'up' | 'down') => void;
  onUpdateSettings: (patch: Partial<VideoSettings>) => void;
}

export function ControlDeck({
  project,
  settings,
  activeStepIndex,
  activeTab,
  onSelectTab,
  colorableParts,
  selectedColorPartId,
  liveColorPreview,
  onToggleLiveColorPreview,
  onSelectColorPart,
  onApplyPartColor,
  onResetDefaultColors,
  isAnalyzing,
  analysisError,
  onJumpToStep,
  onAnalyzeWithAI,
  onUpdateStep,
  onReorderStep,
  onUpdateSettings,
}: ControlDeckProps) {
  const [editingStepId, setEditingStepId] = useState<string | null>(null);

  const selectedColorPart =
    colorableParts.find((p) => p.id === selectedColorPartId) ?? colorableParts[0] ?? null;

  const hasCustomColors = colorableParts.some(
    (p) => p.currentColor.toUpperCase() !== p.defaultColor.toUpperCase()
  );

  const areOverlaysVisible =
    !settings.hideOverlays &&
    (settings.showGuideHints || settings.showPatternBadge || settings.showStepCaptions);

  const handleToggleAllOverlays = () => {
    const nextHide = areOverlaysVisible;
    onUpdateSettings({
      hideOverlays: nextHide,
      showGuideHints: !nextHide,
      showPatternBadge: !nextHide,
      showStepCaptions: !nextHide,
    });
  };

  const languages: Array<{ id: CaptionLanguage; label: string }> = [
    { id: 'en', label: 'English' },
    { id: 'ur', label: 'اردو' },
    { id: 'both', label: 'Bilingual' },
  ];

  const deckBgFileRef = useRef<HTMLInputElement | null>(null);
  const [deckBgError, setDeckBgError] = useState<string | null>(null);

  const paperOptions: Array<{ id: PaperTheme; label: string }> = [
    { id: 'custom', label: 'RGB Color' },
    { id: 'image', label: 'BG Image' },
    { id: 'transparent', label: 'Transparent' },
    { id: 'sketchbook', label: 'Sketchbook' },
    { id: 'studio-white', label: 'White' },
    { id: 'chalkboard', label: 'Chalkboard' },
  ];

  const currentRgb = hexToRgb(settings.customBgColor);

  const handleUpdateRgbChannel = (channel: 'r' | 'g' | 'b', val: number) => {
    const next = { ...currentRgb, [channel]: val };
    onUpdateSettings({
      paperTheme: 'custom',
      customBgColor: rgbToHex(next.r, next.g, next.b),
      customBgGradient: null,
    });
  };

  const handleDeckBgImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setDeckBgError(null);
    try {
      const { dataUrl, name } = await importBackgroundImageFile(file);
      onUpdateSettings({
        paperTheme: 'image',
        customBgImageUrl: dataUrl,
        customBgImageName: name,
      });
    } catch (err) {
      setDeckBgError(
        err instanceof Error ? err.message : 'Could not load background image.'
      );
    }
  };

  const toolOptions: Array<{ id: DrawingTool; label: string }> = [
    { id: 'pencil', label: 'Pencil' },
    { id: 'marker', label: 'Marker' },
    { id: 'chalk', label: 'Chalk' },
    { id: 'none', label: 'None' },
  ];

  return (
    <aside className="bg-white border border-slate-200 rounded-xl flex flex-col h-full overflow-hidden">
      {/* Project Header + Clean Unboxed Metadata */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-200">
        <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
          {settings.language === 'ur' ? project.nameUr : project.name}
        </h2>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
          <span className="font-mono-tabular">{project.steps.length} steps</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{project.strokes.length} strokes</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-slate-700 font-medium">
            {settings.targetDurationSec !== null
              ? `${settings.targetDurationSec}s video`
              : 'Auto length'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-orange-700 font-medium">
            Patterns: {project.detectedSummary}
          </span>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-4 grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'patterns', label: 'Patterns' },
              { id: 'colors', label: 'Colors' },
              { id: 'style', label: 'Style' },
            ] as Array<{ id: DeckTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`py-1.5 px-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto studio-scroll p-5">
        {activeTab === 'patterns' && (
          <div className="space-y-4">
            {/* One-Click Show/Hide Shapes & AI Pattern Detector */}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleToggleAllOverlays}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  areOverlaysVisible
                    ? 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                }`}
              >
                {areOverlaysVisible ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>
                      {settings.language === 'ur'
                        ? 'سب کچھ ہائیڈ کریں (صرف ڈرائنگ)'
                        : 'Hide All Overlays (Pure Drawing)'}
                    </span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {settings.language === 'ur'
                        ? 'اوپر/نیچے ٹیکسٹ اور شیپس دکھائیں'
                        : 'Show Banner, Shapes & Track'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onAnalyzeWithAI}
                disabled={isAnalyzing}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Detecting Shapes, Letters & Digits...</span>
                  </>
                ) : (
                  <>
                    <ScanSearch className="w-4 h-4" />
                    <span>Detect Shapes, Letters & Digits (AI)</span>
                  </>
                )}
              </button>

              {analysisError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed">
                  {analysisError}
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600">
                  Step Captions
                </span>
                <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => onUpdateSettings({ language: lang.id })}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        settings.language === lang.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step List */}
            <div className="divide-y divide-slate-100 border-t border-slate-200">
              {project.steps.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const isEditing = editingStepId === step.id;

                return (
                  <div
                    key={step.id}
                    className={`py-3.5 transition-colors ${
                      isActive ? 'bg-blue-50/50 -mx-5 px-5' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Pattern Symbol Tile */}
                      <button
                        type="button"
                        onClick={() => onJumpToStep(idx)}
                        title={`Preview Step ${idx + 1}`}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold shrink-0 transition-colors cursor-pointer ${
                          step.patternSymbol.length >= 3 ? 'text-[11px]' : 'text-lg'
                        } ${
                          isActive
                            ? 'bg-orange-600 text-white'
                            : 'bg-orange-50 text-orange-700 border border-orange-200/80 hover:bg-orange-100'
                        }`}
                      >
                        {step.patternSymbol}
                      </button>

                      {/* Title + Kid Instruction */}
                      <div
                        className="flex-1 min-w-0 cursor-pointer"
                        onClick={() => onJumpToStep(idx)}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono-tabular text-slate-400">
                            {String(idx + 1).padStart(2, '0')} · {step.patternType} · {step.durationSec.toFixed(1)}s
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingStepId(isEditing ? null : step.id);
                            }}
                            className="text-xs font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                          >
                            {isEditing ? 'Done' : 'Edit'}
                          </button>
                        </div>

                        <p
                          className={`text-sm font-semibold text-slate-900 mt-0.5 leading-snug ${
                            settings.language === 'ur' ? 'font-urdu text-right' : ''
                          }`}
                          dir={settings.language === 'ur' ? 'rtl' : 'ltr'}
                        >
                          {settings.language === 'ur' ? step.titleUr : step.titleEn}
                        </p>

                        <p
                          className={`text-xs text-slate-500 mt-0.5 leading-relaxed ${
                            settings.language === 'ur' ? 'font-urdu text-right' : ''
                          }`}
                          dir={settings.language === 'ur' ? 'rtl' : 'ltr'}
                        >
                          {settings.language === 'ur'
                            ? step.instructionUr
                            : step.instructionEn}
                        </p>
                      </div>

                      {/* Guide Toggle & Reorder */}
                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStep(step.id, { showGuide: !step.showGuide })
                          }
                          title={
                            step.showGuide
                              ? 'Hide dashed digit guide'
                              : 'Show dashed digit guide'
                          }
                          className={`p-1 rounded transition-colors cursor-pointer ${
                            step.showGuide
                              ? 'text-orange-600 hover:bg-orange-50'
                              : 'text-slate-300 hover:text-slate-600'
                          }`}
                        >
                          {step.showGuide ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <div className="flex items-center">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => onReorderStep(idx, 'up')}
                            title="Move step earlier"
                            className="p-0.5 text-slate-400 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === project.steps.length - 1}
                            onClick={() => onReorderStep(idx, 'down')}
                            title="Move step later"
                            className="p-0.5 text-slate-400 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Inline Step Editor */}
                    {isEditing && (
                      <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-1 gap-3">
                        {/* Quick Shape, Letter & Digit Guide Picker */}
                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1.5">
                            Pick Matching Shape, Letter, or Digit
                          </label>
                          <div className="grid grid-cols-6 gap-1">
                            {SHAPE_GUIDE_PRESETS.map((preset) => {
                              const isActivePreset =
                                step.patternSymbol === preset.symbol &&
                                (step.guideOverlay?.shapeKind ?? 'text') === preset.shapeKind;
                              return (
                                <button
                                  key={`${preset.shapeKind}-${preset.symbol}`}
                                  type="button"
                                  title={`${preset.labelEn} (${preset.labelUr})`}
                                  onClick={() =>
                                    onUpdateStep(step.id, {
                                      patternSymbol: preset.symbol,
                                      patternType: preset.patternType,
                                      showGuide: true,
                                      guideOverlay: {
                                        ...(step.guideOverlay ?? {
                                          x: step.anchorX,
                                          y: step.anchorY,
                                          scale: 0.28,
                                        }),
                                        symbol: preset.symbol,
                                        shapeKind: preset.shapeKind,
                                      },
                                    })
                                  }
                                  className={`py-1 px-1 text-[11px] font-display font-bold rounded border transition-colors cursor-pointer truncate ${
                                    isActivePreset
                                      ? 'bg-orange-600 text-white border-orange-600'
                                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-orange-50 hover:border-orange-300'
                                  }`}
                                >
                                  {preset.symbol}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">
                              Custom Symbol
                            </label>
                            <input
                              type="text"
                              maxLength={4}
                              value={step.patternSymbol}
                              onChange={(e) => {
                                const val = e.target.value;
                                const pType = /^[0-9]+$/.test(val)
                                  ? 'digit'
                                  : /^[A-Za-z]+$/.test(val)
                                    ? 'letter'
                                    : 'shape';
                                onUpdateStep(step.id, {
                                  patternSymbol: val,
                                  patternType: pType,
                                  guideOverlay: step.guideOverlay
                                    ? {
                                        ...step.guideOverlay,
                                        symbol: val,
                                        shapeKind: 'text',
                                      }
                                    : {
                                        symbol: val,
                                        shapeKind: 'text',
                                        x: step.anchorX,
                                        y: step.anchorY,
                                        scale: 0.25,
                                      },
                                });
                              }}
                              className="w-full px-2.5 py-1.5 text-sm font-display font-bold border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">
                              Step Weight ({step.durationSec.toFixed(1)}s)
                            </label>
                            <input
                              type="range"
                              min={1.0}
                              max={6.0}
                              step={0.2}
                              value={step.durationSec}
                              onChange={(e) =>
                                onUpdateStep(step.id, {
                                  durationSec: parseFloat(e.target.value),
                                })
                              }
                              className="w-full studio-range mt-2"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">
                            English Title
                          </label>
                          <input
                            type="text"
                            value={step.titleEn}
                            onChange={(e) =>
                              onUpdateStep(step.id, { titleEn: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">
                            Urdu Title (اردو)
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={step.titleUr}
                            onChange={(e) =>
                              onUpdateStep(step.id, { titleUr: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 text-xs font-urdu border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="space-y-4">
            {/* Color Box Header & Default Reset */}
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-blue-600" />
                  <span>Custom Color Box</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {settings.language === 'ur'
                    ? 'کسی بھی حصے کو منتخب کریں (یا تصویر پر کلک کریں) اور اپنی مرضی کا رنگ لگائیں۔'
                    : 'Pick a part below or click it directly on the drawing, then choose your color.'}
                </p>
              </div>
              {hasCustomColors && (
                <button
                  type="button"
                  onClick={onResetDefaultColors}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Live Color Preview Toggle */}
            <label className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer">
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Live Full-Color Preview
                </p>
                <p className="text-[11px] text-slate-500">
                  See custom colors on the canvas right away while editing
                </p>
              </div>
              <input
                type="checkbox"
                checked={liveColorPreview}
                onChange={(e) => onToggleLiveColorPreview(e.target.checked)}
                className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
              />
            </label>

            {/* Colorable Parts List */}
            {colorableParts.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No fillable parts found in this vector illustration.
              </p>
            ) : (
              <>
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    1. Select Part ({colorableParts.length})
                  </span>
                  <div className="grid grid-cols-1 gap-1.5 max-h-[220px] overflow-y-auto studio-scroll pr-0.5">
                    {colorableParts.map((part) => {
                      const isSelected = selectedColorPart?.id === part.id;
                      const isCustomized =
                        part.currentColor.toUpperCase() !== part.defaultColor.toUpperCase();
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => onSelectColorPart(part.id)}
                          className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-blue-50 border-blue-500 text-slate-900'
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-5 h-5 rounded-full border border-slate-300 shrink-0 shadow-2xs"
                              style={{ backgroundColor: part.currentColor }}
                            />
                            <div className="min-w-0">
                              <p
                                className={`text-xs font-semibold truncate ${
                                  settings.language === 'ur' ? 'font-urdu' : ''
                                }`}
                              >
                                {settings.language === 'ur' ? part.labelUr : part.labelEn}
                              </p>
                              <p className="text-[11px] text-slate-400 font-mono-tabular">
                                {part.currentColor}
                                {part.strokeIds.length > 1
                                  ? ` · ${part.strokeIds.length} shapes`
                                  : ''}
                              </p>
                            </div>
                          </div>
                          {isCustomized && (
                            <span className="text-[10px] font-semibold text-blue-600 shrink-0">
                              Custom
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Part Swatch Palette + Custom Color Wheel */}
                {selectedColorPart && (
                  <div className="pt-3 border-t border-slate-200 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        2. Pick Color for{' '}
                        <span className="text-slate-900 normal-case">
                          {settings.language === 'ur'
                            ? selectedColorPart.labelUr
                            : selectedColorPart.labelEn}
                        </span>
                      </span>
                      {selectedColorPart.currentColor.toUpperCase() !==
                        selectedColorPart.defaultColor.toUpperCase() && (
                        <button
                          type="button"
                          onClick={() =>
                            onApplyPartColor(
                              selectedColorPart.strokeIds,
                              selectedColorPart.defaultColor,
                              selectedColorPart.isOutline
                            )
                          }
                          className="text-[11px] font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                          Restore default
                        </button>
                      )}
                    </div>

                    {/* 32-Swatch Grid */}
                    <div className="grid grid-cols-8 gap-1.5">
                      {COLOR_BOX_SWATCHES.map((swatch) => {
                        const isMatch =
                          selectedColorPart.currentColor.toUpperCase() ===
                          swatch.hex.toUpperCase();
                        const isLight =
                          swatch.hex === '#FFFFFF' ||
                          swatch.hex === '#FEF08A' ||
                          swatch.hex === '#FDE047';
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            title={`${swatch.name} (${swatch.hex})`}
                            onClick={() =>
                              onApplyPartColor(
                                selectedColorPart.strokeIds,
                                swatch.hex,
                                selectedColorPart.isOutline
                              )
                            }
                            className={`w-full aspect-square rounded-md border flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
                              isMatch
                                ? 'ring-2 ring-blue-600 ring-offset-1 border-slate-400'
                                : 'border-slate-300/80'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {isMatch && (
                              <Check
                                className={`w-3.5 h-3.5 ${
                                  isLight ? 'text-slate-900' : 'text-white'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom Color Wheel Picker */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="color"
                          value={
                            /^#[0-9A-F]{6}$/i.test(selectedColorPart.currentColor)
                              ? selectedColorPart.currentColor
                              : '#2563EB'
                          }
                          onChange={(e) =>
                            onApplyPartColor(
                              selectedColorPart.strokeIds,
                              e.target.value.toUpperCase(),
                              selectedColorPart.isOutline
                            )
                          }
                          className="w-8 h-8 rounded border border-slate-300 cursor-pointer bg-white p-0.5"
                        />
                        <span>Custom Color Picker</span>
                      </label>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        {selectedColorPart.currentColor}
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-5">
            {/* Video Duration Controls */}
            <div className="space-y-2.5 pb-4 border-b border-slate-200">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Video Duration</span>
                <span className="font-mono-tabular font-semibold text-orange-600">
                  {settings.targetDurationSec !== null
                    ? `${settings.targetDurationSec}s exact`
                    : 'Auto speed'}
                </span>
              </div>

              <div className="grid grid-cols-6 gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { value: 10, label: '10s' },
                    { value: 20, label: '20s' },
                    { value: 30, label: '30s' },
                    { value: 45, label: '45s' },
                    { value: 60, label: '60s' },
                    { value: null, label: 'Auto' },
                  ] as Array<{ value: number | null; label: string }>
                ).map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ targetDurationSec: preset.value })
                    }
                    className={`py-1.5 px-1 text-xs font-mono-tabular font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      settings.targetDurationSec === preset.value
                        ? 'bg-white text-orange-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                  <span>Custom Duration (5s – 60s)</span>
                  <span className="font-mono-tabular">
                    {settings.targetDurationSec ?? 20}s
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={settings.targetDurationSec ?? 20}
                  onChange={(e) =>
                    onUpdateSettings({
                      targetDurationSec: parseInt(e.target.value, 10),
                    })
                  }
                  className="w-full studio-range"
                />
              </div>
            </div>

            {/* Paper Theme, Default RGB Colors & Import Background Image */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-slate-700">
                  Background / Surface
                </label>
                <span className="font-mono-tabular text-[11px] text-slate-500">
                  {settings.paperTheme === 'transparent'
                    ? 'Alpha Transparent'
                    : settings.paperTheme === 'image'
                      ? settings.customBgImageName || 'Imported Image'
                      : settings.paperTheme === 'custom'
                        ? settings.customBgGradient
                          ? 'RGB Gradient'
                          : `rgb(${currentRgb.r}, ${currentRgb.g}, ${currentRgb.b})`
                        : settings.paperTheme}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {paperOptions.slice(0, 3).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (opt.id === 'image' && !settings.customBgImageUrl) {
                        deckBgFileRef.current?.click();
                      } else {
                        onUpdateSettings({ paperTheme: opt.id });
                      }
                    }}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      settings.paperTheme === opt.id
                        ? opt.id === 'transparent'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {paperOptions.slice(3).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateSettings({ paperTheme: opt.id })}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      settings.paperTheme === opt.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {settings.paperTheme === 'transparent' && (
                <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 leading-relaxed">
                  Transparent mode removes the canvas backdrop cleanly and exports as an alpha-preserving WebM video ready to overlay in any editor.
                </p>
              )}

              {/* Default RGB Colors & Live R/G/B Sliders */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-700">
                    Default RGB Background Colors
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">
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
                      className="w-6 h-6 rounded border border-slate-300 bg-white p-0.5 cursor-pointer"
                    />
                    <span>Picker</span>
                  </label>
                </div>

                <div className="grid grid-cols-6 gap-1.5">
                  {RGB_BG_PRESETS.map((preset) => {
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
                        className={`w-full aspect-square rounded-md border flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
                          isSelected
                            ? 'ring-2 ring-blue-600 ring-offset-1 border-slate-400'
                            : 'border-slate-300/80'
                        }`}
                        style={{ background: swatchBg }}
                      >
                        {isSelected && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              preset.isLight ? 'text-slate-900' : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Live RGB (0–255) Sliders */}
                <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-600">
                      RGB Mixer
                    </span>
                    <span className="font-mono-tabular text-slate-500">
                      rgb({currentRgb.r}, {currentRgb.g}, {currentRgb.b})
                    </span>
                  </div>

                  {(
                    [
                      { key: 'r', label: 'R', value: currentRgb.r, accent: 'accent-red-500', text: 'text-red-600' },
                      { key: 'g', label: 'G', value: currentRgb.g, accent: 'accent-emerald-500', text: 'text-emerald-600' },
                      { key: 'b', label: 'B', value: currentRgb.b, accent: 'accent-blue-500', text: 'text-blue-600' },
                    ] as const
                  ).map((ch) => (
                    <div key={ch.key} className="flex items-center gap-2">
                      <span
                        className={`w-4 text-[11px] font-bold font-mono-tabular ${ch.text}`}
                      >
                        {ch.label}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={255}
                        step={1}
                        value={ch.value}
                        onChange={(e) =>
                          handleUpdateRgbChannel(
                            ch.key,
                            parseInt(e.target.value, 10)
                          )
                        }
                        className={`flex-1 h-1.5 cursor-pointer ${ch.accent}`}
                      />
                      <span className="w-7 text-right font-mono-tabular text-[11px] text-slate-600">
                        {ch.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Import Background Image Option */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-700">
                    Import Background Image
                  </span>
                  <input
                    ref={deckBgFileRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleDeckBgImageUpload(e)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => deckBgFileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>
                      {settings.customBgImageUrl ? 'Replace Image' : 'Import Image'}
                    </span>
                  </button>
                </div>

                {deckBgError && (
                  <p className="text-[11px] text-red-600">{deckBgError}</p>
                )}

                {settings.customBgImageUrl ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 p-2 bg-white border border-slate-200 rounded-lg">
                      <img
                        src={settings.customBgImageUrl}
                        alt="Background preview"
                        className="w-11 h-11 rounded object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-800 truncate">
                          {settings.customBgImageName || 'Custom Background'}
                        </p>
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ paperTheme: 'image' })}
                          className={`text-[11px] font-medium mt-0.5 cursor-pointer ${
                            settings.paperTheme === 'image'
                              ? 'text-emerald-600'
                              : 'text-blue-600 hover:underline'
                          }`}
                        >
                          {settings.paperTheme === 'image'
                            ? 'Active on canvas'
                            : 'Click to activate image'}
                        </button>
                      </div>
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
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'cover', label: 'Fill (Cover)' },
                          { id: 'contain', label: 'Fit (Contain)' },
                        ] as const
                      ).map((fitOpt) => (
                        <button
                          key={fitOpt.id}
                          type="button"
                          onClick={() =>
                            onUpdateSettings({
                              paperTheme: 'image',
                              customBgImageFit: fitOpt.id,
                            })
                          }
                          className={`py-1 px-2 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                            settings.customBgImageFit === fitOpt.id
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                          }`}
                        >
                          {fitOpt.label}
                        </button>
                      ))}
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                        <span>Image Opacity</span>
                        <span className="font-mono-tabular font-semibold">
                          {Math.round((settings.customBgImageOpacity ?? 1) * 100)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0.25}
                        max={1}
                        step={0.05}
                        value={settings.customBgImageOpacity ?? 1}
                        onChange={(e) =>
                          onUpdateSettings({
                            paperTheme: 'image',
                            customBgImageOpacity: parseFloat(e.target.value),
                          })
                        }
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Upload any PNG, JPG, or WebP photo to use behind your drawing video, or switch freely back to any RGB color anytime.
                  </p>
                )}
              </div>
            </div>

            {/* Drawing Tool */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Animated Drawing Tool
              </label>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {toolOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateSettings({ drawingTool: opt.id })}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      settings.drawingTool === opt.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Timing Sliders */}
            <div className="space-y-4 pt-1 border-t border-slate-200">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-700">Drawing Speed</span>
                  <span className="font-mono-tabular text-slate-600">
                    {settings.targetDurationSec !== null
                      ? `Fitted to ${settings.targetDurationSec}s`
                      : `${settings.speedMultiplier.toFixed(2)}x`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.25}
                  value={settings.speedMultiplier}
                  onChange={(e) =>
                    onUpdateSettings({
                      targetDurationSec: null,
                      speedMultiplier: parseFloat(e.target.value),
                    })
                  }
                  className="w-full studio-range"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-700">Pause Between Steps</span>
                  <span className="font-mono-tabular text-slate-600">
                    {settings.stepPauseSec <= 0.01
                      ? '0.0s (Continuous)'
                      : `${settings.stepPauseSec.toFixed(2)}s`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.5}
                  step={0.05}
                  value={settings.stepPauseSec}
                  onChange={(e) =>
                    onUpdateSettings({ stepPauseSec: parseFloat(e.target.value) })
                  }
                  className="w-full studio-range"
                />
              </div>
            </div>

            {/* Feature Checkboxes */}
            <div className="space-y-3 pt-3 border-t border-slate-200">
              {(
                [
                  {
                    key: 'showGuideHints',
                    label: 'Show Dashed Digit Guides',
                    desc: 'Flash "2", "3", "0" silhouettes right where kids draw',
                  },
                  {
                    key: 'showStepCaptions',
                    label: 'Top Step Instruction Banner',
                    desc: 'Display kid-friendly title and pattern tile in video',
                  },
                  {
                    key: 'showPatternBadge',
                    label: 'Pattern Progress Track & Pins',
                    desc: 'Show bottom digit sequence trail and floating pins',
                  },
                  {
                    key: 'revealColorsAtEnd',
                    label: 'Color Fill Reveal at End',
                    desc: 'Sweep vibrant vector colors once outlines finish',
                  },
                  {
                    key: 'enableSoundFx',
                    label: 'Pencil & Step Chime Audio',
                    desc: 'Include gentle drawing foley in exported video',
                  },
                ] as Array<{
                  key: keyof VideoSettings;
                  label: string;
                  desc: string;
                }>
              ).map((item) => {
                const checked = Boolean(settings[item.key]);
                return (
                  <label
                    key={item.key}
                    className="flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-800">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onUpdateSettings({ [item.key]: e.target.checked })
                      }
                      className="mt-1 w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
