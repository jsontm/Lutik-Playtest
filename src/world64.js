// Native 64px One-Zone Showcase World ("Valenhold Sunward Terrace & Wharf")
// Pre-baked 64x64 tiles, 64px/tile bespoke landmarks, living NPCs, companion pup, training dummies & dynamic lighting.

export const TILE = 64;
export const MAP_W = 22;
export const MAP_H = 15;

// Tile codes:
// G = grass, C = cobble plaza, D = dirt trail, S = sand beach, W = bay water,
// B = pier wood planks, R = cliff rock wall, K = brook water, F = stone footbridge
const RAW_MAP = [
  'RRRRRRRRRRRRRKKRRRRRRR',
  'GGGGGGGGGGGGGKKGGGGGGG',
  'GGCCCCCCCCGGGKKGGCCCGG',
  'GGCCCCCCCCGGGKKGGCCCGG',
  'GGCCCCCCCCGGFFFGCCCCGG',
  'GGCCCCCCCCDDDFFDDDDGGG',
  'GGCCCCCCCCGGDKKDGGGGGG',
  'GGCCCCCCCCGGDKKDGGGGGG',
  'GGGGDDDDDDDDDKKDGGGGGG',
  'GGGGGGGGDDDGGKKGGGGSSS',
  'GGGSSSSSBBBSSKKSSSSSWW',
  'SSSSSWWBBBBWWKKWWWWWWW',
  'WWWWWWWBBBBWWWWWWWWWWW',
  'WWWWWWWBBBBWWWWWWWWWWW',
  'WWWWWWWWWWWWWWWWWWWWWW'
];

export function getTileAt(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) return 'W';
  return RAW_MAP[ty][tx];
}

export function isWalkableTile(tx, ty) {
  const ch = getTileAt(tx, ty);
  return ch === 'G' || ch === 'C' || ch === 'D' || ch === 'S' || ch === 'B' || ch === 'F';
}

// Solid collision rectangles in tile coordinates (buildings, trees, forge)
export const SOLID_BOXES = [
  { x: 2.1, y: 1.4, w: 4.8, h: 2.3 },   // Mira's Royal Wardrobe Hall
  { x: 16.2, y: 1.5, w: 3.6, h: 2.2 },  // Orin's Sunward Forge Patio
  { x: 1.4, y: 5.5, w: 0.9, h: 0.9 },   // West oak
  { x: 1.5, y: 8.5, w: 0.9, h: 0.9 },   // South-west blossom
  { x: 11.1, y: 1.8, w: 0.9, h: 0.9 },  // North-mid blossom
  { x: 20.1, y: 6.2, w: 0.9, h: 0.9 },  // East oak
  { x: 19.6, y: 8.4, w: 0.9, h: 0.9 }   // East blossom
];

export function isPointWalkable(pxX, pxY) {
  const r = 14;
  const pts = [
    [pxX - r, pxY - 6],
    [pxX + r, pxY - 6],
    [pxX - r, pxY + 6],
    [pxX + r, pxY + 6]
  ];
  for (const [x, y] of pts) {
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    if (!isWalkableTile(tx, ty)) return false;
    const fx = x / TILE;
    const fy = y / TILE;
    for (const box of SOLID_BOXES) {
      if (fx >= box.x && fx <= box.x + box.w && fy >= box.y && fy <= box.y + box.h) {
        return false;
      }
    }
  }
  return true;
}

