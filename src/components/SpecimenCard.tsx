import React from 'react';
import { ArrowUpRight, Check, Plus, Utensils } from 'lucide-react';
import {
  CATEGORY_NAMES,
  LanguageMode,
  PrehistoricCreature,
  UILabels,
} from '../data/carnivores';
import { formatTimeRange } from '../utils/dinosaurCatalog';
import { SpecimenPlateVisual } from './SpecimenPlateVisual';

interface SpecimenCardProps {
  dino: PrehistoricCreature;
  language: LanguageMode;
  labels: UILabels;
  isSelectedForScale: boolean;
  onSelect: (dino: PrehistoricCreature) => void;
  onFeed: (dino: PrehistoricCreature) => void;
  onToggleScale: (id: string) => void;
}

export const SpecimenCard: React.FC<SpecimenCardProps> = ({
  dino,
  language,
  labels,
  isSelectedForScale,
  onSelect,
  onFeed,
  onToggleScale,
}) => {
  const primaryTitle =
    language === 'zhTW'
      ? dino.name.zhTW
      : language === 'en'
        ? dino.name.en
        : dino.name.vi;

  const secondaryLine =
    language === 'all' ? `${dino.name.zhTW} · ${dino.name.en}` : null;

  const categoryText =
    language === 'zhTW'
      ? CATEGORY_NAMES[dino.category].zhTW
      : language === 'en'
        ? CATEGORY_NAMES[dino.category].en
        : CATEGORY_NAMES[dino.category].vi;

  const eraText =
    language === 'zhTW'
      ? dino.eraLabel.zhTW
      : language === 'en'
        ? dino.eraLabel.en
        : dino.eraLabel.vi;

  const summaryText =
    language === 'zhTW'
      ? dino.summary.zhTW
      : language === 'en'
        ? dino.summary.en
        : dino.summary.vi;

  const altText = `${dino.scientificName} — ${dino.name.vi} / ${dino.name.zhTW} / ${dino.name.en}`;

  return (
    <article
      className="group flex flex-col border border-stone-300/90 bg-[#FBF9F5] transition-colors duration-200 hover:border-stone-500"
      data-testid={`specimen-card-${dino.id}`}
    >
      <SpecimenPlateVisual dino={dino} alt={altText} aspectClass="aspect-[4/3]" />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Clean unboxed metadata with typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 font-mono tabular-nums">
            <span>{dino.accessionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{formatTimeRange(dino.maStart, dino.maEnd)}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-stone-900">
            {primaryTitle}
          </h3>

          {secondaryLine && (
            <p className="mt-0.5 font-serif text-base font-medium text-[#9A3412]">
              {secondaryLine}
            </p>
          )}

          <p className="mt-1 font-serif italic text-sm text-stone-600">
            {dino.scientificName}
          </p>

          <p className="mt-2 text-xs text-stone-500">
            {categoryText} <span aria-hidden="true">·</span> {eraText}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-stone-700">
            {summaryText}
          </p>

          {language === 'all' && (
            <p className="mt-2.5 text-xs leading-relaxed text-stone-600 border-t border-stone-200/80 pt-2.5">
              {dino.summary.zhTW}
              <span className="block mt-1 text-stone-500">{dino.summary.en}</span>
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-stone-200">
          <dl className="grid grid-cols-3 gap-2 text-xs mb-5">
            <div>
              <dt className="text-stone-500">
                {language === 'zhTW'
                  ? '體長/翼展'
                  : language === 'en'
                    ? 'Length'
                    : language === 'vi'
                      ? 'Dài/Sải cánh'
                      : 'Dài · 長'}
              </dt>
              <dd className="mt-0.5 font-mono font-medium text-stone-900 tabular-nums">
                {dino.lengthMeters.toFixed(1)} m
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">
                {language === 'zhTW'
                  ? '體重'
                  : language === 'en'
                    ? 'Weight'
                    : language === 'vi'
                      ? 'Khối lượng'
                      : 'Nặng · 重'}
              </dt>
              <dd className="mt-0.5 font-mono font-medium text-stone-900 tabular-nums">
                {dino.weightTons < 0.1
                  ? `${Math.round(dino.weightTons * 1000)} kg`
                  : `${dino.weightTons.toFixed(1)} t`}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">
                {language === 'zhTW'
                  ? '咬合力'
                  : language === 'en'
                    ? 'Bite'
                    : language === 'vi'
                      ? 'Lực cắn'
                      : 'Cắn · 咬'}
              </dt>
              <dd className="mt-0.5 font-mono font-medium text-stone-900 tabular-nums">
                {dino.biteForceNewtons.toLocaleString('en-US')} N
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(dino)}
              aria-label={`${labels.viewSpecimenBtn} ${dino.scientificName}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-stone-900 bg-stone-900 px-3 py-2 text-xs font-medium text-[#FBF9F5] transition-colors duration-200 hover:bg-[#1C1917]/85 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <span>{labels.viewSpecimenBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onFeed(dino)}
              aria-label={`${labels.feedBtn} ${dino.scientificName}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#9A3412] bg-[#9A3412] px-3 py-2 text-xs font-medium text-[#FBF9F5] transition-colors duration-200 hover:bg-[#7C2D12] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <Utensils className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{labels.feedBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleScale(dino.id)}
              aria-pressed={isSelectedForScale}
              aria-label={`${isSelectedForScale ? labels.compareActiveBtn : labels.compareAddBtn} ${dino.scientificName}`}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1 border px-2.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                isSelectedForScale
                  ? 'border-stone-900 bg-[#F3EFE6] text-stone-900'
                  : 'border-stone-300 bg-transparent text-stone-700 hover:border-stone-700 hover:text-stone-950'
              }`}
            >
              {isSelectedForScale ? (
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isSelectedForScale ? labels.compareActiveBtn : labels.compareAddBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
