import test from 'node:test';
import assert from 'node:assert/strict';
import { CREATURES } from '../data/carnivores';
import {
  computeLengthRatioPercent,
  filterAndSortCarnivores,
  formatTimeRange,
  normalizeSearchText,
} from './dinosaurCatalog';
import {
  createThrowVelocity,
  evaluateDietReaction,
  isWithinMouthRadius,
  ProjectileState,
  stepProjectile,
} from './feedingPhysics';

test('normalizeSearchText folds Vietnamese diacritics while keeping Traditional Chinese', () => {
  assert.equal(normalizeSearchText('Khủng long Bạo chúa'), 'khung long bao chua');
  assert.equal(normalizeSearchText('Đôi bạn'), 'doi ban');
  assert.equal(normalizeSearchText('霸王龍'), '霸王龍');
});

test('filterAndSortCarnivores filters by all 4 ecological categories', () => {
  const carnivores = filterAndSortCarnivores(CREATURES, {
    category: 'carnivore',
    era: 'all',
    query: '',
    sortBy: 'length-desc',
  });
  const herbivores = filterAndSortCarnivores(CREATURES, {
    category: 'herbivore',
    era: 'all',
    query: '',
    sortBy: 'length-desc',
  });
  const flying = filterAndSortCarnivores(CREATURES, {
    category: 'flying',
    era: 'all',
    query: '',
    sortBy: 'length-desc',
  });
  const aquatic = filterAndSortCarnivores(CREATURES, {
    category: 'aquatic',
    era: 'all',
    query: '',
    sortBy: 'length-desc',
  });

  assert.equal(carnivores.length, 5);
  assert.equal(herbivores.length, 2);
  assert.equal(flying.length, 2);
  assert.equal(aquatic.length, 2);
  assert.equal(carnivores.length + herbivores.length + flying.length + aquatic.length, CREATURES.length);
});

test('filterAndSortCarnivores searches across Vietnamese, Traditional Chinese, English, and Latin names', () => {
  const byZh = filterAndSortCarnivores(CREATURES, {
    category: 'all',
    era: 'all',
    query: '滄龍',
    sortBy: 'length-desc',
  });
  assert.equal(byZh.length, 1);
  assert.equal(byZh[0].id, 'mosasaurus-hoffmannii');

  const byEn = filterAndSortCarnivores(CREATURES, {
    category: 'all',
    era: 'all',
    query: 'Three-horned',
    sortBy: 'length-desc',
  });
  assert.equal(byEn.length, 1);
  assert.equal(byEn[0].id, 'triceratops-horridus');

  const byViNoAccent = filterAndSortCarnivores(CREATURES, {
    category: 'all',
    era: 'all',
    query: 'bao chua',
    sortBy: 'length-desc',
  });
  assert.equal(byViNoAccent.length, 1);
  assert.equal(byViNoAccent[0].scientificName, 'Tyrannosaurus rex');
});

test('Every creature has a valid bundled image asset URL', () => {
  for (const creature of CREATURES) {
    assert.ok(creature.imageUrl && creature.imageUrl.length > 0, `Missing imageUrl for ${creature.id}`);
  }
});

test('feedingPhysics steps projectile trajectory and detects mouth catch', () => {
  const { vx, vy } = createThrowVelocity(100, 300, 500, 200);
  let proj: ProjectileState = { id: 1, food: 'meat', x: 100, y: 300, vx, vy, rotation: 0, active: true };
  // Step 0.72 seconds in 24ms increments
  for (let i = 0; i < 30; i++) {
    proj = stepProjectile(proj, 0.024);
  }
  assert.equal(isWithinMouthRadius(proj.x, proj.y, 500, 200, 40), true);
});

test('evaluateDietReaction rewards matching diets and rejects mismatched food', () => {
  const trex = CREATURES.find((c) => c.id === 'tyrannosaurus-rex')!;
  const trike = CREATURES.find((c) => c.id === 'triceratops-horridus')!;

  const trexMeat = evaluateDietReaction(trex, 'meat', 'en');
  assert.equal(trexMeat.accepted, true);
  assert.equal(trexMeat.isFavorite, true);
  assert.ok(trexMeat.satietyDelta > 0);

  const trexFern = evaluateDietReaction(trex, 'fern', 'vi');
  assert.equal(trexFern.accepted, false);
  assert.equal(trexFern.satietyDelta, 0);

  const trikeMeat = evaluateDietReaction(trike, 'meat', 'zhTW');
  assert.equal(trikeMeat.accepted, false);

  const trikeFern = evaluateDietReaction(trike, 'fern', 'en');
  assert.equal(trikeFern.accepted, true);
});

test('computeLengthRatioPercent and formatTimeRange format metrics accurately', () => {
  assert.equal(computeLengthRatioPercent(22, 22), 100);
  assert.equal(computeLengthRatioPercent(11, 22), 50);
  assert.equal(formatTimeRange(68, 66), '68–66 Ma');
});
