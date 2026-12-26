// Lutik Test Server 2 — Playable 64px One-Zone Character & Clothing Suite Sandbox
import {
  BODY_OPTIONS,
  BOOT_OPTIONS,
  byId,
  CAPE_OPTIONS,
  DYE_SWATCHES,
  EYE_COLORS,
  EYEWEAR_OPTIONS,
  FACIAL_HAIR_OPTIONS,
  HAIR_COLORS,
  HAIR_STYLES,
  HAT_OPTIONS,
  OUTFIT_PRESETS,
  SKIN_TONES,
  TOP_OPTIONS,
  BOTTOM_OPTIONS,
  TRIM_SWATCHES,
  WEAPON_OPTIONS
} from './palettes.js';
import {
  CHAR_CANVAS_SIZE,
  CHAR_FEET_Y,
  CHAR_ORIGIN_X,
  drawHeroPortrait64,
  getCharacter64Sprite
} from './character64.js';
import {
  BENCHES,
  buildWorld64Atlas,
  drawCompanionPup64,
  getTileAt,
  isPointWalkable,
  MAP_H,
  MAP_W,
  SHOWCASE_NPCS,
  STREETLAMPS,
  TILE,
  TRAINING_DUMMIES,
  TREES
} from './world64.js';

const STORAGE_KEY = 'lutik_64px_sandbox_outfit_v1';
const DIRS_CW = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE'];
const ZOOM_STEPS = [0.85, 1.0, 1.25, 1.5];

const worldCanvas = document.getElementById('world-canvas');
const wctx = worldCanvas.getContext('2d');
const portraitCanvas = document.getElementById('hero-portrait');
const pctx = portraitCanvas.getContext('2d');
const fpsEl = document.getElementById('fps-readout');
const moodPills = document.getElementById('mood-pills');
const zoomBtn = document.getElementById('btn-zoom');
const wardrobeBtn = document.getElementById('btn-wardrobe');
const heroChipBtn = document.getElementById('btn-hero-chip');
const wardrobeDrawer = document.getElementById('wardrobe-drawer');
const wardrobeTabs = document.getElementById('wardrobe-tabs');
const wardrobeBody = document.getElementById('wardrobe-body');
const closeWardrobeBtn = document.getElementById('btn-close-wardrobe');
const spinHeroBtn = document.getElementById('btn-spin-hero');
const walkPreviewBtn = document.getElementById('btn-walk-preview');
const randomLookBtn = document.getElementById('btn-random-look');
const npcToast = document.getElementById('npc-toast');
const npcToastName = document.getElementById('npc-toast-name');
const npcToastText = document.getElementById('npc-toast-text');
const joyRing = document.getElementById('joy-ring');
const joyKnob = document.getElementById('joy-knob');

const atlas = buildWorld64Atlas();

function loadSavedAppearance() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...OUTFIT_PRESETS[0].appearance, ...JSON.parse(raw) };
  } catch {
    // ignore storage failures
  }
  return { ...OUTFIT_PRESETS[0].appearance };
}

function saveAppearance(app) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
  } catch {
    // ignore storage failures
  }
}

const game = {
  hero: {
    x: 5.5 * TILE,
    y: 5.5 * TILE,
    dir: 'S',
    walkDist: 0,
    moving: false,
    sheathed: false,
    actionTimer: 0,
    actionDuration: 0.36,
    dashTimer: 0,
    dashDx: 0,
    dashDy: 0,
    waveTimer: 0,
    targetX: null,
    targetY: null,
    appearance: loadSavedAppearance()
  },
  pup: {
    x: 4.55 * TILE,
    y: 5.85 * TILE,
    dir: 'E',
    walkDist: 0,
    moving: false
  },
  camera: {
    x: 5.5 * TILE,
    y: 5.5 * TILE,
    zoomIdx: 1
  },
  mood: 'golden',
  wardrobeOpen: false,
  wardrobeTab: 'presets',
  walkPreview: false,
  toastTimer: 0,
  keys: new Set(),
  joy: { active: false, pointerId: null, originX: 0, originY: 0, dx: 0, dy: 0 },
  projectiles: [],
  sparks: [],
  floatTexts: [],
  embers: Array.from({ length: 18 }, (_, i) => ({
    x: 16.8 * TILE + ((i * 17) % 34),
    y: 1.5 * TILE + ((i * 23) % 70),
    vy: 18 + (i % 4) * 7,
    phase: i * 0.9
  })),
  ambientMotes: Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 97) % (MAP_W * TILE)),
    y: ((i * 61) % (MAP_H * TILE)),
    phase: i * 0.77,
    speed: 9 + (i % 5) * 4
  }))
};

function vectorToDir8(dx, dy) {
  const angle = Math.atan2(dy, dx);
  const oct = Math.round(angle / (Math.PI / 4));
  // 0=E, 1=SE, 2=S, 3=SW, 4/-4=W, -3=NW, -2=N, -1=NE
  const map = { 0: 'E', 1: 'SE', 2: 'S', 3: 'SW', 4: 'W', '-4': 'W', '-3': 'NW', '-2': 'N', '-1': 'NE' };
  return map[oct] || 'S';
}

function dirToVector(dir) {
  const table = {
    E: [1, 0], W: [-1, 0], N: [0, -1], S: [0, 1],
    NE: [0.707, -0.707], NW: [-0.707, -0.707], SE: [0.707, 0.707], SW: [-0.707, 0.707]
  };
  return table[dir] || [0, 1];
}

function showNpcToast(name, text) {
  npcToastName.textContent = name;
  npcToastText.textContent = text;
  npcToast.hidden = false;
  game.toastTimer = 4.6;
}

