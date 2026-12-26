// Native 64px High-Craft Pixel-Art Character & Full Mix-and-Match Clothing Engine
// Canvas size: 96x96 (64x64 core body + 16px weapon/cape/hat padding) with LRU sprite caching for 60 FPS mobile play.

import {
  byId,
  DYE_SWATCHES,
  EYE_COLORS,
  HAIR_COLORS,
  SKIN_TONES,
  TRIM_SWATCHES
} from './palettes.js';

export const CHAR_CANVAS_SIZE = 96;
export const CHAR_ORIGIN_X = 48;
export const CHAR_FEET_Y = 78;

const SPRITE_CACHE = new Map();
const MAX_CACHE = 420;

export function clearCharacterSpriteCache() {
  SPRITE_CACHE.clear();
}

function px(ctx, x, y, col, w = 1, h = 1) {
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw <= 0 || ih <= 0) return;
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), iw, ih);
}

// True stepped pixel-art rounded rectangle (radius r=1..6 eliminates blocky square corners at 64px!)
function roundedPill(ctx, x, y, w, h, r, col) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw <= 0 || ih <= 0) return;
  const rad = Math.max(0, Math.min(Math.round(r), Math.floor(iw / 2), Math.floor(ih / 2)));
  ctx.fillStyle = col;
  if (rad <= 0) {
    ctx.fillRect(ix, iy, iw, ih);
    return;
  }
  for (let row = 0; row < ih; row++) {
    let inset = 0;
    if (row < rad) {
      const dy = rad - row - 0.5;
      inset = Math.max(0, Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy))));
    } else if (row >= ih - rad) {
      const dy = row - (ih - rad) + 0.5;
      inset = Math.max(0, Math.round(rad - Math.sqrt(Math.max(0, rad * rad - dy * dy))));
    }
    const rw = iw - inset * 2;
    if (rw > 0) ctx.fillRect(ix + inset, iy + row, rw, 1);
  }
}

function pill(ctx, x, y, w, h, col) {
  const r = Math.min(3, Math.max(1, Math.floor(Math.min(w, h) * 0.22)));
  roundedPill(ctx, x, y, w, h, r, col);
}

// Sculpted JRPG oval/tapered head shape (rounded crown + softly narrowing cheeks & chin!)
function sculptedHeadShape(ctx, hx, hy, hw, hh, isFem, skin) {
  const rows = Math.round(hh);
  const cx = hx + hw * 0.5;
  for (let r = 0; r < rows; r++) {
    const f = r / Math.max(1, rows - 1);
    let widthFrac = 1.0;
    if (f < 0.24) {
      // Gently rounded skull dome
      const u = (0.24 - f) / 0.24;
      widthFrac = Math.sqrt(Math.max(0.28, 1 - u * u * 0.65));
    } else if (f > 0.62) {
      // Softly tapered cheeks & chin (feminine slightly narrower chin!)
      const u = (f - 0.62) / 0.38;
      widthFrac = Math.max(isFem ? 0.42 : 0.52, 1 - u * u * (isFem ? 0.56 : 0.44));
    }
    const w = Math.max(4, Math.round(hw * widthFrac));
    const x = Math.round(cx - w * 0.5);
    const y = Math.round(hy + r);
    if (r === 0 || r === rows - 1) {
      px(ctx, x + 1, y, skin.out, Math.max(2, w - 2), 1);
    } else {
      px(ctx, x, y, skin.out, 1, 1);
      px(ctx, x + w - 1, y, skin.out, 1, 1);
      px(ctx, x + 1, y, skin.mid, Math.max(1, w - 2), 1);
      // Warm brow/cheek highlight on upper-left
      if (r >= 2 && r <= rows - 5 && w >= 8) {
        px(ctx, x + 2, y, skin.hi, Math.max(2, Math.floor((w - 5) * 0.48)), 1);
      }
      // Subtle jaw/right-side shadow
      if (r >= rows - 4) {
        px(ctx, x + 1, y, skin.sh, Math.max(1, w - 2), 1);
      } else if (w >= 7) {
        px(ctx, x + w - 2, y, skin.sh, 1, 1);
      }
    }
  }
}

// Selective-outline shaded pixel shape with smooth multi-pixel rounded corners
function shape(ctx, x, y, w, h, fill, hi, sh, out, radius) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  const iw = Math.round(w);
  const ih = Math.round(h);
  if (iw < 3 || ih < 3) {
    px(ctx, ix, iy, fill, iw, ih);
    return;
  }
  const r = radius !== undefined ? radius : Math.min(3, Math.max(1, Math.floor(Math.min(iw, ih) * 0.25)));
  roundedPill(ctx, ix, iy, iw, ih, r, out);
  roundedPill(ctx, ix + 1, iy + 1, iw - 2, ih - 2, Math.max(0, r - 1), fill);
  if (hi && iw >= 5 && ih >= 4) {
    const pad = Math.min(r + 1, Math.floor(iw / 3));
    px(ctx, ix + pad, iy + 1, hi, Math.max(1, iw - pad * 2), 1);
    if (ih >= 7) px(ctx, ix + Math.max(1, pad - 1), iy + 2, hi, Math.max(1, Math.floor((iw - pad * 2) * 0.55)), 1);
  }
  if (sh && iw >= 5 && ih >= 4) {
    const pad = Math.min(r + 1, Math.floor(iw / 3));
    px(ctx, ix + pad, iy + ih - 2, sh, Math.max(1, iw - pad * 2), 1);
    if (iw >= 6) px(ctx, ix + iw - 2, iy + Math.max(2, r), sh, 1, Math.max(1, ih - Math.max(4, r * 2)));
  }
}

// Tapered trapezoid / flared skirt or robe silhouette drawn row-by-row with crisp selective outline
function flaredPiece(ctx, centerX, topY, topW, botW, height, fill, hi, sh, out) {
  const rows = Math.max(2, Math.round(height));
  for (let r = 0; r < rows; r++) {
    const f = rows === 1 ? 0 : r / (rows - 1);
    const w = Math.round(topW + (botW - topW) * f);
    const x = Math.round(centerX - w * 0.5);
    const y = Math.round(topY + r);
    const isEdgeRow = r === 0 || r === rows - 1;
    if (isEdgeRow) {
      px(ctx, x + 1, y, out, Math.max(1, w - 2), 1);
    } else {
      px(ctx, x, y, out, 1, 1);
      px(ctx, x + w - 1, y, out, 1, 1);
      px(ctx, x + 1, y, fill, Math.max(1, w - 2), 1);
      if (hi && r <= 2 && w >= 6) {
        px(ctx, x + 2, y, hi, Math.max(1, Math.floor((w - 4) * 0.55)), 1);
      }
      if (sh && w >= 5) {
        px(ctx, x + w - 2, y, sh, 1, 1);
        if (r === rows - 2) px(ctx, x + 1, y, sh, Math.max(1, w - 2), 1);
      }
    }
  }
}

function pxLine(ctx, x0, y0, x1, y1, col, thickness = 1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
  ctx.fillStyle = col;
  const half = Math.floor(thickness / 2);
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    ctx.fillRect(Math.round(x0 + dx * f) - half, Math.round(y0 + dy * f) - half, thickness, thickness);
  }
}

export function dirToViewInfo(dir) {
  // Canonical views face Right/Front; West-facing directions mirror cleanly
  switch (dir) {
    case 'N':  return { view: 'back',       flip: 1 };
    case 'NE': return { view: 'back_diag',  flip: 1 };
    case 'NW': return { view: 'back_diag',  flip: -1 };
    case 'E':  return { view: 'side',       flip: 1 };
    case 'W':  return { view: 'side',       flip: -1 };
    case 'SE': return { view: 'front_diag', flip: 1 };
    case 'SW': return { view: 'front_diag', flip: -1 };
    case 'S':
    default:   return { view: 'front',      flip: 1 };
  }
}

