import React from 'react';
import { X } from 'lucide-react';
import { LanguageMode, PrehistoricCreature, UILabels } from '../data/carnivores';
import { computeLengthRatioPercent } from '../utils/dinosaurCatalog';
import { DinosaurSilhouetteSvg } from './SpecimenPlateVisual';

interface ScaleComparisonSectionProps {
  selectedDinos: PrehistoricCreature[];
  language: LanguageMode;
  labels: UILabels;
  onRemove: (id: string) => void;
  onSelectDino: (dino: PrehistoricCreature) => void;
}

export const ScaleComparisonSection: React.FC<ScaleComparisonSectionProps> = ({
  selectedDinos,
  language,
  labels,
  onRemove,
  onSelectDino,
}) => {
  const maxRefMeters = 22;
  const humanRatio = computeLengthRatioPercent(1.75, maxRefMeters);

  return (
    <section
      id="scale-comparison"
      className="border-t border-stone-300 bg-[#FBF9F5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#9A3412]">
            03. ANTHROPOMETRIC SCALE · 體型比例實測
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 headline-balance">
            {labels.scaleSectionHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600">
            {labels.scaleSectionLead}
          </p>
        </div>

        <div className="mt-10 border border-stone-300 bg-[#F3EFE6]/50 p-6 sm:p-8 space-y-6">
          <div className="pb-5 border-b border-stone-200">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-stone-900">{labels.humanRefLabel}</span>
              <span className="font-mono text-xs text-stone-600 tabular-nums">
                1.75 m · ~70 kg
              </span>
            </div>
            <div className="h-3 w-full bg-stone-200">
              <div
                className="h-full bg-stone-700 transition-all duration-300"
                style={{ width: `${humanRatio}%` }}
              />
            </div>
          </div>

          {selectedDinos.length === 0 ? (
            <p className="py-4 text-sm text-stone-600">
              {language === 'zhTW'
                ? '尚未選取對比物種，請在上方圖鑑卡片點擊「加入對比」。'
                : language === 'en'
                  ? 'No creatures selected. Click "Compare" on any specimen card above.'
                  : language === 'vi'
                    ? 'Chưa có mẫu vật nào được chọn. Hãy nhấn nút "So sánh" trên các thẻ phía trên.'
                    : 'Chưa có mẫu vật nào được chọn · 請於上方圖鑑點擊「對比」· Select specimens above to compare.'}
            </p>
          ) : (
            <div className="space-y-6">
              {selectedDinos.map((dino) => {
                const ratio = computeLengthRatioPercent(dino.lengthMeters, maxRefMeters);
                const title =
                  language === 'zhTW'
                    ? dino.name.zhTW
                    : language === 'en'
                      ? dino.name.en
                      : language === 'vi'
                        ? dino.name.vi
                        : `${dino.name.vi} · ${dino.name.zhTW} · ${dino.name.en}`;

                return (
                  <div
                    key={dino.id}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                    data-testid={`scale-row-${dino.id}`}
                  >
                    <div className="md:col-span-4 flex items-center gap-3">
                      <div className="w-16 h-10 shrink-0 text-stone-800 bg-[#EFECE4] border border-stone-200 p-1 flex items-center justify-center">
                        <DinosaurSilhouetteSvg variant={dino.silhouetteVariant} className="w-full h-full" />
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectDino(dino)}
                          className="text-left font-serif text-base font-semibold text-stone-900 hover:text-[#9A3412] hover:underline underline-offset-4 truncate block max-w-full cursor-pointer"
                        >
                          {title}
                        </button>
                        <p className="font-serif italic text-xs text-stone-500 truncate">
                          {dino.scientificName}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-6">
                      <div className="flex items-center justify-between text-xs font-mono text-stone-600 mb-1.5 tabular-nums">
                        <span>{dino.lengthMeters.toFixed(1)} m</span>
                        <span>
                          {dino.weightTons < 0.1
                            ? `${Math.round(dino.weightTons * 1000)} kg`
                            : `${dino.weightTons.toFixed(1)} t`}{' '}
                          · {dino.biteForceNewtons.toLocaleString('en-US')} N
                        </span>
                      </div>
                      <div className="h-3.5 w-full bg-stone-200">
                        <div
                          className="h-full bg-[#9A3412] transition-all duration-300"
                          style={{ width: `${ratio}%` }}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onRemove(dino.id)}
                        aria-label={`Remove ${dino.scientificName} from scale comparison`}
                        className="inline-flex min-h-[40px] items-center gap-1 border border-stone-300 bg-[#FBF9F5] px-3 py-1.5 text-xs text-stone-600 hover:border-stone-800 hover:text-stone-950 transition-colors cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {language === 'zhTW'
                            ? '移除'
                            : language === 'en'
                              ? 'Remove'
                              : language === 'vi'
                                ? 'Bỏ'
                                : 'Bỏ · 移除'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="pt-4 border-t border-stone-200 flex justify-between text-[11px] font-mono text-stone-500 tabular-nums">
            <span>0 m</span>
            <span>5 m</span>
            <span>10 m</span>
            <span>15 m</span>
            <span>22 m</span>
          </div>
        </div>
      </div>
    </section>
  );
};
