import React from 'react';
import { UILabels } from '../data/carnivores';

interface HeaderNavProps {
  labels: UILabels;
  onJumpToFeeding: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ labels, onJumpToFeeding }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-300/80 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <a
          href="#exhibition"
          className="font-serif text-base sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 truncate max-w-[195px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
        >
          {labels.brandTitle}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          <a
            href="#exhibition"
            className="whitespace-nowrap shrink-0 py-1 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            {labels.navExhibition}
          </a>
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 py-1 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            {labels.navCatalog}
          </a>
          <a
            href="#feeding-arena"
            className="whitespace-nowrap shrink-0 py-1 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            {labels.navFeeding}
          </a>
          <a
            href="#scale-comparison"
            className="whitespace-nowrap shrink-0 py-1 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            {labels.navScale}
          </a>
          <a
            href="#timeline"
            className="whitespace-nowrap shrink-0 py-1 hover:text-stone-950 hover:underline underline-offset-4 decoration-stone-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            {labels.navTimeline}
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onJumpToFeeding}
            className="min-h-[40px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#9A3412] hover:bg-[#1C1917] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            {labels.headerCta}
          </button>
        </div>
      </div>
    </header>
  );
};
