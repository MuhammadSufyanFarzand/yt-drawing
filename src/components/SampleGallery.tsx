import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { CaptionLanguage } from '../types/drawing';
import {
  TEMPLATE_CATEGORIES,
  TemplateCategory,
} from '../data/categoryArchetypes';
import {
  getTemplatePreviewPaths,
  getTemplatesByCategory,
  getTotalTemplateCount,
  TemplateCatalogEntry,
} from '../data/templateCatalog';

interface SampleGalleryProps {
  activeProjectId: string;
  selectedCategory: TemplateCategory;
  language: CaptionLanguage;
  compact?: boolean;
  onSelectCategory: (category: TemplateCategory) => void;
  onSelectTemplate: (entry: TemplateCatalogEntry) => void;
  onOpenFullCatalog?: (category: TemplateCategory) => void;
}

const PATTERN_FILTERS = ['All', '2', '3', '6', '8', '0', 'C', 'V', '^', '11'];
const PAGE_SIZE = 24;

function CatalogThumbnail({ entry }: { entry: TemplateCatalogEntry }) {
  const paths = useMemo(() => getTemplatePreviewPaths(entry), [entry]);

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <g transform={entry.flipX ? 'translate(400 0) scale(-1 1)' : undefined}>
        {paths.map((p) => (
          <path
            key={p.id}
            d={p.d}
            fill={p.fill === 'none' ? 'none' : p.fill}
            fillOpacity={p.fillOpacity}
            stroke={p.stroke === 'none' ? 'none' : p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    </svg>
  );
}

export function SampleGallery({
  activeProjectId,
  selectedCategory,
  language,
  compact = false,
  onSelectCategory,
  onSelectTemplate,
  onOpenFullCatalog,
}: SampleGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [patternFilter, setPatternFilter] = useState('All');
  const [page, setPage] = useState(1);

  // Reset pagination when switching category, search query, or digit filter
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, searchQuery, patternFilter]);

  const categoryMeta = useMemo(
    () =>
      TEMPLATE_CATEGORIES.find((c) => c.id === selectedCategory) ||
      TEMPLATE_CATEGORIES[0],
    [selectedCategory]
  );

  const allInCategory = useMemo(
    () => getTemplatesByCategory(selectedCategory),
    [selectedCategory]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allInCategory.filter((item) => {
      if (patternFilter !== 'All' && !item.patterns.includes(patternFilter)) {
        return false;
      }
      if (q && !item.searchBlob.includes(q)) {
        return false;
      }
      return true;
    });
  }, [allInCategory, searchQuery, patternFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTemplates.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTemplates.slice(start, start + PAGE_SIZE);
  }, [filteredTemplates, safePage]);

  // Build compact page number list with ellipses (must run before any early return)
  const visiblePages = useMemo(() => {
    const pages: Array<number | 'ellipsis'> = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }
    pages.push(1);
    if (safePage > 3) pages.push('ellipsis');
    const from = Math.max(2, safePage - 1);
    const to = Math.min(totalPages - 1, safePage + 1);
    for (let i = from; i <= to; i++) pages.push(i);
    if (safePage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  }, [safePage, totalPages]);

  // Compact Studio Strip (5 category tabs + first 5 templates + browse all 500 button)
  if (compact) {
    const quickPreview = allInCategory.slice(0, 5);
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900">
              Template Sections · {getTotalTemplateCount().toLocaleString()} Unique Templates
            </h3>
            <p className="text-xs text-slate-500">
              Animals, Fruits, Vegetables, Fishes, Trees (500 each) + Dinosaurs (30 unique species)
            </p>
          </div>
        </div>

        {/* 5 Dedicated Category Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = cat.id === selectedCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span>{language === 'ur' ? cat.labelUr : cat.labelEn}</span>
                <span
                  className={`font-mono-tabular text-[11px] ${
                    active ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick 5-template row from active section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {quickPreview.map((entry) => {
            const active = entry.id === activeProjectId;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectTemplate(entry)}
                className={`group text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50/40'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="aspect-square rounded-md bg-[#FAF9F5] p-2 overflow-hidden flex items-center justify-center">
                  <CatalogThumbnail entry={entry} />
                </div>
                <p
                  className={`mt-2 text-xs font-semibold text-slate-900 truncate ${
                    language === 'ur' ? 'font-urdu text-right' : ''
                  }`}
                  dir={language === 'ur' ? 'rtl' : 'ltr'}
                >
                  {language === 'ur' ? entry.nameUr : entry.nameEn}
                </p>
                <p className="text-[11px] font-mono-tabular text-orange-700 truncate mt-0.5">
                  {entry.code} · {entry.detectedSummary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Open full 500-template section */}
        {onOpenFullCatalog && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-500">
              Showing 5 of {categoryMeta.count} in {categoryMeta.labelEn} ({categoryMeta.labelUr})
            </span>
            <button
              type="button"
              onClick={() => onOpenFullCatalog(selectedCategory)}
              className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Browse all {categoryMeta.count} {categoryMeta.labelEn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Full 2,500-Template Category Catalog View
  const startItem = filteredTemplates.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(filteredTemplates.length, safePage * PAGE_SIZE);

  return (
    <section className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Drawing Template Library
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            6 dedicated sections ({getTotalTemplateCount().toLocaleString()} unique templates total, including 30 distinct dinosaur species), formatted for 9:16 Facebook Shorts drawing tutorials.
          </p>
        </div>
      </div>

      {/* 6 Dedicated Category Section Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {TEMPLATE_CATEGORIES.map((cat) => {
          const active = cat.id === selectedCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'border-blue-600 bg-blue-50/50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-base font-bold text-slate-900">
                  {cat.labelEn}
                </span>
                <span className="font-mono-tabular text-xs font-semibold text-blue-700">
                  {cat.count}
                </span>
              </div>
              <p className="font-urdu text-sm text-slate-600 mt-0.5 text-right" dir="rtl">
                {cat.labelUr}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Section Banner + Search & Digit Pattern Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {categoryMeta.labelEn} Section · {categoryMeta.labelUr}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {categoryMeta.description}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${categoryMeta.labelEn} or #001–#${String(categoryMeta.count).padStart(3, '0')}...`}
              className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Pattern Digit Filter + Result Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            <span className="text-xs font-medium text-slate-500 mr-1 whitespace-nowrap">
              Filter by digit:
            </span>
            {PATTERN_FILTERS.map((sym) => {
              const active = patternFilter === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => setPatternFilter(sym)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono-tabular font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono-tabular text-slate-500 whitespace-nowrap">
            Showing {startItem}–{endItem} of {filteredTemplates.length}
          </span>
        </div>
      </div>

      {/* Paginated Grid (24 templates per page) */}
      {pageItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <p className="font-display text-base font-bold text-slate-900">
            No templates matched your filter
          </p>
          <p className="text-sm text-slate-500">
            Try clearing the search box or switching back to All patterns.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setPatternFilter('All');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {pageItems.map((entry) => {
            const active = entry.id === activeProjectId;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectTemplate(entry)}
                className={`group text-left bg-white border rounded-xl p-3 transition-colors cursor-pointer flex flex-col ${
                  active
                    ? 'border-blue-600 bg-blue-50/30'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-square rounded-lg bg-[#FAF9F5] border border-slate-100 p-2.5 flex items-center justify-center overflow-hidden">
                  <CatalogThumbnail entry={entry} />
                </div>

                <div className="mt-2.5 flex-1 flex flex-col justify-between gap-1">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono-tabular text-[11px] font-semibold text-slate-400">
                        {entry.code}
                      </span>
                      <span className="font-mono-tabular text-[11px] font-semibold text-orange-700 truncate">
                        {entry.detectedSummary}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                      {entry.nameEn}
                    </p>
                    <p
                      className="font-urdu text-[11px] text-slate-500 truncate text-right"
                      dir="rtl"
                    >
                      {entry.nameUr}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500 font-mono-tabular">
            Page {safePage} of {totalPages} · {categoryMeta.labelEn} ({filteredTemplates.length} templates)
          </p>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            {visiblePages.map((p, idx) =>
              p === 'ellipsis' ? (
                <span
                  key={`el-${idx}`}
                  className="px-2 text-xs text-slate-400 select-none"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`min-w-[32px] h-8 px-2 text-xs font-mono-tabular font-semibold rounded-lg transition-colors cursor-pointer ${
                    p === safePage
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