export const SHOWCASE_NPCS = [
  {
    id: 'mira',
    name: 'Mira the Stylist',
    title: 'Royal Wardrobe Hall',
    x: 4.5 * TILE,
    y: 4.55 * TILE,
    baseDir: 'S',
    opensWardrobe: true,
    greeting: 'Welcome to Sunward Terrace! Tap Wardrobe anytime to mix outfits & dyes live.',
    appearance: {
      body: 'fem', skin: 'porcelain', hairStyle: 'braids', hairColor: 'crimson', facialHair: 'none', eyeColor: 'violet',
      hat: 'flower_crown', eyewear: 'none', top: 'festival_bodice', bottom: 'festival_gown', cape: 'none', boots: 'gilded_slippers',
      weapon: 'unarmed', primaryDye: 'rose', trimDye: 'gold', cloakDye: 'rose'
    }
  },
  {
    id: 'gareth',
    name: 'Sir Gareth',
    title: 'Valenhold Vanguard',
    x: 8.6 * TILE,
    y: 4.6 * TILE,
    baseDir: 'SW',
    greeting: 'Try swinging a blade or firing a bow at Orin’s training dummies east across the bridge!',
    appearance: {
      body: 'masc', skin: 'fair', hairStyle: 'crop', hairColor: 'gold', facialHair: 'stubble', eyeColor: 'sapphire',
      hat: 'steel_helm', eyewear: 'none', top: 'vanguard_plate', bottom: 'plate_greaves', cape: 'royal_cape', boots: 'steel_sabatons',
      weapon: 'greatsword', primaryDye: 'valen_blue', trimDye: 'gold', cloakDye: 'crimson'
    }
  },
  {
    id: 'lyra',
    name: 'Scout Lyra',
    title: 'Heartland Ranger',
    x: 11.4 * TILE,
    y: 6.4 * TILE,
    baseDir: 'SE',
    greeting: 'Switch between Morning, Golden Hour, and Lantern Dusk up top to see the lighting shine!',
    appearance: {
      body: 'fem', skin: 'tan', hairStyle: 'ponytail', hairColor: 'chestnut', facialHair: 'none', eyeColor: 'emerald',
      hat: 'none', eyewear: 'none', top: 'ranger_duster', bottom: 'duster_tails', cape: 'ranger_cloak', boots: 'riding_boots',
      weapon: 'recurve_bow', primaryDye: 'forest', trimDye: 'bronze', cloakDye: 'forest'
    }
  }
];

export const TRAINING_DUMMIES = [
  { id: 'dummy1', x: 16.9 * TILE, y: 5.2 * TILE, shake: 0, hp: 100 },
  { id: 'dummy2', x: 18.6 * TILE, y: 5.4 * TILE, shake: 0, hp: 100 }
];

export const TREES = [
  { x: 1.8 * TILE, y: 6.1 * TILE, kind: 'oak' },
  { x: 1.9 * TILE, y: 9.1 * TILE, kind: 'blossom' },
  { x: 11.5 * TILE, y: 2.3 * TILE, kind: 'blossom' },
  { x: 20.5 * TILE, y: 6.8 * TILE, kind: 'oak' },
  { x: 20.0 * TILE, y: 9.0 * TILE, kind: 'blossom' },
  { x: 15.6 * TILE, y: 8.6 * TILE, kind: 'oak' }
];

export const STREETLAMPS = [
  { x: 2.5 * TILE, y: 4.35 * TILE },
  { x: 6.6 * TILE, y: 4.35 * TILE },
  { x: 9.6 * TILE, y: 7.45 * TILE },
  { x: 12.1 * TILE, y: 4.65 * TILE },
  { x: 15.7 * TILE, y: 4.55 * TILE },
  { x: 7.4 * TILE, y: 11.1 * TILE },
  { x: 10.6 * TILE, y: 11.1 * TILE }
];

export const BENCHES = [
  { x: 4.5 * TILE, y: 7.35 * TILE },
  { x: 7.5 * TILE, y: 7.35 * TILE }
];

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  draw(ctx, w, h);
  return c;
}

function px(ctx, x, y, col, w = 1, h = 1) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function roundedPill(ctx, x, y, w, h, r, col) {
  const ix = Math.round(x), iy = Math.round(y), iw = Math.round(w), ih = Math.round(h);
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

function pixelEllipse(ctx, cx, cy, rx, ry, col) {
  const irx = Math.max(1, Math.round(rx));
  const iry = Math.max(1, Math.round(ry));
  ctx.fillStyle = col;
  for (let dy = -iry; dy <= iry; dy++) {
    const t = dy / iry;
    const hw = Math.round(irx * Math.sqrt(Math.max(0, 1 - t * t)));
    if (hw > 0) ctx.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2, 1);
  }
}

