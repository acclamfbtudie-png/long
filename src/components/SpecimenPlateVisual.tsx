import React, { useState } from 'react';
import { PrehistoricCreature } from '../data/carnivores';
import { CREATURE_IMAGES } from '../data/creatureImages';

interface SpecimenPlateVisualProps {
  dino: PrehistoricCreature;
  alt: string;
  aspectClass?: string;
}

export const DinosaurSilhouetteSvg: React.FC<{
  variant: PrehistoricCreature['silhouetteVariant'];
  className?: string;
}> = ({ variant, className = 'w-full h-full' }) => {
  switch (variant) {
    case 'spinosaur':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 122 C54 114, 88 106, 114 96 C122 58, 146 28, 178 28 C202 28, 214 54, 218 86 C230 82, 244 78, 256 72 C272 68, 290 68, 298 73 C298 78, 286 83, 270 84 C258 85, 246 90, 234 96 C225 106, 214 114, 198 118 L194 146 L205 152 L182 152 L182 122 C170 124, 156 124, 146 120 L140 148 L152 152 L128 152 L132 118 C98 122, 60 126, 18 126 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'ceratopsian':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 114 C58 106, 86 92, 116 84 C144 76, 176 76, 200 84 L216 58 C228 62, 236 74, 238 86 L282 70 L248 92 L286 96 L252 104 C256 112, 250 120, 238 122 L212 122 L206 148 L216 152 L192 152 L190 124 L152 124 L144 148 L154 152 L130 152 L134 120 C106 120, 68 122, 24 122 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'sauropod':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 126 C54 122, 92 112, 124 96 C152 84, 178 78, 200 76 C214 58, 226 36, 236 22 C244 18, 254 20, 258 26 C252 32, 244 34, 238 38 C232 58, 226 84, 214 106 L210 150 L222 154 L196 154 L194 114 L158 116 L154 150 L164 154 L140 154 L140 116 C104 122, 60 128, 14 130 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'pterosaur':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 68 C78 62, 128 74, 166 94 L218 82 L192 64 L224 76 L290 78 L226 94 C194 104, 174 114, 152 124 L118 144 L132 114 C94 102, 54 88, 24 68 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'mosasaur':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 72 L52 94 L28 118 C64 108, 96 102, 134 100 C172 98, 216 94, 252 86 L296 90 L254 104 C228 110, 198 114, 172 116 L156 138 L142 116 L112 114 L96 134 L88 112 C62 112, 42 114, 28 118 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'plesiosaur':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 108 C56 104, 86 98, 114 96 C140 94, 166 96, 188 100 C212 92, 232 76, 254 64 L278 62 L258 74 C238 88, 214 104, 186 112 L176 142 L158 114 L122 114 L104 140 L98 112 C72 112, 48 114, 26 112 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'raptor':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 94 C58 96, 98 98, 138 94 C164 88, 192 82, 214 80 C226 68, 242 60, 258 60 C274 60, 286 66, 288 74 C278 80, 262 82, 244 84 L226 100 L244 114 L236 120 L216 108 C202 114, 186 118, 170 116 L174 146 L186 150 L180 138 L166 152 L156 152 L156 116 L138 116 L132 146 L144 152 L120 152 L126 110 C90 108, 52 104, 14 100 Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'tyrannosaur':
    case 'allosaur':
    default:
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 106 C64 102, 108 92, 146 80 C174 72, 202 68, 224 72 C234 60, 250 54, 270 56 C284 58, 294 66, 288 76 C274 82, 254 84, 238 90 L224 106 L234 114 L224 118 L212 110 C196 118, 178 120, 164 118 L168 148 L182 154 L152 154 L148 120 L132 120 L126 148 L140 154 L112 154 L118 112 C84 114, 48 116, 16 114 Z"
            fill="currentColor"
          />
        </svg>
      );
  }
};

export const SpecimenPlateVisual: React.FC<SpecimenPlateVisualProps> = ({
  dino,
  alt,
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = CREATURE_IMAGES[dino.id] || dino.imageUrl;

  if (resolvedSrc && !imgFailed) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EFECE4] ${aspectClass}`}>
        <img
          src={resolvedSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#EFECE4] border-b border-stone-300/70 flex flex-col justify-between p-5 ${aspectClass}`}
    >
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-stone-600 tabular-nums">
        <span>{dino.accessionNumber}</span>
        <span>{dino.lengthMeters.toFixed(1)} M · {dino.maStart}–{dino.maEnd} MA</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-2 text-stone-800">
        <DinosaurSilhouetteSvg
          variant={dino.silhouetteVariant}
          className="h-32 w-full max-w-[260px]"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-stone-400/50 pt-2 text-[11px] font-serif italic text-stone-700">
        <span className="truncate">{dino.scientificName}</span>
        <span className="font-mono not-italic text-stone-500 tabular-nums">
          {dino.lengthMeters.toFixed(1)} m
        </span>
      </div>
    </div>
  );
};
