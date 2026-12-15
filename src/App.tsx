import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FeedingSanctuary } from './components/FeedingSanctuary';
import { HeaderNav } from './components/HeaderNav';
import { MesozoicTimelineSection } from './components/MesozoicTimelineSection';
import { ScaleComparisonSection } from './components/ScaleComparisonSection';
import { SpecimenCard } from './components/SpecimenCard';
import { SpecimenDetailModal } from './components/SpecimenDetailModal';
import {
  CATEGORY_NAMES,
  CREATURES,
  CreatureCategory,
  GeologicalEra,
  LanguageMode,
  PrehistoricCreature,
  UI_COPY,
} from './data/carnivores';
import { HERO_EXHIBITION_IMAGE } from './data/creatureImages';
import { filterAndSortCarnivores, SortOption } from './utils/dinosaurCatalog';

const CATEGORY_ORDER: CreatureCategory[] = ['carnivore', 'herbivore', 'flying', 'aquatic'];

export default function App() {
  const [language, setLanguage] = useState<LanguageMode>('all');
  const [categoryFilter, setCategoryFilter] = useState<CreatureCategory | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<GeologicalEra | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('length-desc');
  const [activeSpecimen, setActiveSpecimen] = useState<PrehistoricCreature | null>(null);
  const [feedingCreature, setFeedingCreature] = useState<PrehistoricCreature>(CREATURES[0]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [scaleIds, setScaleIds] = useState<string[]>([
    'brachiosaurus-altithorax',
    'mosasaurus-hoffmannii',
    'tyrannosaurus-rex',
    'quetzalcoatlus-northropi',
  ]);

  const labels = UI_COPY[language];

  const filteredCreatures = useMemo(
    () =>
      filterAndSortCarnivores(CREATURES, {
        category: categoryFilter,
        era: eraFilter,
        query: searchQuery,
        sortBy,
      }),
    [categoryFilter, eraFilter, searchQuery, sortBy]
  );

  const groupedCreatures = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: filteredCreatures.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0);
  }, [filteredCreatures]);

  const selectedScaleDinos = useMemo(
    () =>
      scaleIds
        .map((id) => CREATURES.find((d) => d.id === id))
        .filter((d): d is PrehistoricCreature => Boolean(d)),
    [scaleIds]
  );

  const handleToggleScale = (id: string) => {
    setScaleIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 5) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleResetFilters = () => {
    setCategoryFilter('all');
    setEraFilter('all');
    setSearchQuery('');
    setSortBy('length-desc');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectToFeed = (dino: PrehistoricCreature) => {
    setFeedingCreature(dino);
    setActiveSpecimen(null);
    scrollToSection('feeding-arena');
  };

  const categoryButtons: { key: CreatureCategory | 'all'; label: string }[] = [
    { key: 'all', label: labels.catAll },
    { key: 'carnivore', label: labels.catCarnivore },
    { key: 'herbivore', label: labels.catHerbivore },
    { key: 'flying', label: labels.catFlying },
    { key: 'aquatic', label: labels.catAquatic },
  ];

  const eraButtons: { key: GeologicalEra | 'all'; label: string }[] = [
    { key: 'all', label: labels.eraAll },
    { key: 'triassic', label: labels.eraTriassic },
    { key: 'jurassic', label: labels.eraJurassic },
    { key: 'cretaceous', label: labels.eraCretaceous },
  ];

  const languageButtons: { key: LanguageMode; label: string }[] = [
    { key: 'all', label: 'VI · 繁 · EN' },
    { key: 'vi', label: 'Tiếng Việt' },
    { key: 'zhTW', label: '繁體中文' },
    { key: 'en', label: 'English' },
  ];

  const formatCategorySectionTitle = (cat: CreatureCategory) => {
    const names = CATEGORY_NAMES[cat];
    if (language === 'vi') return names.vi;
    if (language === 'zhTW') return names.zhTW;
    if (language === 'en') return names.en;
    return `${names.vi} · ${names.zhTW} · ${names.en}`;
  };

  const showGroupedSections = categoryFilter === 'all' && searchQuery.trim() === '';

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900 flex flex-col">
      <HeaderNav
        labels={labels}
        onJumpToFeeding={() => scrollToSection('feeding-arena')}
      />

      <main className="flex-1">
        {/* Section 1: Institutional Hero Exhibition */}
        <section id="exhibition" className="border-b border-stone-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="font-mono text-xs tracking-widest text-[#9A3412]">
                    {labels.heroKicker}
                  </p>
                  <h1
                    className="mt-4 font-serif font-semibold tracking-tight text-stone-900 headline-balance"
                    style={{ fontSize: 'clamp(2.1rem, 3.7vw, 3.25rem)', lineHeight: 1.12 }}
                  >
                    {labels.heroTitle}
                  </h1>
                  <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-stone-600">
                    {labels.heroSubtitle}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('catalog')}
                    className="min-h-[44px] bg-stone-900 px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium text-[#FBF9F5] hover:bg-[#9A3412] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                  >
                    {labels.heroCtaPrimary}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('feeding-arena')}
                    className="min-h-[44px] border border-[#9A3412] bg-[#9A3412] px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium text-[#FBF9F5] hover:bg-stone-900 hover:border-stone-900 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                  >
                    {labels.heroCtaSecondary}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="relative h-full min-h-[300px] lg:min-h-[420px] border border-stone-300 bg-[#EFECE4] overflow-hidden">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_EXHIBITION_IMAGE}
                      alt={labels.heroCaption}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] items-center justify-center p-8 text-center">
                      <div>
                        <p className="font-serif text-2xl italic text-stone-700">
                          Tyrannosaurus rex
                        </p>
                        <p className="mt-2 text-xs font-mono text-stone-500">
                          ACC. CRE-1905-01 · EXHIBITION PLATE
                        </p>
                      </div>
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/50 to-transparent px-5 pb-4 pt-12 text-xs text-[#FBF9F5]">
                    {labels.heroCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Operational Utility Ribbon */}
          <div className="border-t border-stone-300 bg-[#F3EFE6]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-stone-700 font-mono">
              <span>{labels.ribbonPeriod}</span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-400">
                /
              </span>
              <span>{labels.ribbonSpecimens}</span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-400">
                /
              </span>
              <span>{labels.ribbonProvenance}</span>
            </div>
          </div>
        </section>

        {/* Section 2: Catalog & Interactive Filter Toolbar */}
        <section id="catalog" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-stone-300 pb-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#9A3412]">
                  01. SPECIMEN ARCHIVE · 典藏標本目錄
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 headline-balance">
                  {labels.catalogHeading}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600">
                  {labels.catalogLead}
                </p>
              </div>

              {/* Trilingual Language Mode Switcher */}
              <div className="w-full lg:w-auto shrink-0">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 mb-2">
                  {labels.languageLabel}
                </span>
                <div
                  role="group"
                  aria-label={labels.languageLabel}
                  className="flex flex-wrap border border-stone-300 bg-[#F3EFE6] p-1 gap-1"
                >
                  {languageButtons.map((btn) => {
                    const active = language === btn.key;
                    return (
                      <button
                        key={btn.key}
                        type="button"
                        onClick={() => setLanguage(btn.key)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                          active
                            ? 'bg-stone-900 text-[#FBF9F5]'
                            : 'text-stone-700 hover:text-stone-950'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category Group Tabs (4 Clades + All) */}
            <div className="mt-6">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 mb-2">
                {labels.categoryLabel}
              </span>
              <div
                role="group"
                aria-label={labels.categoryLabel}
                data-testid="category-tabs"
                className="flex flex-wrap items-center gap-1.5 border border-stone-300 bg-[#F3EFE6] p-1.5"
              >
                {categoryButtons.map((btn) => {
                  const active = categoryFilter === btn.key;
                  return (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => setCategoryFilter(btn.key)}
                      aria-pressed={active}
                      data-testid={`category-tab-${btn.key}`}
                      className={`min-h-[42px] px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                        active
                          ? 'bg-[#9A3412] text-[#FBF9F5]'
                          : 'bg-transparent text-stone-700 hover:bg-[#FBF9F5] hover:text-stone-950'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Geological Era + Search & Sort Bar */}
            <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Geological era filter"
                className="flex flex-wrap items-center gap-1 border border-stone-300 bg-[#F3EFE6] p-1"
              >
                {eraButtons.map((btn) => {
                  const active = eraFilter === btn.key;
                  return (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => setEraFilter(btn.key)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                        active
                          ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-950'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-80">
                  <label htmlFor="carnivore-search" className="sr-only">
                    {labels.searchAriaLabel}
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <input
                    id="carnivore-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={labels.searchPlaceholder}
                    className="min-h-[44px] w-full border border-stone-300 bg-[#FBF9F5] pl-9 pr-9 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="carnivore-sort" className="sr-only">
                    {labels.sortLabel}
                  </label>
                  <select
                    id="carnivore-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[44px] w-full sm:w-auto border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-stone-800 focus:border-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="length-desc">{labels.sortLengthDesc}</option>
                    <option value="weight-desc">{labels.sortWeightDesc}</option>
                    <option value="oldest-first">{labels.sortOldestFirst}</option>
                    <option value="name-asc">{labels.sortNameAsc}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Result Counter */}
            <div className="mt-5 flex items-center justify-between text-xs font-mono text-stone-500 tabular-nums">
              <p data-testid="catalog-count">
                {filteredCreatures.length} / {CREATURES.length} {labels.resultCountSuffix}
              </p>
            </div>

            {/* Specimen Grid (Grouped by 4 Categories or Flat Filtered Grid) */}
            {filteredCreatures.length === 0 ? (
              <div
                className="mt-8 border border-stone-300 bg-[#F3EFE6]/60 px-6 py-16 text-center"
                data-testid="empty-results-state"
              >
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  {labels.emptyTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
                  {labels.emptyDesc}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 min-h-[44px] border border-stone-900 bg-stone-900 px-5 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#9A3412] hover:border-[#9A3412] transition-colors cursor-pointer"
                >
                  {labels.resetFilters}
                </button>
              </div>
            ) : showGroupedSections ? (
              <div className="mt-8 space-y-14" data-testid="grouped-catalog">
                {groupedCreatures.map((group) => (
                  <div
                    key={group.category}
                    data-testid={`category-section-${group.category}`}
                    className="space-y-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-300 pb-3">
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                        {formatCategorySectionTitle(group.category)}
                      </h3>
                      <span className="font-mono text-xs text-stone-500 tabular-nums">
                        {group.items.length} {labels.resultCountSuffix}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {group.items.map((dino) => (
                        <SpecimenCard
                          key={dino.id}
                          dino={dino}
                          language={language}
                          labels={labels}
                          isSelectedForScale={scaleIds.includes(dino.id)}
                          onSelect={setActiveSpecimen}
                          onFeed={handleSelectToFeed}
                          onToggleScale={handleToggleScale}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                data-testid="specimen-grid"
              >
                {filteredCreatures.map((dino) => (
                  <SpecimenCard
                    key={dino.id}
                    dino={dino}
                    language={language}
                    labels={labels}
                    isSelectedForScale={scaleIds.includes(dino.id)}
                    onSelect={setActiveSpecimen}
                    onFeed={handleSelectToFeed}
                    onToggleScale={handleToggleScale}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Interactive Food-Throwing Sanctuary */}
        <FeedingSanctuary
          selectedCreature={feedingCreature}
          language={language}
          labels={labels}
          onSelectCreature={setFeedingCreature}
        />

        {/* Section 4: Interactive Body Scale Comparison */}
        <ScaleComparisonSection
          selectedDinos={selectedScaleDinos}
          language={language}
          labels={labels}
          onRemove={(id) => setScaleIds((prev) => prev.filter((item) => item !== id))}
          onSelectDino={setActiveSpecimen}
        />

        {/* Section 5: Mesozoic Stratigraphy Timeline */}
        <MesozoicTimelineSection
          items={CREATURES}
          language={language}
          labels={labels}
          onSelectDino={setActiveSpecimen}
        />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-stone-300 bg-[#F3EFE6] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <p className="font-serif text-sm font-semibold text-stone-900">
            {labels.brandTitle}
          </p>
          <p>{labels.footerNote}</p>
        </div>
      </footer>

      <SpecimenDetailModal
        dino={activeSpecimen}
        language={language}
        labels={labels}
        onClose={() => setActiveSpecimen(null)}
        onFeedFromModal={handleSelectToFeed}
      />
    </div>
  );
}