function getAppearanceKey(app, view, pose, blink, sheathed) {
  return [
    app.body, app.skin, app.hairStyle, app.hairColor, app.facialHair, app.eyeColor,
    app.hat, app.eyewear, app.top, app.bottom, app.cape, app.boots,
    app.weapon, app.primaryDye, app.trimDye, app.cloakDye,
    view, pose, blink ? 1 : 0, sheathed ? 1 : 0
  ].join('|');
}

function resolveBootPalette(bootId, primary, trim) {
  switch (bootId) {
    case 'steel_sabatons':
      return { hi: '#f1f5f9', mid: '#94a3b8', sh: '#475569', out: '#1e293b', cuff: trim.mid };
    case 'riding_boots':
      return { hi: '#8c5a35', mid: '#59361e', sh: '#331d0e', out: '#170b04', cuff: '#a67044' };
    case 'gilded_slippers':
      return { hi: primary.hi, mid: primary.mid, sh: primary.sh, out: primary.out, cuff: trim.hi };
    case 'fur_boots':
      return { hi: '#7d563c', mid: '#4f3322', sh: '#2e1b10', out: '#170c06', cuff: '#f1f5f9' };
    case 'leather_boots':
    default:
      return { hi: '#9c6840', mid: '#694225', sh: '#3d2412', out: '#1c0f06', cuff: trim.sh };
  }
}

/**
 * Returns a cached 96x96 offscreen HTMLCanvasElement containing the rendered 64px sculpted character.
 */
export function getCharacter64Sprite(appearance, dir = 'S', pose = 'idle0', blink = false, sheathed = false) {
  const { view, flip } = dirToViewInfo(dir);
  const key = getAppearanceKey(appearance, view, pose, blink, sheathed);
  const cached = SPRITE_CACHE.get(key);
  if (cached) {
    return { canvas: cached, flip };
  }

  const canvas = document.createElement('canvas');
  canvas.width = CHAR_CANVAS_SIZE;
  canvas.height = CHAR_CANVAS_SIZE;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  renderCharacter64(ctx, appearance, view, pose, blink, sheathed);

  if (SPRITE_CACHE.size >= MAX_CACHE) {
    const oldestKey = SPRITE_CACHE.keys().next().value;
    SPRITE_CACHE.delete(oldestKey);
  }
  SPRITE_CACHE.set(key, canvas);
  return { canvas, flip };
}

/**
 * Renders a crisp zoomed bust portrait directly onto a target canvas context.
 */
export function drawHeroPortrait64(targetCtx, appearance, width, height, blink = false) {
  const { canvas } = getCharacter64Sprite(appearance, 'S', 'idle0', blink, true);
  targetCtx.imageSmoothingEnabled = false;
  targetCtx.clearRect(0, 0, width, height);
  // Warm gilded portrait backdrop
  const bg = targetCtx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#2a2238');
  bg.addColorStop(1, '#14121d');
  targetCtx.fillStyle = bg;
  targetCtx.fillRect(0, 0, width, height);
  const glow = targetCtx.createRadialGradient(width * 0.5, height * 0.42, 4, width * 0.5, height * 0.42, width * 0.55);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.22)');
  glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  targetCtx.fillStyle = glow;
  targetCtx.fillRect(0, 0, width, height);
  // Crop tightly around head, hat, neck & upper shoulders of our 96x96 canvas
  targetCtx.drawImage(canvas, 24, 14, 48, 48, 0, 0, width, height);
}