function refreshHeroPortrait() {
  drawHeroPortrait64(pctx, game.hero.appearance, portraitCanvas.width, portraitCanvas.height, false);
}

// =========================================================================
// COMBAT & INTERACTION ACTIONS (Melee Slash, Bow Arrow, Arcane Bolt, Dash!)
// =========================================================================
function triggerAttack() {
  const h = game.hero;
  if (h.actionTimer > 0) return;
  h.sheathed = false;
  h.waveTimer = 0;
  h.actionDuration = 0.34;
  h.actionTimer = h.actionDuration;

  const wepMeta = byId(WEAPON_OPTIONS, h.appearance.weapon);
  const [vx, vy] = dirToVector(h.dir);

  if (wepMeta.style === 'bow' || wepMeta.style === 'cast') {
    const isBow = wepMeta.style === 'bow';
    game.projectiles.push({
      x: h.x + vx * 20,
      y: h.y - 26 + vy * 14,
      vx: vx * (isBow ? 440 : 340),
      vy: vy * (isBow ? 440 : 340),
      kind: isBow ? 'arrow' : 'bolt',
      life: 0.75
    });
  } else {
    // Melee cleave spark arc + check training dummies in reach!
    for (let i = 0; i < 8; i++) {
      game.sparks.push({
        x: h.x + vx * 34 + (Math.random() - 0.5) * 20,
        y: h.y - 22 + vy * 20 + (Math.random() - 0.5) * 16,
        vx: vx * 60 + (Math.random() - 0.5) * 70,
        vy: vy * 40 - 30 + (Math.random() - 0.5) * 50,
        col: i % 2 === 0 ? '#fef08a' : '#ffffff',
        life: 0.28,
        maxLife: 0.28,
        size: 3
      });
    }
    checkDummyHit(h.x + vx * 42, h.y + vy * 36, 56, wepMeta.style === 'heavy' ? 48 : 32);
  }
}

function checkDummyHit(cx, cy, radius, baseDmg) {
  let hitAny = false;
  for (const d of TRAINING_DUMMIES) {
    if (Math.hypot(d.x - cx, d.y - cy) <= radius) {
      hitAny = true;
      d.shake = 0.32;
      const crit = Math.random() < 0.3;
      const dmg = Math.round(baseDmg * (crit ? 1.65 : 0.9 + Math.random() * 0.25));
      game.floatTexts.push({
        x: d.x + (Math.random() - 0.5) * 14,
        y: d.y - 54,
        text: crit ? `${dmg}!` : `${dmg}`,
        col: crit ? '#fde047' : '#ffffff',
        scale: crit ? 1.25 : 1,
        life: 0.85,
        maxLife: 0.85
      });
      for (let i = 0; i < 10; i++) {
        game.sparks.push({
          x: d.x,
          y: d.y - 26,
          vx: (Math.random() - 0.5) * 130,
          vy: -40 - Math.random() * 90,
          col: crit ? '#fde047' : '#f8fafc',
          life: 0.38,
          maxLife: 0.38,
          size: crit ? 4 : 3
        });
      }
    }
  }
  return hitAny;
}

function triggerDash() {
  const h = game.hero;
  if (h.dashTimer > 0) return;
  const [vx, vy] = dirToVector(h.dir);
  h.dashDx = vx;
  h.dashDy = vy;
  h.dashTimer = 0.2;
  h.targetX = null;
  h.targetY = null;
  for (let i = 0; i < 7; i++) {
    game.sparks.push({
      x: h.x + (Math.random() - 0.5) * 18,
      y: h.y - 4,
      vx: -vx * 55 + (Math.random() - 0.5) * 40,
      vy: -vy * 35 - 15,
      col: 'rgba(241, 245, 249, 0.85)',
      life: 0.34,
      maxLife: 0.34,
      size: 4
    });
  }
}

function toggleSheath() {
  game.hero.sheathed = !game.hero.sheathed;
  document.getElementById('btn-sheath').textContent = game.hero.sheathed ? 'Draw' : 'Sheath';
}

function triggerWave() {
  game.hero.waveTimer = 1.1;
  game.hero.targetX = null;
  game.hero.targetY = null;
}

// =========================================================================
// LIVE WARDROBE STUDIO UI
// =========================================================================
function setWardrobeOpen(open) {
  game.wardrobeOpen = open;
  wardrobeDrawer.hidden = !open;
  document.body.classList.toggle('wardrobe-open', open);
  wardrobeBtn.textContent = open ? '✕ Close' : '✦ Wardrobe';
  if (open) renderWardrobeTab();
}

function patchAppearance(patch) {
  Object.assign(game.hero.appearance, patch);
  saveAppearance(game.hero.appearance);
  refreshHeroPortrait();
  renderWardrobeTab();
}

function makeButtonGrid(label, currentLabel, options, activeId, onPick, cols = 2) {
  const sec = document.createElement('div');
  sec.className = 'w-section';
  const head = document.createElement('div');
  head.className = 'w-label';
  head.innerHTML = `${label} <span>${currentLabel}</span>`;
  const grid = document.createElement('div');
  grid.className = cols === 3 ? 'w-grid-3' : 'w-grid-2';
  for (const opt of options) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-btn' + (opt.id === activeId ? ' is-active' : '');
    b.textContent = opt.label;
    b.addEventListener('click', () => onPick(opt.id));
    grid.appendChild(b);
  }
  sec.append(head, grid);
  return sec;
}

function makeSwatchSection(label, currentLabel, swatches, activeId, getHex, onPick) {
  const sec = document.createElement('div');
  sec.className = 'w-section';
  const head = document.createElement('div');
  head.className = 'w-label';
  head.innerHTML = `${label} <span>${currentLabel}</span>`;
  const row = document.createElement('div');
  row.className = 'swatch-row';
  for (const sw of swatches) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch-dot' + (sw.id === activeId ? ' is-active' : '');
    b.style.backgroundColor = getHex(sw);
    b.title = sw.label;
    b.addEventListener('click', () => onPick(sw.id));
    row.appendChild(b);
  }
  sec.append(head, row);
  return sec;
}