function pill(ctx, x, y, w, h, col) {
  const r = Math.min(5, Math.max(2, Math.floor(Math.min(w, h) * 0.28)));
  roundedPill(ctx, x, y, w, h, r, col);
}

function shape(ctx, x, y, w, h, fill, hi, sh, out, radius) {
  const r = radius !== undefined ? radius : Math.min(4, Math.max(1, Math.floor(Math.min(w, h) * 0.22)));
  roundedPill(ctx, x, y, w, h, r, out);
  roundedPill(ctx, x + 1, y + 1, w - 2, h - 2, Math.max(0, r - 1), fill);
  const pad = Math.min(r + 1, Math.floor(w / 3));
  if (hi && w >= 6) px(ctx, x + pad, y + 1, hi, Math.max(2, w - pad * 2), 2);
  if (sh && w >= 6) px(ctx, x + pad, y + h - 3, sh, Math.max(2, w - pad * 2), 2);
}

export function buildWorld64Atlas() {
  // 1. 4 Painterly 64x64 Meadow Grass Tiles (hue-shifted greens, selective dark-green stems, clover & flowers!)
  const grass = [0, 1, 2, 3].map((v) =>
    makeCanvas(TILE, TILE, (ctx) => {
      px(ctx, 0, 0, '#4c7f31', TILE, TILE);
      // Soft painterly turf swells
      pixelEllipse(ctx, 18 + v * 5, 16 + v * 4, 15, 8, '#568d38');
      pixelEllipse(ctx, 44 - v * 4, 42 - v * 3, 14, 7, '#43712b');
      pixelEllipse(ctx, 22, 50, 12, 6, '#538936');
      // Delicate 64px grass blade tufts (dark forest root instead of black!)
      for (let i = 0; i < 6; i++) {
        const bx = ((v * 17 + i * 19 + 5) % 52) + 5;
        const by = ((v * 23 + i * 13 + 7) % 50) + 6;
        px(ctx, bx, by + 4, '#2f571d', 5, 2);
        px(ctx, bx - 1, by + 2, '#5c963a', 2, 3);
        px(ctx, bx + 1, by + 1, '#74b347', 2, 4);
        px(ctx, bx + 3, by + 2, '#86c454', 2, 3);
      }
      if (v === 1 || v === 3) {
        const fx = v === 1 ? 16 : 42;
        const fy = v === 1 ? 22 : 44;
        px(ctx, fx - 1, fy + 3, '#2d521b', 7, 2);
        px(ctx, fx, fy + 1, '#4b822d', 5, 3);
        px(ctx, fx + 1, fy, v === 1 ? '#fef08a' : '#f9a8d4', 3, 3);
        px(ctx, fx + 2, fy, '#ffffff', 1, 1);
      }
    })
  );

  // 2. 2 Native 64x64 Weathered European Flagstone Plaza Tiles (softer mortar & rounded edges!)
  const cobble = [0, 1].map((v) =>
    makeCanvas(TILE, TILE, (ctx) => {
      px(ctx, 0, 0, '#5a544a', TILE, TILE);
      const tones = [
        { f: '#8f877a', h: '#aba395', d: '#6e675c' },
        { f: '#847d72', h: '#a1998c', d: '#666056' },
        { f: '#968d7f', h: '#b3aa9b', d: '#756e62' },
        { f: '#7c766d', h: '#968f85', d: '#5e5952' }
      ];
      const stones =
        v === 0
          ? [
              [1, 1, 30, 20], [33, 1, 30, 18],
              [1, 23, 18, 19], [21, 21, 24, 21], [47, 21, 16, 20],
              [1, 44, 28, 19], [31, 44, 32, 19]
            ]
          : [
              [1, 1, 22, 19], [25, 1, 20, 21], [47, 1, 16, 19],
              [1, 22, 32, 20], [35, 24, 28, 18],
              [1, 44, 20, 19], [23, 44, 22, 19], [47, 44, 16, 19]
            ];
      stones.forEach(([sx, sy, sw, sh], idx) => {
        const tone = tones[(idx * 3 + v) % tones.length];
        roundedPill(ctx, sx, sy, sw, sh, 4, tone.f);
        px(ctx, sx + 4, sy + 1, tone.h, Math.max(4, sw - 8), 2);
        px(ctx, sx + 4, sy + sh - 2, tone.d, Math.max(4, sw - 8), 2);
        // Subtle weathered speck
        if ((idx + v) % 3 === 0) {
          px(ctx, sx + Math.floor(sw * 0.45), sy + Math.floor(sh * 0.5), tone.d, 3, 2);
        }
        // Tiny mossy crevice fleck
        if ((idx + v) % 5 === 0) {
          px(ctx, sx + 1, sy + sh - 1, '#4c7a31', 5, 2);
        }
      });
    })
  );

  // 3. Warm Packed-Earth Trail Tile
  const dirt = makeCanvas(TILE, TILE, (ctx) => {
    px(ctx, 0, 0, '#99754f', TILE, TILE);
    pill(ctx, 8, 10, 26, 16, '#a68158');
    pill(ctx, 30, 34, 24, 16, '#8a6743');
    for (let i = 0; i < 8; i++) {
      const rx = (i * 19 + 7) % 56;
      const ry = (i * 23 + 9) % 56;
      px(ctx, rx, ry, i % 2 === 0 ? '#785736' : '#ba956a', 4, 2);
    }
  });

  // 4. Sun-Warmed Beach Sand Tile
  const sand = makeCanvas(TILE, TILE, (ctx) => {
    px(ctx, 0, 0, '#d8bc86', TILE, TILE);
    pill(ctx, 10, 12, 28, 12, '#e3ca96');
    pill(ctx, 28, 40, 26, 12, '#c9ab73');
    for (let i = 0; i < 7; i++) {
      px(ctx, (i * 17 + 9) % 58, (i * 29 + 5) % 58, i % 2 === 0 ? '#b5965e' : '#f0dcad', 3, 2);
    }
  });

  // 5. 4-Frame Animated Sapphire-to-Turquoise Bay Water Tiles
  const waterFrames = [0, 1, 2, 3].map((f) =>
    makeCanvas(TILE, TILE, (ctx) => {
      px(ctx, 0, 0, '#1f5c8a', TILE, TILE);
      px(ctx, 0, 0, '#266c9e', TILE, 26);
      const shift = f * 16;
      for (let r = 0; r < 4; r++) {
        const wy = 9 + r * 15;
        const wx = ((r * 21 + shift) % TILE);
        px(ctx, wx, wy, 'rgba(147, 217, 250, 0.55)', 18, 2);
        px(ctx, wx + 4, wy - 1, 'rgba(224, 247, 255, 0.5)', 9, 1);
        if (wx + 18 > TILE) {
          px(ctx, wx - TILE, wy, 'rgba(147, 217, 250, 0.55)', 18, 2);
        }
      }
    })
  );

  // 6. Planked Oak Harbor Pier Tile
  const pier = makeCanvas(TILE, TILE, (ctx) => {
    px(ctx, 0, 0, '#3a2210', TILE, TILE);
    for (let py = 0; py < TILE; py += 16) {
      px(ctx, 0, py + 1, '#784c29', TILE, 14);
      px(ctx, 0, py + 1, '#946239', TILE, 2);
      px(ctx, 0, py + 13, '#5c381c', TILE, 2);
      px(ctx, 5, py + 6, '#261509', 2, 2);
      px(ctx, TILE - 7, py + 6, '#261509', 2, 2);
    }
  });

  // 7. Stone Arch Footbridge over Brook
  const bridge = makeCanvas(TILE, TILE, (ctx) => {
    px(ctx, 0, 0, '#595247', TILE, TILE);
    for (let x = 2; x < TILE - 2; x += 15) {
      shape(ctx, x, 6, 13, TILE - 12, '#999081', '#bdb4a4', '#70685c', '#453f36');
    }
    // Carved stone parapet rails top & bottom
    shape(ctx, 0, 0, TILE, 8, '#857d70', '#b5ada0', '#595248', '#332f29');
    shape(ctx, 0, TILE - 8, TILE, 8, '#857d70', '#b5ada0', '#595248', '#332f29');
  });

  // 8. Layered Limestone Cliff Wall Tile
  const cliff = makeCanvas(TILE, TILE, (ctx) => {
    px(ctx, 0, 0, '#4a4d54', TILE, TILE);
    // Lush grassy overhang cap on top
    px(ctx, 0, 0, '#4c7f31', TILE, 14);
    px(ctx, 0, 12, '#345c1f', TILE, 4);
    // Layered craggy limestone shelves
    shape(ctx, 2, 16, 28, 22, '#6f737d', '#9197a3', '#4e525c', '#2e3138');
    shape(ctx, 32, 16, 30, 24, '#646973', '#878c99', '#454952', '#2e3138');
    shape(ctx, 0, 38, 34, 24, '#595e66', '#7a808c', '#3d414a', '#282b30');
    shape(ctx, 34, 40, 30, 22, '#626770', '#848a96', '#444852', '#282b30');
  });

  // 9. Bespoke 64px/tile Mira's Royal Wardrobe Hall (320 x 192 native px!)
  const wardrobeHall = makeCanvas(TILE * 5, TILE * 3, (ctx, W, H) => {
    // Grounded soft directional drop shadow
    pill(ctx, 18, H - 26, W - 20, 24, 'rgba(18, 20, 34, 0.34)');

    // Stone foundation plinth & warm cream stucco walls with dark-oak timber beams
    shape(ctx, 14, 72, W - 28, H - 84, '#efe4cf', '#faf4e6', '#ccbca2', '#4a3a2c');
    // Dressed stone foundation skirt
    shape(ctx, 12, H - 36, W - 24, 24, '#7d776d', '#9e978b', '#59544c', '#332f29');

    // Timber half-framing beams
    for (const bx of [16, 86, W - 96, W - 26]) {
      px(ctx, bx, 76, '#59371e', 10, H - 112);
      px(ctx, bx + 2, 76, '#7a4d2c', 3, H - 112);
    }

    // Arched leaded boutique display windows (warm glowing amber interiors!)
    for (const wx of [34, W - 76]) {
      shape(ctx, wx, 94, 42, 46, '#fbbf24', '#fef9c3', '#d97706', '#3d2412');
      // Window mullions & stained plum transom
      px(ctx, wx + 20, 96, '#4a2b16', 2, 42);
      px(ctx, wx + 2, 114, '#4a2b16', 38, 2);
      px(ctx, wx + 4, 96, '#a855f7', 34, 6);
      // Window flower box with roses!
      shape(ctx, wx - 4, 138, 50, 12, '#6b4226', '#8c5a35', '#422614', '#241308');
      px(ctx, wx, 134, '#2f7a3e', 42, 6);
      for (let r = 0; r < 4; r++) {
        px(ctx, wx + 5 + r * 10, 132, r % 2 === 0 ? '#f472b6' : '#fef08a', 5, 5);
      }
    }

    // Grand Double Boutique Doors with gold handles & stone porch steps
    const dx = Math.round(W * 0.5) - 28;
    shape(ctx, dx - 6, 92, 68, 72, '#5e3522', '#824c32', '#3b1f13', '#1f0f08');
    shape(ctx, dx, 98, 26, 62, '#7d4429', '#a35d3b', '#4d2817', '#261309');
    shape(ctx, dx + 30, 98, 26, 62, '#7d4429', '#a35d3b', '#4d2817', '#261309');
    px(ctx, dx + 21, 128, '#fde047', 4, 6);
    px(ctx, dx + 31, 128, '#fde047', 4, 6);
    // Porch steps
    shape(ctx, dx - 14, H - 22, 84, 12, '#9c9486', '#bdb5a6', '#70695d', '#3d3831');

    // Scalloped Plum-and-Gold Boutique Awning over entrance!
    shape(ctx, dx - 22, 80, 100, 18, '#7e22ce', '#a855f7', '#4c1d95', '#270c4a');
    for (let sx = dx - 16; sx < dx + 74; sx += 18) {
      px(ctx, sx, 82, '#fef3c7', 8, 14);
      px(ctx, sx, 94, '#eab308', 8, 3);
    }

    // Sculpted Mulberry-Plum Shingled Steep Roof with Gilded Trim & Center Gable!
    for (let r = 0; r < 74; r += 6) {
      const inset = Math.round((74 - r) * 0.42);
      const rw = W - inset * 2;
      shape(ctx, inset, 10 + r, rw, 10, r % 12 === 0 ? '#6b2778' : '#7d308c', '#a348b5', '#471752', '#260a2e');
    }
    // Gold ridge cap & finial
    px(ctx, 38, 8, '#eab308', W - 76, 5);
    px(ctx, 42, 8, '#fef08a', W - 84, 2);

    // Gilded Boutique Hanging Sign ("ROYAL WARDROBE")
    shape(ctx, Math.round(W * 0.5) - 52, 54, 104, 24, '#3b1e4a', '#59306e', '#210e2b', '#eab308');
    px(ctx, Math.round(W * 0.5) - 46, 58, '#fde047', 92, 2);
    // Tiny golden shears emblem in center of sign
    px(ctx, Math.round(W * 0.5) - 8, 63, '#e2e8f0', 16, 2);
    px(ctx, Math.round(W * 0.5) - 4, 61, '#fde047', 8, 6);
  });

  // 10. Bespoke 64px/tile Orin's Sunward Forge Patio (256 x 192 native px!)
  const forgePatio = makeCanvas(TILE * 4, TILE * 3, (ctx, W, H) => {
    pill(ctx, 14, H - 24, W - 20, 22, 'rgba(18, 20, 34, 0.34)');
    // Timber roof overhang supported by sturdy oak beams
    shape(ctx, 18, 64, W - 36, H - 78, '#59524c', '#736a62', '#3d3834', '#211e1c');
    // Tall stone blacksmith chimney on left
    shape(ctx, 26, 8, 56, 142, '#6e6a66', '#8f8a85', '#4a4744', '#262422');
    px(ctx, 22, 6, '#4a4744', 64, 10);
    // Glowing molten furnace hearth mouth!
    shape(ctx, 36, 98, 36, 42, '#f97316', '#fef08a', '#b91c1c', '#24130a');
    pill(ctx, 42, 108, 24, 26, '#fde047');
    pill(ctx, 46, 114, 16, 16, '#ffffff');
    // Steep slate-tiled forge awning roof
    for (let r = 0; r < 52; r += 6) {
      const inset = Math.round((52 - r) * 0.35);
      shape(ctx, 82 + inset * 0.4, 22 + r, W - 94 - inset * 0.8, 10, '#3e4756', '#59657a', '#262d38', '#14181f');
    }
    // Heavy Iron Anvil on oak stump + Water Quench Barrel + Weapon Rack
    shape(ctx, 120, 126, 28, 30, '#6b4226', '#8f5c36', '#422614', '#1f1006');
    shape(ctx, 112, 110, 44, 18, '#64748b', '#cbd5e1', '#334155', '#0f172a');
    shape(ctx, 174, 118, 28, 34, '#6b4226', '#8c5a35', '#422614', '#1f1006');
    pill(ctx, 178, 120, 20, 8, '#38bdf8');
  });

  // 11. Sculpted Organic 64px Storybook Trees (Oak & Blossom — multi-lobe billowing pixel ellipses!)
  const makeTree = (isBlossom) =>
    makeCanvas(120, 132, (ctx) => {
      const cOut = isBlossom ? '#6b1d42' : '#1b3d16';
      const cSh  = isBlossom ? '#ba3670' : '#2d6122';
      const cMid = isBlossom ? '#f472b6' : '#4a8c32';
      const cHi  = isBlossom ? '#fbcfe8' : '#7ec74e';
      // Soft elliptical ground shadow
      pixelEllipse(ctx, 60, 114, 42, 12, 'rgba(18, 22, 36, 0.28)');
      // Tapered gnarled oak trunk + flared roots
      shape(ctx, 48, 72, 24, 44, '#6e4526', '#94613b', '#472a14', '#261409', 4);
      pixelEllipse(ctx, 47, 112, 10, 5, '#59361c');
      pixelEllipse(ctx, 73, 112, 10, 5, '#59361c');
      px(ctx, 56, 78, '#472a14', 2, 26); // bark grain furrow

      // Multi-lobe canopy outline ring (organic leafy silhouette!)
      const lobes = [
        [34, 62, 24, 19],
        [86, 62, 24, 19],
        [60, 66, 32, 21],
        [42, 42, 25, 21],
        [78, 42, 25, 21],
        [60, 30, 26, 20]
      ];
      for (const [lx, ly, rx, ry] of lobes) pixelEllipse(ctx, lx, ly, rx + 2, ry + 2, cOut);
      // Shaded lower canopy volume
      for (const [lx, ly, rx, ry] of lobes) pixelEllipse(ctx, lx, ly, rx, ry, cSh);
      // Mid-tone upper foliage puffs
      pixelEllipse(ctx, 36, 56, 20, 15, cMid);
      pixelEllipse(ctx, 84, 56, 20, 15, cMid);
      pixelEllipse(ctx, 60, 56, 27, 17, cMid);
      pixelEllipse(ctx, 44, 38, 22, 17, cMid);
      pixelEllipse(ctx, 76, 38, 22, 17, cMid);
      pixelEllipse(ctx, 60, 27, 23, 16, cMid);
      // Sunlit dappled top-left crown puffs
      pixelEllipse(ctx, 52, 22, 16, 10, cHi);
      pixelEllipse(ctx, 38, 34, 13, 9, cHi);
      pixelEllipse(ctx, 72, 34, 12, 8, cHi);
      pixelEllipse(ctx, 30, 52, 10, 7, cHi);
      pixelEllipse(ctx, 58, 46, 14, 8, cHi);
      if (isBlossom) {
        for (const [bx, by] of [[48, 20], [64, 24], [38, 36], [76, 36], [56, 48], [32, 54], [82, 54]]) {
          px(ctx, bx, by, '#ffffff', 3, 3);
        }
      }
    });

  // 12. Wrought-Iron Streetlamp (36 x 84)
  const streetlamp = makeCanvas(36, 84, (ctx) => {
    pill(ctx, 8, 72, 22, 8, 'rgba(18, 22, 36, 0.28)');
    shape(ctx, 12, 66, 12, 10, '#334155', '#64748b', '#1e293b', '#0f172a');
    px(ctx, 16, 24, '#1e293b', 4, 44);
    px(ctx, 17, 24, '#475569', 2, 44);
    shape(ctx, 10, 10, 16, 18, '#fbbf24', '#fef9c3', '#d97706', '#1e293b');
    shape(ctx, 7, 6, 22, 6, '#334155', '#64748b', '#1e293b', '#0f172a');
    px(ctx, 16, 2, '#94a3b8', 4, 4);
  });

  // 13. Garden Timber Bench (72 x 36)
  const bench = makeCanvas(72, 36, (ctx) => {
    pill(ctx, 4, 26, 64, 8, 'rgba(18, 22, 36, 0.24)');
    shape(ctx, 6, 6, 60, 10, '#82522d', '#a86e40', '#543219', '#261409');
    shape(ctx, 4, 16, 64, 10, '#734725', '#966036', '#4a2b14', '#261409');
    px(ctx, 10, 24, '#2b3242', 6, 8);
    px(ctx, 56, 24, '#2b3242', 6, 8);
  });

  // 14. Practice Training Dummy (48 x 68)
  const dummy = makeCanvas(48, 68, (ctx) => {
    pill(ctx, 10, 56, 28, 8, 'rgba(18, 22, 36, 0.26)');
    shape(ctx, 14, 52, 20, 8, '#784c29', '#9c663b', '#4d2e16', '#241308');
    px(ctx, 22, 20, '#6b4226', 4, 36);
    shape(ctx, 6, 24, 36, 6, '#82522d', '#a66e40', '#543219', '#241308');
    shape(ctx, 12, 20, 24, 24, '#d4b483', '#ebd4a7', '#a68658', '#4a361d');
    // Bullseye target rings
    pill(ctx, 16, 25, 16, 14, '#dc2626');
    pill(ctx, 19, 28, 10, 8, '#fef3c7');
    pill(ctx, 22, 30, 4, 4, '#dc2626');
    shape(ctx, 16, 6, 16, 15, '#d4b483', '#ebd4a7', '#a68658', '#4a361d');
  });

  // 15. Moored Valenhold Harbor Sailboat (160 x 116)
  const sailboat = makeCanvas(160, 116, (ctx) => {
    // Water reflection shadow
    pill(ctx, 14, 92, 134, 16, 'rgba(12, 36, 64, 0.38)');
    // Curved oak hull
    shape(ctx, 16, 68, 128, 30, '#6e4223', '#965d35', '#472812', '#211006');
    px(ctx, 22, 74, '#eab308', 114, 3);
    px(ctx, 26, 84, '#472812', 106, 2);
    // Tall mast & folded Valenhold-blue striped sail!
    px(ctx, 76, 8, '#543218', 7, 66);
    px(ctx, 78, 8, '#7d4d29', 2, 66);
    shape(ctx, 48, 16, 64, 48, '#f1e7d3', '#ffffff', '#cbbca0', '#3d3024');
    px(ctx, 50, 30, '#275eb3', 60, 12);
    px(ctx, 50, 48, '#275eb3', 60, 8);
    // Pennant flag at masthead
    px(ctx, 83, 8, '#dc2626', 18, 6);
    px(ctx, 97, 10, '#fde047', 6, 3);
  });

  return {
    grass,
    cobble,
    dirt,
    sand,
    waterFrames,
    pier,
    bridge,
    cliff,
    wardrobeHall,
    forgePatio,
    oakTree: makeTree(false),
    blossomTree: makeTree(true),
    streetlamp,
    bench,
    dummy,
    sailboat
  };
}