function renderCharacter64(ctx, app, view, pose, blink, sheathed) {
  const skin = byId(SKIN_TONES, app.skin);
  const hair = byId(HAIR_COLORS, app.hairColor);
  const eye = byId(EYE_COLORS, app.eyeColor);
  const primary = byId(DYE_SWATCHES, app.primaryDye);
  const trim = byId(TRIM_SWATCHES, app.trimDye);
  const cloak = byId(DYE_SWATCHES, app.cloakDye);
  const bootPal = resolveBootPalette(app.boots, primary, trim);

  const isFem = app.body === 'fem';
  const isBack = view === 'back';
  const isBackDiag = view === 'back_diag';
  const isSide = view === 'side';
  const isFrontDiag = view === 'front_diag';
  const isFront = view === 'front';

  // Parse articulated gait / action pose (zero waddling — smooth sinusoidal stride + natural vertical bounce!)
  let stride = 0;
  let liftF = 0;
  let liftB = 0;
  let bodyBob = 0;
  let leanX = 0;
  let sway = 0;
  let attackPhase = -1; // 0 = windup, 1 = strike, 2 = follow-through
  let isWave = pose === 'wave0' || pose === 'wave1';
  let isDash = pose === 'dash';

  if (pose.startsWith('walk')) {
    const idx = parseInt(pose.slice(4), 10) || 0;
    const rad = (idx / 8) * Math.PI * 2;
    stride = Math.sin(rad);
    liftF = Math.max(0, Math.cos(rad));
    liftB = Math.max(0, -Math.cos(rad));
    bodyBob = -Math.round(Math.abs(Math.sin(rad)) * 2);
    sway = Math.round(Math.sin(rad - 0.7) * 2.2);
  } else if (pose === 'idle1') {
    bodyBob = 1;
    sway = 1;
  } else if (isDash) {
    stride = 1;
    liftF = 0.8;
    bodyBob = -1;
    leanX = isSide || isFrontDiag ? 3 : 0;
    sway = -4;
  } else if (pose === 'action0' || pose === 'action1' || pose === 'action2') {
    attackPhase = parseInt(pose.slice(6), 10);
    bodyBob = attackPhase === 1 ? 1 : 0;
    leanX = attackPhase === 1 && !isBack && !isFront ? 3 : attackPhase === 0 ? -1 : 1;
    sway = attackPhase === 1 ? -3 : 1;
  } else if (isWave) {
    bodyBob = pose === 'wave1' ? -1 : 0;
  }

  const cx = CHAR_ORIGIN_X + leanX;
  const feetY = CHAR_FEET_Y + bodyBob;

  // Tailored 64px body geometry (genuinely distinct Masculine vs Feminine proportions!)
  const shoulderW = isSide ? (isFem ? 13 : 15) : isFem ? 17 : 21;
  const waistW = isSide ? (isFem ? 10 : 12) : isFem ? 12 : 16;
  const hipW = isSide ? (isFem ? 13 : 13) : isFem ? 17 : 16;
  const torsoTop = feetY - 37;
  const headW = isSide ? 17 : 19;
  const headH = 18;
  const headY = torsoTop - 18;
  const steel = { hi: '#f1f5f9', mid: '#b8c4d4', sh: '#64748b', out: '#223047' };
  const leather = { hi: '#b57b4a', mid: '#7d4d27', sh: '#4a2b14', out: '#211006' };

  // =========================================================================
  // 1. BACK GEAR / CAPE / WINGS (drawn BEHIND body when facing front/side)
  // =========================================================================
  const capeBehind = !isBack && !isBackDiag;
  const drawBackGear = () => {
    if (app.cape === 'none') return;
    const shiftX = isSide ? -7 : isFrontDiag ? -3 : isBackDiag ? 2 : 0;
    const cX = cx + shiftX + Math.round(sway * 0.6);

    if (app.cape === 'royal_cape') {
      const topW = isSide ? 11 : 18;
      const botW = isSide ? 16 : 25;
      flaredPiece(ctx, cX, torsoTop + 1, topW, botW, 27, cloak.mid, cloak.hi, cloak.sh, cloak.out);
      // Gilded royal cape hem trim
      px(ctx, cX - Math.round(botW * 0.42), torsoTop + 24, trim.mid, Math.round(botW * 0.84), 2);
      px(ctx, cX - Math.round(botW * 0.35), torsoTop + 24, trim.hi, Math.round(botW * 0.5), 1);
    } else if (app.cape === 'ranger_cloak') {
      const w = isSide ? 12 : 19;
      flaredPiece(ctx, cX, torsoTop + 1, w - 3, w + 4, 24, cloak.mid, cloak.hi, cloak.sh, cloak.out);
      // Split notched travel hem
      px(ctx, cX - 2, torsoTop + 21, 'rgba(0,0,0,0)', 4, 4);
      ctx.clearRect(Math.round(cX - 1), Math.round(torsoTop + 21), 3, 5);
    } else if (app.cape === 'fur_mantle') {
      const topW = isSide ? 13 : 21;
      const botW = isSide ? 16 : 24;
      flaredPiece(ctx, cX, torsoTop + 3, topW, botW, 24, cloak.mid, cloak.hi, cloak.sh, cloak.out);
      // Plush snow-white wolf-fur shoulder mantle
      shape(ctx, cX - Math.round(topW * 0.56), torsoTop - 2, Math.round(topW * 1.12), 7, '#e2e8f0', '#ffffff', '#94a3b8', '#334155');
    } else if (app.cape === 'seraph_wings') {
      const flap = Math.round(sway * 0.5);
      // Left & right luminous feathered cosmetic wings
      if (!isSide) {
        shape(ctx, cx - 22, torsoTop - 4 + flap, 14, 10, '#f8fafc', '#ffffff', '#cbd5e1', '#64748b');
        shape(ctx, cx - 20, torsoTop + 4 + flap, 12, 9, '#e0f2fe', '#ffffff', '#93c5fd', '#475569');
        shape(ctx, cx + 8, torsoTop - 4 - flap, 14, 10, '#f8fafc', '#ffffff', '#cbd5e1', '#64748b');
        shape(ctx, cx + 8, torsoTop + 4 - flap, 12, 9, '#e0f2fe', '#ffffff', '#93c5fd', '#475569');
      } else {
        shape(ctx, cx - 18, torsoTop - 4 + flap, 14, 12, '#f8fafc', '#ffffff', '#cbd5e1', '#64748b');
        shape(ctx, cx - 16, torsoTop + 5 + flap, 12, 10, '#e0f2fe', '#ffffff', '#93c5fd', '#475569');
      }
    } else if (app.cape === 'leather_pack') {
      const packX = isSide ? cx - 11 : cx - 8;
      shape(ctx, packX, torsoTop + 2, isSide ? 9 : 16, 15, leather.mid, leather.hi, leather.sh, leather.out);
      // Rolled cloth bedroll strapped on top
      shape(ctx, packX - 1, torsoTop - 1, isSide ? 11 : 18, 5, cloak.mid, cloak.hi, cloak.sh, cloak.out);
      px(ctx, packX + 3, torsoTop + 6, trim.hi, 3, 2);
      if (!isSide) px(ctx, packX + 10, torsoTop + 6, trim.hi, 3, 2);
    }
  };

  if (capeBehind) drawBackGear();

  // Sheathed greatsword/staff/bow resting cleanly diagonally across back when sheathed!
  if (sheathed && app.weapon !== 'unarmed' && capeBehind) {
    drawSheathedBackWeapon(ctx, app.weapon, cx, torsoTop, primary, trim, isSide);
  }

  // =========================================================================
  // 2. BACK FLOWING HAIR (behind shoulders for front/side views)
  // =========================================================================
  if (!isBack && !isBackDiag) {
    if (app.hairStyle === 'long') {
      flaredPiece(ctx, cx + Math.round(sway * 0.45), headY + 7, headW + 2, headW + 6, 23, hair.sh, hair.mid, hair.out, hair.out);
    } else if (app.hairStyle === 'ponytail') {
      const pX = cx + (isSide ? -12 : isFrontDiag ? -10 : -8) + sway;
      shape(ctx, pX, headY + 3, 7, 18, hair.mid, hair.hi, hair.sh, hair.out);
      px(ctx, pX + 1, headY + 3, trim.hi, 5, 2);
    } else if (app.hairStyle === 'braids') {
      const bOff = Math.round(sway * 0.35);
      shape(ctx, cx - 11 + bOff, headY + 8, 5, 18, hair.mid, hair.hi, hair.sh, hair.out);
      px(ctx, cx - 10 + bOff, headY + 23, trim.hi, 3, 2);
      if (!isSide) {
        shape(ctx, cx + 6 + bOff, headY + 8, 5, 18, hair.mid, hair.hi, hair.sh, hair.out);
        px(ctx, cx + 7 + bOff, headY + 23, trim.hi, 3, 2);
      }
    }
  }

  // =========================================================================
  // 3. BACK ARM (swings smoothly opposite front leg!)
  // =========================================================================
  const armSwing = Math.round(stride * 4);
  const sleevePal = getTopSleevePalette(app.top, primary, steel, leather);
  const drawArm = (ax, ay, isFrontArm) => {
    const armW = isFem ? 5 : 6;
    const sPal = isFrontArm ? sleevePal : { hi: sleevePal.mid, mid: sleevePal.sh, sh: sleevePal.out, out: sleevePal.out };
    shape(ctx, ax, ay, armW, 11, sPal.mid, sPal.hi, sPal.sh, sPal.out);
    if (app.top === 'tavern_vest') {
      // Rolled linen sleeves showing forearm skin
      shape(ctx, ax, ay + 6, armW, 6, skin.mid, skin.hi, skin.sh, skin.out);
    } else {
      // Decorative cuff & hand
      px(ctx, ax + 1, ay + 8, trim.mid, armW - 2, 2);
      shape(ctx, ax + 0.5, ay + 9.5, armW - 1, 5, skin.mid, skin.hi, skin.sh, skin.out);
    }
  };

  if (!isSide) {
    const backArmX = cx - Math.round(shoulderW * 0.5) - (isFem ? 4 : 5);
    const backArmY = torsoTop + 2 - Math.round(armSwing * 0.65);
    drawArm(backArmX, backArmY, false);
    // Offhand Shield / Tome held cleanly in left hand on front/front-diag views!
    if (!sheathed && (app.weapon === 'sword_shield' || app.weapon === 'lantern_tome' || app.weapon === 'twin_daggers')) {
      drawOffhandItem(ctx, app.weapon, backArmX - 2, backArmY + 8, primary, trim, attackPhase, isBack);
    }
  }

  // =========================================================================
  // 4. ARTICULATED LEGS & BOOTS (Zero-waddle 8-way stride!)
  // =========================================================================
  const legW = isFem ? 6 : 7;
  const spreadX = isSide ? 1 : isFem ? 3.5 : 4.2;
  const sideStride = isSide ? Math.round(stride * 5.5) : isFrontDiag || isBackDiag ? Math.round(stride * 2.6) : 0;
  const vertStride = !isSide ? Math.round(stride * 2.2) : 0;

  const backLegX = cx - spreadX - legW * 0.5 - sideStride;
  const backLegY = feetY - 18 - Math.round(liftB * 3) - vertStride;
  const frontLegX = cx + spreadX - legW * 0.5 + sideStride;
  const frontLegY = feetY - 18 - Math.round(liftF * 3) + vertStride;

  const trouserCol =
    app.bottom === 'plate_greaves'
      ? steel
      : app.bottom === 'adventurer_trousers' || app.bottom === 'duster_tails'
        ? { hi: '#5a667a', mid: '#3a4354', sh: '#232936', out: '#11151f' }
        : { hi: skin.hi, mid: skin.mid, sh: skin.sh, out: skin.out };

  const drawLegAndBoot = (lx, ly, isFrontLeg) => {
    const legFill = isFrontLeg ? trouserCol.mid : trouserCol.sh;
    shape(ctx, lx, ly, legW, 11, legFill, trouserCol.hi, trouserCol.sh, trouserCol.out);
    if (app.bottom === 'plate_greaves') {
      // Knee guard cop
      px(ctx, lx + 1, ly + 4, trim.mid, legW - 2, 2);
      px(ctx, lx + 2, ly + 4, trim.hi, Math.max(1, legW - 4), 1);
    }
    const bootH = app.boots === 'riding_boots' ? 11 : app.boots === 'gilded_slippers' ? 7 : 9;
    const bootY = ly + (18 - bootH);
    const bootW = legW + (isSide ? 2 : 0.5);
    shape(ctx, lx - (isSide ? 0.5 : 0.25), bootY, bootW, bootH, bootPal.mid, bootPal.hi, bootPal.sh, bootPal.out);
    // Boot cuff & sole
    px(ctx, lx + 1, bootY + 1, bootPal.cuff, Math.max(2, bootW - 2), app.boots === 'fur_boots' ? 3 : 2);
    px(ctx, lx + 1, ly + 17, bootPal.out, bootW - 1, 1);
  };

  drawLegAndBoot(backLegX, backLegY, false);
  drawLegAndBoot(frontLegX, frontLegY, true);

  // =========================================================================
  // 5. SCULPTED TORSO + 10 DISTINCT TOPS + 6 DISTINCT BOTTOMS!
  // =========================================================================
  const drawLowerGarment = () => {
    const skirtSway = Math.round(stride * 1.4);
    if (app.bottom === 'pleated_skirt') {
      const topW = waistW + 2;
      const botW = (isFem ? hipW + 7 : hipW + 4);
      flaredPiece(ctx, cx + skirtSway * 0.4, torsoTop + 14, topW, botW, 12, primary.mid, primary.hi, primary.sh, primary.out);
      px(ctx, cx - Math.round(botW * 0.42), torsoTop + 23, trim.mid, Math.round(botW * 0.84), 2);
      // Pleat lines
      px(ctx, cx - 3, torsoTop + 16, primary.sh, 1, 7);
      px(ctx, cx + 3, torsoTop + 16, primary.sh, 1, 7);
    } else if (app.bottom === 'arcane_robe_hem') {
      const topW = waistW + 2;
      const botW = hipW + 6;
      flaredPiece(ctx, cx + skirtSway * 0.3, torsoTop + 13, topW, botW, 18, primary.mid, primary.hi, primary.sh, primary.out);
      px(ctx, cx - Math.round(botW * 0.42), torsoTop + 28, trim.hi, Math.round(botW * 0.84), 2);
      if (!isBack) {
        // Central embroidered arcane stole strip
        shape(ctx, cx - 3, torsoTop + 13, 6, 17, cloak.mid, cloak.hi, cloak.sh, cloak.out);
        px(ctx, cx - 1, torsoTop + 17, trim.hi, 2, 10);
      }
    } else if (app.bottom === 'duster_tails') {
      const tailW = isSide ? 8 : 7;
      flaredPiece(ctx, cx - (isSide ? 3 : 5), torsoTop + 13, tailW - 1, tailW + 2, 14, primary.mid, primary.hi, primary.sh, primary.out);
      if (!isSide) {
        flaredPiece(ctx, cx + 5, torsoTop + 13, tailW - 1, tailW + 2, 14, primary.mid, primary.hi, primary.sh, primary.out);
      }
    } else if (app.bottom === 'festival_gown') {
      const topW = waistW + 2;
      const botW = (isFem ? hipW + 10 : hipW + 7);
      flaredPiece(ctx, cx + skirtSway * 0.3, torsoTop + 13, topW, botW, 20, primary.mid, primary.hi, primary.sh, primary.out);
      if (!isBack) {
        flaredPiece(ctx, cx, torsoTop + 14, 5, 9, 18, '#fff7ed', '#ffffff', '#e7d5be', primary.sh);
        px(ctx, cx - 1, torsoTop + 16, trim.mid, 2, 14);
      }
      px(ctx, cx - Math.round(botW * 0.44), torsoTop + 30, trim.hi, Math.round(botW * 0.88), 2);
    }
  };

  drawLowerGarment();

  // Upper Torso & Waist Taper (all 10 unique silhouettes!)
  const torsoBasePal = getTopBodyPalette(app.top, primary, steel, leather);
  shape(ctx, cx - Math.round(shoulderW * 0.5), torsoTop, shoulderW, 11, torsoBasePal.mid, torsoBasePal.hi, torsoBasePal.sh, torsoBasePal.out);
  shape(ctx, cx - Math.round(waistW * 0.5), torsoTop + 7, waistW, 9, torsoBasePal.mid, torsoBasePal.hi, torsoBasePal.sh, torsoBasePal.out);

  const chestShift = isFrontDiag ? 2 : isSide ? 3 : 0;

  if (app.top === 'vanguard_plate') {
    // Beveled breastplate + embossed gold crest + sculpted steel pauldrons!
    if (!isBack) {
      px(ctx, cx - 2 + chestShift, torsoTop + 3, trim.hi, 3, 6);
      px(ctx, cx - 4 + chestShift, torsoTop + 5, trim.hi, 7, 2);
    }
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 3, torsoTop - 1, 7, 7, steel.mid, steel.hi, steel.sh, steel.out);
    shape(ctx, cx + Math.round(shoulderW * 0.5) - 4, torsoTop - 1, 7, 7, steel.mid, steel.hi, steel.sh, steel.out);
    px(ctx, cx - Math.round(shoulderW * 0.5) - 1, torsoTop + 4, trim.mid, 4, 2);
    px(ctx, cx + Math.round(shoulderW * 0.5) - 3, torsoTop + 4, trim.mid, 4, 2);
  } else if (app.top === 'paladin_tabard') {
    // Ivory surcoat with radiant sunburst crest + winged pauldrons
    shape(ctx, cx - Math.round(waistW * 0.5) + 1, torsoTop + 1, waistW - 2, 14, '#f8fafc', '#ffffff', '#cbd5e1', '#475569');
    if (!isBack) {
      px(ctx, cx - 1 + chestShift, torsoTop + 3, trim.mid, 3, 7);
      px(ctx, cx - 3 + chestShift, torsoTop + 5, trim.hi, 7, 2);
    }
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 3, torsoTop - 2, 7, 7, trim.mid, trim.hi, trim.sh, steel.out);
    shape(ctx, cx + Math.round(shoulderW * 0.5) - 4, torsoTop - 2, 7, 7, trim.mid, trim.hi, trim.sh, steel.out);
  } else if (app.top === 'ranger_duster') {
    // Wrapped high scout scarf + asymmetrical leather shoulder guard + diagonal strap
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 2, torsoTop - 1, 7, 6, leather.mid, leather.hi, leather.sh, leather.out);
    if (!isBack) {
      pxLine(ctx, cx - 6, torsoTop + 2, cx + 6, torsoTop + 12, leather.sh, 2);
      px(ctx, cx + chestShift, torsoTop + 6, trim.hi, 2, 2);
    }
    shape(ctx, cx - Math.round(shoulderW * 0.48), torsoTop - 2, Math.round(shoulderW * 0.96), 5, cloak.mid, cloak.hi, cloak.sh, cloak.out);
    shape(ctx, cx - Math.round(shoulderW * 0.42) + Math.round(sway * 0.5), torsoTop + 2, 5, 9, cloak.mid, cloak.hi, cloak.sh, cloak.out);
  } else if (app.top === 'arcane_mantle') {
    // High-collar gilded mage shoulder mantle + luminous crystal brooch
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 2, torsoTop - 2, shoulderW + 4, 6, cloak.mid, cloak.hi, cloak.sh, cloak.out);
    px(ctx, cx - Math.round(shoulderW * 0.44), torsoTop + 2, trim.hi, Math.round(shoulderW * 0.88), 2);
    if (!isBack) {
      px(ctx, cx - 2 + chestShift, torsoTop + 2, trim.hi, 4, 4);
      px(ctx, cx - 1 + chestShift, torsoTop + 3, '#38bdf8', 2, 2);
    }
  } else if (app.top === 'noble_doublet') {
    // Velvet jacket + ruffled cream lace jabot + diagonal gold sash
    if (!isBack) {
      shape(ctx, cx - 3 + chestShift, torsoTop + 1, 6, 8, '#fffdf5', '#ffffff', '#dfd5c3', '#786958');
      px(ctx, cx - 5 + chestShift, torsoTop + 4, trim.hi, 2, 1);
      px(ctx, cx + 3 + chestShift, torsoTop + 4, trim.hi, 2, 1);
      px(ctx, cx - 5 + chestShift, torsoTop + 8, trim.hi, 2, 1);
      px(ctx, cx + 3 + chestShift, torsoTop + 8, trim.hi, 2, 1);
    }
  } else if (app.top === 'tavern_vest') {
    // Relaxed cream linen shirt under open chestnut leather vest!
    shape(ctx, cx - Math.round(shoulderW * 0.46), torsoTop, Math.round(shoulderW * 0.92), 14, '#f5efe2', '#ffffff', '#d6cab4', '#5c5040');
    shape(ctx, cx - Math.round(shoulderW * 0.48), torsoTop + 1, 6, 13, leather.mid, leather.hi, leather.sh, leather.out);
    shape(ctx, cx + Math.round(shoulderW * 0.48) - 6, torsoTop + 1, 6, 13, leather.mid, leather.hi, leather.sh, leather.out);
  } else if (app.top === 'sailor_peacoat') {
    // Valenhold maritime double-breasted coat + cream neckerchief + twin brass buttons
    if (!isBack) {
      shape(ctx, cx - 4 + chestShift, torsoTop, 8, 5, '#faf4e6', '#ffffff', '#d6ccb8', '#52493d');
      px(ctx, cx - 1 + chestShift, torsoTop + 3, '#dc2626', 2, 3);
      for (const by of [6, 9]) {
        px(ctx, cx - 4 + chestShift, torsoTop + by, trim.hi, 2, 1);
        px(ctx, cx + 2 + chestShift, torsoTop + by, trim.hi, 2, 1);
      }
    }
  } else if (app.top === 'sylvan_tunic') {
    // Asymmetric leaf-stitched shoulder wrap + woodland brooch
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 1, torsoTop - 1, 9, 6, '#227a48', '#4ade80', '#14532d', '#092615');
    if (!isBack) {
      pxLine(ctx, cx - 6, torsoTop + 3, cx + 5, torsoTop + 11, '#86efac', 1);
      px(ctx, cx - 3 + chestShift, torsoTop + 2, trim.hi, 3, 3);
    }
  } else if (app.top === 'festival_bodice') {
    // Sculpted corset bodice + lace neckline + gilded waist sash & puffed velvet shoulders!
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 2, torsoTop - 1, 6, 6, primary.hi, '#ffffff', primary.mid, primary.out);
    shape(ctx, cx + Math.round(shoulderW * 0.5) - 4, torsoTop - 1, 6, 6, primary.hi, '#ffffff', primary.mid, primary.out);
    if (!isBack) {
      px(ctx, cx - 4 + chestShift, torsoTop + 1, '#fff5f8', 8, 3);
      px(ctx, cx - 2 + chestShift, torsoTop + 5, trim.hi, 4, 6);
      px(ctx, cx - 1 + chestShift, torsoTop + 6, primary.mid, 2, 4);
    }
  } else if (app.top === 'shadow_brigandine') {
    // Dark studded brigandine + crimson diagonal harness + spiked left pauldron
    shape(ctx, cx - Math.round(shoulderW * 0.5) - 3, torsoTop - 2, 7, 7, '#334155', '#64748b', '#0f172a', '#020617');
    px(ctx, cx - Math.round(shoulderW * 0.5) - 4, torsoTop - 3, '#cbd5e1', 2, 3);
    if (!isBack) {
      pxLine(ctx, cx - 6, torsoTop + 2, cx + 6, torsoTop + 12, cloak.mid, 2);
      px(ctx, cx - 3 + chestShift, torsoTop + 4, '#94a3b8', 1, 1);
      px(ctx, cx + 3 + chestShift, torsoTop + 4, '#94a3b8', 1, 1);
      px(ctx, cx - 3 + chestShift, torsoTop + 9, '#94a3b8', 1, 1);
      px(ctx, cx + 3 + chestShift, torsoTop + 9, '#94a3b8', 1, 1);
    }
  }

  // Sculpted Waist Belt & Buckle (grounds top to bottom cleanly!)
  px(ctx, cx - Math.round(waistW * 0.5) - 1, torsoTop + 12, '#2e1b0e', waistW + 2, 3);
  px(ctx, cx - Math.round(waistW * 0.5), torsoTop + 12, '#59371e', waistW, 2);
  if (!isBack) {
    px(ctx, cx - 2 + chestShift, torsoTop + 12, trim.mid, 4, 3);
    px(ctx, cx - 1 + chestShift, torsoTop + 12, trim.hi, 2, 1);
  }

  // If facing NORTH / BACK-DIAG, draw cape & sheathed weapons OVER the back!
  if (!capeBehind) {
    drawBackGear();
    if (sheathed && app.weapon !== 'unarmed') {
      drawSheathedBackWeapon(ctx, app.weapon, cx, torsoTop, primary, trim, isSide);
    }
  }

  // =========================================================================
  // 6. FRONT ARM + DRAWN WEAPON / ANIMATED ACTION SWING!
  // =========================================================================
  const frontArmX = isSide
    ? cx - 2 + Math.round(armSwing * 0.9)
    : cx + Math.round(shoulderW * 0.5) - (isFem ? 1 : 1.5);
  let frontArmY = torsoTop + 2 + (isSide ? 0 : Math.round(armSwing * 0.65));

  if (isWave) {
    // Cheerful raised wave hand!
    const wLift = pose === 'wave1' ? -11 : -9;
    shape(ctx, frontArmX, torsoTop + wLift, isFem ? 5 : 6, 11, sleevePal.mid, sleevePal.hi, sleevePal.sh, sleevePal.out);
    shape(ctx, frontArmX + 0.5, torsoTop + wLift - 3, isFem ? 4 : 5, 5, skin.mid, skin.hi, skin.sh, skin.out);
  } else {
    if (attackPhase === 0) frontArmY -= 4;
    if (attackPhase === 1) frontArmY += 1;
    drawArm(frontArmX, frontArmY, true);
  }

  if (!sheathed && app.weapon !== 'unarmed' && !isWave) {
    drawMainWeapon(ctx, app.weapon, frontArmX + 3, frontArmY + 10, primary, trim, view, attackPhase);
  }

  // =========================================================================
  // 7. EXPRESSIVE 64PX HEAD, NECK, COLORED EYES, BLINK, FACIAL HAIR & EYEWEAR
  // =========================================================================
  // Neck connecting jaw to collar
  px(ctx, cx - 3, torsoTop - 3, skin.sh, 6, 4);
  px(ctx, cx - 2, torsoTop - 3, skin.mid, 4, 3);

  const hx = cx - Math.round(headW * 0.5);
  // Sculpted tapered oval JRPG face (rounded crown + softly narrowing cheeks & chin!)
  sculptedHeadShape(ctx, hx, headY, headW, headH, isFem, skin);

  if (!isBack && !isBackDiag) {
    const faceShift = isSide ? 4 : isFrontDiag ? 2 : 0;
    const eyeY = headY + 8;
    const eyeW = isSide ? 3 : 4;
    const eyeH = isFem ? 4 : 3;

    const drawExpressiveEye = (ex) => {
      if (blink) {
        px(ctx, ex, eyeY + 2, skin.out, eyeW, 1);
        return;
      }
      // Crisp white sclera + colored iris + pupil + 1px white sparkle!
      px(ctx, ex, eyeY, '#f8fafc', eyeW, eyeH);
      px(ctx, ex + (isSide ? 1 : 1), eyeY, eye.hex, Math.max(2, eyeW - 1), eyeH);
      px(ctx, ex + (isSide ? 1 : 1), eyeY + 1, '#0f172a', Math.max(1, eyeW - 2), Math.max(1, eyeH - 1));
      px(ctx, ex + 1, eyeY, '#ffffff', 1, 1);
      // Shaped eyebrow matching hair
      px(ctx, ex, eyeY - 2, hair.sh, eyeW, 1);
      // Subtle feminine upper lash wing
      if (isFem) {
        px(ctx, ex - 1, eyeY, '#26140c', eyeW + 1, 1);
      }
    };

    if (isSide) {
      drawExpressiveEye(cx + 3);
    } else {
      drawExpressiveEye(cx - 6 + faceShift);
      drawExpressiveEye(cx + 2 + faceShift);
    }

    // Subtle cheek blush (feminine / porcelain warmth) & nose/mouth hint
    if (isFem) {
      ctx.fillStyle = 'rgba(244, 114, 144, 0.28)';
      if (!isSide) px(ctx, cx - 7 + faceShift, eyeY + eyeH + 1, 'rgba(244, 114, 144, 0.28)', 3, 2);
      px(ctx, cx + (isSide ? 2 : 4) + faceShift, eyeY + eyeH + 1, 'rgba(244, 114, 144, 0.28)', 3, 2);
    }
    // Gentle mouth pixel
    px(ctx, cx - 1 + faceShift, headY + 14, skin.out, 3, 1);

    // Optional Facial Hair
    if (app.facialHair === 'stubble') {
      ctx.fillStyle = 'rgba(40, 26, 18, 0.28)';
      px(ctx, hx + 2, headY + 13, 'rgba(40, 26, 18, 0.26)', headW - 4, 4);
    } else if (app.facialHair === 'beard') {
      shape(ctx, hx + 1, headY + 12, headW - 2, 7, hair.mid, hair.hi, hair.sh, hair.out);
      px(ctx, cx - 2 + faceShift, headY + 13, skin.mid, 4, 2);
    } else if (app.facialHair === 'mustache') {
      px(ctx, cx - 4 + faceShift, headY + 12, hair.out, 8, 2);
      px(ctx, cx - 3 + faceShift, headY + 12, hair.mid, 6, 1);
    }

    // Eyewear / Face Accessories
    if (app.eyewear === 'spectacles') {
      if (isSide) {
        px(ctx, cx + 2, eyeY - 1, '#d97706', 5, 1);
        px(ctx, cx + 2, eyeY + eyeH, '#d97706', 5, 1);
        px(ctx, cx + 2, eyeY, 'rgba(186, 230, 253, 0.35)', 4, eyeH);
      } else {
        for (const gx of [cx - 7 + faceShift, cx + 1 + faceShift]) {
          px(ctx, gx, eyeY - 1, '#d97706', 6, 1);
          px(ctx, gx, eyeY + eyeH, '#d97706', 6, 1);
          px(ctx, gx, eyeY, '#d97706', 1, eyeH);
          px(ctx, gx + 5, eyeY, '#d97706', 1, eyeH);
          px(ctx, gx + 1, eyeY, 'rgba(186, 230, 253, 0.3)', 4, eyeH);
        }
        px(ctx, cx - 1 + faceShift, eyeY + 1, '#d97706', 2, 1);
      }
    } else if (app.eyewear === 'goggles') {
      const gy = headY + 3;
      px(ctx, hx, gy + 1, '#3b2414', headW, 2);
      shape(ctx, cx - 7 + faceShift, gy - 1, 6, 5, '#38bdf8', '#e0f2fe', '#0284c7', '#78350f');
      if (!isSide) shape(ctx, cx + 1 + faceShift, gy - 1, 6, 5, '#38bdf8', '#e0f2fe', '#0284c7', '#78350f');
    } else if (app.eyewear === 'monocle') {
      const mx = isSide ? cx + 2 : cx + 1 + faceShift;
      px(ctx, mx, eyeY - 1, '#fde047', 6, 1);
      px(ctx, mx, eyeY + eyeH, '#fde047', 6, 1);
      px(ctx, mx + 5, eyeY, '#fde047', 1, eyeH + 4);
      px(ctx, mx + 1, eyeY, 'rgba(254, 249, 195, 0.35)', 4, eyeH);
    } else if (app.eyewear === 'mask') {
      px(ctx, hx + 1, eyeY - 1, '#1e1b2e', headW - 2, eyeH + 2);
      px(ctx, cx - 6 + faceShift, eyeY + 1, eye.hi, 3, 2);
      if (!isSide) px(ctx, cx + 2 + faceShift, eyeY + 1, eye.hi, 3, 2);
    }
  }

  // =========================================================================
  // 8. SCULPTED MULTI-LAYER HAIR (8 distinct styles!)
  // =========================================================================
  const hideCrownForHelm = app.hat === 'steel_helm';
  if (!hideCrownForHelm) {
    if (isBack || isBackDiag) {
      // Full lush back hair
      shape(ctx, hx - 1, headY - 2, headW + 2, headH + 2, hair.mid, hair.hi, hair.sh, hair.out);
      px(ctx, hx + 3, headY + 1, hair.hi, headW - 6, 2);
      if (app.hairStyle === 'long') {
        flaredPiece(ctx, cx + Math.round(sway * 0.5), headY + 8, headW + 2, headW + 5, 22, hair.mid, hair.hi, hair.sh, hair.out);
      } else if (app.hairStyle === 'ponytail') {
        shape(ctx, cx - 4 + sway, headY + 4, 8, 20, hair.mid, hair.hi, hair.sh, hair.out);
        px(ctx, cx - 3 + Math.round(sway * 0.3), headY + 3, trim.hi, 6, 2);
      } else if (app.hairStyle === 'braids') {
        shape(ctx, cx - 9 + Math.round(sway * 0.4), headY + 9, 5, 19, hair.mid, hair.hi, hair.sh, hair.out);
        shape(ctx, cx + 4 + Math.round(sway * 0.4), headY + 9, 5, 19, hair.mid, hair.hi, hair.sh, hair.out);
        px(ctx, cx - 8 + Math.round(sway * 0.4), headY + 25, trim.hi, 3, 2);
        px(ctx, cx + 5 + Math.round(sway * 0.4), headY + 25, trim.hi, 3, 2);
      } else if (app.hairStyle === 'bun') {
        shape(ctx, cx - 5, headY - 6, 10, 8, hair.mid, hair.hi, hair.sh, hair.out);
        px(ctx, cx - 4, headY, trim.hi, 8, 2);
      }
    } else {
      // Front/Side Crown + Gloss Highlight + Bangs
      shape(ctx, hx - 1, headY - 3, headW + 2, 9, hair.mid, hair.hi, hair.sh, hair.out);
      px(ctx, hx + 3, headY - 1, hair.hi, headW - 6, 2);

      if (app.hairStyle === 'spiky') {
        shape(ctx, hx - 2, headY - 6, 6, 6, hair.mid, hair.hi, hair.sh, hair.out);
        shape(ctx, cx - 3, headY - 7, 7, 7, hair.mid, hair.hi, hair.sh, hair.out);
        shape(ctx, cx + 3, headY - 5, 6, 6, hair.mid, hair.hi, hair.sh, hair.out);
      } else if (app.hairStyle === 'bun') {
        shape(ctx, cx - 4, headY - 7, 8, 6, hair.mid, hair.hi, hair.sh, hair.out);
        px(ctx, cx - 3, headY - 2, trim.hi, 6, 2);
      } else if (app.hairStyle === 'ponytail') {
        px(ctx, cx - 3, headY - 4, trim.hi, 6, 2);
      } else if (app.hairStyle === 'bob') {
        shape(ctx, hx - 2, headY + 2, 5, 15, hair.mid, hair.hi, hair.sh, hair.out);
        if (!isSide) shape(ctx, hx + headW - 3, headY + 2, 5, 14, hair.mid, hair.hi, hair.sh, hair.out);
      }

      // Framing temple locks
      const sideLen = app.hairStyle === 'long' ? 14 : app.hairStyle === 'crop' ? 6 : 9;
      px(ctx, hx - 1, headY + 4, hair.mid, 3, sideLen);
      px(ctx, hx - 1, headY + 4, hair.out, 1, sideLen);
      if (!isSide) {
        px(ctx, hx + headW - 2, headY + 4, hair.mid, 3, sideLen);
        px(ctx, hx + headW, headY + 4, hair.out, 1, sideLen);
      }
      // Sculpted bangs tips
      if (app.hairStyle !== 'crop') {
        px(ctx, hx + 3, headY + 5, hair.mid, 3, 3);
        px(ctx, hx + 8, headY + 5, hair.sh, 4, 3);
        if (!isSide) px(ctx, hx + 13, headY + 5, hair.mid, 3, 2);
      }
    }
  }

  // =========================================================================
  // 9. HEADGEAR / HATS (8 distinct RPG hats!)
  // =========================================================================
  drawHat64(ctx, app.hat, cx, hx, headY, headW, headH, primary, trim, cloak, steel, isBack, isBackDiag, isSide, sway);
}

