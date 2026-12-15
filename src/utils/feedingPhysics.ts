import { FoodType, LanguageMode, PrehistoricCreature } from '../data/carnivores';

export interface ProjectileState {
  id: number;
  food: FoodType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  active: boolean;
}

export interface DietReaction {
  accepted: boolean;
  isFavorite: boolean;
  satietyDelta: number;
  message: string;
}

export const GRAVITY_PX_PER_SEC2 = 680;

export function createThrowVelocity(
  startX: number,
  startY: number,
  targetX: number,
  targetY: number
): { vx: number; vy: number } {
  const dx = targetX - startX;
  const dy = targetY - startY;
  // Aim along an energetic parabolic arc reaching target in ~0.72s
  const flightTime = 0.72;
  const vx = dx / flightTime;
  const vy = dy / flightTime - 0.5 * GRAVITY_PX_PER_SEC2 * flightTime;
  return { vx, vy };
}

export function stepProjectile(p: ProjectileState, dtSeconds: number): ProjectileState {
  if (!p.active) return p;
  const clampedDt = Math.min(dtSeconds, 0.05);
  return {
    ...p,
    x: p.x + p.vx * clampedDt,
    y: p.y + p.vy * clampedDt + 0.5 * GRAVITY_PX_PER_SEC2 * clampedDt * clampedDt,
    vy: p.vy + GRAVITY_PX_PER_SEC2 * clampedDt,
    rotation: p.rotation + 4.2 * clampedDt,
  };
}

export function isWithinMouthRadius(
  px: number,
  py: number,
  mouthX: number,
  mouthY: number,
  radius = 68
): boolean {
  const dx = px - mouthX;
  const dy = py - mouthY;
  return dx * dx + dy * dy <= radius * radius;
}

export function evaluateDietReaction(
  creature: PrehistoricCreature,
  food: FoodType,
  language: LanguageMode
): DietReaction {
  const accepted = creature.acceptedFoods.includes(food);
  const isFavorite = creature.favoriteFood === food;

  if (accepted) {
    const satietyDelta = isFavorite ? 25 : 18;
    if (food === 'meat') {
      return {
        accepted: true,
        isFavorite,
        satietyDelta,
        message:
          language === 'zhTW'
            ? `大口吞食！${creature.name.zhTW} 很滿意這塊鮮肉！`
            : language === 'en'
              ? `CHOMP! ${creature.name.en} devours the fresh meat!`
              : language === 'vi'
                ? `NGOẠM! ${creature.name.vi} đã đớp gọn miếng thịt!`
                : `NGOẠM · 大口咬下 · CHOMP! (${creature.biteForceNewtons.toLocaleString('en-US')} N)`,
      };
    }
    if (food === 'fish') {
      return {
        accepted: true,
        isFavorite,
        satietyDelta,
        message:
          language === 'zhTW'
            ? `精準捕獲！${creature.name.zhTW} 叼住了古魚！`
            : language === 'en'
              ? `SNAPPED! ${creature.name.en} caught the prehistoric fish!`
              : language === 'vi'
                ? `ĐỚP TRÚNG! ${creature.name.vi} bắt gọn con cá cổ đại!`
                : `ĐỚP TRÚNG · 精準捕魚 · FISH CAUGHT!`,
      };
    }
    return {
      accepted: true,
      isFavorite,
      satietyDelta,
      message:
        language === 'zhTW'
          ? `美味！${creature.name.zhTW} 開心地啃食蕨類植物！`
          : language === 'en'
            ? `MUNCH! ${creature.name.en} happily grazes on the ferns!`
            : language === 'vi'
              ? `NGON LÀNH! ${creature.name.vi} đang nhai lá dương xỉ!`
              : `NHAI LÁ · 啃食蕨葉 · GRAZING!`,
    };
  }

  // Incompatible food educational feedback
  if (creature.category === 'herbivore') {
    return {
      accepted: false,
      isFavorite: false,
      satietyDelta: 0,
      message:
        language === 'zhTW'
          ? `${creature.name.zhTW} 是草食恐龍，請投餵蕨類植物！`
          : language === 'en'
            ? `${creature.name.en} is strictly herbivorous—toss ferns instead!`
            : language === 'vi'
              ? `${creature.name.vi} chỉ ăn thực vật — hãy ném lá dương xỉ!`
              : `${creature.name.vi} chỉ ăn cỏ · 草食恐龍不吃肉 · Herbivore!`,
    };
  }

  return {
    accepted: false,
    isFavorite: false,
    satietyDelta: 0,
    message:
      language === 'zhTW'
        ? `${creature.name.zhTW} 不吃植物，請改投鮮肉或魚類！`
        : language === 'en'
          ? `${creature.name.en} ignores the plants—throw meat or fish!`
          : language === 'vi'
            ? `${creature.name.vi} không ăn lá — hãy ném thịt hoặc cá!`
            : `${creature.name.vi} không ăn cỏ · 不吃植物 · Throw meat or fish!`,
  };
}
