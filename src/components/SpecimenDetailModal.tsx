import React, { useEffect } from 'react';
import { Utensils, X } from 'lucide-react';
import {
  CATEGORY_NAMES,
  LanguageMode,
  PrehistoricCreature,
  UILabels,
} from '../data/carnivores';
import { formatTimeRange } from '../utils/dinosaurCatalog';
import { SpecimenPlateVisual } from './SpecimenPlateVisual';

interface SpecimenDetailModalProps {
  dino: PrehistoricCreature | null;
  language: LanguageMode;
  labels: UILabels;
  onClose: () => void;
  onFeedFromModal: (dino: PrehistoricCreature) => void;
}

export const SpecimenDetailModal: React.FC<SpecimenDetailModalProps> = ({
  dino,
  language,
  labels,
  onClose,
  onFeedFromModal,
}) => {
  useEffect(() => {
    if (!dino) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dino, onClose]);

  if (!dino) return null;

  const renderVal = (vi: string, zhTW: string, en: string) => {
    if (language === 'vi') return vi;
    if (language === 'zhTW') return zhTW;
    if (language === 'en') return en;
    return `${vi} · ${zhTW} · ${en}`;
  };

  const catNames = CATEGORY_NAMES[dino.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-stone-300 bg-[#FBF9F5] text-stone-900 shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-stone-300 bg-[#FBF9F5]/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-widest text-stone-500 tabular-nums">
              {dino.accessionNumber} · {formatTimeRange(dino.maStart, dino.maEnd)}
            </p>
            <h2
              id="specimen-modal-title"
              className="mt-0.5 truncate font-serif text-xl sm:text-2xl font-semibold text-stone-900"
            >
              {renderVal(dino.name.vi, dino.name.zhTW, dino.name.en)}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onFeedFromModal(dino)}
              className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#9A3412] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-stone-900 transition-colors cursor-pointer"
            >
              <Utensils className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{labels.feedBtn}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={labels.modalClose}
              className="inline-flex min-h-[44px] items-center gap-2 border border-stone-300 bg-[#F3EFE6] px-4 py-2 text-xs font-medium text-stone-800 hover:border-stone-800 hover:bg-stone-900 hover:text-[#FBF9F5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
            >
              <span>{labels.modalClose}</span>
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="border border-stone-300">
                <SpecimenPlateVisual
                  dino={dino}
                  alt={`${dino.scientificName} museum specimen plate`}
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <p className="mt-2.5 font-serif text-xs italic text-stone-500">
                {renderVal(dino.plateCaption.vi, dino.plateCaption.zhTW, dino.plateCaption.en)}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="font-serif italic text-lg text-[#9A3412]">
                {dino.scientificName}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                {renderVal(dino.dietRole.vi, dino.dietRole.zhTW, dino.dietRole.en)}
              </p>

              <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-300 text-sm">
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalCategory}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-medium text-stone-900">
                    {renderVal(catNames.vi, catNames.zhTW, catNames.en)}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalEra}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-medium text-stone-900">
                    {renderVal(dino.eraLabel.vi, dino.eraLabel.zhTW, dino.eraLabel.en)}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalClade}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-medium text-stone-900">
                    {renderVal(dino.cladeLabel.vi, dino.cladeLabel.zhTW, dino.cladeLabel.en)}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalDimensions}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-mono tabular-nums font-medium text-stone-900 whitespace-nowrap">
                    {dino.lengthMeters.toFixed(1)} m · {dino.heightMeters.toFixed(1)} m ·{' '}
                    {dino.weightTons < 0.1
                      ? `${Math.round(dino.weightTons * 1000)} kg`
                      : `${dino.weightTons.toFixed(1)} t`}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalBiteForce}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-mono tabular-nums font-medium text-stone-900">
                    ~{dino.biteForceNewtons.toLocaleString('en-US')} N
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalSpeed}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right font-mono tabular-nums font-medium text-stone-900">
                    {dino.maxSpeedKmh} km/h
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalRegion}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right text-stone-800">
                    {renderVal(dino.region.vi, dino.region.zhTW, dino.region.en)}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-3">
                  <dt className="sm:col-span-5 text-xs uppercase tracking-wider text-stone-500">
                    {labels.modalMeaning}
                  </dt>
                  <dd className="sm:col-span-7 sm:text-right italic text-stone-700">
                    {renderVal(dino.meaning.vi, dino.meaning.zhTW, dino.meaning.en)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-stone-300 pt-8">
            <div className="lg:col-span-8 space-y-5 max-w-prose">
              {(language === 'vi' || language === 'all') && (
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                    Khảo cứu Tiếng Việt
                  </h3>
                  <p className="text-base leading-relaxed text-stone-800 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#9A3412]">
                    {dino.essay.vi}
                  </p>
                </div>
              )}

              {(language === 'zhTW' || language === 'all') && (
                <div className={language === 'all' ? 'pt-4 border-t border-stone-200' : ''}>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                    繁體中文考證筆記
                  </h3>
                  <p className="text-base leading-loose text-stone-800">
                    {dino.essay.zhTW}
                  </p>
                </div>
              )}

              {(language === 'en' || language === 'all') && (
                <div className={language === 'all' ? 'pt-4 border-t border-stone-200' : ''}>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-stone-500 mb-2">
                    English Curatorial Note
                  </h3>
                  <p className="text-base leading-relaxed text-stone-800">
                    {dino.essay.en}
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-5 bg-[#F3EFE6] border border-stone-300/80 p-5">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A3412]">
                  {labels.modalStrategy}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-stone-800">
                  {renderVal(dino.feedingBehavior.vi, dino.feedingBehavior.zhTW, dino.feedingBehavior.en)}
                </p>
              </div>
              <div className="border-t border-stone-300/80 pt-4">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A3412]">
                  {labels.modalKeyTrait}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-stone-800">
                  {renderVal(dino.keyTrait.vi, dino.keyTrait.zhTW, dino.keyTrait.en)}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};