function getTopBodyPalette(top, primary, steel, leather) {
  if (top === 'vanguard_plate') return steel;
  if (top === 'paladin_tabard') return { hi: '#ffffff', mid: '#e2e8f0', sh: '#94a3b8', out: '#334155' };
  if (top === 'shadow_brigandine') return { hi: '#475569', mid: '#262f3f', sh: '#111827', out: '#030712' };
  if (top === 'tavern_vest') return leather;
  return primary;
}

function getTopSleevePalette(top, primary, steel, leather) {
  if (top === 'vanguard_plate' || top === 'paladin_tabard') return steel;
  if (top === 'tavern_vest') return { hi: '#ffffff', mid: '#f5efe2', sh: '#cfc2aa', out: '#5c5040' };
  if (top === 'shadow_brigandine') return { hi: '#475569', mid: '#262f3f', sh: '#111827', out: '#030712' };
  return primary;
}

function drawHat64(ctx, hat, cx, hx, headY, headW, headH, primary, trim, cloak, steel, isBack, isBackDiag, isSide, sway) {
  if (hat === 'none') return;
  if (hat === 'steel_helm') {
    // Flowing dyed knight plume atop open-faced barbute helm
    shape(ctx, cx - 3 + Math.round(sway * 0.5), headY - 10, 8, 9, cloak.mid, cloak.hi, cloak.sh, cloak.out);
    shape(ctx, hx - 1, headY - 4, headW + 2, 10, steel.mid, steel.hi, steel.sh, steel.out);
    px(ctx, hx, headY + 4, trim.mid, headW, 2);
    // Cheek guards
    if (isBack || isBackDiag) {
      shape(ctx, hx - 1, headY + 3, headW + 2, 13, steel.mid, steel.hi, steel.sh, steel.out);
    } else {
      shape(ctx, hx - 1, headY + 4, 4, 11, steel.mid, steel.hi, steel.sh, steel.out);
      if (!isSide) shape(ctx, hx + headW - 3, headY + 4, 4, 11, steel.mid, steel.hi, steel.sh, steel.out);
    }
  } else if (hat === 'ranger_hood') {
    shape(ctx, hx - 2, headY - 4, headW + 4, 10, primary.mid, primary.hi, primary.sh, primary.out);
    px(ctx, hx - 1, headY + 4, trim.mid, headW + 2, 2);
    if (isBack || isBackDiag) {
      shape(ctx, hx - 2, headY + 2, headW + 4, 16, primary.mid, primary.hi, primary.sh, primary.out);
    } else {
      shape(ctx, hx - 2, headY + 3, 4, 13, primary.mid, primary.hi, primary.sh, primary.out);
      if (!isSide) shape(ctx, hx + headW - 2, headY + 3, 4, 13, primary.mid, primary.hi, primary.sh, primary.out);
    }
  } else if (hat === 'archmage_hat') {
    // Wide witch/wizard brim + crooked conical spire + gold buckle band
    shape(ctx, hx - 6, headY + 1, headW + 12, 5, primary.mid, primary.hi, primary.sh, primary.out);
    flaredPiece(ctx, cx, headY - 10, 6, headW + 2, 12, primary.mid, primary.hi, primary.sh, primary.out);
    shape(ctx, cx - 2 + Math.round(sway * 0.4), headY - 14, 7, 6, primary.mid, primary.hi, primary.sh, primary.out);
    px(ctx, hx, headY - 1, trim.mid, headW, 3);
    if (!isBack) px(ctx, cx - 2, headY - 2, trim.hi, 4, 4);
  } else if (hat === 'gold_circlet') {
    px(ctx, hx, headY + 1, trim.out || '#78350f', headW, 3);
    px(ctx, hx + 1, headY + 1, trim.mid, headW - 2, 2);
    px(ctx, hx + 2, headY + 1, trim.hi, headW - 4, 1);
    if (!isBack) {
      px(ctx, cx - 2, headY - 1, trim.hi, 4, 4);
      px(ctx, cx - 1, headY, '#38bdf8', 2, 2);
      px(ctx, cx - 1, headY, '#ffffff', 1, 1);
    }
  } else if (hat === 'feathered_cap') {
    // Tall cavalier feather + rakish brimmed cap
    shape(ctx, cx + 5 + Math.round(sway * 0.4), headY - 11, 5, 11, cloak.hi, '#ffffff', cloak.mid, cloak.out);
    shape(ctx, hx - 4, headY, headW + 8, 5, primary.mid, primary.hi, primary.sh, primary.out);
    shape(ctx, hx - 1, headY - 6, headW + 2, 8, primary.mid, primary.hi, primary.sh, primary.out);
    px(ctx, hx, headY - 1, trim.hi, headW, 2);
  } else if (hat === 'flower_crown') {
    px(ctx, hx - 1, headY, '#166534', headW + 2, 3);
    px(ctx, hx, headY, '#4ade80', headW, 2);
    const blossoms = ['#f472b6', '#fef08a', '#fb7185', '#c084fc', '#fef08a'];
    for (let i = 0; i < 5; i++) {
      const fx = hx + 1 + i * 4;
      if (fx > hx + headW - 2) break;
      px(ctx, fx, headY - 1, blossoms[i], 3, 3);
      px(ctx, fx + 1, headY, '#ffffff', 1, 1);
    }
  } else if (hat === 'bandana') {
    px(ctx, hx - 1, headY + 1, cloak.out, headW + 2, 4);
    px(ctx, hx, headY + 2, cloak.mid, headW, 2);
    px(ctx, hx + 2, headY + 2, cloak.hi, headW - 6, 1);
    // Trailing knot tails
    px(ctx, hx - 4 + Math.round(sway * 0.5), headY + 3, cloak.mid, 4, 2);
    px(ctx, hx - 5 + Math.round(sway * 0.6), headY + 5, cloak.sh, 3, 2);
  }
}

