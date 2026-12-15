import React from 'react';
import {
  GeologicalEra,
  LanguageMode,
  PrehistoricCreature,
  UILabels,
} from '../data/carnivores';
import { formatTimeRange } from '../utils/dinosaurCatalog';

interface MesozoicTimelineSectionProps {
  items: PrehistoricCreature[];
  language: LanguageMode;
  labels: UILabels;
  onSelectDino: (dino: PrehistoricCreature) => void;
}

const EPOCH_ORDER: {
  era: GeologicalEra;
  index: string;
  span: string;
  titleVi: string;
  titleZh: string;
  titleEn: string;
  noteVi: string;
  noteZh: string;
  noteEn: string;
}[] = [
  {
    era: 'triassic',
    index: '01',
    span: '252 – 201 Ma',
    titleVi: 'Kỷ Tam Điệp',
    titleZh: '三疊紀',
    titleEn: 'Triassic Period',
    noteVi: 'Bình minh của các loài khủng long và bò sát cổ đại trên siêu lục địa Pangaea.',
    noteZh: '盤古大陸時期早期恐龍與海生爬行動物崛起，開啟中生代序幕。',
    noteEn: 'Dawn of the dinosaurs and early marine reptiles across supercontinent Pangaea.',
  },
  {
    era: 'jurassic',
    index: '02',
    span: '201 – 145 Ma',
    titleVi: 'Kỷ Jura',
    titleZh: '侏羅紀',
    titleEn: 'Jurassic Period',
    noteVi: 'Sự bùng nổ của Allosaurus săn mồi, Brachiosaurus cổ dài và Plesiosaurus dưới đại dương.',
    noteZh: '異特龍、巨型腕龍與海洋蛇頸龍興盛，陸地與海洋生態系高度繁榮。',
    noteEn: 'Rise of apex Allosaurus, towering Brachiosaurus, and ocean-gliding Plesiosaurus.',
  },
  {
    era: 'cretaceous',
    index: '03',
    span: '145 – 66 Ma',
    titleVi: 'Kỷ Phấn trắng',
    titleZh: '白堊紀',
    titleEn: 'Cretaceous Period',
    noteVi: 'Đỉnh cao tiến hóa: T. rex, Spinosaurus, Triceratops, Quetzalcoatlus khổng lồ và Mosasaurus.',
    noteZh: '中生代演化巔峰：霸王龍、棘龍、三角龍、風神翼龍與海洋霸主滄龍並存。',
    noteEn: 'Evolutionary climax uniting T. rex, Spinosaurus, Triceratops, Quetzalcoatlus, and Mosasaurus.',
  },
];

export const MesozoicTimelineSection: React.FC<MesozoicTimelineSectionProps> = ({
  items,
  language,
  labels,
  onSelectDino,
}) => {
  return (
    <section id="timeline" className="border-t border-stone-300 bg-[#F3EFE6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#9A3412]">
            04. STRATIGRAPHY · 地質地層年序
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 headline-balance">
            {labels.timelineSectionHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600">
            {labels.timelineSectionLead}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EPOCH_ORDER.map((epoch) => {
            const epochDinos = items
              .filter((d) => d.era === epoch.era)
              .sort((a, b) => b.maStart - a.maStart);

            return (
              <div
                key={epoch.era}
                className="border border-stone-300 bg-[#FBF9F5] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-stone-300 pb-3">
                    <span className="font-mono text-xs text-[#9A3412]">
                      {epoch.index} / {epoch.span}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-stone-900">
                    {language === 'zhTW'
                      ? epoch.titleZh
                      : language === 'en'
                        ? epoch.titleEn
                        : language === 'vi'
                          ? epoch.titleVi
                          : `${epoch.titleVi} · ${epoch.titleZh} · ${epoch.titleEn}`}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {language === 'zhTW'
                      ? epoch.noteZh
                      : language === 'en'
                        ? epoch.noteEn
                        : language === 'vi'
                          ? epoch.noteVi
                          : `${epoch.noteVi} ${epoch.noteEn}`}
                  </p>
                </div>

                {epochDinos.length === 0 ? (
                  <p className="mt-6 border-t border-stone-200 pt-4 text-xs text-stone-500 italic">
                    252–201 Ma · Early Mesozoic transition
                  </p>
                ) : (
                  <ul className="mt-6 divide-y divide-stone-200 border-t border-stone-300">
                    {epochDinos.map((dino) => (
                      <li key={dino.id}>
                        <button
                          type="button"
                          onClick={() => onSelectDino(dino)}
                          className="w-full py-3 text-left flex items-baseline justify-between gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                        >
                          <div className="min-w-0">
                            <span className="block font-medium text-sm text-stone-900 group-hover:text-[#9A3412] group-hover:underline underline-offset-4 truncate">
                              {language === 'zhTW'
                                ? dino.name.zhTW
                                : language === 'en'
                                  ? dino.name.en
                                  : language === 'vi'
                                    ? dino.name.vi
                                    : `${dino.name.vi} · ${dino.name.zhTW}`}
                            </span>
                            <span className="block font-serif italic text-xs text-stone-500">
                              {dino.scientificName}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-stone-500 tabular-nums shrink-0">
                            {formatTimeRange(dino.maStart, dino.maEnd)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
