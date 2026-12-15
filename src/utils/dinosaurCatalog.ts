import { CreatureCategory, GeologicalEra, PrehistoricCreature } from '../data/carnivores';

export type SortOption = 'length-desc' | 'weight-desc' | 'oldest-first' | 'name-asc';

export interface CatalogFilterOptions {
  category?: CreatureCategory | 'all';
  era: GeologicalEra | 'all';
  query: string;
  sortBy: SortOption;
}

/**
 * Normalizes text by lowercasing and removing Vietnamese diacritics for forgiving search,
 * while preserving Traditional Chinese characters intact.
 */
export function normalizeSearchText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function filterAndSortCarnivores(
  items: PrehistoricCreature[],
  options: CatalogFilterOptions
): PrehistoricCreature[] {
  const normalizedQuery = normalizeSearchText(options.query);
  const category = options.category ?? 'all';

  const filtered = items.filter((creature) => {
    if (category !== 'all' && creature.category !== category) {
      return false;
    }

    if (options.era !== 'all' && creature.era !== options.era) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      creature.scientificName,
      creature.name.vi,
      creature.name.zhTW,
      creature.name.en,
      creature.meaning.vi,
      creature.meaning.zhTW,
      creature.meaning.en,
      creature.eraLabel.vi,
      creature.eraLabel.zhTW,
      creature.eraLabel.en,
      creature.cladeLabel.vi,
      creature.cladeLabel.zhTW,
      creature.cladeLabel.en,
      creature.region.vi,
      creature.region.zhTW,
      creature.region.en,
      creature.dietRole.vi,
      creature.dietRole.zhTW,
      creature.dietRole.en,
    ]
      .map(normalizeSearchText)
      .join(' ');

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    switch (options.sortBy) {
      case 'length-desc':
        return b.lengthMeters - a.lengthMeters;
      case 'weight-desc':
        return b.weightTons - a.weightTons;
      case 'oldest-first':
        return b.maStart - a.maStart;
      case 'name-asc':
        return a.scientificName.localeCompare(b.scientificName);
      default:
        return 0;
    }
  });
}

export function computeLengthRatioPercent(lengthMeters: number, maxReferenceMeters = 22): number {
  if (lengthMeters <= 0 || maxReferenceMeters <= 0) return 0;
  return Math.min(100, Math.round((lengthMeters / maxReferenceMeters) * 1000) / 10);
}

export function formatTimeRange(maStart: number, maEnd: number): string {
  return `${maStart}–${maEnd} Ma`;
}