function drawSheathedBackWeapon(ctx, weapon, cx, torsoTop, primary, trim, isSide) {
  if (weapon === 'sword_shield' || weapon === 'greatsword') {
    const len = weapon === 'greatsword' ? 28 : 22;
    pxLine(ctx, cx - 8, torsoTop - 7, cx + 8, torsoTop + len - 7, '#1e293b', 4);
    pxLine(ctx, cx - 8, torsoTop - 7, cx + 8, torsoTop + len - 7, '#cbd5e1', 2);
    px(ctx, cx - 10, torsoTop - 8, trim.hi, 6, 3);
    if (weapon === 'sword_shield') {
      shape(ctx, cx - 7, torsoTop + 3, 12, 14, primary.mid, primary.hi, primary.sh, '#1e293b');
      px(ctx, cx - 2, torsoTop + 7, trim.hi, 3, 6);
    }
  } else if (weapon === 'arcane_staff') {
    pxLine(ctx, cx - 7, torsoTop - 10, cx + 8, torsoTop + 20, '#451a03', 3);
    pxLine(ctx, cx - 7, torsoTop - 10, cx + 8, torsoTop + 20, '#b45309', 1);
    shape(ctx, cx - 10, torsoTop - 14, 7, 7, '#38bdf8', '#ffffff', '#0284c7', '#1e3a8a');
  } else if (weapon === 'recurve_bow') {
    // Quiver + arched wooden bow on back
    shape(ctx, cx - 9, torsoTop - 4, 6, 15, '#784421', '#a66538', '#452410', '#1f0e05');
    px(ctx, cx - 8, torsoTop - 7, '#f8fafc', 2, 3);
    px(ctx, cx - 5, torsoTop - 6, '#ef4444', 2, 3);
  }
}

