import React, { useEffect, useRef, useState } from 'react';
import { Drumstick, Fish, Leaf, RotateCcw } from 'lucide-react';
import {
  CREATURES,
  FoodType,
  LanguageMode,
  PrehistoricCreature,
  UILabels,
} from '../data/carnivores';
import { CREATURE_IMAGES } from '../data/creatureImages';
import {
  createThrowVelocity,
  evaluateDietReaction,
  GRAVITY_PX_PER_SEC2,
  isWithinMouthRadius,
  ProjectileState,
  stepProjectile,
} from '../utils/feedingPhysics';

interface FeedingSanctuaryProps {
  selectedCreature: PrehistoricCreature;
  language: LanguageMode;
  labels: UILabels;
  onSelectCreature: (creature: PrehistoricCreature) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const FeedingSanctuary: React.FC<FeedingSanctuaryProps> = ({
  selectedCreature,
  language,
  labels,
  onSelectCreature,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedFood, setSelectedFood] = useState<FoodType>(selectedCreature.favoriteFood);
  const [satietyMap, setSatietyMap] = useState<Record<string, number>>({});
  const [mealsFed, setMealsFed] = useState(0);
  const [reactionMessage, setReactionMessage] = useState<string>('');
  const [reactionAccepted, setReactionAccepted] = useState<boolean | null>(null);

  const stateRef = useRef({
    creature: selectedCreature,
    language,
    food: selectedFood,
    projectiles: [] as ProjectileState[],
    particles: [] as Particle[],
    nextId: 1,
    chompTimer: 0,
    rejectTimer: 0,
    aimStart: null as { x: number; y: number } | null,
    aimCurrent: null as { x: number; y: number } | null,
    time: 0,
  });

  // Sync food suggestion when switching creature
  useEffect(() => {
    setSelectedFood(selectedCreature.favoriteFood);
    setReactionMessage('');
    setReactionAccepted(null);
    stateRef.current.creature = selectedCreature;
    stateRef.current.food = selectedCreature.favoriteFood;
    stateRef.current.projectiles = [];
    stateRef.current.chompTimer = 0;
    stateRef.current.rejectTimer = 0;
  }, [selectedCreature]);

  useEffect(() => {
    stateRef.current.language = language;
  }, [language]);

  useEffect(() => {
    stateRef.current.food = selectedFood;
  }, [selectedFood]);

  const currentSatiety = satietyMap[selectedCreature.id] ?? 20;

  const launchFoodAt = (targetX: number, targetY: number, startX = 95, startY = 275) => {
    const { vx, vy } = createThrowVelocity(startX, startY, targetX, targetY);
    const id = stateRef.current.nextId++;
    stateRef.current.projectiles.push({
      id,
      food: stateRef.current.food,
      x: startX,
      y: startY,
      vx,
      vy,
      rotation: 0,
      active: true,
    });
  };

  const getMouthPosition = (creature: PrehistoricCreature, width: number, height: number, t: number) => {
    const bob = Math.sin(t * 2.2) * 5;
    if (creature.category === 'flying') {
      return { x: width * 0.72, y: height * 0.36 + bob * 1.6 };
    }
    if (creature.category === 'aquatic') {
      return { x: width * 0.74, y: height * 0.48 + bob * 1.4 };
    }
    if (creature.silhouetteVariant === 'sauropod') {
      return { x: width * 0.76, y: height * 0.25 + bob };
    }
    return { x: width * 0.73, y: height * 0.45 + bob };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTs = performance.now();

    const drawBackdrop = (c: CanvasRenderingContext2D, w: number, h: number, cat: PrehistoricCreature['category']) => {
      if (cat === 'aquatic') {
        const grad = c.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1f4d4b');
        grad.addColorStop(0.6, '#143638');
        grad.addColorStop(1, '#0e2426');
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);

        // Sunbeams underwater
        c.save();
        c.fillStyle = 'rgba(235, 244, 232, 0.07)';
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          c.moveTo(120 + i * 180, 0);
          c.lineTo(180 + i * 180, 0);
          c.lineTo(270 + i * 180, h);
          c.lineTo(140 + i * 180, h);
          c.closePath();
          c.fill();
        }
        // Sandy seabed
        c.fillStyle = '#273832';
        c.fillRect(0, h - 42, w, 42);
        c.restore();
      } else if (cat === 'flying') {
        const grad = c.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#e8dcc7');
        grad.addColorStop(0.68, '#d4c3a3');
        grad.addColorStop(1, '#39555b');
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);

        // Coastal cliffs
        c.fillStyle = '#8b7355';
        c.beginPath();
        c.moveTo(w - 170, h - 65);
        c.lineTo(w - 130, 80);
        c.lineTo(w, 60);
        c.lineTo(w, h - 65);
        c.closePath();
        c.fill();
      } else {
        // Land meadow
        const grad = c.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#efe7d6');
        grad.addColorStop(0.72, '#dfd3ba');
        grad.addColorStop(1, '#7a684f');
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);