function renderWardrobeTab() {
  const app = game.hero.appearance;
  wardrobeBody.replaceChildren();

  if (game.wardrobeTab === 'presets') {
    const presetSec = document.createElement('div');
    presetSec.className = 'w-section';
    presetSec.innerHTML = '<div class="w-label">Curated 64px Looks <span>One-tap full outfits</span></div>';
    const grid = document.createElement('div');
    grid.className = 'w-grid-2';
    for (const p of OUTFIT_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        game.hero.sheathed = p.appearance.weapon === 'unarmed';
        patchAppearance({ ...p.appearance });
      });
      grid.appendChild(btn);
    }
    presetSec.appendChild(grid);
    wardrobeBody.appendChild(presetSec);

    wardrobeBody.appendChild(
      makeButtonGrid('Body Frame', byId(BODY_OPTIONS, app.body).label, BODY_OPTIONS, app.body, (id) =>
        patchAppearance({ body: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Weapon & Offhand', byId(WEAPON_OPTIONS, app.weapon).label, WEAPON_OPTIONS, app.weapon, (id) => {
        game.hero.sheathed = false;
        patchAppearance({ weapon: id });
      })
    );
    return;
  }

  if (game.wardrobeTab === 'body') {
    wardrobeBody.appendChild(
      makeButtonGrid('Body Presentation', byId(BODY_OPTIONS, app.body).label, BODY_OPTIONS, app.body, (id) =>
        patchAppearance({ body: id })
      )
    );
    wardrobeBody.appendChild(
      makeSwatchSection('Skin Tone', byId(SKIN_TONES, app.skin).label, SKIN_TONES, app.skin, (s) => s.mid, (id) =>
        patchAppearance({ skin: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Hairstyle', byId(HAIR_STYLES, app.hairStyle).label, HAIR_STYLES, app.hairStyle, (id) =>
        patchAppearance({ hairStyle: id })
      )
    );
    wardrobeBody.appendChild(
      makeSwatchSection('Hair Color', byId(HAIR_COLORS, app.hairColor).label, HAIR_COLORS, app.hairColor, (s) => s.mid, (id) =>
        patchAppearance({ hairColor: id })
      )
    );
    wardrobeBody.appendChild(
      makeSwatchSection('Eye Color', byId(EYE_COLORS, app.eyeColor).label, EYE_COLORS, app.eyeColor, (s) => s.hex, (id) =>
        patchAppearance({ eyeColor: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Facial Hair', byId(FACIAL_HAIR_OPTIONS, app.facialHair).label, FACIAL_HAIR_OPTIONS, app.facialHair, (id) =>
        patchAppearance({ facialHair: id })
      )
    );
    return;
  }

  if (game.wardrobeTab === 'outfit') {
    wardrobeBody.appendChild(
      makeButtonGrid('Top / Armor / Coat', byId(TOP_OPTIONS, app.top).label, TOP_OPTIONS, app.top, (id) =>
        patchAppearance({ top: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Bottom / Skirt / Robe', byId(BOTTOM_OPTIONS, app.bottom).label, BOTTOM_OPTIONS, app.bottom, (id) =>
        patchAppearance({ bottom: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Headgear / Hat', byId(HAT_OPTIONS, app.hat).label, HAT_OPTIONS, app.hat, (id) =>
        patchAppearance({ hat: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Eyewear / Face', byId(EYEWEAR_OPTIONS, app.eyewear).label, EYEWEAR_OPTIONS, app.eyewear, (id) =>
        patchAppearance({ eyewear: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Cape / Back Gear', byId(CAPE_OPTIONS, app.cape).label, CAPE_OPTIONS, app.cape, (id) =>
        patchAppearance({ cape: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Footwear', byId(BOOT_OPTIONS, app.boots).label, BOOT_OPTIONS, app.boots, (id) =>
        patchAppearance({ boots: id })
      )
    );
    wardrobeBody.appendChild(
      makeButtonGrid('Weapon & Offhand', byId(WEAPON_OPTIONS, app.weapon).label, WEAPON_OPTIONS, app.weapon, (id) => {
        game.hero.sheathed = false;
        patchAppearance({ weapon: id });
      })
    );
    return;
  }

  if (game.wardrobeTab === 'dyes') {
    wardrobeBody.appendChild(
      makeSwatchSection('Primary Outfit Dye', byId(DYE_SWATCHES, app.primaryDye).label, DYE_SWATCHES, app.primaryDye, (s) => s.mid, (id) =>
        patchAppearance({ primaryDye: id })
      )
    );
    wardrobeBody.appendChild(
      makeSwatchSection('Metal & Trim Accent', byId(TRIM_SWATCHES, app.trimDye).label, TRIM_SWATCHES, app.trimDye, (s) => s.mid, (id) =>
        patchAppearance({ trimDye: id })
      )
    );
    wardrobeBody.appendChild(
      makeSwatchSection('Cloak & Scarf Dye', byId(DYE_SWATCHES, app.cloakDye).label, DYE_SWATCHES, app.cloakDye, (s) => s.mid, (id) =>
        patchAppearance({ cloakDye: id })
      )
    );
  }
}

function randomizeLook() {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
  const body = pick(BODY_OPTIONS);
  patchAppearance({
    body,
    skin: pick(SKIN_TONES),
    hairStyle: pick(HAIR_STYLES),
    hairColor: pick(HAIR_COLORS),
    facialHair: body === 'masc' && Math.random() < 0.4 ? pick(FACIAL_HAIR_OPTIONS) : 'none',
    eyeColor: pick(EYE_COLORS),
    hat: Math.random() < 0.72 ? pick(HAT_OPTIONS) : 'none',
    eyewear: Math.random() < 0.25 ? pick(EYEWEAR_OPTIONS) : 'none',
    top: pick(TOP_OPTIONS),
    bottom: pick(BOTTOM_OPTIONS),
    cape: pick(CAPE_OPTIONS),
    boots: pick(BOOT_OPTIONS),
    weapon: pick(WEAPON_OPTIONS),
    primaryDye: pick(DYE_SWATCHES),
    trimDye: pick(TRIM_SWATCHES),
    cloakDye: pick(DYE_SWATCHES)
  });
}

// =========================================================================
// INPUT WIRING (Keyboard + Touch Joystick + Tap-to-Walk + NPC Tap)
// =========================================================================
window.addEventListener('keydown', (ev) => {
  if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
  const k = ev.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
    game.keys.add(k);
    game.hero.targetX = null;
    game.hero.targetY = null;
  } else if (ev.code === 'Space' || k === 'j') {
    ev.preventDefault();
    triggerAttack();
  } else if (ev.key === 'Shift' || k === 'k') {
    triggerDash();
  } else if (k === 'x') {
    toggleSheath();
  } else if (k === 'e') {
    triggerWave();
  } else if (k === 'escape' && game.wardrobeOpen) {
    setWardrobeOpen(false);
  }
});

window.addEventListener('keyup', (ev) => {
  game.keys.delete(ev.key.toLowerCase());
});

function screenToWorld(clientX, clientY) {
  const zoom = ZOOM_STEPS[game.camera.zoomIdx];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const drawerShiftX = game.wardrobeOpen && vw > 540 ? -Math.min(185, vw * 0.22) : 0;
  const wx = (clientX - vw * 0.5 - drawerShiftX) / zoom + game.camera.x;
  const wy = (clientY - vh * 0.5) / zoom + game.camera.y;
  return { wx, wy };
}

worldCanvas.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0 && ev.pointerType === 'mouse') return;
  const { wx, wy } = screenToWorld(ev.clientX, ev.clientY);

  // Check if tapping a Showcase NPC!
  for (const npc of SHOWCASE_NPCS) {
    if (Math.hypot(wx - npc.x, wy - (npc.y - 26)) <= 42) {
      showNpcToast(npc.name, npc.greeting);
      if (npc.opensWardrobe) setWardrobeOpen(true);
      return;
    }
  }
  // Check if tapping a Practice Dummy!
  for (const d of TRAINING_DUMMIES) {
    if (Math.hypot(wx - d.x, wy - (d.y - 26)) <= 40) {
      game.hero.dir = vectorToDir8(d.x - game.hero.x, d.y - game.hero.y);
      triggerAttack();
      return;
    }
  }

  // Left-half touch drag spawns smooth virtual joystick; quick tap walks to ground point!
  if (ev.pointerType === 'touch' && ev.clientX < window.innerWidth * 0.52) {
    game.joy.active = true;
    game.joy.pointerId = ev.pointerId;
    game.joy.originX = ev.clientX;
    game.joy.originY = ev.clientY;
    game.joy.dx = 0;
    game.joy.dy = 0;
    game.hero.targetX = null;
    game.hero.targetY = null;
    joyRing.style.left = `${ev.clientX}px`;
    joyRing.style.top = `${ev.clientY}px`;
    joyKnob.style.transform = 'translate(0px, 0px)';
    joyRing.hidden = false;
    worldCanvas.setPointerCapture(ev.pointerId);
    return;
  }

  // Tap/click on walkable ground -> smooth click-to-walk!
  if (isPointWalkable(wx, wy)) {
    game.hero.targetX = wx;
    game.hero.targetY = wy;
    game.sparks.push({ x: wx, y: wy, vx: 0, vy: -12, col: '#fef08a', life: 0.35, maxLife: 0.35, size: 4 });
  }
});

worldCanvas.addEventListener('pointermove', (ev) => {
  if (!game.joy.active || ev.pointerId !== game.joy.pointerId) return;
  const maxR = 38;
  const rx = ev.clientX - game.joy.originX;
  const ry = ev.clientY - game.joy.originY;
  const dist = Math.hypot(rx, ry);
  const clamped = Math.min(maxR, dist);
  const nx = dist > 4 ? rx / dist : 0;
  const ny = dist > 4 ? ry / dist : 0;
  game.joy.dx = nx * (clamped / maxR);
  game.joy.dy = ny * (clamped / maxR);
  joyKnob.style.transform = `translate(${Math.round(nx * clamped)}px, ${Math.round(ny * clamped)}px)`;
});

const endJoy = (ev) => {
  if (!game.joy.active || ev.pointerId !== game.joy.pointerId) return;
  game.joy.active = false;
  game.joy.pointerId = null;
  game.joy.dx = 0;
  game.joy.dy = 0;
  joyRing.hidden = true;
};
worldCanvas.addEventListener('pointerup', endJoy);
worldCanvas.addEventListener('pointercancel', endJoy);

// UI Button Events
moodPills.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button');
  if (!btn || !btn.dataset.mood) return;
  game.mood = btn.dataset.mood;
  moodPills.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
});

zoomBtn.addEventListener('click', () => {
  game.camera.zoomIdx = (game.camera.zoomIdx + 1) % ZOOM_STEPS.length;
  zoomBtn.textContent = `${ZOOM_STEPS[game.camera.zoomIdx].toFixed(2).replace(/\.00$/, '.0')}×`;
});

wardrobeBtn.addEventListener('click', () => setWardrobeOpen(!game.wardrobeOpen));
heroChipBtn.addEventListener('click', () => setWardrobeOpen(!game.wardrobeOpen));
closeWardrobeBtn.addEventListener('click', () => setWardrobeOpen(false));

wardrobeTabs.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button');
  if (!btn || !btn.dataset.tab) return;
  game.wardrobeTab = btn.dataset.tab;
  wardrobeTabs.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
  renderWardrobeTab();
});

spinHeroBtn.addEventListener('click', () => {
  const idx = DIRS_CW.indexOf(game.hero.dir);
  game.hero.dir = DIRS_CW[(idx + 1) % DIRS_CW.length];
});

walkPreviewBtn.addEventListener('click', () => {
  game.walkPreview = !game.walkPreview;
  walkPreviewBtn.classList.toggle('is-active', game.walkPreview);
});

randomLookBtn.addEventListener('click', randomizeLook);

document.getElementById('btn-attack').addEventListener('click', triggerAttack);
document.getElementById('btn-dash').addEventListener('click', triggerDash);
document.getElementById('btn-sheath').addEventListener('click', toggleSheath);
document.getElementById('btn-wave').addEventListener('click', triggerWave);

// =========================================================================
// SIMULATION & 60 FPS RENDERING LOOP
// =========================================================================
function syncCanvasDpr() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(320, Math.round(window.innerWidth * dpr));
  const h = Math.max(220, Math.round(window.innerHeight * dpr));
  if (worldCanvas.width !== w || worldCanvas.height !== h) {
    worldCanvas.width = w;
    worldCanvas.height = h;
  }
  return dpr;
}

function update(dt) {
  const h = game.hero;
  if (game.toastTimer > 0) {
    game.toastTimer -= dt;
    if (game.toastTimer <= 0) npcToast.hidden = true;
  }

  let ix = 0, iy = 0;
  if (game.keys.has('a') || game.keys.has('arrowleft')) ix -= 1;
  if (game.keys.has('d') || game.keys.has('arrowright')) ix += 1;
  if (game.keys.has('w') || game.keys.has('arrowup')) iy -= 1;
  if (game.keys.has('s') || game.keys.has('arrowdown')) iy += 1;
  if (game.joy.active) {
    ix += game.joy.dx;
    iy += game.joy.dy;
  }

  if (ix === 0 && iy === 0 && h.targetX !== null && h.targetY !== null) {
    const dx = h.targetX - h.x;
    const dy = h.targetY - h.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 8) {
      ix = dx / dist;
      iy = dy / dist;
    } else {
      h.targetX = null;
      h.targetY = null;
    }
  }

  let speed = 205;
  if (h.dashTimer > 0) {
    h.dashTimer = Math.max(0, h.dashTimer - dt);
    ix = h.dashDx;
    iy = h.dashDy;
    speed = 460;
  }
  if (h.actionTimer > 0) h.actionTimer = Math.max(0, h.actionTimer - dt);
  if (h.waveTimer > 0) h.waveTimer = Math.max(0, h.waveTimer - dt);

  const mag = Math.hypot(ix, iy);
  if (mag > 0.08) {
    const nx = ix / Math.max(1, mag);
    const ny = iy / Math.max(1, mag);
    const moveX = nx * speed * dt;
    const moveY = ny * speed * dt;
    if (isPointWalkable(h.x + moveX, h.y)) h.x += moveX;
    if (isPointWalkable(h.x, h.y + moveY)) h.y += moveY;
    h.dir = vectorToDir8(nx, ny);
    h.moving = true;
    h.walkDist += Math.hypot(moveX, moveY);
    h.waveTimer = 0;
  } else {
    h.moving = false;
    if (game.walkPreview) h.walkDist += 165 * dt;
  }

  // Companion Pup smooth 8-way follow AI
  const p = game.pup;
  const pdx = h.x - 42 - p.x;
  const pdy = h.y + 16 - p.y;
  const pdist = Math.hypot(pdx, pdy);
  if (pdist > 28) {
    const pspeed = Math.min(220, 120 + pdist * 1.4);
    const step = pspeed * dt;
    p.x += (pdx / pdist) * step;
    p.y += (pdy / pdist) * step;
    p.dir = vectorToDir8(pdx, pdy);
    p.moving = true;
    p.walkDist += step;
  } else {
    p.moving = false;
  }

  // Projectiles
  for (let i = game.projectiles.length - 1; i >= 0; i--) {
    const pr = game.projectiles[i];
    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;
    pr.life -= dt;
    if (checkDummyHit(pr.x, pr.y + 20, 34, pr.kind === 'arrow' ? 38 : 44) || pr.life <= 0) {
      game.projectiles.splice(i, 1);
    }
  }

  // Sparks & Floating Damage Text
  for (let i = game.sparks.length - 1; i >= 0; i--) {
    const sp = game.sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt;
    if (sp.life <= 0) game.sparks.splice(i, 1);
  }
  for (let i = game.floatTexts.length - 1; i >= 0; i--) {
    const ft = game.floatTexts[i];
    ft.y -= 34 * dt;
    ft.life -= dt;
    if (ft.life <= 0) game.floatTexts.splice(i, 1);
  }
  for (const d of TRAINING_DUMMIES) {
    if (d.shake > 0) d.shake = Math.max(0, d.shake - dt);
  }

  // Smooth Camera Follow clamped cleanly to map boundaries (never showing outer edge void!)
  const lerp = 1 - Math.exp(-8.5 * dt);
  game.camera.x += (h.x - game.camera.x) * lerp;
  game.camera.y += (h.y - 16 - game.camera.y) * lerp;

  const zoom = ZOOM_STEPS[game.camera.zoomIdx];
  const vw = window.innerWidth || 844;
  const vh = window.innerHeight || 390;
  const drawerShiftX = game.wardrobeOpen && vw > 540 ? -Math.min(185, vw * 0.22) : 0;
  const minCamX = (vw * 0.5 + drawerShiftX) / zoom;
  const maxCamX = MAP_W * TILE - (vw * 0.5 - drawerShiftX) / zoom;
  const minCamY = (vh * 0.5) / zoom;
  const maxCamY = MAP_H * TILE - (vh * 0.5) / zoom;
  if (minCamX < maxCamX) {
    game.camera.x = Math.max(minCamX, Math.min(maxCamX, game.camera.x));
  }
  if (minCamY < maxCamY) {
    game.camera.y = Math.max(minCamY, Math.min(maxCamY, game.camera.y));
  }
}

function render(tSec, dpr) {
  const W = worldCanvas.width;
  const H = worldCanvas.height;
  const vw = W / dpr;
  const vh = H / dpr;
  const zoom = ZOOM_STEPS[game.camera.zoomIdx];
  const drawerShiftX = game.wardrobeOpen && vw > 540 ? -Math.min(185, vw * 0.22) : 0;

  wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  wctx.imageSmoothingEnabled = false;
  wctx.fillStyle = '#153b5e';
  wctx.fillRect(0, 0, vw, vh);

  wctx.save();
  wctx.translate(Math.round(vw * 0.5 + drawerShiftX), Math.round(vh * 0.5));
  wctx.scale(zoom, zoom);
  wctx.translate(-Math.round(game.camera.x), -Math.round(game.camera.y));

  const waterFrame = Math.floor(tSec * 2.5) % atlas.waterFrames.length;

  // 1. Native 64x64 Terrain Layer
  for (let ty = 0; ty < MAP_H; ty++) {
    for (let tx = 0; tx < MAP_W; tx++) {
      const ch = getTileAt(tx, ty);
      const wx = tx * TILE;
      const wy = ty * TILE;
      if (ch === 'G') {
        const v = (tx * 7 + ty * 13) % atlas.grass.length;
        wctx.drawImage(atlas.grass[v], wx, wy);
      } else if (ch === 'C') {
        wctx.drawImage(atlas.cobble[(tx + ty) % 2], wx, wy);
      } else if (ch === 'D') {
        wctx.drawImage(atlas.dirt, wx, wy);
      } else if (ch === 'S') {
        wctx.drawImage(atlas.sand, wx, wy);
      } else if (ch === 'W' || ch === 'K') {
        wctx.drawImage(atlas.waterFrames[waterFrame], wx, wy);
      } else if (ch === 'B') {
        wctx.drawImage(atlas.waterFrames[waterFrame], wx, wy);
        wctx.drawImage(atlas.pier, wx, wy);
      } else if (ch === 'F') {
        wctx.drawImage(atlas.waterFrames[waterFrame], wx, wy);
        wctx.drawImage(atlas.bridge, wx, wy);
      } else if (ch === 'R') {
        wctx.drawImage(atlas.cliff, wx, wy);
      }

      // Animated turquoise surf foam where sand meets bay water!
      if ((ch === 'W' || ch === 'K') && getTileAt(tx, ty - 1) === 'S') {
        const foamY = wy + Math.round(Math.sin(tSec * 3.1 + tx * 0.9) * 3);
        wctx.fillStyle = 'rgba(224, 247, 255, 0.72)';
        wctx.fillRect(wx, foamY, TILE, 5);
        wctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
        wctx.fillRect(wx, foamY + 5, TILE, 4);
      }
      // Subtle grass overhang fringe atop cobble & dirt transitions
      if ((ch === 'C' || ch === 'D') && getTileAt(tx, ty - 1) === 'G') {
        wctx.fillStyle = '#366122';
        wctx.fillRect(wx, wy, TILE, 4);
      }
    }
  }

  // Animated Waterfall cascading down the northern cliff brook (tiles 13..14, row 0..1)!
  const wfX = 13 * TILE;
  wctx.fillStyle = '#38bdf8';
  wctx.fillRect(wfX + 6, 8, TILE * 2 - 12, TILE + 12);
  for (let s = 0; s < 10; s++) {
    const sy = 10 + ((tSec * 90 + s * 14) % (TILE + 4));
    const sx = wfX + 10 + ((s * 17) % (TILE * 2 - 26));
    wctx.fillStyle = s % 2 === 0 ? '#e0f2fe' : '#ffffff';
    wctx.fillRect(sx, sy, 6, 12);
  }
  // Sparkling waterfall splash pool foam
  for (let p = 0; p < 6; p++) {
    const rad = 10 + Math.sin(tSec * 6 + p * 1.3) * 4;
    wctx.fillStyle = 'rgba(224, 247, 255, 0.65)';
    wctx.fillRect(wfX + 12 + p * 18, TILE + 12 + Math.round(Math.sin(tSec * 5 + p) * 2), rad, 5);
  }

  // 2. Collect all Y-Sorted World Renderables (Buildings, Trees, Lamps, Benches, Dummies, NPCs, Pup, Hero!)
  const drawList = [];

  // Landmarks
  drawList.push({
    y: 3.85 * TILE,
    draw: () => wctx.drawImage(atlas.wardrobeHall, 2.0 * TILE, 1.0 * TILE)
  });
  drawList.push({
    y: 3.8 * TILE,
    draw: () => wctx.drawImage(atlas.forgePatio, 16.0 * TILE, 1.0 * TILE)
  });
  // Bobbing Valenhold Sailboat moored south of the pier
  drawList.push({
    y: 12.9 * TILE,
    draw: () => {
      const bob = Math.round(Math.sin(tSec * 2.1) * 3);
      wctx.drawImage(atlas.sailboat, 10.6 * TILE, 11.4 * TILE + bob);
    }
  });

  for (const tr of TREES) {
    drawList.push({
      y: tr.y,
      draw: () => {
        const img = tr.kind === 'blossom' ? atlas.blossomTree : atlas.oakTree;
        const sway = Math.round(Math.sin(tSec * 1.4 + tr.x * 0.01) * 1.2);
        wctx.drawImage(img, Math.round(tr.x - img.width * 0.5 + sway), Math.round(tr.y - img.height + 16));
      }
    });
  }

  for (const sl of STREETLAMPS) {
    drawList.push({
      y: sl.y,
      draw: () => wctx.drawImage(atlas.streetlamp, Math.round(sl.x - 18), Math.round(sl.y - 74))
    });
  }

  for (const bn of BENCHES) {
    drawList.push({
      y: bn.y,
      draw: () => wctx.drawImage(atlas.bench, Math.round(bn.x - 36), Math.round(bn.y - 28))
    });
  }

  for (const dm of TRAINING_DUMMIES) {
    drawList.push({
      y: dm.y,
      draw: () => {
        const jolt = dm.shake > 0 ? Math.round(Math.sin(dm.shake * 55) * 4) : 0;
        wctx.drawImage(atlas.dummy, Math.round(dm.x - 24 + jolt), Math.round(dm.y - 58));
      }
    });
  }

  // Living 64px Showcase NPCs
  const blinkNow = (tSec % 3.9) > 3.74;
  for (const npc of SHOWCASE_NPCS) {
    drawList.push({
      y: npc.y,
      draw: () => {
        const dist = Math.hypot(game.hero.x - npc.x, game.hero.y - npc.y);
        const dir = dist < 140 ? vectorToDir8(game.hero.x - npc.x, game.hero.y - npc.y) : npc.baseDir;
        const pose = Math.floor(tSec * 1.5 + npc.x) % 2 === 0 ? 'idle0' : 'idle1';
        const { canvas, flip } = getCharacter64Sprite(npc.appearance, dir, pose, blinkNow, true);

        // Ground shadow
        wctx.fillStyle = 'rgba(18, 22, 36, 0.3)';
        wctx.beginPath();
        wctx.ellipse(npc.x, npc.y - 2, 18, 6, 0, 0, Math.PI * 2);
        wctx.fill();

        wctx.save();
        wctx.translate(Math.round(npc.x), Math.round(npc.y));
        wctx.scale(flip, 1);
        wctx.drawImage(canvas, -CHAR_ORIGIN_X, -CHAR_FEET_Y, CHAR_CANVAS_SIZE, CHAR_CANVAS_SIZE);
        wctx.restore();

        // Crisp floating NPC nameplate
        drawNameplate(wctx, npc.x, npc.y - 72, npc.name, npc.opensWardrobe ? '#fde047' : '#e2e8f0');
      }
    });
  }

  // Companion Pup
  drawList.push({
    y: game.pup.y,
    draw: () => drawCompanionPup64(wctx, game.pup.x, game.pup.y, game.pup.dir, game.pup.walkDist * 0.09, game.pup.moving)
  });

  // THE HERO (64px High-Craft Playable Character!)
  drawList.push({
    y: game.hero.y,
    draw: () => {
      const h = game.hero;
      let pose = 'idle0';
      if (h.actionTimer > 0) {
        const frac = 1 - h.actionTimer / h.actionDuration;
        pose = frac < 0.25 ? 'action0' : frac < 0.68 ? 'action1' : 'action2';
      } else if (h.dashTimer > 0) {
        pose = 'dash';
      } else if (h.waveTimer > 0) {
        pose = Math.floor(tSec * 7) % 2 === 0 ? 'wave0' : 'wave1';
      } else if (h.moving || game.walkPreview) {
        pose = `walk${Math.floor(h.walkDist / 16) % 8}`;
      } else {
        pose = Math.floor(tSec * 1.8) % 2 === 0 ? 'idle0' : 'idle1';
      }

      const { canvas, flip } = getCharacter64Sprite(h.appearance, h.dir, pose, blinkNow, h.sheathed);

      // Soft directional hero ground shadow
      wctx.fillStyle = 'rgba(18, 22, 36, 0.34)';
      wctx.beginPath();
      wctx.ellipse(h.x, h.y - 2, 19, 6.5, 0, 0, Math.PI * 2);
      wctx.fill();

      wctx.save();
      wctx.translate(Math.round(h.x), Math.round(h.y));
      wctx.scale(flip, 1);
      wctx.drawImage(canvas, -CHAR_ORIGIN_X, -CHAR_FEET_Y, CHAR_CANVAS_SIZE, CHAR_CANVAS_SIZE);
      wctx.restore();
    }
  });

  drawList.sort((a, b) => a.y - b.y);
  for (const item of drawList) item.draw();

  // 3. Projectiles, Hit Sparks, Forge Embers & Floating Damage Numbers
  for (const pr of game.projectiles) {
    if (pr.kind === 'arrow') {
      wctx.strokeStyle = '#fef08a';
      wctx.lineWidth = 3;
      wctx.beginPath();
      wctx.moveTo(pr.x - pr.vx * 0.035, pr.y - pr.vy * 0.035);
      wctx.lineTo(pr.x, pr.y);
      wctx.stroke();
    } else {
      const g = wctx.createRadialGradient(pr.x, pr.y, 1, pr.x, pr.y, 16);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, '#38bdf8');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      wctx.fillStyle = g;
      wctx.fillRect(pr.x - 16, pr.y - 16, 32, 32);
    }
  }

  for (const sp of game.sparks) {
    wctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
    wctx.fillStyle = sp.col;
    wctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size);
  }
  wctx.globalAlpha = 1;

  // Rising forge hearth embers
  for (const em of game.embers) {
    const ey = 3.1 * TILE - ((tSec * em.vy + em.y) % 130);
    const ex = em.x + Math.sin(tSec * 3.5 + em.phase) * 7;
    wctx.fillStyle = ey < 1.8 * TILE ? 'rgba(251, 146, 60, 0.55)' : '#fde047';
    wctx.fillRect(Math.round(ex), Math.round(ey), 3, 3);
  }

  // Sunlit pollen motes (day/golden) or glowing fireflies (dusk/night)
  const isDarkMood = game.mood === 'dusk' || game.mood === 'night';
  for (const m of game.ambientMotes) {
    const mx = (m.x + tSec * m.speed) % (MAP_W * TILE);
    const my = m.y + Math.sin(tSec * 1.9 + m.phase) * 14;
    const pulse = 0.35 + 0.55 * ((Math.sin(tSec * 3.2 + m.phase) + 1) * 0.5);
    wctx.fillStyle = isDarkMood
      ? `rgba(254, 240, 138, ${pulse.toFixed(2)})`
      : `rgba(255, 251, 220, ${(pulse * 0.45).toFixed(2)})`;
    wctx.fillRect(Math.round(mx), Math.round(my), isDarkMood ? 4 : 3, isDarkMood ? 4 : 3);
  }

  for (const ft of game.floatTexts) {
    wctx.save();
    wctx.globalAlpha = Math.min(1, ft.life / ft.maxLife + 0.25);
    wctx.font = `800 ${Math.round(15 * ft.scale)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    wctx.textAlign = 'center';
    wctx.fillStyle = '#0f172a';
    wctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
    wctx.fillStyle = ft.col;
    wctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    wctx.restore();
  }

  // 4. Dynamic Atmospheric Lighting & Real Additive Warm Lantern / Forge Glow Pools!
  drawWorldLighting(wctx, tSec);

  wctx.restore();
}

function drawNameplate(ctx, x, y, text, color) {
  ctx.save();
  ctx.font = '700 11px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  const tw = ctx.measureText(text).width;
  ctx.fillStyle = 'rgba(14, 13, 20, 0.72)';
  ctx.beginPath();
  ctx.roundRect(Math.round(x - tw * 0.5 - 6), Math.round(y - 10), Math.round(tw + 12), 16, 6);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.fillText(text, Math.round(x), Math.round(y + 2));
  ctx.restore();
}

function drawWorldLighting(ctx, tSec) {
  const worldW = MAP_W * TILE;
  const worldH = MAP_H * TILE;
  const flicker = 0.92 + 0.08 * Math.sin(tSec * 7.4);

  if (game.mood === 'golden') {
    const g = ctx.createLinearGradient(0, 0, worldW, worldH);
    g.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
    g.addColorStop(1, 'rgba(124, 58, 237, 0.08)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, worldW, worldH);
  } else if (game.mood === 'dusk') {
    ctx.fillStyle = 'rgba(22, 20, 56, 0.36)';
    ctx.fillRect(0, 0, worldW, worldH);
  } else if (game.mood === 'night') {
    ctx.fillStyle = 'rgba(10, 14, 38, 0.56)';
    ctx.fillRect(0, 0, worldW, worldH);
  }

  // Additive glowing warm pools on streetlamps, Wardrobe Hall windows, Orin's forge hearth & hero lantern!
  const glowStrength = game.mood === 'day' ? 0.16 : game.mood === 'golden' ? 0.28 : game.mood === 'dusk' ? 0.46 : 0.62;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const drawGlow = (gx, gy, rad, r, g, b, mult = 1) => {
    const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, rad);
    grad.addColorStop(0, `rgba(${r},${g},${b},${(glowStrength * mult * flicker).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(${r},${Math.round(g * 0.72)},${Math.round(b * 0.3)},${(glowStrength * 0.38 * mult * flicker).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
  };

  for (const sl of STREETLAMPS) {
    drawGlow(sl.x, sl.y - 54, game.mood === 'night' ? 165 : 125, 254, 228, 128);
  }
  // Mira's Wardrobe Hall warm display windows
  drawGlow(2.85 * TILE, 2.85 * TILE, 120, 253, 210, 120, 0.85);
  drawGlow(6.15 * TILE, 2.85 * TILE, 120, 253, 210, 120, 0.85);
  // Orin's Forge Hearth roaring firelight!
  drawGlow(16.85 * TILE, 2.9 * TILE, 175, 255, 160, 72, 1.15);
  // Hero hand-lantern or crystal staff ambient glow!
  if (!game.hero.sheathed && game.hero.appearance.weapon === 'lantern_tome') {
    drawGlow(game.hero.x, game.hero.y - 24, 150, 254, 232, 138, 1.0);
  } else if (!game.hero.sheathed && game.hero.appearance.weapon === 'arcane_staff') {
    drawGlow(game.hero.x, game.hero.y - 34, 130, 110, 210, 255, 0.9);
  }

  ctx.restore();
}

// Register updated service worker cleanly
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => undefined);
}

refreshHeroPortrait();

let lastTs = performance.now();
let fpsFrames = 0;
let fpsAccum = 0;

function tick(ts) {
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
  lastTs = ts;

  fpsFrames++;
  fpsAccum += dt;
  if (fpsAccum >= 0.5) {
    fpsEl.textContent = `${Math.round(fpsFrames / fpsAccum)} FPS`;
    fpsFrames = 0;
    fpsAccum = 0;
  }

  const dpr = syncCanvasDpr();
  update(dt);
  render(ts / 1000, dpr);
  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