function drawOffhandItem(ctx, weapon, hx, hy, primary, trim, attackPhase, isBack) {
  if (isBack) return;
  if (weapon === 'sword_shield') {
    const push = attackPhase === 1 ? -2 : 0;
    shape(ctx, hx - 5 + push, hy - 5, 11, 14, primary.mid, primary.hi, primary.sh, '#1e293b');
    px(ctx, hx - 4 + push, hy - 4, trim.mid, 9, 1);
    px(ctx, hx - 1 + push, hy - 1, trim.hi, 3, 6);
    px(ctx, hx - 3 + push, hy + 1, trim.hi, 7, 2);
  } else if (weapon === 'lantern_tome') {
    // Open illuminated spellbook
    shape(ctx, hx - 5, hy - 2, 11, 8, '#7c2d12', '#b45309', '#431407', '#1c0a04');
    px(ctx, hx - 4, hy - 1, '#fef9c3', 4, 6);
    px(ctx, hx + 1, hy - 1, '#fef9c3', 4, 6);
    px(ctx, hx - 3, hy + 1, '#3b82f6', 2, 2);
  } else if (weapon === 'twin_daggers') {
    const slash = attackPhase === 1 ? -4 : 0;
    pxLine(ctx, hx, hy, hx - 9 + slash, hy + 5, '#1e293b', 4);
    pxLine(ctx, hx, hy, hx - 9 + slash, hy + 5, '#e2e8f0', 2);
    px(ctx, hx - 2, hy - 1, trim.hi, 3, 3);
  }
}