        // Distant hills
        c.fillStyle = '#c5b89e';
        c.beginPath();
        c.moveTo(0, h - 75);
        c.quadraticCurveTo(w * 0.25, h - 135, w * 0.55, h - 85);
        c.quadraticCurveTo(w * 0.8, h - 55, w, h - 105);
        c.lineTo(w, h - 75);
        c.closePath();
        c.fill();

        // Ground layer
        c.fillStyle = '#6c5a43';
        c.fillRect(0, h - 75, w, 75);
      }
    };

    const drawFoodIcon = (c: CanvasRenderingContext2D, food: FoodType, x: number, y: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);

      if (food === 'meat') {
        // Bone sticking out
        c.fillStyle = '#f5efe6';
        c.strokeStyle = '#44403c';
        c.lineWidth = 1.5;
        c.fillRect(-18, -3, 36, 6);
        c.strokeRect(-18, -3, 36, 6);
        // Prime haunch
        c.fillStyle = '#9a3412';
        c.beginPath();
        c.ellipse(2, 0, 14, 10, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.fillStyle = '#fb923c';
        c.beginPath();
        c.ellipse(-2, -2, 5, 3, -0.3, 0, Math.PI * 2);
        c.fill();
      } else if (food === 'fish') {
        c.fillStyle = '#64748b';
        c.strokeStyle = '#1e293b';
        c.lineWidth = 1.5;
        c.beginPath();
        c.ellipse(0, 0, 15, 7, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        // Tail fin
        c.beginPath();
        c.moveTo(-13, 0);
        c.lineTo(-22, -7);
        c.lineTo(-22, 7);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = '#f8fafc';
        c.beginPath();
        c.arc(8, -2, 2, 0, Math.PI * 2);
        c.fill();
      } else {
        // Fern frond
        c.fillStyle = '#3f6212';
        c.strokeStyle = '#1a2e05';
        c.lineWidth = 1.5;
        c.beginPath();
        c.ellipse(0, 0, 16, 7, -0.2, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.beginPath();
        c.moveTo(-14, 2);
        c.lineTo(14, -2);
        c.stroke();
      }

      c.restore();
    };

    const drawCreature = (
      c: CanvasRenderingContext2D,
      creature: PrehistoricCreature,
      w: number,
      h: number,
      t: number,
      jawOpenAmount: number,
      rejectShake: number
    ) => {
      const bob = Math.sin(t * 2.2) * 5;
      const shakeX = rejectShake > 0 ? Math.sin(rejectShake * 38) * 9 : 0;
      const cx = w * 0.64 + shakeX;
      const cy =
        creature.category === 'flying'
          ? h * 0.42 + bob * 1.6
          : creature.category === 'aquatic'
            ? h * 0.52 + bob * 1.4
            : h * 0.58 + bob;

      c.save();
      c.translate(cx, cy);

      // Facing LEFT toward the thrown food on the left!
      const isAquatic = creature.category === 'aquatic';
      const isFlying = creature.category === 'flying';

      const bodyColor =
        creature.category === 'carnivore'
          ? '#4b4237'
          : creature.category === 'herbivore'
            ? '#525e43'
            : creature.category === 'flying'
              ? '#7c5c3e'
              : '#315254';

      const accentColor =
        creature.category === 'carnivore'
          ? '#9a3412'
          : creature.category === 'herbivore'
            ? '#787148'
            : creature.category === 'flying'
              ? '#b45309'
              : '#4d7c7a';

      c.fillStyle = bodyColor;
      c.strokeStyle = '#1c1917';
      c.lineWidth = 2;

      if (isFlying) {
        const wingFlap = Math.sin(t * 4.5) * 26;
        // Far wing
        c.fillStyle = accentColor;
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(38, -56 + wingFlap, 85, -38 + wingFlap * 1.2);
        c.lineTo(24, 10);
        c.closePath();
        c.fill();
        c.stroke();

        // Body & crest
        c.fillStyle = bodyColor;
        c.beginPath();
        c.ellipse(10, 4, 34, 14, 0.1, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // Neck + head facing left
        c.beginPath();
        c.moveTo(-18, -2);
        c.lineTo(-56, -24);
        c.lineTo(-10, -28); // crest
        c.lineTo(-14, -14);
        c.closePath();
        c.fill();
        c.stroke();

        // Upper & lower beak
        c.save();
        c.translate(-52, -20);
        c.beginPath();
        c.moveTo(0, -6);
        c.lineTo(-42, -2);
        c.lineTo(0, 2);
        c.closePath();
        c.fill();
        c.stroke();

        c.rotate(-jawOpenAmount * 0.45);
        c.beginPath();
        c.moveTo(0, 2);
        c.lineTo(-36, 7);
        c.lineTo(0, 9);
        c.closePath();
        c.fill();
        c.stroke();
        c.restore();

        // Near wing
        c.fillStyle = accentColor;
        c.beginPath();
        c.moveTo(-4, 6);
        c.quadraticCurveTo(22, 42 - wingFlap, 78, 34 - wingFlap);
        c.lineTo(26, 8);
        c.closePath();
        c.fill();
        c.stroke();
      } else if (isAquatic) {
        const tailWave = Math.sin(t * 3.4) * 12;
        // Tail
        c.beginPath();
        c.moveTo(45, 0);
        c.quadraticCurveTo(95, tailWave, 128, -18 + tailWave);
        c.lineTo(116, 18 + tailWave);
        c.closePath();
        c.fill();
        c.stroke();

        // Torso
        c.beginPath();
        c.ellipse(0, 0, 62, 24, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // Flippers
        const flip = Math.sin(t * 3.4) * 8;
        c.fillStyle = accentColor;
        c.beginPath();
        c.ellipse(-18, 22 + flip * 0.4, 12, 24, 0.4, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // Neck (longer for plesiosaurus)
        const neckLen = creature.silhouetteVariant === 'plesiosaur' ? 70 : 18;
        c.fillStyle = bodyColor;
        c.beginPath();
        c.moveTo(-50, -8);
        c.quadraticCurveTo(-50 - neckLen * 0.5, -24, -56 - neckLen, -14);
        c.lineTo(-56 - neckLen, 4);
        c.quadraticCurveTo(-50 - neckLen * 0.5, 8, -46, 10);
        c.closePath();
        c.fill();
        c.stroke();

        // Jaws facing left
        c.save();
        c.translate(-56 - neckLen, -5);
        c.beginPath();
        c.moveTo(0, -10);
        c.lineTo(-34, -3);
        c.lineTo(0, 2);
        c.closePath();
        c.fill();
        c.stroke();

        c.rotate(-jawOpenAmount * 0.5);
        c.beginPath();
        c.moveTo(0, 2);
        c.lineTo(-30, 7);
        c.lineTo(0, 11);
        c.closePath();
        c.fill();
        c.stroke();
        c.restore();
      } else {
        // Terrestrial Dino (Carnivore or Herbivore)
        const isSauropod = creature.silhouetteVariant === 'sauropod';
        const isCeratops = creature.silhouetteVariant === 'ceratopsian';

        // Tail
        c.beginPath();
        c.moveTo(35, -6);
        c.quadraticCurveTo(95, -14 + Math.sin(t * 2) * 6, 138, -2);
        c.quadraticCurveTo(92, 16, 35, 16);
        c.closePath();
        c.fill();
        c.stroke();

        // Legs
        c.fillRect(-26, 20, 16, 46);
        c.strokeRect(-26, 20, 16, 46);
        c.fillRect(14, 20, 16, 46);
        c.strokeRect(14, 20, 16, 46);

        // Sail for Spinosaurus
        if (creature.silhouetteVariant === 'spinosaur') {
          c.fillStyle = accentColor;
          c.beginPath();
          c.moveTo(-26, -16);
          c.bezierCurveTo(-18, -76, 42, -76, 48, -12);
          c.closePath();
          c.fill();
          c.stroke();
        }

        // Torso
        c.fillStyle = bodyColor;
        c.beginPath();
        c.ellipse(0, 2, 54, 30, 0, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // Neck & Head position
        const headX = isSauropod ? -82 : -68;
        const headY = isSauropod ? -84 : -26;

        c.beginPath();
        c.moveTo(-36, -10);
        c.lineTo(headX + 14, headY);
        c.lineTo(headX + 14, headY + 22);
        c.lineTo(-32, 16);
        c.closePath();
        c.fill();
        c.stroke();

        c.save();
        c.translate(headX + 12, headY + 10);

        if (isCeratops) {
          // Triceratops frill & horns
          c.fillStyle = accentColor;
          c.beginPath();
          c.ellipse(10, -8, 16, 26, 0.3, 0, Math.PI * 2);
          c.fill();
          c.stroke();

          c.fillStyle = '#f5efe6';
          c.beginPath();
          c.moveTo(-4, -14);
          c.lineTo(-36, -24);
          c.lineTo(-6, -6);
          c.closePath();
          c.fill();
          c.stroke();
        }

        // Upper jaw
        c.fillStyle = bodyColor;
        c.beginPath();
        c.moveTo(4, -14);
        c.lineTo(-38, -8);
        c.lineTo(-36, 3);
        c.lineTo(4, 3);
        c.closePath();
        c.fill();
        c.stroke();

        // Teeth for carnivores
        if (creature.category === 'carnivore') {
          c.fillStyle = '#fafaf9';
          for (let tx = -32; tx < -4; tx += 7) {
            c.beginPath();
            c.moveTo(tx, 3);
            c.lineTo(tx + 3, 9);
            c.lineTo(tx + 6, 3);
            c.closePath();
            c.fill();
          }
        }

        // Lower jaw hinged open
        c.save();
        c.rotate(-jawOpenAmount * 0.55);
        c.fillStyle = bodyColor;
        c.beginPath();
        c.moveTo(4, 3);
        c.lineTo(-32, 4);
        c.lineTo(-30, 12);
        c.lineTo(4, 12);
        c.closePath();
        c.fill();
        c.stroke();
        c.restore();

        // Eye
        c.fillStyle = '#fef3c7';
        c.beginPath();
        c.arc(-8, -7, 4, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#1c1917';
        c.beginPath();
        c.arc(-9, -7, 2, 0, Math.PI * 2);
        c.fill();

        c.restore();
      }

      c.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const st = stateRef.current;
      st.time += dt;
      if (st.chompTimer > 0) st.chompTimer = Math.max(0, st.chompTimer - dt);
      if (st.rejectTimer > 0) st.rejectTimer = Math.max(0, st.rejectTimer - dt);

      const w = canvas.width;
      const h = canvas.height;
      const mouth = getMouthPosition(st.creature, w, h, st.time);

      // Update projectiles and check catches
      let approaching = false;
      const nextProjectiles: ProjectileState[] = [];
      for (const proj of st.projectiles) {
        const updated = stepProjectile(proj, dt);
        const dist = Math.hypot(updated.x - mouth.x, updated.y - mouth.y);
        if (dist < 170) approaching = true;

        if (isWithinMouthRadius(updated.x, updated.y, mouth.x, mouth.y, 72)) {
          const reaction = evaluateDietReaction(st.creature, updated.food, st.language);
          setReactionMessage(reaction.message);
          setReactionAccepted(reaction.accepted);

          if (reaction.accepted) {
            st.chompTimer = 0.55;
            setMealsFed((m) => m + 1);
            setSatietyMap((prev) => ({
              ...prev,
              [st.creature.id]: Math.min(100, (prev[st.creature.id] ?? 20) + reaction.satietyDelta),
            }));
            for (let i = 0; i < 14; i++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 60 + Math.random() * 140;
              st.particles.push({
                x: mouth.x,
                y: mouth.y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 40,
                life: 0.65,
                color: updated.food === 'fern' ? '#4d7c0f' : '#9a3412',
              });
            }
          } else {
            st.rejectTimer = 0.65;
          }
          continue; // Consumed
        }

        if (updated.y <= h + 40 && updated.x <= w + 40 && updated.x >= -40) {
          nextProjectiles.push(updated);
        }
      }
      st.projectiles = nextProjectiles;

      // Update particles
      st.particles = st.particles
        .map((pt) => ({
          ...pt,
          x: pt.x + pt.vx * dt,
          y: pt.y + pt.vy * dt,
          vy: pt.vy + 320 * dt,
          life: pt.life - dt,
        }))
        .filter((pt) => pt.life > 0);

      // Render frame
      ctx.clearRect(0, 0, w, h);
      drawBackdrop(ctx, w, h, st.creature.category);

      const jawOpen = st.chompTimer > 0 ? Math.sin(st.chompTimer * 24) * 0.4 + 0.3 : approaching ? 0.85 : 0.08;
      drawCreature(ctx, st.creature, w, h, st.time, jawOpen, st.rejectTimer);

      // Draw aim arc if dragging
      if (st.aimStart && st.aimCurrent) {
        const { vx, vy } = createThrowVelocity(95, 275, st.aimCurrent.x, st.aimCurrent.y);
        ctx.save();
        ctx.fillStyle = 'rgba(154, 52, 18, 0.7)';
        for (let step = 0.08; step <= 0.72; step += 0.08) {
          const ax = 95 + vx * step;
          const ay = 275 + vy * step + 0.5 * GRAVITY_PX_PER_SEC2 * step * step;
          ctx.beginPath();
          ctx.arc(ax, ay, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw launcher mark on left
      ctx.save();
      ctx.strokeStyle = 'rgba(28, 25, 23, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(95, 275, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const proj of st.projectiles) {
        drawFoodIcon(ctx, proj.food, proj.x, proj.y, proj.rotation);
      }

      for (const pt of st.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / 0.65);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 450, y: 160 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = getCanvasCoords(e);
    stateRef.current.aimStart = pos;
    stateRef.current.aimCurrent = pos;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!stateRef.current.aimStart) return;
    stateRef.current.aimCurrent = getCanvasCoords(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = getCanvasCoords(e);
    stateRef.current.aimStart = null;
    stateRef.current.aimCurrent = null;
    launchFoodAt(pos.x, pos.y);
  };

  const handleQuickThrow = () => {
    const w = canvasRef.current?.width ?? 720;
    const h = canvasRef.current?.height ?? 380;
    const mouth = getMouthPosition(selectedCreature, w, h, stateRef.current.time);
    launchFoodAt(mouth.x, mouth.y);
  };

  const creatureDisplayName =
    language === 'zhTW'
      ? selectedCreature.name.zhTW
      : language === 'en'
        ? selectedCreature.name.en
        : language === 'vi'
          ? selectedCreature.name.vi
          : `${selectedCreature.name.vi} · ${selectedCreature.name.zhTW} · ${selectedCreature.name.en}`;

  const portraitUrl = CREATURE_IMAGES[selectedCreature.id] || selectedCreature.imageUrl;

  return (
    <section
      id="feeding-arena"
      className="border-t border-stone-300 bg-[#F3EFE6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#9A3412]">
              02. INTERACTIVE FEEDING SANCTUARY · 恐龍投擲餵食區
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 headline-balance">
              {labels.feedingHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600">
              {labels.feedingLead}
            </p>
          </div>

          {/* Satiety & Meals Fed HUD */}
          <div className="flex items-center gap-6 border border-stone-300 bg-[#FBF9F5] px-5 py-3.5 shrink-0">
            <div>
              <span className="block text-[11px] font-mono uppercase tracking-wider text-stone-500">
                {labels.feedingSatietyLabel}
              </span>
              <div className="mt-1 flex items-center gap-2.5">
                <div className="h-2.5 w-28 bg-stone-200">
                  <div
                    className="h-full bg-[#9A3412] transition-all duration-300"
                    style={{ width: `${currentSatiety}%` }}
                  />
                </div>
                <span
                  className="font-mono text-sm font-semibold text-stone-900 tabular-nums"
                  data-testid="feeding-satiety"
                >
                  {currentSatiety}%
                </span>
              </div>
            </div>

            <div className="border-l border-stone-200 pl-5">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-stone-500">
                {labels.feedingMealsLabel}
              </span>
              <span
                className="mt-0.5 block font-mono text-lg font-semibold text-stone-900 tabular-nums"
                data-testid="feeding-meals-count"
              >
                {mealsFed}
              </span>
            </div>
          </div>
        </div>

        {/* Main Interactive Arena Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls Column */}
          <div className="lg:col-span-4 border border-stone-300 bg-[#FBF9F5] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              {/* Active Creature Preview */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-stone-200">
                <img
                  src={portraitUrl}
                  alt={selectedCreature.scientificName}
                  referrerPolicy="no-referrer"
                  className="h-16 w-20 object-cover border border-stone-300 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-serif text-lg font-semibold text-stone-900 truncate">
                    {creatureDisplayName}
                  </p>
                  <p className="font-serif italic text-xs text-stone-500 truncate">
                    {selectedCreature.scientificName}
                  </p>
                </div>
              </div>

              {/* Creature Selector */}
              <div>
                <label
                  htmlFor="feeding-creature-select"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2"
                >
                  {labels.feedingSelectCreature}
                </label>
                <select
                  id="feeding-creature-select"
                  value={selectedCreature.id}
                  onChange={(e) => {
                    const found = CREATURES.find((c) => c.id === e.target.value);
                    if (found) onSelectCreature(found);
                  }}
                  className="min-h-[44px] w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm font-medium text-stone-900 focus:border-stone-900 focus:outline-none cursor-pointer"
                >
                  {CREATURES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {language === 'zhTW'
                        ? c.name.zhTW
                        : language === 'en'
                          ? c.name.en
                          : language === 'vi'
                            ? c.name.vi
                            : `${c.name.vi} / ${c.name.zhTW} / ${c.name.en}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Food Type Selector */}
              <div>
                <span className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
                  {labels.feedingFoodLabel}
                </span>
                <div className="grid grid-cols-1 gap-2" role="group" aria-label={labels.feedingFoodLabel}>
                  {(
                    [
                      { key: 'meat', label: labels.foodMeat, Icon: Drumstick },
                      { key: 'fish', label: labels.foodFish, Icon: Fish },
                      { key: 'fern', label: labels.foodFern, Icon: Leaf },
                    ] as const
                  ).map(({ key, label, Icon }) => {
                    const active = selectedFood === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedFood(key)}
                        aria-pressed={active}
                        className={`flex min-h-[44px] items-center gap-2.5 border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#9A3412] bg-[#9A3412] text-[#FBF9F5]'
                            : 'border-stone-300 bg-[#F3EFE6]/60 text-stone-800 hover:border-stone-700'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleQuickThrow}
                data-testid="throw-food-btn"
                className="min-h-[46px] w-full bg-stone-900 px-4 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#9A3412] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                {labels.feedingThrowBtn}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSatietyMap((prev) => ({ ...prev, [selectedCreature.id]: 20 }));
                  setReactionMessage('');
                  setReactionAccepted(null);
                }}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 border border-stone-300 px-3 py-2 text-xs text-stone-600 hover:border-stone-800 hover:text-stone-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Canvas Sanctuary */}
          <div className="lg:col-span-8 flex flex-col border border-stone-300 bg-[#FBF9F5]">
            <div className="relative flex-1 bg-[#EFECE4] flex">
              <canvas
                ref={canvasRef}
                width={720}
                height={380}
                data-testid="feeding-canvas"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="h-full w-full min-h-[280px] touch-none cursor-crosshair block"
              />

              {reactionMessage && (
                <div
                  role="status"
                  data-testid="feeding-reaction"
                  className={`absolute left-4 top-4 max-w-md border px-4 py-2.5 text-xs sm:text-sm font-medium shadow-sm ${
                    reactionAccepted
                      ? 'border-stone-800 bg-[#FBF9F5]/95 text-stone-900'
                      : 'border-[#9A3412] bg-[#FBF9F5]/95 text-[#9A3412]'
                  }`}
                >
                  {reactionMessage}
                </div>
              )}
            </div>

            <div className="border-t border-stone-300 bg-[#FBF9F5] px-4 py-3 text-xs text-stone-600 flex flex-wrap items-center justify-between gap-2">
              <span>{labels.feedingHint}</span>
              <span className="font-mono text-stone-500">
                {selectedCreature.feedingBehavior[language === 'all' ? 'vi' : language]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