/**
 * Draws the animated 64px golden companion pup smoothly facing all 8 directions!
 */
export function drawCompanionPup64(ctx, x, y, dir, walkPhase, isMoving) {
  const isBack = dir === 'N' || dir === 'NE' || dir === 'NW';
  const isFront = dir === 'S' || dir === 'SE' || dir === 'SW';
  const flip = dir === 'W' || dir === 'NW' || dir === 'SW' ? -1 : 1;
  const bounce = isMoving ? -Math.round(Math.abs(Math.sin(walkPhase * 1.4)) * 3) : 0;
  const wag = Math.round(Math.sin(walkPhase * 2.2) * 3);

  pill(ctx, x - 14, y - 4, 28, 8, 'rgba(18, 22, 36, 0.25)');
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y + bounce));
  ctx.scale(flip, 1);

  const furHi = '#fde68a', furMid = '#e5a94c', furSh = '#b07223', furOut = '#523009';
  const pawShift = isMoving ? Math.round(Math.sin(walkPhase * 1.4) * 3) : 0;

  // Wagging tail
  shape(ctx, -15, -18 + wag * 0.4, 7, 8, furMid, furHi, furSh, furOut);
  // 4 Articulated little paws
  shape(ctx, -10 - pawShift, -8, 6, 9, furSh, furMid, furOut, furOut);
  shape(ctx, 5 + pawShift, -8, 6, 9, furMid, furHi, furSh, furOut);
  // Fluffy pup body & red collar
  shape(ctx, -12, -19, 24, 14, furMid, furHi, furSh, furOut);
  px(ctx, 4, -17, '#dc2626', 6, 4);
  px(ctx, 7, -15, '#fde047', 2, 2);
  // Expressive head + floppy ears
  const hx = isFront || isBack ? -8 : 1;
  shape(ctx, hx, -29, 16, 14, furMid, furHi, furSh, furOut);
  shape(ctx, hx - 2, -26, 5, 9, furSh, furMid, furOut, furOut);
  shape(ctx, hx + 13, -26, 5, 9, furSh, furMid, furOut, furOut);
  if (!isBack) {
    // Cute eyes & dark nose
    px(ctx, hx + 4, -24, '#1e140c', 3, 3);
    px(ctx, hx + 4, -24, '#ffffff', 1, 1);
    px(ctx, hx + 10, -24, '#1e140c', 3, 3);
    px(ctx, hx + 10, -24, '#ffffff', 1, 1);
    px(ctx, hx + 7, -20, '#26140a', 4, 2);
  }
  ctx.restore();
}