function drawMainWeapon(ctx, weapon, hx, hy, primary, trim, view, attackPhase) {
  if (weapon === 'sword_shield' || weapon === 'greatsword') {
    const isGreat = weapon === 'greatsword';
    const len = isGreat ? 26 : 19;
    let dx = 10, dy = -12;
    if (attackPhase === 0) { dx = -5; dy = -16; }
    else if (attackPhase === 1) { dx = 16; dy = 4; }
    else if (attackPhase === 2) { dx = 13; dy = 9; }
    const scale = len / 18;
    const tx = hx + Math.round(dx * scale);
    const ty = hy + Math.round(dy * scale);
    pxLine(ctx, hx, hy, tx, ty, '#1e293b', isGreat ? 5 : 4);
    pxLine(ctx, hx, hy, tx, ty, '#cbd5e1', isGreat ? 3 : 2);
    pxLine(ctx, hx, hy, Math.round((hx + tx) * 0.55), Math.round((hy + ty) * 0.55), '#ffffff', 1);
    // Crossguard & pommel
    px(ctx, hx - 3, hy - 2, trim.mid, 7, 3);
    px(ctx, hx - 2, hy - 2, trim.hi, 5, 1);
    // Slash arc glint on strike frame!
    if (attackPhase === 1) {
      pxLine(ctx, tx - 6, ty - 14, tx + 4, ty + 2, 'rgba(254, 249, 195, 0.85)', 2);
    }
  } else if (weapon === 'recurve_bow') {
    const pull = attackPhase === 0 || attackPhase === 1 ? 3 : 0;
    const bx = hx + 6;
    pxLine(ctx, bx - 2, hy - 13, bx + 4, hy - 5, '#451a03', 3);
    pxLine(ctx, bx + 4, hy - 5, bx + 4, hy + 5, '#78350f', 3);
    pxLine(ctx, bx + 4, hy + 5, bx - 2, hy + 13, '#451a03', 3);
    pxLine(ctx, bx - 1, hy - 12, bx - 2 - pull, hy, '#e2e8f0', 1);
    pxLine(ctx, bx - 2 - pull, hy, bx - 1, hy + 12, '#e2e8f0', 1);
    if (attackPhase >= 0) {
      pxLine(ctx, bx - 2 - pull, hy, bx + 11, hy, '#fef08a', 2);
    }
  } else if (weapon === 'arcane_staff') {
    const lift = attackPhase === 0 ? -5 : attackPhase === 1 ? -8 : 0;
    pxLine(ctx, hx + 2, hy + 12, hx + 4, hy - 16 + lift, '#3b1c0a', 4);
    pxLine(ctx, hx + 2, hy + 12, hx + 4, hy - 16 + lift, '#92400e', 2);
    // Gilded cradle + floating glowing arcane orb!
    shape(ctx, hx, hy - 22 + lift, 9, 9, '#38bdf8', '#ffffff', '#0284c7', '#1e3a8a');
    if (attackPhase === 1) {
      pill(ctx, hx - 3, hy - 25 + lift, 15, 15, 'rgba(125, 211, 252, 0.35)');
    }
  } else if (weapon === 'twin_daggers') {
    const jab = attackPhase === 1 ? 8 : 0;
    pxLine(ctx, hx, hy, hx + 10 + jab, hy - 5, '#1e293b', 4);
    pxLine(ctx, hx, hy, hx + 10 + jab, hy - 5, '#f1f5f9', 2);
    px(ctx, hx - 1, hy - 1, trim.hi, 3, 3);
  } else if (weapon === 'lantern_tome') {
    // Glowing warm brass hand-lantern!
    const swayL = attackPhase === 1 ? -4 : 0;
    px(ctx, hx + 1, hy - 2 + swayL, '#92400e', 2, 4);
    shape(ctx, hx - 2, hy + 2 + swayL, 8, 10, '#fbbf24', '#fef9c3', '#d97706', '#29170a');
    pill(ctx, hx - 6, hy - 2 + swayL, 16, 18, 'rgba(253, 224, 71, 0.24)');
  }
}
