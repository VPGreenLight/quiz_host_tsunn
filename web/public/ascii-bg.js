(function () {
  const STORAGE_BG_KEY = 'qh_ascii_bg';
  const STORAGE_SEASON_KEY = 'qh_ascii_season';
  const STORAGE_SCENE_KEY = 'qh_ascii_scene';
  const STORAGE_STYLE_KEY = 'qh_ascii_style';
  const STORAGE_LIGHTS_KEY = 'qh_ascii_lights';

  const DOT_CELL = 5;
  const DOT_KERNEL = new Float32Array([
    0.08, 0.16, 0.36, 0.16, 0.08,
    0.16, 0.86, 1.06, 0.86, 0.16,
    0.36, 1.06, 1.18, 1.06, 0.36,
    0.16, 0.86, 1.06, 0.86, 0.16,
    0.08, 0.16, 0.36, 0.16, 0.08,
  ]);
  const CELL_W = 7;
  const CELL_H = 9;
  const FRAME_INTERVAL_ASCII_MS = 42; // ~24 FPS for ASCII glyph blitting
  const FRAME_INTERVAL_DOTS_MS = 34; // ~30 FPS for luminous Dots matrix
  const FRAME_INTERVAL_PIXEL_MS = 34; // ~30 FPS for crisp Pixel Art
  const FLAKE_COUNT = 280;
  const LS_SPARKLE_TARGET = 109;
  const LS_T_LEAP = 0.72;
  const COZY_FLAKES_COUNT = 91;
  const COZY_EMBERS_COUNT = 14;
  const TV_PROGRAM_SECONDS = 5;

  const GLYPHS = [' ', '.', ',', ':', ';', '-', '~', '=', '+', '*', '|', '/', '#', '%', '@'];
  const GLYPH_INDEX = Object.create(null);
  for (let i = 0; i < GLYPHS.length; i++) {
    GLYPH_INDEX[GLYPHS[i]] = i;
  }

  function makeRamp(chars) {
    const out = new Uint8Array(chars.length);
    for (let i = 0; i < chars.length; i++) {
      out[i] = GLYPH_INDEX[chars[i]] || 0;
    }
    return out;
  }

  const RAMP_SKY = makeRamp('  .,:-~');
  const RAMP_WATER = makeRamp(' .:~|=+#');
  const RAMP_ROCK = makeRamp(' .:-=+*#%@');
  const RAMP_FOLIAGE = makeRamp(' .,:;+*#@');

  // Lakeside regions
  const LS_SKY = 0;
  const LS_FAR_FOREST = 1;
  const LS_WATER = 2;
  const LS_GRASS = 3;
  const LS_TRUNK = 4;
  const LS_CANOPY = 5;
  const LS_VINE = 6;

  const SEASON_NAMES = ['spring', 'summer', 'autumn', 'winter'];

  // Cozy room regions
  const COZY_WALL = 0;
  const COZY_FLOOR = 1;
  const COZY_WINDOW = 2;
  const COZY_MULLION = 3;
  const COZY_CURTAIN = 4;
  const COZY_TREE = 5;
  const COZY_GIFT = 6;
  const COZY_BRICK = 7;
  const COZY_FIREBOX = 8;
  const COZY_TV_BODY = 9;
  const COZY_TV_SCREEN = 10;
  const COZY_CLOCK_PANEL = 11;
  const COZY_RUG = 12;
  const COZY_CAT = 13;
  const COZY_DECOR = 14;

  // 3x5 bitmap font for real-time green LED clock
  const DIGIT_FONT = {
    '0': [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1],
    '1': [0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1],
    '2': [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1],
    '3': [1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
    '4': [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1],
    '5': [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1],
    '6': [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    '7': [1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0],
    '8': [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    '9': [1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
  };

  // 35x5 bitmap marquee for retro CRT TV: "I <3 Tsunn" (W = text, H = pulsing heart)
  const TV_TSUNN_BANNER = [
    'WWW...H.H...WWW....................',
    '.W...HHHHH...W...WWW.W..W.WWW..WWW.',
    '.W...HHHHH...W..WW...W..W.W..W.W..W',
    '.W....HHH....W....WW.W..W.W..W.W..W',
    'WWW....H.....W..WWW...WWW.W..W.W..W',
  ];

  // Carved heart with "T+X" bitmaps etched onto the lakeside hero tree trunk (C = heart, L = T+X)
  const TRUNK_HEART_LG = [
    '...CCCC...CCCC...',
    '..C....C.C....C..',
    '.C......C......C.',
    'C...............C',
    'C..LLL..L..L.L..C',
    'C...L..LLL..L...C',
    'C...L...L..L.L..C',
    '.C.............C.',
    '..C...........C..',
    '...C.........C...',
    '....C.......C....',
    '.....C.....C.....',
    '......C...C......',
    '.......C.C.......',
    '........C........',
  ];

  const TRUNK_HEART_MD = [
    '..CCCC...CCCC..',
    '.C....C.C....C.',
    'C......C......C',
    'C.............C',
    'C.LLL..L..L.L.C',
    'C..L..LLL..L..C',
    'C..L...L..L.L.C',
    '.C...........C.',
    '..C.........C..',
    '...CC.....CC...',
    '.....CC.CC.....',
    '.......C.......',
  ];

  const TRUNK_HEART_SM = [
    '..CCC...CCC..',
    '.C...C.C...C.',
    'C.....C.....C',
    'C...........C',
    'C.LLL.L.L.L.C',
    'C..L.LLL.L..C',
    'C..L..L.L.L.C',
    '.C.........C.',
    '..CC.....CC..',
    '....CC.CC....',
    '......C......',
  ];

  const LIGHT_COLORS = [
    [255, 86, 86],
    [255, 224, 96],
    [98, 228, 128],
    [92, 186, 255],
    [232, 122, 255],
    [255, 152, 76],
  ];

  // Jewel-tone fairy light palette for the Christmas tree (cyan, pink, violet, gold, ruby, emerald)
  const TREE_LIGHT_COLORS = [
    [72, 236, 255],
    [255, 92, 204],
    [184, 112, 255],
    [255, 218, 84],
    [255, 68, 86],
    [96, 236, 152],
  ];

  const COZY_LIGHT_MODES = ['auto', 'twinkle', 'cascade', 'alternate', 'chase'];
  const COZY_ACTIVE_MODES = ['twinkle', 'cascade', 'alternate', 'chase'];

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function hash2(ix, iy) {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function noise2(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
  }

  function fbm2(x, y) {
    let sum = 0;
    let amp = 0.55;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < 3; o++) {
      sum += amp * noise2(x * freq, y * freq);
      norm += amp;
      amp *= 0.5;
      freq *= 2.03;
    }
    return sum / norm;
  }

  function distToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy || 1e-6;
    const t = clamp01(((px - ax) * dx + (py - ay) * dy) / lenSq);
    const projX = ax + t * dx;
    const projY = ay + t * dy;
    return Math.hypot(px - projX, py - projY);
  }

  function buildGlyphAtlas() {
    const atlas = [];
    const off = document.createElement('canvas');
    off.width = CELL_W;
    off.height = CELL_H;
    const gctx = off.getContext('2d', { willReadFrequently: true });
    if (!gctx) {
      for (let i = 0; i < GLYPHS.length; i++) {
        atlas.push(new Uint8Array(CELL_W * CELL_H));
      }
      return atlas;
    }
    gctx.font = '9px Consolas, "Courier New", monospace';
    gctx.textAlign = 'center';
    gctx.textBaseline = 'middle';
    gctx.fillStyle = '#ffffff';

    for (let i = 0; i < GLYPHS.length; i++) {
      gctx.clearRect(0, 0, CELL_W, CELL_H);
      if (GLYPHS[i] !== ' ') {
        gctx.fillText(GLYPHS[i], CELL_W * 0.5, CELL_H * 0.5 + 0.5);
      }
      const data = gctx.getImageData(0, 0, CELL_W, CELL_H).data;
      const mask = new Uint8Array(CELL_W * CELL_H);
      for (let p = 0; p < CELL_W * CELL_H; p++) {
        mask[p] = data[p * 4 + 3];
      }
      atlas.push(mask);
    }
    return atlas;
  }

  const state = {
    initialized: false,
    enabled: false,
    scene: 'lakeside', // 'lakeside' | 'cozy'
    style: 'dots', // 'dots' | 'ascii'
    season: 'summer', // 'spring' | 'summer' | 'autumn' | 'winter' | 'auto'
    lightMode: 'auto', // 'auto' | 'twinkle' | 'cascade' | 'alternate' | 'chase'
    preview: false,
    hudOpen: false,
    canvas: null,
    ctx: null,
    hudEl: null,
    hudActionsEl: null,
    hudToggleBtn: null,
    statusEl: null,
    sceneBtn: null,
    styleBtn: null,
    seasonBtn: null,
    lightsBtn: null,
    previewBtn: null,
    navBtn: null,
    onToggle: null,
    atlas: null,
    cols: 0,
    rows: 0,
    size: 0,
    cellAspect: 1,
    imageData: null,
    // Lakeside buffers (4 seasons + separate leaf/vine layers + occlusion)
    lsPhase: null,
    lsRegion: null,
    lsBaseSeasons: null,
    lsLeafMask: null,
    lsLeafKeep: null,
    lsLeafSeasons: null,
    lsBlossomMask: null,
    lsBlossomOrder: null,
    lsBlossomSpawns: [],
    lsVineMask: null,
    lsVineSeasons: null,
    lsCanopyOcc: null,
    lsSnowDrift: null,
    lsFallenLeaf: null,
    lsMeadowShade: null,
    lsShadeZone: null,
    lsGrassDapple: null,
    lsGrassBlades: null,
    lsContactAO: null,
    lsTrunkSnow: null,
    lsGroundFlowerMask: null,
    lsGroundFlowerOrder: null,
    lsTrunkCarveMask: null,
    lsLx: null,
    lsV: null,
    lsWaterMask: null,
    lsWaterEdge: null,
    lsCracks: null,
    lsBeamAngle: null,
    lsSparkles: [],
    lsLeaves: [],
    lsFloatLeaves: [],
    lsPetals: [],
    lsSwimmers: [],
    lsSwans: [],
    lsSkyBirds: [],
    lsMigrateFlock: null,
    lsWildlifePhase: null,
    lsWildlife: null,
    lsSwingInfo: null,
    // Cozy room buffers
    cozyBaseRgb: null,
    cozyRegion: null,
    cozyWindowMask: null,
    cozyFireMask: null,
    cozyTvMask: null,
    cozyTreeRibbonMask: null,
    cozyRx: null,
    cozyRy: null,
    cozyTreeLights: [],
    cozyStringLights: [],
    cozyWindowFlakes: [],
    cozyEmbers: [],
    cozyCatEyes: [],
    cozyTvBounds: { minCx: 0, maxCx: 0, minCy: 0, maxCy: 0 },
    cozyClockBox: { minCx: 0, maxCx: 0, minCy: 0, maxCy: 0 },
    cozyCandlePositions: [],
    cozyStarPos: null,
    // Shared output buffers
    frameRgb: null,
    frameGlyph: null,
    rafId: 0,
    startMs: 0,
    lastFrameMs: 0,
    lastHudMs: 0,
    resizeTimer: 0,
  };

  function initLakesideParticles() {
    state.lsLeaves = [];
    for (let i = 0; i < FLAKE_COUNT; i++) {
      const depth = 0.45 + hash2(i, 79) * 0.75;
      state.lsLeaves.push({
        u: hash2(i, 83),
        v: hash2(i, 97),
        speed: (0.045 + hash2(i, 101) * 0.068) * depth,
        driftFreq: 1.1 + hash2(i, 113) * 2.1,
        driftPhase: hash2(i, 127) * Math.PI * 2,
        depth: depth,
        tintIdx: i % 3,
        glyphIdx: GLYPH_INDEX[i % 5 === 0 ? '*' : i % 3 === 0 ? '+' : '.'],
      });
    }
    state.lsFloatLeaves = [];
    for (let i = 0; i < 22; i++) {
      state.lsFloatLeaves.push({
        lx: lerp(-0.56, 0.56, hash2(i, 701)),
        v: lerp(0.515, 0.745, hash2(i, 709)),
        driftSpeed: 0.004 + hash2(i, 719) * 0.007,
        bobPhase: hash2(i, 727) * Math.PI * 2,
        tintIdx: i % 3,
        appearAt: hash2(i, 733),
      });
    }
    state.lsPetals = [];
    for (let i = 0; i < 76; i++) {
      state.lsPetals.push({
        spawnIdx: i,
        age: hash2(i, 953),
        speed: 0.11 + hash2(i, 967) * 0.08,
        landV: lerp(0.68, 0.935, hash2(i, 971)),
        windDrift: lerp(-0.07, 0.12, hash2(i, 977)),
        driftFreq: 1.4 + hash2(i, 983) * 1.8,
        driftPhase: hash2(i, 991) * Math.PI * 2,
        depth: 0.60 + hash2(i, 997) * 0.40,
        tintIdx: i % 4,
      });
    }
    state.lsSwimmers = [
      { lx: -0.34, v: 0.605, baseV: 0.605, dir: 1, speed: 0.042, phase: 0.4, isKoi: true, winterExit: 'dive', restTimer: 0 },
      { lx: -0.06, v: 0.655, baseV: 0.655, dir: -1, speed: 0.036, phase: 2.6, isKoi: false, winterExit: 'edge', restTimer: 0 },
      { lx: -0.46, v: 0.690, baseV: 0.690, dir: 1, speed: 0.031, phase: 4.5, isKoi: true, winterExit: 'dive', restTimer: 0 },
    ];
    state.lsSwans = [
      { lx: -0.26, v: 0.578, baseV: 0.578, dir: 1, speed: 0.044, isMate: false, restTimer: 0, sipTimer: 3.0, dipAmt: 0 },
      { lx: -0.40, v: 0.598, baseV: 0.598, dir: 1, speed: 0.044, isMate: true, restTimer: 0, sipTimer: 4.5, dipAmt: 0 },
    ];
    state.lsSkyBirds = [
      { lx: -0.46, v: 0.145, baseV: 0.145, dir: 1, speed: 0.048, amp: 0.018, freq: 1.35, flapSpeed: 8.4, phase: 0.3, big: true, restTimer: 0 },
      { lx: -0.34, v: 0.195, baseV: 0.195, dir: 1, speed: 0.044, amp: 0.015, freq: 1.15, flapSpeed: 7.9, phase: 1.7, big: false, restTimer: 0 },
      { lx: -0.18, v: 0.248, baseV: 0.248, dir: -1, speed: 0.041, amp: 0.014, freq: 1.45, flapSpeed: 8.8, phase: 2.9, big: false, restTimer: 0 },
      { lx: -0.58, v: 0.280, baseV: 0.280, dir: 1, speed: 0.052, amp: 0.020, freq: 1.60, flapSpeed: 9.2, phase: 4.1, big: true, restTimer: 0 },
      { lx: 0.48, v: 0.265, baseV: 0.265, dir: -1, speed: 0.039, amp: 0.013, freq: 1.20, flapSpeed: 7.5, phase: 5.2, big: false, restTimer: 0 },
      { lx: -0.26, v: 0.125, baseV: 0.125, dir: 1, speed: 0.046, amp: 0.016, freq: 1.30, flapSpeed: 8.2, phase: 3.6, big: false, restTimer: 0 },
    ];
    state.lsMigrateFlock = { leadLx: 0.90, baseV: 0.272, speed: 0.135, restTimer: 0, active: false };
    state.lsWildlifePhase = null;
  }

  function initCozyParticles() {
    state.cozyWindowFlakes = [];
    for (let i = 0; i < COZY_FLAKES_COUNT; i++) {
      state.cozyWindowFlakes.push({
        u: hash2(i, 211), // 0..1 inside window rect
        v: hash2(i, 223), // 0..1 inside window rect
        speed: 0.14 + hash2(i, 233) * 0.22,
        driftFreq: 1.4 + hash2(i, 241) * 2.1,
        driftPhase: hash2(i, 251) * Math.PI * 2,
      });
    }

    state.cozyEmbers = [];
    for (let i = 0; i < COZY_EMBERS_COUNT; i++) {
      state.cozyEmbers.push({
        phase: hash2(i, 307),
        speed: 0.45 + hash2(i, 311) * 0.65,
        rxOff: (hash2(i, 317) - 0.5) * 0.11,
        wobble: hash2(i, 331) * Math.PI * 2,
      });
    }
  }

  const LS_ZOOM_X = 1.28;
  const LS_V_TOP = 0.035;
  const LS_V_SPAN = 0.915;
  const COZY_ZOOM_X = 1.15;

  function lsRowToV(cy, rows) {
    return LS_V_TOP + ((cy + 0.5) / rows) * LS_V_SPAN;
  }

  function lsVToRow(v, rows) {
    return ((v - LS_V_TOP) / LS_V_SPAN) * rows - 0.5;
  }

  function heroBoughY(lx) {
    const t = lx - 0.02;
    return 0.192 + t * t * (lx >= 0.02 ? 0.85 : 0.26);
  }

  function distToSegmentTapered(px, py, ax, ay, bx, by, rA, rB) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy || 1e-6;
    const t = clamp01(((px - ax) * dx + (py - ay) * dy) / lenSq);
    const projX = ax + t * dx;
    const projY = ay + t * dy;
    const dist = Math.hypot(px - projX, py - projY);
    const rad = lerp(rA, rB, t);
    return { dist: dist, rad: rad, dyTop: py - projY };
  }

  function setRgb3(buf, rgbIdx, r, g, b) {
    buf[rgbIdx] = r < 0 ? 0 : r > 255 ? 255 : r;
    buf[rgbIdx + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
    buf[rgbIdx + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }

  function setSeasonRgb(seasons, rgbIdx, spR, spG, spB, suR, suG, suB, auR, auG, auB, wiR, wiG, wiB) {
    setRgb3(seasons[0], rgbIdx, spR, spG, spB);
    setRgb3(seasons[1], rgbIdx, suR, suG, suB);
    setRgb3(seasons[2], rgbIdx, auR, auG, auB);
    setRgb3(seasons[3], rgbIdx, wiR, wiG, wiB);
  }

  function buildHeroLimbs() {
    const limbs = [];
    // 7 dense connected segments along heroBoughY(lx) sweeping gently from trunk (0.35) to shortened left tip (-0.22)
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const tA = i / steps;
      const tB = (i + 1) / steps;
      const xA = lerp(0.35, -0.22, tA);
      const xB = lerp(0.35, -0.22, tB);
      const rA = lerp(0.023, 0.0044, Math.pow(tA, 1.35));
      const rB = lerp(0.023, 0.0044, Math.pow(tB, 1.35));
      limbs.push([xA, heroBoughY(xA), xB, heroBoughY(xB), rA, rB]);
    }
    // Upper crown trunk leaders extending cleanly past the top edge (v < 0)
    limbs.push(
      [0.352, 0.12, 0.315, 0.035, 0.024, 0.014],
      [0.315, 0.035, 0.255, -0.03, 0.014, 0.008],
      [0.358, 0.12, 0.405, 0.025, 0.022, 0.012],
      [0.405, 0.025, 0.455, -0.03, 0.012, 0.007],
      // Upper overarching crown boughs left & right (trimmed to match shortened main bough)
      [0.345, 0.19, 0.18, 0.085, 0.017, 0.0095],
      [0.18, 0.085, -0.04, 0.036, 0.0095, 0.0050],
      [-0.04, 0.036, -0.16, 0.062, 0.0050, 0.0026],
      [0.37, 0.26, 0.49, 0.185, 0.014, 0.0072],
      [0.49, 0.185, 0.62, 0.135, 0.0072, 0.0030],
      [0.365, 0.15, 0.48, 0.075, 0.011, 0.0052],
      [0.48, 0.075, 0.59, 0.045, 0.0052, 0.0025],
      // 2-segment organically bent secondary twigs branching off shortened heroBoughY
      [0.24, heroBoughY(0.24), 0.19, heroBoughY(0.24) - 0.055, 0.0062, 0.0038],
      [0.19, heroBoughY(0.24) - 0.055, 0.13, heroBoughY(0.24) - 0.082, 0.0038, 0.0022],
      [0.10, heroBoughY(0.10), 0.04, heroBoughY(0.10) - 0.052, 0.0055, 0.0034],
      [0.04, heroBoughY(0.10) - 0.052, -0.04, heroBoughY(0.10) - 0.072, 0.0034, 0.0020],
      [-0.08, heroBoughY(-0.08), -0.14, heroBoughY(-0.08) - 0.048, 0.0050, 0.0030],
      [-0.14, heroBoughY(-0.08) - 0.048, -0.22, heroBoughY(-0.08) - 0.066, 0.0030, 0.0018],
      [-0.16, heroBoughY(-0.16), -0.22, heroBoughY(-0.16) - 0.024, 0.0040, 0.0022],
      [-0.22, heroBoughY(-0.16) - 0.024, -0.27, heroBoughY(-0.16) - 0.036, 0.0022, 0.0015],
      [-0.14, heroBoughY(-0.14), -0.21, heroBoughY(-0.14) + 0.026, 0.0038, 0.0020],
      [-0.21, heroBoughY(-0.14) + 0.026, -0.26, heroBoughY(-0.14) + 0.036, 0.0020, 0.0014],
      // Crown tip twigs
      [-0.02, 0.042, -0.09, -0.012, 0.0042, 0.0022],
      [0.29, 0.045, 0.21, -0.015, 0.0052, 0.0024],
      [0.44, 0.068, 0.51, -0.012, 0.0048, 0.0022]
    );
    return limbs;
  }

  const LS_LIMBS = buildHeroLimbs();

  const LS_ROOTS = [
    // Far-left spreading root & fork gripping the lake shore
    [0.320, 0.785, 0.262, 0.826, 0.020, 0.012],
    [0.262, 0.826, 0.214, 0.848, 0.012, 0.0045],
    [0.268, 0.822, 0.238, 0.858, 0.009, 0.0038],
    // Front-left gnarled surface root
    [0.340, 0.800, 0.308, 0.844, 0.019, 0.010],
    [0.308, 0.844, 0.282, 0.868, 0.010, 0.0040],
    // Center-front buttress root
    [0.368, 0.805, 0.362, 0.846, 0.017, 0.009],
    [0.362, 0.846, 0.352, 0.866, 0.009, 0.0038],
    // Front-right spreading root
    [0.394, 0.798, 0.432, 0.840, 0.018, 0.010],
    [0.432, 0.840, 0.464, 0.860, 0.010, 0.0040],
    // Far-right shore anchor root
    [0.412, 0.782, 0.465, 0.818, 0.017, 0.010],
    [0.465, 0.818, 0.506, 0.836, 0.010, 0.0040],
  ];

  const LS_LEAF_PUFFS = [
    // Upper treetop crown puffs (v = 0.00..0.16)
    { x: 0.36, y: 0.02, rx: 0.15, ry: 0.085 },
    { x: 0.22, y: 0.03, rx: 0.14, ry: 0.082 },
    { x: 0.49, y: 0.04, rx: 0.13, ry: 0.082 },
    { x: 0.34, y: 0.11, rx: 0.15, ry: 0.09 },
    { x: 0.17, y: 0.09, rx: 0.14, ry: 0.085 },
    { x: 0.02, y: 0.08, rx: 0.13, ry: 0.082 },
    // Shortened organic left canopy hugging heroBoughY(lx) from -0.26 to +0.34
    { x: -0.11, y: 0.10, rx: 0.125, ry: 0.082 },
    { x: -0.21, y: 0.148, rx: 0.105, ry: 0.074 },
    { x: 0.24, y: heroBoughY(0.24) - 0.03, rx: 0.11, ry: 0.068 },
    { x: 0.08, y: heroBoughY(0.08) - 0.035, rx: 0.11, ry: 0.062 },
    { x: -0.07, y: heroBoughY(-0.07) - 0.028, rx: 0.105, ry: 0.062 },
    { x: -0.19, y: heroBoughY(-0.19) - 0.006, rx: 0.10, ry: 0.064 },
    { x: -0.26, y: heroBoughY(-0.26) + 0.008, rx: 0.075, ry: 0.052 },
    // Balanced right crown foliage clusters (+0.34..+0.64)
    { x: 0.45, y: 0.14, rx: 0.125, ry: 0.085 },
    { x: 0.58, y: 0.11, rx: 0.11, ry: 0.078 },
    { x: 0.54, y: 0.20, rx: 0.10, ry: 0.072 },
    { x: 0.63, y: 0.18, rx: 0.09, ry: 0.066 },
  ];

  // Anchored weeping willow strand descriptors (lx center, length, phase)
  const LS_VINE_STRANDS = (function () {
    const out = [];
    for (let i = 0; i < 18; i++) {
      const lx = lerp(-0.25, 0.26, i / 17) + (hash2(i, 601) - 0.5) * 0.012;
      const inGap = lx > -0.04 && lx < 0.18;
      const baseLen = inGap
        ? 0.055 + hash2(i, 613) * 0.070
        : lx < -0.08
          ? 0.11 + hash2(i, 617) * 0.15
          : 0.11 + hash2(i, 619) * 0.14;
      out.push({ lx: lx, len: baseLen, phase: hash2(i, 631) * 6.28 });
    }
    // Right crown wisps
    for (let j = 0; j < 4; j++) {
      const lx = lerp(0.42, 0.58, j / 3);
      out.push({ lx: lx, len: 0.09 + hash2(j, 641) * 0.10, phase: hash2(j, 647) * 6.28, topY: 0.17 });
    }
    return out;
  })();

  function rebuildLakesideScene(cols, rows, cellAspect) {
    const size = cols * rows;
    const region = new Uint8Array(size);
    const baseSeasons = [
      new Uint8Array(size * 3), // 0: spring
      new Uint8Array(size * 3), // 1: summer
      new Uint8Array(size * 3), // 2: autumn
      new Uint8Array(size * 3), // 3: winter
    ];
    const leafMask = new Uint8Array(size);
    const leafKeep = new Uint8Array(size);
    const blossomMask = new Uint8Array(size);
    const blossomOrder = new Uint8Array(size);
    const leafSeasons = [
      new Uint8Array(size * 3), // 0: spring
      new Uint8Array(size * 3), // 1: summer
      new Uint8Array(size * 3), // 2: autumn
    ];
    const vineMask = new Uint8Array(size);
    const vineSeasons = [
      new Uint8Array(size * 3),
      new Uint8Array(size * 3),
      new Uint8Array(size * 3),
      new Uint8Array(size * 3),
    ];
    const canopyOcc = new Float32Array(size);
    const snowDrift = new Float32Array(size);
    const fallenLeaf = new Uint8Array(size);
    const meadowShade = new Float32Array(size);
    const shadeZone = new Float32Array(size);
    const grassDapple = new Float32Array(size);
    const grassBlades = new Float32Array(size);
    const contactAO = new Float32Array(size);
    const trunkSnow = new Uint8Array(size);
    const groundFlowerMask = new Uint8Array(size);
    const groundFlowerOrder = new Uint8Array(size);
    const trunkCarveMask = new Uint8Array(size);
    const lxArr = new Float32Array(size);
    const vArr = new Float32Array(size);
    const waterMask = new Uint8Array(size);
    const waterEdge = new Float32Array(size);
    const cracks = new Uint8Array(size);
    const beamAngle = new Float32Array(size);

    state.lsRegion = region;
    state.lsBaseSeasons = baseSeasons;
    state.lsLeafMask = leafMask;
    state.lsLeafKeep = leafKeep;
    state.lsBlossomMask = blossomMask;
    state.lsBlossomOrder = blossomOrder;
    state.lsBlossomSpawns = [];
    state.lsLeafSeasons = leafSeasons;
    state.lsVineMask = vineMask;
    state.lsVineSeasons = vineSeasons;
    state.lsCanopyOcc = canopyOcc;
    state.lsSnowDrift = snowDrift;
    state.lsFallenLeaf = fallenLeaf;
    state.lsMeadowShade = meadowShade;
    state.lsShadeZone = shadeZone;
    state.lsGrassDapple = grassDapple;
    state.lsGrassBlades = grassBlades;
    state.lsContactAO = contactAO;
    state.lsTrunkSnow = trunkSnow;
    state.lsGroundFlowerMask = groundFlowerMask;
    state.lsGroundFlowerOrder = groundFlowerOrder;
    state.lsTrunkCarveMask = trunkCarveMask;
    state.lsLx = lxArr;
    state.lsV = vArr;
    state.lsWaterMask = waterMask;
    state.lsWaterEdge = waterEdge;
    state.lsCracks = cracks;
    state.lsBeamAngle = beamAngle;
    state.lsSparkles = [];

    const scaleX = rows * cellAspect * LS_ZOOM_X;
    const sparkleCandidates = [];

    function calcFarMtnY(lx) {
      const mtnPeaks = [
        [-0.50, 0.215, 0.24, 0.20],
        [-0.28, 0.145, 0.19, 0.17],
        [-0.05, 0.235, 0.26, 0.22],
        [0.54, 0.185, 0.23, 0.21],
      ];
      let baseV = 0.38;
      for (let m = 0; m < mtnPeaks.length; m++) {
        const pk = mtnPeaks[m];
        const dx = lx - pk[0];
        const span = dx < 0 ? pk[2] : pk[3];
        const ridge = Math.max(0, 1 - Math.abs(dx) / span);
        const smoothRidge = Math.pow(ridge, 1.12);
        const vPeak = 0.38 - pk[1] * smoothRidge;
        if (vPeak < baseV) baseV = vPeak;
      }
      const crag =
        (fbm2(lx * 13.5 + 3.1, 2.7) - 0.5) * 0.034 +
        (fbm2(lx * 30.0 + 7.4, 5.2) - 0.5) * 0.012;
      return baseV + crag;
    }

    function calcMidHillY(lx) {
      return (
        0.335 +
        0.022 * Math.sin(lx * 5.2 + 0.8) -
        0.042 * Math.exp(-Math.pow((lx + 0.02) / 0.23, 2)) -
        0.028 * Math.exp(-Math.pow((lx + 0.50) / 0.20, 2)) -
        0.024 * Math.exp(-Math.pow((lx - 0.54) / 0.22, 2)) +
        (fbm2(lx * 15.0 + 1.3, 4.1) - 0.5) * 0.026
      );
    }

    function calcTreeLine(lx, nCoarse) {
      const headland = 0.020 * Math.sin(lx * 4.8 - 0.6) + 0.012 * Math.cos(lx * 9.5 + 1.2);
      const crownBillow = 0.046 * Math.pow(Math.max(0, fbm2(lx * 19.0 + 2.1, 1.4)), 1.25);
      const pineSpire = 0.024 * Math.pow(Math.max(0, Math.sin(lx * 84.0 + nCoarse * 3.2)), 2.4);
      return 0.394 - headland - crownBillow - pineSpire;
    }

    for (let cy = 0; cy < rows; cy++) {
      const v = lsRowToV(cy, rows);
      for (let cx = 0; cx < cols; cx++) {
        const lx = (cx + 0.5 - cols * 0.5) / scaleX;
        const idx = cy * cols + cx;
        const rgbIdx = idx * 3;

        lxArr[idx] = lx;
        vArr[idx] = v;
        beamAngle[idx] = Math.atan2(v + 0.12, lx + 0.18);

        const nCoarse = fbm2(lx * 8.5 + 4.2, v * 8.5);
        const nMed = fbm2(lx * 22.0 + 1.9, v * 22.0);
        const nFine = fbm2(lx * 48.0 + 8.3, v * 48.0);

        const farShoreLine = 0.482 + (nCoarse - 0.5) * 0.008;
        const grassLine = 0.766 + 0.013 * Math.sin(lx * 8.2) + (nCoarse - 0.5) * 0.015;
        const farMtnY = calcFarMtnY(lx);
        const midHillY = calcMidHillY(lx);
        const treeLine = calcTreeLine(lx, nCoarse);

        let reg = LS_SKY;
        let spR = 0, spG = 0, spB = 0;
        let suR = 0, suG = 0, suB = 0;
        let auR = 0, auG = 0, auB = 0;
        let wiR = 0, wiG = 0, wiB = 0;

        // 1. Clean atmospheric sky + distant alpine mountain peaks + misty foothills
        const skyT = clamp01(v / 0.45);
        const hazeGlow = Math.exp(-Math.pow((lx + 0.02) / 0.28, 2) - Math.pow((v - 0.26) / 0.18, 2));

        spR = lerp(164, 232, skyT) + hazeGlow * 14;
        spG = lerp(208, 224, skyT) + hazeGlow * 10;
        spB = lerp(236, 228, skyT) + hazeGlow * 8;

        suR = lerp(146, 208, skyT) + hazeGlow * 22;
        suG = lerp(196, 232, skyT) + hazeGlow * 16;
        suB = lerp(192, 222, skyT) + hazeGlow * 10;

        auR = lerp(218, 246, skyT) + hazeGlow * 16;
        auG = lerp(172, 212, skyT) + hazeGlow * 10;
        auB = lerp(136, 166, skyT) + hazeGlow * 6;

        wiR = lerp(152, 206, skyT) + hazeGlow * 18;
        wiG = lerp(176, 218, skyT) + hazeGlow * 16;
        wiB = lerp(206, 236, skyT) + hazeGlow * 12;

        if (v >= farMtnY && v < treeLine) {
          if (v >= midHillY) {
            // Mid-distance misty forested foothills
            const depthH = clamp01((v - midHillY) / 0.14);
            const pineTex = (fbm2(lx * 44.0, v * 12.0) - 0.5) * 14;
            spR = lerp(96, 78, depthH) + pineTex;
            spG = lerp(144, 126, depthH) + pineTex;
            spB = lerp(144, 128, depthH) + pineTex;

            suR = lerp(76, 58, depthH) + pineTex;
            suG = lerp(134, 114, depthH) + pineTex;
            suB = lerp(126, 108, depthH) + pineTex;

            auR = lerp(142, 118, depthH) + pineTex * 0.7;
            auG = lerp(104, 86, depthH) + pineTex * 0.7;
            auB = lerp(88, 76, depthH) + pineTex * 0.6;

            wiR = lerp(102, 84, depthH) + pineTex * 0.7;
            wiG = lerp(124, 104, depthH) + pineTex * 0.7;
            wiB = lerp(152, 132, depthH) + pineTex * 0.7;
            if (v - midHillY < 0.012 && hash2(cx * 5, cy * 11) > 0.72) {
              trunkSnow[idx] = 140;
            }
          } else {
            // Far alpine mountain range with sunlit left slopes, cool shadows & valley mist
            const dMtn = calcFarMtnY(lx + 0.012) - calcFarMtnY(lx - 0.012);
            const sunFace = clamp01(0.50 - dMtn * 4.2 + (nMed - 0.5) * 0.24);
            const valleyHaze = smoothstep(0.04, 0.22, v - farMtnY) * 0.42;

            let mSpR = lerp(88, 144, sunFace);
            let mSpG = lerp(122, 176, sunFace);
            let mSpB = lerp(158, 206, sunFace);
            if (v < 0.20 && sunFace > 0.52) {
              const tipSnow = smoothstep(0.20, 0.14, v) * smoothstep(0.52, 0.78, sunFace) * 0.65;
              mSpR = lerp(mSpR, 234, tipSnow);
              mSpG = lerp(mSpG, 242, tipSnow);
              mSpB = lerp(mSpB, 252, tipSnow);
            }
            spR = lerp(mSpR, 188, valleyHaze);
            spG = lerp(mSpG, 214, valleyHaze);
            spB = lerp(mSpB, 224, valleyHaze);

            suR = lerp(lerp(68, 118, sunFace), 174, valleyHaze);
            suG = lerp(lerp(114, 166, sunFace), 214, valleyHaze);
            suB = lerp(lerp(132, 174, sunFace), 210, valleyHaze);

            let mAuR = lerp(112, 188, sunFace);
            let mAuG = lerp(88, 146, sunFace);
            let mAuB = lerp(110, 124, sunFace);
            if (v < 0.18 && sunFace > 0.58) {
              const tipFrost = smoothstep(0.18, 0.13, v) * 0.42;
              mAuR = lerp(mAuR, 228, tipFrost);
              mAuG = lerp(mAuG, 212, tipFrost);
              mAuB = lerp(mAuB, 206, tipFrost);
            }
            auR = lerp(mAuR, 218, valleyHaze);
            auG = lerp(mAuG, 182, valleyHaze);
            auB = lerp(mAuB, 152, valleyHaze);

            const snowCap = smoothstep(0.11, 0.0, v - farMtnY);
            const wiLitR = lerp(168, 236, snowCap);
            const wiLitG = lerp(188, 244, snowCap);
            const wiLitB = lerp(214, 255, snowCap);
            wiR = lerp(lerp(96, wiLitR, sunFace), 172, valleyHaze);
            wiG = lerp(lerp(120, wiLitG, sunFace), 194, valleyHaze);
            wiB = lerp(lerp(156, wiLitB, sunFace), 220, valleyHaze);
          }
        }

        // 2. Tall Sculpted Far-Shore Forest (canopy clumps, deep interior shadows & shoreline mist)
        if (v >= treeLine && v < farShoreLine) {
          reg = LS_FAR_FOREST;
          const depthF = clamp01((v - treeLine) / Math.max(0.05, farShoreLine - treeLine));
          const canopyTex = (nMed - 0.5) * 20 + (nFine - 0.5) * 10;
          const trunkStripe = Math.sin(lx * 135.0 + nCoarse * 5.5) * 0.5 + 0.5;
          const interiorShade = depthF > 0.35 ? (1.0 - smoothstep(0.35, 0.85, depthF) * (1.0 - trunkStripe) * 0.24) : 1.0;
          const shoreMist = smoothstep(farShoreLine - 0.026, farShoreLine, v) * (0.34 + 0.22 * nCoarse);
          const snowCrest = v - treeLine < 0.018 && hash2(cx * 3, cy * 7) > 0.64 ? 1 : 0;

          spR = lerp((lerp(84, 36, depthF) + canopyTex) * interiorShade, 164, shoreMist);
          spG = lerp((lerp(138, 76, depthF) + canopyTex) * interiorShade, 206, shoreMist);
          spB = lerp((lerp(108, 72, depthF) + canopyTex) * interiorShade, 212, shoreMist);

          suR = lerp((lerp(68, 24, depthF) + canopyTex) * interiorShade, 146, shoreMist);
          suG = lerp((lerp(128, 60, depthF) + canopyTex) * interiorShade, 204, shoreMist);
          suB = lerp((lerp(92, 52, depthF) + canopyTex) * interiorShade, 198, shoreMist);

          const autumnPatch = fbm2(lx * 24.0 + 9.2, v * 20.0);
          const baseAuR = autumnPatch > 0.62 ? 162 : autumnPatch > 0.38 ? 174 : 76;
          const baseAuG = autumnPatch > 0.62 ? 74 : autumnPatch > 0.38 ? 118 : 68;
          const baseAuB = autumnPatch > 0.62 ? 52 : autumnPatch > 0.38 ? 56 : 56;
          const auDepthShade = lerp(1.0, 0.58, depthF) * interiorShade;
          auR = lerp((baseAuR + canopyTex * 0.8) * auDepthShade, 216, shoreMist);
          auG = lerp((baseAuG + canopyTex * 0.6) * auDepthShade, 178, shoreMist);
          auB = lerp((baseAuB + canopyTex * 0.5) * auDepthShade, 136, shoreMist);

          if (snowCrest) trunkSnow[idx] = 205;
          wiR = lerp((lerp(74, 40, depthF) + canopyTex * 0.55) * interiorShade, 152, shoreMist);
          wiG = lerp((lerp(92, 54, depthF) + canopyTex * 0.55) * interiorShade, 178, shoreMist);
          wiB = lerp((lerp(118, 76, depthF) + canopyTex * 0.55) * interiorShade, 208, shoreMist);
        }

        // 3. Reflective Lake Surface (including open right expanse!)
        if (v >= farShoreLine && v < grassLine) {
          reg = LS_WATER;
          waterMask[idx] = 1;
          const distShore = Math.min((v - farShoreLine) * 1.45, grassLine - v) + (nCoarse - 0.5) * 0.04;
          waterEdge[idx] = clamp01(distShore / 0.18);

          const vNorm = clamp01((v - farShoreLine) / (grassLine - farShoreLine));
          const sunGlowL = Math.exp(-Math.pow((lx + 0.14) / 0.20, 2) - Math.pow((v - 0.66) / 0.11, 2));
          const sunGlowR = Math.exp(-Math.pow((lx - 0.52) / 0.14, 2) - Math.pow((v - 0.64) / 0.10, 2)) * 0.65;
          const sunGlow = Math.max(sunGlowL, sunGlowR);
          const bankShade = (1 - smoothstep(0.0, 0.12, v - farShoreLine)) * 0.34;
          const boughWaterShade =
            Math.exp(-Math.pow((v - farShoreLine - 0.05) / 0.06, 2)) *
            Math.exp(-Math.pow((lx - 0.14) / 0.25, 2)) *
            0.14;
          const trunkReflect = Math.exp(-Math.pow((lx - 0.35) / 0.08, 2)) * 0.30 + boughWaterShade;
          const rippleTex = Math.sin(v * 155 + nMed * 5.0) * 5 + (nFine - 0.5) * 9;

          spR = lerp(56, 114, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 66 + rippleTex;
          spG = lerp(134, 192, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 54 + rippleTex;
          spB = lerp(168, 220, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 34 + rippleTex;

          suR = lerp(32, 84, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 82 + rippleTex;
          suG = lerp(108, 178, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 68 + rippleTex;
          suB = lerp(128, 190, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 52 + rippleTex;

          auR = lerp(50, 142, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 82 + rippleTex;
          auG = lerp(90, 134, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 54 + rippleTex;
          auB = lerp(112, 116, vNorm) * (1 - bankShade - trunkReflect) + sunGlow * 26 + rippleTex;

          // Deep clean steel-indigo winter lake (no muddy light upper stripe)
          wiR = lerp(46, 70, vNorm) * (1 - bankShade * 0.6) + sunGlow * 20 + rippleTex * 0.6;
          wiG = lerp(66, 92, vNorm) * (1 - bankShade * 0.6) + sunGlow * 22 + rippleTex * 0.6;
          wiB = lerp(88, 114, vNorm) * (1 - bankShade * 0.6) + sunGlow * 24 + rippleTex * 0.6;

          const crackWave = Math.abs(Math.sin(lx * 44 + nCoarse * 7.5) * Math.cos(v * 64 - nFine * 5.5));
          if (crackWave < 0.038 && (v > 0.62 || waterEdge[idx] < 0.28)) cracks[idx] = 1;

          if ((lx >= -0.34 && lx <= 0.14 || lx >= 0.44 && lx <= 0.64) && v >= 0.54 && v <= 0.755 && sunGlow + (nFine > 0.72 ? 0.35 : 0) > 0.34) {
            sparkleCandidates.push({
              cx: cx,
              cy: cy,
              weight: sunGlow * 0.8 + hash2(cx * 3, cy * 5) * 0.6,
            });
          }
        }

        // 4. Foreground Shore Meadow, Snowfield & Natural Dappled Shadow
        if (v >= grassLine) {
          reg = LS_GRASS;
          const depthG = smoothstep(grassLine, 0.99, v);
          const diagX = (lx - 0.14) + (v - 0.87) * 0.55;
          const mainCanopy = Math.exp(-Math.pow(diagX / 0.31, 2) - Math.pow((v - 0.895) / 0.105, 2));
          const leftBoughShade = Math.exp(-Math.pow((lx + 0.18) / 0.19, 2) - Math.pow((v - 0.915) / 0.085, 2)) * 0.66;
          const rightCrownShade = Math.exp(-Math.pow((lx - 0.45) / 0.16, 2) - Math.pow((v - 0.84) / 0.065, 2)) * 0.65;
          const shoreOpen = smoothstep(grassLine + 0.008, grassLine + 0.045, v);
          shadeZone[idx] = clamp01(Math.max(mainCanopy, leftBoughShade, rightCrownShade) * lerp(0.32, 1.0, shoreOpen));
          meadowShade[idx] = shadeZone[idx];

          grassDapple[idx] =
            0.60 * fbm2(lx * 7.8 + 2.4, v * 16.5 + 1.5) +
            0.40 * fbm2(lx * 16.0 + 6.1, v * 28.0 + 4.3);

          const bladeTex =
            0.82 +
            0.30 * fbm2(lx * 54.0 + 3.1, v * 15.0 + 1.7) +
            (nFine - 0.5) * 0.12;
          const shoreRim = v - grassLine < 0.015 ? 0.10 : 0.0;
          grassBlades[idx] = Math.max(0.65, Math.min(1.22, bladeTex - depthG * 0.08 + shoreRim));

          const trunkCast = Math.exp(-Math.pow((lx - 0.34 - (v - 0.83) * 0.45) / 0.095, 2) - Math.pow((v - 0.855) / 0.048, 2)) * 0.72;
          const rootContactAO = Math.exp(-Math.pow((lx - 0.355) / 0.145, 2) - Math.pow((v - 0.842) / 0.036, 2)) * 0.68;
          const stone1AO = Math.exp(-Math.pow((lx - 0.502) / 0.032, 2) - Math.pow((v - 0.790) / 0.014, 2)) * 0.78;
          const stone2AO = Math.exp(-Math.pow((lx - 0.622) / 0.036, 2) - Math.pow((v - 0.798) / 0.015, 2)) * 0.78;
          contactAO[idx] = clamp01(Math.max(trunkCast, rootContactAO, stone1AO, stone2AO));

          const heroBaseShade = shadeZone[idx];
          const blotch = grassDapple[idx];
          const shadowAmt = clamp01(Math.max(heroBaseShade * (1 - smoothstep(0.45, 0.72, blotch) * 0.65), contactAO[idx]));

          const driftRaw =
            0.62 * fbm2(lx * 9.5 + 12.3, v * 16.5 + 4.1) +
            0.24 * nMed +
            0.14 * hash2(cx * 11 + 3, cy * 17 + 7);
          const shoreBias = smoothstep(grassLine, 0.98, v) * 0.16;
          snowDrift[idx] = lerp(0.09, 0.91, clamp01(driftRaw * 0.86 + shoreBias));

          const fallCluster = fbm2(lx * 11.0 + 5.7, v * 15.0 + 2.3);
          const underTreeBias = Math.exp(-Math.pow((lx - 0.05) / 0.48, 2)) * 0.07;
          const fallPick = hash2(cx * 29 + 5, cy * 31 + 11);
          if (fallPick > 0.835 - underTreeBias - (fallCluster - 0.5) * 0.06) {
            fallenLeaf[idx] = Math.round(lerp(15, 240, hash2(cx * 41 + 13, cy * 43 + 19)));
          }

          const micro = (nFine - 0.5) * 20;
          const speckle = nFine > 0.79 ? 1 : 0;

          spR = lerp(172, 32, shadowAmt) * grassBlades[idx] + micro * 0.4 + (speckle ? 14 : 0);
          spG = lerp(228, 88, shadowAmt) * grassBlades[idx] + micro * 0.4 + (speckle ? 16 : 0);
          spB = lerp(86, 46, shadowAmt) * grassBlades[idx] + micro * 0.3 + (speckle ? 8 : 0);

          suR = lerp(184, 24, shadowAmt) * grassBlades[idx] + micro * 0.4;
          suG = lerp(232, 70, shadowAmt) * grassBlades[idx] + micro * 0.4;
          suB = lerp(72, 32, shadowAmt) * grassBlades[idx] + micro * 0.3;

          auR = lerp(236, 64, shadowAmt) * grassBlades[idx] + micro * 0.4 + (speckle ? 32 : 0);
          auG = lerp(174, 52, shadowAmt) * grassBlades[idx] + micro * 0.4 + (speckle ? 10 : 0);
          auB = lerp(58, 24, shadowAmt) * grassBlades[idx] + micro * 0.3;

          // Bright serene winter snowfield with subtle ice-blue shadow near tree roots only
          const snowLit = clamp01(1.0 - contactAO[idx] * 0.80 - shadeZone[idx] * 0.16 * (1.0 - blotch));
          wiR = lerp(152, 240, snowLit);
          wiG = lerp(178, 246, snowLit);
          wiB = lerp(214, 255, snowLit);
        }

        // Right-shore reeds / cattails & small bank stones (lx in 0.45..0.72)
        if (lx >= 0.45 && lx <= 0.72 && v >= 0.715 && v <= 0.805) {
          const stone1 = Math.hypot((lx - 0.51) / 0.028, (v - 0.778) / 0.015);
          const stone2 = Math.hypot((lx - 0.63) / 0.032, (v - 0.785) / 0.016);
          if (stone1 < 1.0 || stone2 < 1.0) {
            reg = LS_TRUNK;
            const topS = v < 0.774 ? 1 : 0;
            spR = topS ? 114 : 76; spG = topS ? 128 : 74; spB = topS ? 86 : 68;
            suR = topS ? 96 : 74; suG = topS ? 126 : 72; suB = topS ? 72 : 66;
            auR = topS ? 128 : 78; auG = topS ? 94 : 66; auB = topS ? 64 : 58;
            if (topS) trunkSnow[idx] = 215;
            wiR = 96; wiG = 104; wiB = 120;
          } else {
            const reedWave = Math.sin(lx * 240 + v * 14);
            const reedHeight = 0.055 * Math.pow(Math.max(0, Math.sin(lx * 32) * 0.6 + nMed * 0.6), 1.4);
            if (reedWave > 0.68 && v >= grassLine - reedHeight && v <= grassLine + 0.008) {
              reg = LS_TRUNK;
              spR = 76; spG = 124; spB = 64;
              suR = 64; suG = 122; suB = 56;
              auR = 148; auG = 112; auB = 56;
              wiR = 112; wiG = 104; wiB = 82;
            }
          }
        }

        // 5. Bounded Hero Trunk (center ~0.355), Flared Roots & Upper Crown Limbs & Twigs
        const tCenter = 0.355 + Math.sin(v * 5.2) * 0.012 + smoothstep(0.68, 0.84, v) * 0.014;
        const tHalf = lerp(0.038, 0.062, smoothstep(0.04, 0.72, v)) + smoothstep(0.68, 0.84, v) * 0.036 + (nCoarse - 0.5) * 0.008;
        const relTrunk = (lx - tCenter) / tHalf;
        const rootWave =
          0.015 * Math.sin((lx - 0.355) * 58.0 + 0.6) +
          0.009 * Math.cos((lx - 0.355) * 115.0 - 0.8) +
          (nMed - 0.5) * 0.014;
        const archLift = (1.0 - Math.min(1.0, Math.abs(relTrunk))) * 0.008;
        const trunkBottom = 0.826 + rootWave - archLift;
        const grassTuft =
          v >= trunkBottom - 0.011 &&
          v <= trunkBottom + 0.004 &&
          Math.sin(lx * 290.0 + nFine * 4.2) > 0.32;
        const onHeroTrunk = Math.abs(relTrunk) <= 1.0 && v >= -0.02 && v <= trunkBottom && !grassTuft;

        let limbHit = null;
        let minLimbDist = 9.0;
        for (let b = 0; b < LS_LIMBS.length; b++) {
          const lb = LS_LIMBS[b];
          const res = distToSegmentTapered(lx, v, lb[0], lb[1], lb[2], lb[3], lb[4], lb[5]);
          const edgeDist = res.dist - res.rad;
          if (edgeDist < minLimbDist) minLimbDist = edgeDist;
          if (res.dist < res.rad && !limbHit) {
            limbHit = res;
          }
        }
        if (onHeroTrunk && v < 0.34) {
          minLimbDist = Math.min(minLimbDist, 0.0);
        }

        let rootHit = null;
        if (v >= 0.74 && lx >= 0.18 && lx <= 0.54) {
          for (let rt = 0; rt < LS_ROOTS.length; rt++) {
            const rb = LS_ROOTS[rt];
            const res = distToSegmentTapered(lx, v, rb[0], rb[1], rb[2], rb[3], rb[4], rb[5]);
            if (res.dist < res.rad) {
              // Let meadow blades gently overlap outer tapered root tips so roots sink into the earth
              const tipSink = res.rad < 0.0068 && nFine > 0.56;
              if (!tipSink) {
                rootHit = res;
                break;
              }
            }
          }
        }

        if (onHeroTrunk || limbHit || rootHit) {
          reg = LS_TRUNK;
          const barkRidge = 0.5 + 0.5 * Math.sin(lx * 175 + nMed * 4.5);
          let cylLight = 0.75;
          let snowRim = 0;
          if (onHeroTrunk) {
            const leftRim = smoothstep(-0.35, -0.96, relTrunk) * 0.55;
            const rightShade = smoothstep(0.15, 0.78, relTrunk) * 0.35;
            const rightBounce = smoothstep(0.78, 0.98, relTrunk) * 0.22;
            cylLight = 0.68 + leftRim - rightShade + rightBounce + barkRidge * 0.25 + nFine * 0.14;
            if (relTrunk < -0.68 && barkRidge > 0.68) snowRim = 0.35;
          } else if (limbHit) {
            cylLight = 0.68 + barkRidge * 0.24 + nFine * 0.14;
            if (limbHit.dyTop < -limbHit.rad * 0.28) {
              cylLight += 0.24;
              snowRim = 0.85;
            }
          } else {
            cylLight = 0.64 + barkRidge * 0.24 + nFine * 0.14;
            if (rootHit.dyTop < -rootHit.rad * 0.20) {
              cylLight += 0.24;
              snowRim = 0.68;
            } else if (rootHit.dyTop > rootHit.rad * 0.18) {
              cylLight *= 0.62;
            }
          }

          let mossAmt = 0;
          if (v >= 0.735 && (rootHit || (onHeroTrunk && relTrunk < -0.10))) {
            const dampMask = smoothstep(0.735, 0.815, v) * smoothstep(0.42, 0.74, nMed * 0.7 + nFine * 0.3);
            const sideMask = rootHit ? 0.65 : smoothstep(-0.10, -0.82, relTrunk);
            mossAmt = clamp01(dampMask * sideMask * 0.68);
          }

          spR = lerp(58 * cylLight, 56, mossAmt);
          spG = lerp(38 * cylLight, 114, mossAmt);
          spB = lerp(30 * cylLight, 48, mossAmt);
          suR = lerp(62 * cylLight, 42, mossAmt);
          suG = lerp(40 * cylLight, 98, mossAmt);
          suB = lerp(28 * cylLight, 38, mossAmt);
          auR = lerp(64 * cylLight, 92, mossAmt);
          auG = lerp(40 * cylLight, 96, mossAmt);
          auB = lerp(28 * cylLight, 44, mossAmt);
          if (snowRim > 0) trunkSnow[idx] = Math.min(255, Math.round(snowRim * 255));
          wiR = 52 * cylLight;
          wiG = 42 * cylLight;
          wiB = 46 * cylLight;
        }

        // 6. Separate Deciduous Leaf Clusters (LS_LEAF_PUFFS) for Spring / Summer / Autumn
        let bestLeaf = 0;
        let leafLit = 0;
        for (let p = 0; p < LS_LEAF_PUFFS.length; p++) {
          const pf = LS_LEAF_PUFFS[p];
          const nx = (lx - pf.x) / pf.rx;
          const ny = (v - pf.y) / pf.ry;
          const d2 = nx * nx + ny * ny + (nFine - 0.5) * 0.52 + (nMed - 0.5) * 0.26;
          if (d2 < 1.0) {
            const density = clamp01((1.0 - d2) * 1.45);
            if (density > bestLeaf) bestLeaf = density;
            leafLit = Math.max(leafLit, clamp01(0.55 - ny * 0.42 - nx * 0.14));
          }
        }
        // Leave organic twig peek windows along branches & skip solid trunk lower half
        const twigGap = onHeroTrunk && v > 0.32;
        if (bestLeaf > 0.08 && !twigGap) {
          const maskByte = Math.min(255, Math.max(1, Math.round(bestLeaf * 255)));
          leafMask[idx] = maskByte;
          const clumpNoise = fbm2(lx * 28.0 + 7.1, v * 28.0 + 3.4);
          const laceHash = hash2(cx * 13 + 7, cy * 19 + 3);
          const branchProx = clamp01(1.0 - Math.max(0, minLimbDist) / 0.095);
          const keepVal = clamp01(branchProx * 0.36 + bestLeaf * 0.28 + clumpNoise * 0.22 + laceHash * 0.14);
          leafKeep[idx] = Math.round(lerp(15, 240, keepVal));
          canopyOcc[idx] = Math.max(canopyOcc[idx], bestLeaf * 0.85);

          const distToLight = Math.hypot((lx + 0.02) * 0.85, v - 0.24);
          const backlit = clamp01(1.16 - distToLight * 1.9) * (0.45 + nFine * 0.55);
          const lShade = clamp01(backlit * 0.62 + leafLit * 0.25 + nFine * 0.28);

          setRgb3(
            leafSeasons[0],
            rgbIdx,
            lerp(48, 206, lShade * lShade),
            lerp(92, 246, lShade),
            lerp(44, 118, lShade * lShade)
          );
          setRgb3(
            leafSeasons[1],
            rgbIdx,
            lerp(28, 212, lShade * lShade),
            lerp(62, 240, lShade),
            lerp(36, 108, lShade * lShade)
          );
          setRgb3(
            leafSeasons[2],
            rgbIdx,
            lerp(110, 255, lShade),
            lerp(34, 212, lShade * lShade),
            lerp(32, 86, lShade * lShade)
          );
        }

        // 7. Anchored Weeping Willow Vines (sparse dried tendrils in Winter, lush curtains in other seasons)
        let bestVine = 0;
        for (let s = 0; s < LS_VINE_STRANDS.length; s++) {
          const st = LS_VINE_STRANDS[s];
          const topV = st.topY !== undefined ? st.topY : heroBoughY(st.lx);
          if (v >= topV && v <= topV + st.len) {
            const relV = (v - topV) / st.len;
            const waveX = st.lx + 0.004 * Math.sin(v * 38 + st.phase);
            const dx = Math.abs(lx - waveX);
            const width = lerp(0.0052, 0.0022, relV);
            if (dx <= width && nFine > 0.22 + relV * 0.25) {
              const vStr = clamp01(1 - dx / width);
              if (vStr > bestVine) bestVine = vStr;
            }
          }
        }
        if (bestVine > 0.05) {
          vineMask[idx] = Math.min(255, Math.max(1, Math.round(bestVine * 255)));
          canopyOcc[idx] = Math.max(canopyOcc[idx], 0.35);
          const vGlow = clamp01(0.42 + nFine * 0.45);
          setSeasonRgb(
            vineSeasons,
            rgbIdx,
            lerp(92, 212, vGlow), lerp(164, 244, vGlow), lerp(68, 124, vGlow),
            lerp(68, 198, vGlow), lerp(138, 234, vGlow), lerp(48, 96, vGlow),
            lerp(156, 244, vGlow), lerp(82, 186, vGlow), lerp(36, 72, vGlow),
            lerp(88, 128, vGlow), lerp(76, 114, vGlow), lerp(54, 82, vGlow)
          );
        }

        if (onHeroTrunk || limbHit) {
          canopyOcc[idx] = 1.0;
        }

        region[idx] = reg;
        setSeasonRgb(baseSeasons, rgbIdx, spR, spG, spB, suR, suG, suB, auR, auG, auB, wiR, wiG, wiB);
      }
    }

    // Stamp dainty scattered Spring blossom clusters onto green canopy & record canopy petal spawns
    function putBlossomPixel(px, py, bType, orderByte) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const cIdx = py * cols + px;
      if (vArr[cIdx] > 0.32 && region[cIdx] === LS_TRUNK) return;
      if (leafMask[cIdx] <= 8 && vineMask[cIdx] <= 40) return;
      blossomMask[cIdx] = bType;
      blossomOrder[cIdx] = orderByte;
    }

    function stampBlossom(cx0, cy0, orderByte, variant) {
      const centerType = variant === 2 ? 4 : 3;
      const petalType = variant === 0 ? 2 : variant === 1 ? 1 : 4;
      const outerType = variant === 0 ? 1 : variant === 1 ? 4 : 2;
      putBlossomPixel(cx0, cy0, centerType, orderByte);
      putBlossomPixel(cx0 - 1, cy0, petalType, orderByte);
      putBlossomPixel(cx0 + 1, cy0, petalType, orderByte);
      putBlossomPixel(cx0, cy0 - 1, petalType, orderByte);
      putBlossomPixel(cx0, cy0 + 1, petalType, orderByte);
      putBlossomPixel(cx0 + (variant === 0 ? 1 : -1), cy0 - 1, outerType, orderByte);
      if (rows >= 120) {
        putBlossomPixel(cx0 - 1, cy0 - 1, outerType, orderByte);
        putBlossomPixel(cx0 + 1, cy0 + 1, outerType, orderByte);
        putBlossomPixel(cx0 - 1, cy0 + 1, petalType, orderByte);
        putBlossomPixel(cx0 - 2, cy0, outerType, orderByte);
        putBlossomPixel(cx0 + 2, cy0, outerType, orderByte);
      }
    }

    for (let p = 0; p < LS_LEAF_PUFFS.length; p++) {
      const pf = LS_LEAF_PUFFS[p];
      for (let k = 0; k < 3; k++) {
        const ang = hash2(p * 13 + k, 901) * Math.PI * 2;
        const rad = 0.22 + hash2(p * 13 + k, 907) * 0.56;
        const fx = pf.x + Math.cos(ang) * pf.rx * rad;
        const fy = pf.y + Math.sin(ang) * pf.ry * rad;
        const fcx = Math.round(fx * scaleX + cols * 0.5 - 0.5);
        const fcy = Math.round(lsVToRow(fy, rows));
        if (fcx >= 0 && fcx < cols && fcy >= 0 && fcy < rows) {
          const fIdx = fcy * cols + fcx;
          if (leafMask[fIdx] > 28) {
            const orderByte = Math.round(lerp(15, 232, hash2(p * 19 + k, 919)));
            stampBlossom(fcx, fcy, orderByte, (p + k) % 3);
            state.lsBlossomSpawns.push({ lx: fx, v: fy });
          }
        }
      }
    }

    for (let s = 0; s < LS_VINE_STRANDS.length; s += 3) {
      const st = LS_VINE_STRANDS[s];
      const topV = st.topY !== undefined ? st.topY : heroBoughY(st.lx);
      const fy = topV + 0.03 + hash2(s, 929) * Math.min(0.14, st.len * 0.6);
      const fcx = Math.round(st.lx * scaleX + cols * 0.5 - 0.5);
      const fcy = Math.round(lsVToRow(fy, rows));
      if (fcx >= 0 && fcx < cols && fcy >= 0 && fcy < rows) {
        const fIdx = fcy * cols + fcx;
        if (vineMask[fIdx] > 40 || leafMask[fIdx] > 20) {
          const orderByte = Math.round(lerp(35, 235, hash2(s, 937)));
          const bType = s % 2 === 0 ? 2 : 1;
          putBlossomPixel(fcx, fcy, bType, orderByte);
          putBlossomPixel(fcx, fcy + 1, 1, orderByte);
          state.lsBlossomSpawns.push({ lx: st.lx, v: fy });
        }
      }
    }

    if (state.lsBlossomSpawns.length === 0) {
      state.lsBlossomSpawns.push({ lx: 0.0, v: 0.16 });
    }

    // Stamp carved heart with "T+X" directly onto the mid-lower hero tree trunk (visible across all 4 seasons)
    (function stampTrunkCarving() {
      const carveCy = Math.round(lsVToRow(0.585, rows));
      if (carveCy < 10 || carveCy >= rows - 10) return;

      function measureTrunkRow(rowY) {
        if (rowY < 0 || rowY >= rows) return null;
        const probeCx = Math.round(0.36 * scaleX + cols * 0.5 - 0.5);
        let seedCx = -1;
        for (let off = 0; off <= 12; off++) {
          const cR = probeCx + off;
          if (cR >= 0 && cR < cols && region[rowY * cols + cR] === LS_TRUNK) {
            seedCx = cR;
            break;
          }
          const cL = probeCx - off;
          if (cL >= 0 && cL < cols && region[rowY * cols + cL] === LS_TRUNK) {
            seedCx = cL;
            break;
          }
        }
        if (seedCx < 0) return null;
        let lEdge = seedCx;
        let rEdge = seedCx;
        while (lEdge > 0 && region[rowY * cols + (lEdge - 1)] === LS_TRUNK) lEdge--;
        while (rEdge < cols - 1 && region[rowY * cols + (rEdge + 1)] === LS_TRUNK) rEdge++;
        return { lEdge: lEdge, rEdge: rEdge, width: rEdge - lEdge + 1, mid: Math.round((lEdge + rEdge) * 0.5) };
      }

      const midSpan = measureTrunkRow(carveCy);
      const upperSpan = measureTrunkRow(carveCy - 3);
      if (!midSpan || !upperSpan) return;
      const effWidth = Math.min(midSpan.width, upperSpan.width);

      let art = null;
      if (effWidth >= 19) art = TRUNK_HEART_LG;
      else if (effWidth >= 17) art = TRUNK_HEART_MD;
      else if (effWidth >= 14) art = TRUNK_HEART_SM;
      if (!art) return;

      const artH = art.length;
      const artW = art[0].length;
      const startCx = midSpan.mid - Math.floor(artW * 0.5);
      const startCy = carveCy - Math.floor(artH * 0.5);

      // Clear winter frost rim on & immediately around carving so the heart stays legible year-round
      for (let ry = -1; ry <= artH; ry++) {
        const py = startCy + ry;
        if (py < 0 || py >= rows) continue;
        for (let rx = -1; rx <= artW; rx++) {
          const px = startCx + rx;
          if (px < 0 || px >= cols) continue;
          const idx = py * cols + px;
          if (region[idx] === LS_TRUNK) trunkSnow[idx] = 0;
        }
      }

      // First pass: mark carved heart outline (1) & "T+X" letters (2) and write pale sapwood colors
      for (let ry = 0; ry < artH; ry++) {
        const py = startCy + ry;
        if (py < 0 || py >= rows) continue;
        const rowStr = art[ry];
        for (let rx = 0; rx < artW; rx++) {
          const ch = rowStr[rx];
          if (ch !== 'C' && ch !== 'L') continue;
          const px = startCx + rx;
          if (px < 0 || px >= cols) continue;
          const idx = py * cols + px;
          if (region[idx] !== LS_TRUNK) continue;
          const rgbIdx = idx * 3;
          const isLetter = ch === 'L';
          trunkCarveMask[idx] = isLetter ? 2 : 1;
          const grain = (hash2(px * 7 + 3, py * 11 + 5) - 0.5) * 14;
          if (isLetter) {
            setSeasonRgb(
              baseSeasons,
              rgbIdx,
              236 + grain, 200 + grain * 0.8, 144 + grain * 0.6,
              242 + grain, 204 + grain * 0.8, 142 + grain * 0.6,
              236 + grain, 192 + grain * 0.8, 134 + grain * 0.6,
              208 + grain * 0.7, 192 + grain * 0.7, 168 + grain * 0.7
            );
          } else {
            setSeasonRgb(
              baseSeasons,
              rgbIdx,
              198 + grain, 152 + grain * 0.8, 102 + grain * 0.6,
              206 + grain, 158 + grain * 0.8, 104 + grain * 0.6,
              200 + grain, 148 + grain * 0.8, 94 + grain * 0.6,
              174 + grain * 0.7, 152 + grain * 0.7, 128 + grain * 0.7
            );
          }
        }
      }

      // Second pass: subtle recessed upper-groove bevel shadow on untouched bark just above carved grooves
      for (let ry = 0; ry < artH; ry++) {
        const py = startCy + ry - 1;
        if (py < 0 || py >= rows) continue;
        const rowStr = art[ry];
        for (let rx = 0; rx < artW; rx++) {
          const ch = rowStr[rx];
          if (ch !== 'C' && ch !== 'L') continue;
          const px = startCx + rx;
          if (px < 0 || px >= cols) continue;
          const idx = py * cols + px;
          if (region[idx] !== LS_TRUNK || trunkCarveMask[idx] !== 0) continue;
          const rgbIdx = idx * 3;
          for (let s = 0; s < 4; s++) {
            baseSeasons[s][rgbIdx] = Math.round(baseSeasons[s][rgbIdx] * 0.62);
            baseSeasons[s][rgbIdx + 1] = Math.round(baseSeasons[s][rgbIdx + 1] * 0.60);
            baseSeasons[s][rgbIdx + 2] = Math.round(baseSeasons[s][rgbIdx + 2] * 0.60);
          }
        }
      }
    })();

    // Stamp blooming Spring & Summer ground wildflowers across the foreground shore meadow (LS_GRASS)
    (function stampGroundFlowers() {
      const hiRes = rows >= 115;
      const minDx = hiRes ? 4 : 3;
      const minDy = hiRes ? 3 : 3;
      const placed = [];

      function putFlowerPx(px, py, code, orderByte, allowOverStem) {
        if (px < 0 || px >= cols || py < 0 || py >= rows) return;
        const idx = py * cols + px;
        if (region[idx] !== LS_GRASS) return;
        const cur = groundFlowerMask[idx];
        if (cur >= 2 && code === 1) return; // never overwrite petals with stems
        if (cur >= 2 && !allowOverStem) return;
        groundFlowerMask[idx] = code;
        groundFlowerOrder[idx] = orderByte;
      }

      function stampOneFlower(fcx, fcy, variant, orderByte, large) {
        // Variant: 0=white daisy, 1=pink wildflower, 2=golden marigold, 3=lavender-blue, 4=coral poppy
        let petalCode = 2;
        let centerCode = 3;
        if (variant === 1) {
          petalCode = 4;
          centerCode = 5;
        } else if (variant === 2) {
          petalCode = 6;
          centerCode = 7;
        } else if (variant === 3) {
          petalCode = 8;
          centerCode = 5;
        } else if (variant === 4) {
          petalCode = 9;
          centerCode = 10;
        }

        if (hiRes) {
          // Grounded emerald green stem & twin leaves directly beneath the flower head
          const leafDir = (fcx + variant) % 2 === 0 ? 1 : -1;
          if (large) {
            putFlowerPx(fcx, fcy + 2, 1, orderByte, false);
            putFlowerPx(fcx, fcy + 3, 1, orderByte, false);
            putFlowerPx(fcx + leafDir, fcy + 2, 1, orderByte, false);
            putFlowerPx(fcx - leafDir, fcy + 3, 1, orderByte, false);
            // Full 4-petal cross blossom + glowing center
            putFlowerPx(fcx, fcy - 1, petalCode, orderByte, true);
            putFlowerPx(fcx - 1, fcy, petalCode, orderByte, true);
            putFlowerPx(fcx + 1, fcy, petalCode, orderByte, true);
            putFlowerPx(fcx, fcy + 1, petalCode, orderByte, true);
            putFlowerPx(fcx, fcy, centerCode, orderByte, true);
          } else {
            putFlowerPx(fcx, fcy + 1, 1, orderByte, false);
            putFlowerPx(fcx, fcy + 2, 1, orderByte, false);
            putFlowerPx(fcx + leafDir, fcy + 2, 1, orderByte, false);
            // Dainty 3-petal cup blossom + center
            putFlowerPx(fcx, fcy - 1, petalCode, orderByte, true);
            putFlowerPx(fcx - 1, fcy, petalCode, orderByte, true);
            putFlowerPx(fcx + 1, fcy, petalCode, orderByte, true);
            putFlowerPx(fcx, fcy, centerCode, orderByte, true);
          }
        } else {
          // Compact crisp wildflower for ASCII grid
          putFlowerPx(fcx, fcy + 1, 1, orderByte, false);
          putFlowerPx(fcx, fcy - 1, petalCode, orderByte, true);
          putFlowerPx(fcx - 1, fcy, petalCode, orderByte, true);
          putFlowerPx(fcx + 1, fcy, petalCode, orderByte, true);
          putFlowerPx(fcx, fcy, centerCode, orderByte, true);
        }
      }

      // Natural meadow cluster anchors across left sunlit bank, swing-front edge & right stony bank
      const clusters = [
        // Sunlit far-left & mid-left meadow (newly opened up under the shortened bough)
        { lx: -0.65, v: 0.808, n: 3, baseVar: 0 },
        { lx: -0.61, v: 0.878, n: 3, baseVar: 1 },
        { lx: -0.55, v: 0.835, n: 3, baseVar: 3 },
        { lx: -0.50, v: 0.798, n: 2, baseVar: 2 },
        { lx: -0.47, v: 0.902, n: 3, baseVar: 0 },
        { lx: -0.42, v: 0.855, n: 3, baseVar: 4 },
        { lx: -0.37, v: 0.812, n: 3, baseVar: 1 },
        { lx: -0.33, v: 0.888, n: 3, baseVar: 3 },
        { lx: -0.28, v: 0.800, n: 2, baseVar: 0 },
        { lx: -0.25, v: 0.848, n: 3, baseVar: 2 },
        { lx: -0.21, v: 0.912, n: 3, baseVar: 1 },
        { lx: -0.16, v: 0.816, n: 3, baseVar: 4 },
        { lx: -0.11, v: 0.872, n: 3, baseVar: 0 },
        // Center bank near swing & water's edge
        { lx: -0.05, v: 0.802, n: 2, baseVar: 3 },
        { lx: -0.03, v: 0.910, n: 3, baseVar: 0 },
        { lx: 0.05, v: 0.885, n: 3, baseVar: 1 },
        { lx: 0.12, v: 0.798, n: 2, baseVar: 2 },
        { lx: 0.14, v: 0.912, n: 3, baseVar: 3 },
        { lx: 0.21, v: 0.835, n: 2, baseVar: 4 },
        // Right sunlit shore near stones & reeds
        { lx: 0.47, v: 0.835, n: 3, baseVar: 0 },
        { lx: 0.51, v: 0.892, n: 3, baseVar: 1 },
        { lx: 0.55, v: 0.822, n: 2, baseVar: 2 },
        { lx: 0.59, v: 0.872, n: 3, baseVar: 3 },
        { lx: 0.64, v: 0.825, n: 3, baseVar: 4 },
        { lx: 0.66, v: 0.888, n: 2, baseVar: 0 },
      ];

      for (let c = 0; c < clusters.length; c++) {
        const cl = clusters[c];
        for (let k = 0; k < cl.n; k++) {
          const ox = (hash2(c * 17 + k, 1201) - 0.5) * 0.082;
          const oy = (hash2(c * 17 + k, 1213) - 0.5) * 0.044;
          const flx = cl.lx + ox;
          const fv = Math.max(0.788, Math.min(0.922, cl.v + oy));
          const fcx = Math.round(flx * scaleX + cols * 0.5 - 0.5);
          const fcy = Math.round(lsVToRow(fv, rows));
          if (fcx < 2 || fcx >= cols - 2 || fcy < 2 || fcy >= rows - 4) continue;
          const idx = fcy * cols + fcx;
          if (region[idx] !== LS_GRASS || contactAO[idx] > 0.44) continue;
          // Ensure ground directly beneath stem is grass too (not floating over water!)
          if (region[(fcy + 1) * cols + fcx] !== LS_GRASS) continue;

          let tooClose = false;
          for (let p = 0; p < placed.length; p++) {
            if (Math.abs(fcx - placed[p].cx) < minDx && Math.abs(fcy - placed[p].cy) < minDy) {
              tooClose = true;
              break;
            }
          }
          if (tooClose) continue;
          placed.push({ cx: fcx, cy: fcy });

          const variant = (cl.baseVar + k) % 5;
          const orderByte = Math.round(lerp(18, 224, hash2(c * 23 + k, 1229)));
          stampOneFlower(fcx, fcy, variant, orderByte, fv >= 0.825);
        }
      }
    })();

    // Pick 109 deterministic sunlit water sparkle points
    sparkleCandidates.sort(function (a, b) {
      return b.weight - a.weight;
    });
    const pickCount = Math.min(LS_SPARKLE_TARGET, sparkleCandidates.length);
    for (let i = 0; i < pickCount; i++) {
      const sc = sparkleCandidates[Math.floor((i * sparkleCandidates.length) / pickCount)];
      state.lsSparkles.push({
        cx: sc.cx,
        cy: sc.cy,
        speed: 2.2 + hash2(i, 503) * 3.8,
        phase: hash2(i, 521) * Math.PI * 2,
      });
    }
  }

  function rebuildCozyScene(cols, rows, cellAspect) {
    const size = cols * rows;
    const baseRgb = new Float32Array(size * 3);
    const region = new Uint8Array(size);
    const winMask = new Uint8Array(size);
    const fireMask = new Uint8Array(size);
    const tvMask = new Uint8Array(size);
    const treeRibbonMask = new Uint8Array(size);
    const rxArr = new Float32Array(size);
    const ryArr = new Float32Array(size);

    state.cozyBaseRgb = baseRgb;
    state.cozyRegion = region;
    state.cozyWindowMask = winMask;
    state.cozyFireMask = fireMask;
    state.cozyTvMask = tvMask;
    state.cozyTreeRibbonMask = treeRibbonMask;
    state.cozyRx = rxArr;
    state.cozyRy = ryArr;
    state.cozyTreeLights = [];
    state.cozyStringLights = [];
    state.cozyCatEyes = [];
    state.cozyCandlePositions = [
      { rx: 0.215, ry: 0.295 },
      { rx: 0.475, ry: 0.295 },
    ];
    state.cozyStarPos = null;

    let tvMinCx = cols, tvMaxCx = -1, tvMinCy = rows, tvMaxCy = -1;
    let clkMinCx = cols, clkMaxCx = -1, clkMinCy = rows, clkMaxCy = -1;

    const scaleX = rows * cellAspect * COZY_ZOOM_X;
    const moonCx = Math.round(0.072 * scaleX + cols * 0.5 - 0.5);
    const moonCy = Math.round(0.175 * rows - 0.5);
    const moonRadius = cellAspect > 1.2 ? 2.40 : 3.35;
    const moonHaloRadius = cellAspect > 1.2 ? 3.80 : 5.55;

    const wrCx = Math.round(0.345 * scaleX + cols * 0.5 - 0.5);
    const wrCy = Math.round(0.222 * rows - 0.5);
    const wrOuterR = cellAspect > 1.2 ? 5.35 : 7.35;
    const wrInnerR = cellAspect > 1.2 ? 2.40 : 3.35;

    const hearthMinCx = Math.round(0.174 * scaleX + cols * 0.5 - 0.5);
    const hearthMaxCx = Math.round(0.516 * scaleX + cols * 0.5 - 0.5);
    const hearthSpanCx = Math.max(5, hearthMaxCx - hearthMinCx);
    const hearthSeams = [
      hearthMinCx + Math.round(hearthSpanCx * 0.2),
      hearthMinCx + Math.round(hearthSpanCx * 0.4),
      hearthMinCx + Math.round(hearthSpanCx * 0.6),
      hearthMinCx + Math.round(hearthSpanCx * 0.8),
    ];

    const cassetteStartCx = Math.round(cols * 0.5 - 13);
    const cassettePalette = [
      [216, 152, 114],
      [198, 42, 34],
      [218, 134, 38],
      [62, 72, 98],
      [220, 156, 112],
      [58, 108, 54],
      [224, 156, 108],
      [202, 68, 66],
      [226, 114, 34],
    ];

    const giftBoxes = [
      // Back row (taller, recessed under tree branches)
      { x1: -0.538, x2: -0.448, y1: 0.625, y2: 0.732, layer: 0, body: [164, 30, 38], rib: [232, 186, 74], pat: 'dots', accent: [212, 68, 62] },
      { x1: -0.374, x2: -0.304, y1: 0.648, y2: 0.734, layer: 0, body: [152, 32, 42], rib: [238, 218, 172], pat: 'solid', accent: [188, 54, 62] },
      { x1: -0.308, x2: -0.212, y1: 0.628, y2: 0.735, layer: 0, body: [34, 108, 58], rib: [224, 38, 44], pat: 'diag', accent: [24, 78, 42] },
      // Front row (overlapping in front, extending lower onto floorboards)
      { x1: -0.472, x2: -0.376, y1: 0.668, y2: 0.764, layer: 1, body: [38, 64, 134], rib: [236, 218, 186], pat: 'dots', accent: [92, 124, 188] },
      { x1: -0.372, x2: -0.306, y1: 0.688, y2: 0.768, layer: 1, body: [234, 216, 194], rib: [34, 126, 58], pat: 'plaid', accent: [186, 38, 44] },
      { x1: -0.278, x2: -0.188, y1: 0.672, y2: 0.756, layer: 1, body: [212, 144, 46], rib: [218, 34, 42], pat: 'checker', accent: [236, 178, 76] },
    ];

    const firewoodLogs = [
      // Bottom row (4 logs resting on rack tray at ry = 0.724)
      { x: 0.562, y: 0.704, rxR: 0.023, ryR: 0.021, seed: 11 },
      { x: 0.604, y: 0.704, rxR: 0.023, ryR: 0.021, seed: 23 },
      { x: 0.646, y: 0.704, rxR: 0.023, ryR: 0.021, seed: 37 },
      { x: 0.688, y: 0.704, rxR: 0.023, ryR: 0.021, seed: 49 },
      // Middle row (3 logs nestled in valleys)
      { x: 0.583, y: 0.671, rxR: 0.023, ryR: 0.021, seed: 61 },
      { x: 0.625, y: 0.671, rxR: 0.023, ryR: 0.021, seed: 73 },
      { x: 0.667, y: 0.671, rxR: 0.023, ryR: 0.021, seed: 89 },
      // Top row (2 logs crowning pyramid)
      { x: 0.604, y: 0.638, rxR: 0.022, ryR: 0.020, seed: 101 },
      { x: 0.646, y: 0.638, rxR: 0.022, ryR: 0.020, seed: 113 },
    ];

    for (let cy = 0; cy < rows; cy++) {
      const ry = (cy + 0.5) / rows;
      for (let cx = 0; cx < cols; cx++) {
        const rx = (cx + 0.5 - cols * 0.5) / scaleX;
        const idx = cy * cols + cx;
        const rgbIdx = idx * 3;
        rxArr[idx] = rx;
        ryArr[idx] = ry;

        const nWood = fbm2(rx * 32, ry * 12);
        const nFine = fbm2(rx * 55, ry * 55);

        let reg = COZY_WALL;
        let r = 42, g = 27, b = 20;

        // 1. Cabin wooden plank wall vs wooden floorboards
        if (ry < 0.72) {
          const plankPhase = Math.abs(((rx + 2.0) / 0.058) % 1);
          const seam = plankPhase < 0.09 || plankPhase > 0.91 ? 0.55 : 1.0;
          const tone = 0.88 + nWood * 0.24;
          r = 44 * tone * seam;
          g = 28 * tone * seam;
          b = 21 * tone * seam;

          // Baseboard molding
          if (ry >= 0.695) {
            r = 58 * tone;
            g = 36 * tone;
            b = 24 * tone;
          }

          // Left widescreen framed winter snowman painting (visible on wide screens)
          if (rx >= -0.755 && rx <= -0.555 && ry >= 0.225 && ry <= 0.445) {
            reg = COZY_DECOR;
            const onBorder =
              rx < -0.741 || rx > -0.569 || ry < 0.239 || ry > 0.431;
            if (onBorder) {
              const isInnerEdge =
                rx >= -0.745 && rx <= -0.565 && ry >= 0.235 && ry <= 0.435;
              if (isInnerEdge) {
                r = 72; g = 44; b = 26;
              } else {
                r = 96; g = 60; b = 36;
              }
            } else {
              const u = (rx - (-0.741)) / 0.172;
              const v = (ry - 0.239) / 0.192;

              // Starry winter night sky
              r = lerp(22, 38, clamp01(v / 0.75));
              g = lerp(40, 62, clamp01(v / 0.75));
              b = lerp(84, 114, clamp01(v / 0.75));
              if (v < 0.48 && hash2(cx * 5, cy * 7) > 0.955) {
                r = 236; g = 244; b = 255;
              }

              // True upward snowy mountain ridges behind snowman
              const peak1 = 0.34 + Math.abs(u - 0.22) * 0.85;
              const peak2 = 0.40 + Math.abs(u - 0.80) * 0.82;
              const mtnV = Math.min(peak1, peak2);
              if (v >= mtnV && v < 0.74) {
                if (v < mtnV + 0.14) {
                  r = 208; g = 224; b = 246;
                } else {
                  r = 96; g = 120; b = 160;
                }
              }

              // Snowy foreground bank + soft ground shadow under snowman
              const bankV = 0.74 + 0.025 * Math.sin(u * 5.2);
              if (v >= bankV) {
                if (Math.hypot((u - 0.50) / 0.30, (v - 0.92) / 0.08) < 1.0) {
                  r = 132; g = 154; b = 192;
                } else {
                  r = 196; g = 214; b = 240;
                }
              }

              // Twig arms
              const onLeftArm =
                distToSegment(u, v, 0.31, 0.59, 0.13, 0.46) < 0.036 ||
                distToSegment(u, v, 0.20, 0.51, 0.18, 0.40) < 0.028;
              const onRightArm =
                distToSegment(u, v, 0.69, 0.59, 0.87, 0.46) < 0.036 ||
                distToSegment(u, v, 0.80, 0.51, 0.82, 0.40) < 0.028;
              if (onLeftArm || onRightArm) {
                r = 124; g = 78; b = 44;
              }

              // Three stacked 3D-shaded snowballs
              const dBase = Math.hypot((u - 0.50) / 0.245, (v - 0.815) / 0.135);
              const dTorso = Math.hypot((u - 0.50) / 0.195, (v - 0.605) / 0.142);
              const dHead = Math.hypot((u - 0.50) / 0.148, (v - 0.388) / 0.115);
              if (dBase < 1.0 || dTorso < 1.0 || dHead < 1.0) {
                const shade = clamp01(0.55 - (u - 0.50) * 1.45);
                r = lerp(196, 250, shade);
                g = lerp(212, 252, shade);
                b = lerp(238, 255, shade);
              }

              // Festive red scarf + hanging tail
              const onScarfNeck =
                Math.abs(u - 0.50) <= 0.165 && v >= 0.472 && v <= 0.538;
              const onScarfTail =
                u >= 0.555 && u <= 0.645 && v >= 0.532 && v <= 0.685;
              if (onScarfNeck || onScarfTail) {
                if (onScarfNeck && Math.abs(v - 0.505) < 0.016) {
                  r = 255; g = 96; b = 92;
                } else {
                  r = 244; g = 42; b = 46;
                }
              }

              // Classic dark top hat + crimson ribbon band
              const onHatBrim =
                Math.abs(u - 0.50) <= 0.185 && v >= 0.242 && v <= 0.298;
              const onHatCrown =
                Math.abs(u - 0.50) <= 0.12 && v >= 0.105 && v <= 0.245;
              const onHatBand =
                Math.abs(u - 0.50) <= 0.12 && v >= 0.195 && v <= 0.248;
              if (onHatBand) {
                r = 238; g = 44; b = 48;
              } else if (onHatCrown) {
                r = 28; g = 30; b = 42;
              } else if (onHatBrim) {
                r = 24; g = 26; b = 36;
              }
            }
          }
        } else {
          reg = COZY_FLOOR;
          const depth = (ry - 0.72) / 0.28;
          const floorU = rx / (0.7 + depth * 0.55);
          const boardSeam = Math.abs(((floorU + 4.0) / 0.11) % 1);
          const plankY = Math.abs(((ry - 0.72) / 0.07) % 1);
          const gap = boardSeam < 0.06 || plankY < 0.08 ? 0.58 : 1.0;
          const tone = 0.82 + nWood * 0.28;
          r = 46 * tone * gap;
          g = 27 * tone * gap;
          b = 18 * tone * gap;
        }

        // Right widescreen wrought-iron firewood cradle rack & 4-3-2 stacked logs beside fireplace
        if (reg === COZY_FLOOR && rx >= 0.522 && rx <= 0.730 && ry >= 0.738 && ry <= 0.764) {
          r *= 0.52;
          g *= 0.52;
          b *= 0.52;
        }
        if (rx >= 0.542 && rx <= 0.708 && ry >= 0.640 && ry <= 0.725) {
          const envHalfW = lerp(0.056, 0.084, clamp01((ry - 0.640) / 0.068));
          if (Math.abs(rx - 0.625) <= envHalfW) {
            reg = COZY_DECOR;
            r = 24;
            g = 16;
            b = 12;
          }
        }
        if (rx >= 0.536 && rx <= 0.714 && ry >= 0.615 && ry <= 0.726) {
          for (let li = 0; li < firewoodLogs.length; li++) {
            const log = firewoodLogs[li];
            const dx = (rx - log.x) / log.rxR;
            const dy = (ry - log.y) / log.ryR;
            const dLog = Math.hypot(dx, dy);
            if (dLog <= 1.0) {
              reg = COZY_DECOR;
              const vTone = 0.92 + hash2(log.seed, 19) * 0.16;
              if (dLog >= 0.72) {
                const bark = 0.85 + nFine * 0.30;
                r = 56 * bark * vTone;
                g = 34 * bark * vTone;
                b = 22 * bark * vTone;
              } else if (dLog < 0.22) {
                r = 128 * vTone;
                g = 82 * vTone;
                b = 46 * vTone;
              } else {
                const ring = 0.88 + 0.12 * Math.sin(dLog * 18.0);
                const fireCatch = clamp01(0.76 - dx * 0.34);
                const woodLit = ring * fireCatch * vTone;
                r = Math.min(255, 206 * woodLit + nFine * 14);
                g = Math.min(255, 148 * woodLit + nFine * 10);
                b = Math.min(255, 92 * woodLit + nFine * 8);
              }
              break;
            }
          }
        }
        const onLeftPost = rx >= 0.526 && rx <= 0.542 && ry >= 0.610 && ry <= 0.738;
        const onRightPost = rx >= 0.708 && rx <= 0.724 && ry >= 0.610 && ry <= 0.738;
        const onLeftHandle = rx >= 0.514 && rx <= 0.542 && ry >= 0.598 && ry <= 0.612;
        const onRightHandle = rx >= 0.708 && rx <= 0.736 && ry >= 0.598 && ry <= 0.612;
        const onTray = rx >= 0.528 && rx <= 0.722 && ry >= 0.724 && ry <= 0.739;
        const onLeftFoot = rx >= 0.532 && rx <= 0.556 && ry > 0.738 && ry <= 0.754;
        const onRightFoot = rx >= 0.694 && rx <= 0.718 && ry > 0.738 && ry <= 0.754;
        const onStrap = rx >= 0.540 && rx <= 0.710 && ry >= 0.716 && ry <= 0.725;
        if (
          onLeftPost ||
          onRightPost ||
          onLeftHandle ||
          onRightHandle ||
          onTray ||
          onLeftFoot ||
          onRightFoot ||
          onStrap
        ) {
          reg = COZY_DECOR;
          const isHighlight =
            (onLeftPost && rx < 0.533) ||
            (onRightPost && rx < 0.714) ||
            ((onLeftHandle || onRightHandle) && ry < 0.605) ||
            ((onTray || onStrap) && ry < 0.729) ||
            ((onLeftFoot || onRightFoot) && rx < (onLeftFoot ? 0.540 : 0.702));
          const isShadow =
            (onTray && ry > 0.734) ||
            ((onLeftFoot || onRightFoot) && ry > 0.748);
          if (isHighlight) {
            r = 96; g = 104; b = 122;
          } else if (isShadow) {
            r = 38; g = 42; b = 52;
          } else {
            r = 58; g = 64; b = 78;
          }
        }

        // 2. Ceiling string light wire (clear below sticky topbar)
        const wireY = 0.052 + 0.020 * Math.abs(Math.sin(rx * 11.5));
        if (Math.abs(ry - wireY) < 0.0085) {
          reg = COZY_DECOR;
          r = 20; g = 24; b = 22;
        }

        // 3. Center snowy night window & red curtains
        const inWinRect = rx >= -0.145 && rx <= 0.145 && ry >= 0.10 && ry <= 0.44;
        if (inWinRect) {
          const onFrame =
            rx < -0.132 ||
            rx > 0.132 ||
            ry < 0.113 ||
            ry > 0.427 ||
            Math.abs(rx) < 0.0085 ||
            Math.abs(ry - 0.27) < 0.0095;
          if (onFrame) {
            reg = COZY_MULLION;
            r = 88; g = 56; b = 38;
          } else {
            reg = COZY_WINDOW;
            winMask[idx] = 1;
            const skyT = clamp01((ry - 0.11) / 0.26);
            r = lerp(10, 26, skyT);
            g = lerp(16, 40, skyT);
            b = lerp(38, 76, skyT);

            // Full moon (exact integer-centered, aspect-corrected round disk + soft halo)
            const dMoonPhys = Math.hypot((cx - moonCx) / cellAspect, cy - moonCy);

            // Distant static stars (suppressed inside moon halo for clean silhouette)
            if (dMoonPhys > moonHaloRadius && ry < 0.30 && hash2(cx * 3, cy * 5) > 0.985) {
              r = 210; g = 224; b = 250;
            }

            if (dMoonPhys <= moonRadius) {
              r = 246; g = 250; b = 255;
            } else if (dMoonPhys <= moonHaloRadius) {
              const halo = 1 - (dMoonPhys - moonRadius) / (moonHaloRadius - moonRadius);
              r += halo * 38;
              g += halo * 46;
              b += halo * 66;
            }

            // Snow hill & dark distant forest
            const treeTop = 0.345 - 0.03 * Math.pow(Math.max(0, Math.sin(rx * 78) * 0.5 + 0.5), 1.4);
            if (ry >= treeTop && ry < 0.365) {
              r = 18; g = 28; b = 48;
            }
            const hillY = 0.365 + 0.012 * Math.sin(rx * 18);
            if (ry >= hillY) {
              const depthS = clamp01((ry - hillY) / 0.065);
              r = lerp(166, 98, depthS);
              g = lerp(188, 122, depthS);
              b = lerp(224, 168, depthS);
            }

            // Tiny distant snowy cottage on left hill with glowing window
            if (rx >= -0.105 && rx <= -0.042 && ry >= 0.318 && ry <= 0.372) {
              const roofTop = 0.318 + Math.abs(rx + 0.0735) * 0.72;
              if (ry < 0.342 && ry >= roofTop) {
                r = 214; g = 226; b = 246;
              } else if (ry >= 0.342) {
                const warmWin =
                  rx >= -0.088 && rx <= -0.058 && ry >= 0.35 && ry <= 0.365;
                if (warmWin) {
                  r = 255; g = 224; b = 112;
                } else {
                  r = 56; g = 46; b = 52;
                }
              }
            }
          }
        }

        // Wooden curtain rod & finials above window
        if (ry >= 0.088 && ry <= 0.098 && Math.abs(rx) <= 0.204) {
          reg = COZY_DECOR;
          winMask[idx] = 0;
          if (Math.abs(rx) >= 0.193) {
            r = 112; g = 72; b = 42;
          } else {
            r = 82; g = 50; b = 32;
          }
        }

        // Red curved tied-back velvet curtains framing the window with golden tieback bands
        if (ry >= 0.095 && ry <= 0.452) {
          const ax = Math.abs(rx);
          const tieY = 0.280;
          let innerEdge;
          if (ry <= tieY) {
            const tUp = clamp01((ry - 0.095) / (tieY - 0.095));
            innerEdge = lerp(0.104, 0.150, Math.pow(tUp, 0.72));
          } else {
            const tDn = clamp01((ry - tieY) / (0.452 - tieY));
            innerEdge = lerp(0.150, 0.134, smoothstep(0.0, 0.85, tDn));
          }
          const waistPinch = Math.exp(-Math.pow((ry - tieY) / 0.048, 2));
          const outerEdge = 0.192 - waistPinch * 0.011;
          const tieHalfH = Math.max(0.0085, 0.72 / rows);
          const onTieBand =
            Math.abs(ry - tieY) <= tieHalfH &&
            ax >= innerEdge - 0.003 &&
            ax <= outerEdge + 0.002;
          const onCurtainBody = ax >= innerEdge && ax <= outerEdge;

          if (onTieBand || onCurtainBody) {
            reg = COZY_CURTAIN;
            winMask[idx] = 0;
            if (onTieBand) {
              const braid = cx % 2 === 0 ? 1.06 : 0.90;
              if (ry < tieY + 0.002) {
                r = Math.min(255, 232 * braid);
                g = Math.min(255, 174 * braid);
                b = 58 * braid;
              } else {
                r = 174 * braid;
                g = 118 * braid;
                b = 34 * braid;
              }
            } else {
              const curU = clamp01((ax - innerEdge) / Math.max(0.012, outerEdge - innerEdge));
              const fold = 0.62 + 0.38 * Math.sin(curU * Math.PI * 3.0 + 0.5);
              const knotShade =
                1 - 0.22 * Math.exp(-Math.pow((Math.abs(ry - tieY) - 0.015) / 0.012, 2));
              const hemShade = ry > 0.443 ? 0.68 : 1.0;
              const shade = fold * knotShade * hemShade;
              r = 148 * shade;
              g = 22 * shade;
              b = 28 * shade;
            }
          }
        }

        // 4. Sculpted 5-Tier Christmas Tree with Sharp Protruding Boughs, Tier Shading & Gold Ribbon
        const treeDx = rx + 0.34;
        if (ry >= 0.145 && ry <= 0.665) {
          let tIdx = 0;
          let y0 = 0.145, y1 = 0.252, wTop = 0.006, wBot = 0.056;
          if (ry >= 0.560) {
            tIdx = 4; y0 = 0.560; y1 = 0.665; wTop = 0.080; wBot = 0.160;
          } else if (ry >= 0.456) {
            tIdx = 3; y0 = 0.456; y1 = 0.560; wTop = 0.062; wBot = 0.140;
          } else if (ry >= 0.354) {
            tIdx = 2; y0 = 0.354; y1 = 0.456; wTop = 0.044; wBot = 0.112;
          } else if (ry >= 0.252) {
            tIdx = 1; y0 = 0.252; y1 = 0.354; wTop = 0.026; wBot = 0.086;
          }

          const tierU = clamp01((ry - y0) / (y1 - y0));
          const side = treeDx < 0 ? 0 : 1;
          const baseW = lerp(wTop, wBot, Math.pow(tierU, 0.88));
          const twigCycle = (tierU * 3.0 + side * 0.18) % 1;
          const twigSpike =
            smoothstep(0.42, 0.90, twigCycle) * (1.0 - smoothstep(0.90, 1.0, twigCycle));
          const tipFlare =
            smoothstep(0.70, 0.91, tierU) * (1.0 - smoothstep(0.93, 1.0, tierU));
          const rowHash = hash2(cy * 13 + tIdx * 7, side * 31 + 5);
          const rowJut = tierU > 0.15 ? (rowHash > 0.56 ? 0.011 : rowHash < 0.22 ? -0.004 : 0.002) : 0;
          const effSpan =
            baseW +
            (0.009 + tIdx * 0.0022) * twigSpike +
            (0.012 + tIdx * 0.0026) * tipFlare +
            rowJut;

          if (Math.abs(treeDx) <= effSpan) {
            reg = COZY_TREE;
            const radNorm = Math.abs(treeDx) / Math.max(0.015, effSpan);

            // Deep cast shadow directly underneath each overhanging upper tier (tIdx > 0)
            const shEdge = 0.34 + 0.05 * Math.sin(treeDx * 58 + tIdx * 1.7);
            const tierOverhangLit =
              tIdx === 0 ? 1.0 : lerp(0.18, 1.0, smoothstep(0.0, shEdge, tierU));
            const boughRidge = clamp01(0.40 + twigSpike * 0.36 + tipFlare * 0.42);
            const needleGrain = (hash2(cx * 5 + 3, cy * 7 + 11) - 0.5) * 0.26;
            const fireSideLit =
              smoothstep(-0.35, 0.95, treeDx / Math.max(0.02, effSpan)) * 0.18;
            const tipRim =
              smoothstep(0.55, 0.98, radNorm) *
              (twigSpike > 0.28 || tipFlare > 0.28 ? 0.30 : 0.06);
            const underCurl = tierU > 0.92 ? 0.68 : 1.0;

            const foliageLit = clamp01(
              (boughRidge * 0.72 + tipRim + fireSideLit + needleGrain) *
                tierOverhangLit *
                underCurl
            );
            // Pre-HDR spruce palette (tuned for ~0.63x cozy firelight lighting)
            r = lerp(10, 62, foliageLit);
            g = lerp(32, 156, foliageLit);
            b = lerp(22, 90, foliageLit);

            // Diagonal sweeping golden tinsel ribbon tucked cleanly inside solid pine foliage
            if (Math.abs(treeDx) <= baseW * 0.96) {
              const uRib = Math.max(-1, Math.min(1, treeDx / Math.max(0.024, baseW)));
              const ribHalfH = Math.max(0.0095, 1.02 / rows);
              const ribbons = [
                [0.244, 0.022, 0.009],
                [0.350, 0.029, 0.012],
                [0.458, 0.035, 0.014],
                [0.564, 0.038, 0.015],
              ];
              for (let rb = 0; rb < ribbons.length; rb++) {
                const ribY =
                  ribbons[rb][0] +
                  ribbons[rb][1] * uRib +
                  ribbons[rb][2] * (1.0 - uRib * uRib);
                const dyRib = ry - ribY;
                if (Math.abs(dyRib) <= ribHalfH) {
                  treeRibbonMask[idx] = 1;
                  const wrapLit = (1.0 - 0.28 * uRib * uRib) * lerp(0.68, 1.0, tierOverhangLit);
                  const weave = 0.88 + 0.16 * Math.sin(rx * 180 + ry * 95);
                  const gLit = wrapLit * weave;
                  if (dyRib < -0.18 * ribHalfH) {
                    r = Math.min(255, 255 * gLit);
                    g = Math.min(255, 228 * gLit);
                    b = Math.min(255, 126 * gLit);
                  } else if (dyRib > 0.34 * ribHalfH) {
                    r = Math.min(255, 158 * gLit);
                    g = Math.min(255, 104 * gLit);
                    b = Math.min(255, 32 * gLit);
                  } else {
                    r = Math.min(255, 238 * gLit);
                    g = Math.min(255, 180 * gLit);
                    b = Math.min(255, 64 * gLit);
                  }
                  break;
                }
              }
            }
          }
        }
        // Tree trunk
        if (Math.abs(treeDx) < 0.022 && ry >= 0.648 && ry <= 0.72) {
          reg = COZY_DECOR;
          r = 68; g = 42; b = 26;
        }

        // Floor contact shadows under gift pile
        if (reg === COZY_FLOOR) {
          for (let gb = 0; gb < giftBoxes.length; gb++) {
            const box = giftBoxes[gb];
            if (
              rx >= box.x1 + 0.004 &&
              rx <= box.x2 + 0.010 &&
              ry > box.y2 &&
              ry <= box.y2 + 0.012
            ) {
              r *= 0.56;
              g *= 0.56;
              b *= 0.56;
              break;
            }
          }
        }

        // Wrapped gift boxes under the tree (2-row layered pile with textures & depth)
        for (let gb = 0; gb < giftBoxes.length; gb++) {
          const box = giftBoxes[gb];
          if (box.layer === 1 && reg === COZY_GIFT) {
            const onCastRim =
              (rx >= box.x1 - 0.010 && rx < box.x1 && ry >= box.y1 + 0.004 && ry <= box.y2) ||
              (ry >= box.y1 - 0.009 && ry < box.y1 && rx >= box.x1 && rx <= box.x2);
            if (onCastRim) {
              r *= 0.56;
              g *= 0.56;
              b *= 0.56;
            }
          }
          if (rx >= box.x1 && rx <= box.x2 && ry >= box.y1 && ry <= box.y2) {
            reg = COZY_GIFT;
            const u = (rx - box.x1) / (box.x2 - box.x1);
            const v = (ry - box.y1) / (box.y2 - box.y1);
            const midX = (box.x1 + box.x2) * 0.5;
            const horizY = lerp(box.y1, box.y2, 0.54);
            const ribHalfX = Math.max(0.0052, 0.52 / scaleX);
            const ribHalfY = Math.max(0.0058, 0.52 / rows);
            const onRib = Math.abs(rx - midX) <= ribHalfX || Math.abs(ry - horizY) <= ribHalfY;
            if (onRib) {
              const ribShade = v < 0.14 ? 1.10 : v > 0.88 ? 0.82 : 1.0;
              r = Math.min(255, box.rib[0] * ribShade);
              g = Math.min(255, box.rib[1] * ribShade);
              b = Math.min(255, box.rib[2] * ribShade);
            } else {
              let br = box.body[0];
              let bg = box.body[1];
              let bb = box.body[2];
              if (box.pat === 'dots') {
                if ((cx + cy * 2) % 4 === 0 && cy % 2 === 0) {
                  br = lerp(br, box.accent[0], 0.48);
                  bg = lerp(bg, box.accent[1], 0.48);
                  bb = lerp(bb, box.accent[2], 0.48);
                }
              } else if (box.pat === 'plaid') {
                if (v > 0.24 && (cx + cy) % 2 === 0) {
                  br = box.accent[0];
                  bg = box.accent[1];
                  bb = box.accent[2];
                } else if (v <= 0.24 && cx % 2 === 0) {
                  br *= 0.90;
                  bg *= 0.90;
                  bb *= 0.90;
                }
              } else if (box.pat === 'diag') {
                if ((cx + cy) % 3 === 0) {
                  br = lerp(br, box.accent[0], 0.55);
                  bg = lerp(bg, box.accent[1], 0.55);
                  bb = lerp(bb, box.accent[2], 0.55);
                }
              } else if (box.pat === 'checker') {
                if ((cx + cy) % 2 === 0) {
                  br = lerp(br, box.accent[0], 0.32);
                  bg = lerp(bg, box.accent[1], 0.32);
                  bb = lerp(bb, box.accent[2], 0.32);
                }
              }

              let bevel = 1.0;
              if (v < 0.14) {
                bevel = 1.12;
              } else if (v > 0.88 || u > 0.88) {
                bevel = 0.78;
              } else if (box.layer === 1 && u < 0.09) {
                bevel = 0.74;
              }
              r = Math.min(255, br * bevel);
              g = Math.min(255, bg * bevel);
              b = Math.min(255, bb * bevel);
            }
          }
        }

        // 5. Fireplace, Wreath, Candles & Stockings (Right, centered at wrCx, wrCy)
        const dWreathPhys = Math.hypot((cx - wrCx) / cellAspect, cy - wrCy);
        if (dWreathPhys >= wrInnerR && dWreathPhys <= wrOuterR) {
          reg = COZY_DECOR;
          const wrMidR = (wrInnerR + wrOuterR) * 0.5;
          const wrHalfW = (wrOuterR - wrInnerR) * 0.5;
          const wrTube = clamp01(1 - Math.abs(dWreathPhys - wrMidR) / wrHalfW);
          const decoHash = hash2(cx * 7, cy * 11);
          if (wrTube > 0.25 && decoHash > 0.935) {
            r = 252; g = 224; b = 128;
          } else if (wrTube > 0.25 && decoHash > 0.875) {
            r = 196; g = 30; b = 36;
          } else {
            const leafTone = 0.68 + wrTube * 0.38;
            r = (16 + nFine * 24) * leafTone;
            g = (56 + nFine * 46) * leafTone;
            b = (24 + nFine * 18) * leafTone;
          }
        }

        // Brick chimney, inner firebox chamber & segmented stone hearth slab
        if (rx >= 0.195 && rx <= 0.495 && ry >= 0.382 && ry <= 0.716) {
          const isFireArch =
            rx >= 0.252 &&
            rx <= 0.438 &&
            ry >= 0.476 &&
            ry <= 0.716 &&
            (ry >= 0.518 || Math.hypot((rx - 0.345) / 0.093, (ry - 0.518) / 0.042) <= 1.0);
          if (isFireArch) {
            const onInnerFrame =
              rx < 0.262 ||
              rx > 0.428 ||
              (ry < 0.518 && Math.hypot((rx - 0.345) / 0.093, (ry - 0.518) / 0.042) > 0.86);
            if (onInnerFrame) {
              reg = COZY_DECOR;
              r = 24; g = 18; b = 20;
            } else {
              reg = COZY_FIREBOX;
              fireMask[idx] = 1;
              const fbRow = Math.floor(cy / 3);
              const fbShift = (fbRow % 2) * 2;
              const fbMortar =
                cy % 3 === 0 || (((cx + fbShift) % 4 + 4) % 4 === 0);
              r = fbMortar ? 16 : 30;
              g = fbMortar ? 10 : 18;
              b = fbMortar ? 10 : 16;
            }
          } else {
            reg = COZY_BRICK;
            const brickRow = Math.floor(cy / 3);
            const inRow = cy % 3;
            const brickShift = (brickRow % 2) * 3;
            const brickCol = Math.floor((cx + brickShift) / 5);
            const inCol = ((cx + brickShift) % 5 + 5) % 5;
            const isMortar = inRow === 0 || inCol === 0;
            if (isMortar) {
              r = 66; g = 46; b = 40;
            } else {
              const bh = hash2(brickCol * 13 + 7, brickRow * 29 + 3);
              const courseBevel = inRow === 1 ? 1.09 : 0.92;
              r = Math.min(255, lerp(128, 184, bh) * courseBevel);
              g = Math.min(255, lerp(42, 74, bh) * courseBevel);
              b = Math.min(255, lerp(30, 48, bh) * courseBevel);
            }
          }
        }

        // Floor grounding shadow directly beneath stone hearth slab
        if (
          reg === COZY_FLOOR &&
          rx >= 0.172 &&
          rx <= 0.518 &&
          ry > 0.742 &&
          ry <= 0.753
        ) {
          r *= 0.50;
          g *= 0.50;
          b *= 0.50;
        }

        // Balanced segmented stone hearth slab at base of fireplace (5 slabs, 4 crisp vertical seams)
        if (cx >= hearthMinCx && cx <= hearthMaxCx && ry >= 0.716 && ry <= 0.742) {
          reg = COZY_DECOR;
          const onStoneSeam =
            cx === hearthSeams[0] ||
            cx === hearthSeams[1] ||
            cx === hearthSeams[2] ||
            cx === hearthSeams[3];
          const slabIdx =
            cx < hearthSeams[0]
              ? 0
              : cx < hearthSeams[1]
                ? 1
                : cx < hearthSeams[2]
                  ? 2
                  : cx < hearthSeams[3]
                    ? 3
                    : 4;
          const stoneTone = 0.90 + hash2(slabIdx * 17, 53) * 0.20;
          const hearthGlow = Math.exp(-Math.pow((rx - 0.345) / 0.095, 2));
          if (onStoneSeam) {
            r = 46; g = 34; b = 30;
          } else if (ry < 0.723) {
            r = lerp(146, 212, hearthGlow * 0.7) * stoneTone;
            g = lerp(126, 162, hearthGlow * 0.7) * stoneTone;
            b = lerp(112, 122, hearthGlow * 0.5) * stoneTone;
          } else if (ry > 0.737) {
            r = 58 * stoneTone;
            g = 46 * stoneTone;
            b = 42 * stoneTone;
          } else {
            const speck = 0.92 + nFine * 0.16;
            r = (112 + hearthGlow * 28) * stoneTone * speck;
            g = (92 + hearthGlow * 16) * stoneTone * speck;
            b = (82 + hearthGlow * 6) * stoneTone * speck;
          }
        }

        // Wooden mantle shelf
        if (rx >= 0.178 && rx <= 0.512 && ry >= 0.354 && ry <= 0.384) {
          reg = COZY_DECOR;
          r = ry < 0.366 ? 124 : 88;
          g = ry < 0.366 ? 78 : 52;
          b = ry < 0.366 ? 44 : 30;
        }

        // Two ivory candles on mantle
        if ((Math.abs(rx - 0.215) < 0.011 || Math.abs(rx - 0.475) < 0.011) &&
            ry >= 0.305 &&
            ry <= 0.354) {
          reg = COZY_DECOR;
          r = 236; g = 226; b = 198;
        }

        // Pine garland with warm gold light accents + 3 stockings hanging from mantle
        if (rx >= 0.202 && rx <= 0.488 && ry >= 0.384 && ry <= 0.402) {
          reg = COZY_DECOR;
          if (cy % 2 === 1 && cx % 4 === 0) {
            r = 252; g = 224; b = 128;
          } else {
            r = 24 + nFine * 18;
            g = 76 + nFine * 28;
            b = 34 + nFine * 14;
          }
        }
        const stockingXs = [0.255, 0.345, 0.435];
        for (let st = 0; st < stockingXs.length; st++) {
          const sx = stockingXs[st];
          const inSockBody =
            Math.abs(rx - sx) < 0.018 && ry >= 0.39 && ry <= 0.448;
          const inSockFoot =
            rx >= sx - 0.018 && rx <= sx + 0.030 && ry >= 0.432 && ry <= 0.454;
          if (inSockBody || inSockFoot) {
            reg = COZY_DECOR;
            const isSockCuff = ry < 0.405 && inSockBody;
            const isSockToe = inSockFoot && rx >= sx + 0.018;
            if (isSockCuff || isSockToe) {
              r = 238; g = 236; b = 232;
            } else if (st === 1) {
              if (Math.abs(ry - 0.418) < 0.005) {
                r = 236; g = 222; b = 186;
              } else {
                r = 34; g = 112; b = 52;
              }
            } else {
              r = 188; g = 34; b = 38;
            }
          }
        }

        // Small red cocoa mug resting cleanly on right stone hearth edge
        const inMugBody = rx >= 0.452 && rx <= 0.482 && ry >= 0.684 && ry <= 0.716;
        const inMugHandle =
          rx > 0.482 &&
          rx <= 0.493 &&
          ry >= 0.693 &&
          ry <= 0.710 &&
          (rx > 0.487 || ry < 0.697 || ry > 0.706);
        if (inMugBody || inMugHandle) {
          reg = COZY_DECOR;
          if (inMugBody && ry < 0.691) {
            r = 58; g = 28; b = 20;
          } else if (rx > 0.472) {
            r = 136; g = 24; b = 30;
          } else {
            r = 186; g = 34; b = 40;
          }
        }

        // 6. Retro CRT TV, Wooden Stand Shelf & 2-Tier VCR/VHS Console (Center)
        const antL = distToSegment(rx, ry, -0.008, 0.438, -0.072, 0.342) < 0.0046;
        const antR = distToSegment(rx, ry, 0.008, 0.438, 0.072, 0.342) < 0.0046;
        if (antL || antR) {
          reg = COZY_DECOR;
          winMask[idx] = 0;
          r = 116; g = 122; b = 136;
        }
        if (rx >= -0.028 && rx <= 0.028 && ry >= 0.436 && ry <= 0.449) {
          reg = COZY_DECOR;
          winMask[idx] = 0;
          r = 46; g = 38; b = 38;
        }

        if (rx >= -0.118 && rx <= 0.118 && ry >= 0.448 && ry <= 0.572) {
          const inScreenRect =
            rx >= -0.095 && rx <= 0.068 && ry >= 0.464 && ry <= 0.552;
          const onScreenCorner =
            (rx < -0.086 || rx > 0.059) && (ry < 0.472 || ry > 0.544);
          const inScreen = inScreenRect && !onScreenCorner;
          if (inScreen) {
            reg = COZY_TV_SCREEN;
            tvMask[idx] = 1;
            if (cx < tvMinCx) tvMinCx = cx;
            if (cx > tvMaxCx) tvMaxCx = cx;
            if (cy < tvMinCy) tvMinCy = cy;
            if (cy > tvMaxCy) tvMaxCy = cy;
            r = 18; g = 16; b = 32;
          } else {
            reg = COZY_TV_BODY;
            const inInnerBezel =
              rx >= -0.104 && rx <= 0.078 && ry >= 0.456 && ry <= 0.560;
            if (inInnerBezel) {
              r = 28; g = 20; b = 18;
            } else {
              const onTopBevel = ry < 0.456;
              const onOuterFrame =
                rx < -0.110 || rx > 0.110 || ry > 0.565;
              if (onTopBevel) {
                r = 134; g = 104; b = 88;
              } else if (onOuterFrame) {
                r = 82; g = 62; b = 54;
              } else {
                r = 116; g = 88; b = 76;
              }
              // Speaker grille slits on right side of CRT
              if (rx >= 0.084 && rx <= 0.110 && ry >= 0.462 && ry <= 0.548) {
                if (cy % 2 === 0) {
                  r = 42; g = 32; b = 30;
                }
              }
              // Bottom brand badge & subtle control notches
              if (ry >= 0.560 && ry <= 0.568) {
                if (rx >= -0.018 && rx <= 0.012) {
                  r = 176; g = 136; b = 102;
                } else if (rx >= -0.092 && rx <= -0.044 && cx % 2 === 0) {
                  r = 72; g = 54; b = 48;
                }
              }
              // Compact glowing green Power LED
              if (rx >= 0.056 && rx <= 0.068 && ry >= 0.559 && ry <= 0.568) {
                r = 64; g = 242; b = 102;
              }
            }
          }
        }

        // Protruding wooden TV stand shelf between CRT and VCR console
        if (rx >= -0.138 && rx <= 0.138 && ry >= 0.572 && ry <= 0.588) {
          reg = COZY_DECOR;
          if (ry < 0.579) {
            r = 118; g = 66; b = 36;
          } else {
            r = 66; g = 36; b = 22;
          }
        }

        // Floor contact shadow beneath VCR console
        if (
          reg === COZY_FLOOR &&
          rx >= -0.134 &&
          rx <= 0.134 &&
          ry > 0.728 &&
          ry <= 0.737
        ) {
          r *= 0.52;
          g *= 0.52;
          b *= 0.52;
        }

        // 2-Tier Black VCR & Vertical VHS Cassette Console below TV shelf
        if (rx >= -0.132 && rx <= 0.132 && ry >= 0.588 && ry <= 0.728) {
          const inClockPanel =
            rx >= -0.046 && rx <= 0.122 && ry >= 0.589 && ry <= 0.663;
          const inVhsDeck =
            rx >= -0.122 && rx <= -0.050 && ry >= 0.592 && ry <= 0.660;
          const inCassetteBay = ry >= 0.674 && ry <= 0.718;

          if (inClockPanel) {
            reg = COZY_CLOCK_PANEL;
            if (cx < clkMinCx) clkMinCx = cx;
            if (cx > clkMaxCx) clkMaxCx = cx;
            if (cy < clkMinCy) clkMinCy = cy;
            if (cy > clkMaxCy) clkMaxCy = cy;
            r = 10; g = 16; b = 12;
          } else if (inVhsDeck) {
            reg = COZY_TV_BODY;
            if (rx >= -0.116 && rx <= -0.054 && ry >= 0.604 && ry <= 0.622) {
              r = 8; g = 8; b = 10;
            } else if (rx >= -0.114 && rx <= -0.092 && ry >= 0.634 && ry <= 0.646) {
              r = 88; g = 80; b = 78;
            } else {
              r = 32; g = 28; b = 28;
            }
          } else if (inCassetteBay) {
            reg = COZY_TV_BODY;
            const relTapeCx = cx - cassetteStartCx;
            if (relTapeCx >= 0 && relTapeCx < 26) {
              const tapeSlot = relTapeCx % 3;
              const tapeIdx = Math.floor(relTapeCx / 3);
              if (tapeSlot === 2) {
                r = 14; g = 12; b = 12;
              } else if (ry < 0.684) {
                r = 36; g = 30; b = 28;
              } else {
                const tc = cassettePalette[tapeIdx % cassettePalette.length];
                const spineShade = tapeSlot === 0 ? 1.0 : 0.84;
                r = tc[0] * spineShade;
                g = tc[1] * spineShade;
                b = tc[2] * spineShade;
              }
            } else {
              r = 16; g = 14; b = 14;
            }
          } else {
            reg = COZY_TV_BODY;
            if (ry < 0.593) {
              r = 46; g = 40; b = 38;
            } else if (ry >= 0.662 && ry < 0.674) {
              r = 26; g = 22; b = 22;
            } else {
              r = 18; g = 15; b = 15;
            }
          }
        }

        // 7. Concentric Oval Rug on floor
        const rugDist = Math.hypot((rx + 0.01) / 0.34, (ry - 0.855) / 0.115);
        if (rugDist <= 1.0) {
          reg = COZY_RUG;
          if (rugDist > 0.91) {
            r = 112; g = 28; b = 32;
          } else if (rugDist > 0.76) {
            const dot = Math.sin(Math.atan2(ry - 0.855, rx + 0.01) * 28) > 0.65;
            if (dot && rugDist > 0.81 && rugDist < 0.87) {
              r = 216; g = 176; b = 82;
            } else {
              r = 148; g = 34; b = 38;
            }
          } else if (rugDist > 0.68) {
            r = 204; g = 162; b = 72;
          } else {
            r = 26; g = 38; b = 74;
          }
        }

        region[idx] = reg;
        baseRgb[rgbIdx] = r;
        baseRgb[rgbIdx + 1] = g;
        baseRgb[rgbIdx + 2] = b;
      }
    }

    // Crisp 1-cell snowman facial details & coal buttons (guaranteed legible across styles)
    const setSnowmanCell = function (px, py, cr, cg, cb) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const idx = py * cols + px;
      const prx = rxArr[idx];
      const pry = ryArr[idx];
      if (prx < -0.741 || prx > -0.569 || pry < 0.239 || pry > 0.431) return;
      const p = idx * 3;
      baseRgb[p] = cr;
      baseRgb[p + 1] = cg;
      baseRgb[p + 2] = cb;
    };
    const smCx = Math.round(-0.655 * scaleX + cols * 0.5 - 0.5);
    const smEyeCy = Math.round((0.239 + 0.345 * 0.192) * rows - 0.5);
    setSnowmanCell(smCx - 1, smEyeCy, 18, 20, 28);
    setSnowmanCell(smCx + 1, smEyeCy, 18, 20, 28);
    const smNoseCy = smEyeCy + 1;
    setSnowmanCell(smCx, smNoseCy, 255, 134, 24);
    setSnowmanCell(smCx + 1, smNoseCy, 255, 154, 32);
    setSnowmanCell(smCx + 2, smNoseCy, 246, 118, 18);
    const smBtn1Cy = Math.round((0.239 + 0.62 * 0.192) * rows - 0.5);
    const smBtn2Cy = Math.max(
      smBtn1Cy + 2,
      Math.round((0.239 + 0.77 * 0.192) * rows - 0.5)
    );
    setSnowmanCell(smCx, smBtn1Cy, 20, 22, 30);
    setSnowmanCell(smCx, smBtn2Cy, 20, 22, 30);

    // Crisp pixel-art ribbon bows tied on top of every gift box (painter's order)
    const setBowCell = function (px, py, cr, cg, cb) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const idx = py * cols + px;
      region[idx] = COZY_GIFT;
      const p = idx * 3;
      baseRgb[p] = cr < 0 ? 0 : cr > 255 ? 255 : cr;
      baseRgb[p + 1] = cg < 0 ? 0 : cg > 255 ? 255 : cg;
      baseRgb[p + 2] = cb < 0 ? 0 : cb > 255 ? 255 : cb;
    };
    for (let gb = 0; gb < giftBoxes.length; gb++) {
      const box = giftBoxes[gb];
      const midCx = Math.round(((box.x1 + box.x2) * 0.5) * scaleX + cols * 0.5 - 0.5);
      const topCy = Math.ceil(box.y1 * rows - 0.5);
      const rr = box.rib[0];
      const rg = box.rib[1];
      const rb = box.rib[2];
      const hr = Math.min(255, rr * 1.14);
      const hg = Math.min(255, rg * 1.14);
      const hb = Math.min(255, rb * 1.14);
      const dr = rr * 0.86;
      const dg = rg * 0.86;
      const db = rb * 0.86;
      setBowCell(midCx, topCy, rr, rg, rb);
      setBowCell(midCx, topCy - 1, hr, hg, hb);
      setBowCell(midCx - 1, topCy - 1, dr, dg, db);
      setBowCell(midCx + 1, topCy - 1, dr, dg, db);
      setBowCell(midCx - 2, topCy - 2, rr, rg, rb);
      setBowCell(midCx - 1, topCy - 2, hr, hg, hb);
      setBowCell(midCx + 1, topCy - 2, hr, hg, hb);
      setBowCell(midCx + 2, topCy - 2, rr, rg, rb);
    }

    // Sculpted crimson ribbon bow with flared wings, knot, and twin tails on wreath
    const setWreathBowCell = function (px, py, cr, cg, cb) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const idx = py * cols + px;
      if (ryArr[idx] >= 0.352) return;
      region[idx] = COZY_DECOR;
      const p = idx * 3;
      baseRgb[p] = cr;
      baseRgb[p + 1] = cg;
      baseRgb[p + 2] = cb;
    };
    const wrBowCy = wrCy + Math.floor(wrOuterR);
    const wrPalette = {
      H: [224, 34, 42],
      R: [186, 24, 32],
      K: [138, 16, 24],
      D: [152, 18, 26],
      T: [196, 26, 34],
    };
    const wrCells = [
      [-4, -1, 'H'], [-3, -1, 'R'], [3, -1, 'R'], [4, -1, 'H'],
      [-4, 0, 'H'], [-3, 0, 'H'], [-2, 0, 'R'], [-1, 0, 'D'], [0, 0, 'K'], [1, 0, 'D'], [2, 0, 'R'], [3, 0, 'H'], [4, 0, 'H'],
      [-4, 1, 'R'], [-3, 1, 'R'], [-2, 1, 'R'], [-1, 1, 'K'], [0, 1, 'K'], [1, 1, 'K'], [2, 1, 'R'], [3, 1, 'R'], [4, 1, 'R'],
      [-4, 2, 'D'], [-3, 2, 'D'], [-1, 2, 'T'], [1, 2, 'T'], [3, 2, 'D'], [4, 2, 'D'],
      [-2, 3, 'T'], [2, 3, 'T'],
      [-2, 4, 'D'], [2, 4, 'D'],
    ];
    for (let wc = 0; wc < wrCells.length; wc++) {
      const cell = wrCells[wc];
      const col = wrPalette[cell[2]];
      setWreathBowCell(wrCx + cell[0], wrBowCy + cell[1], col[0], col[1], col[2]);
    }

    // Symmetrical 5-pointed pixel-art Christmas tree topper star with bright white-gold center
    const setStarCell = function (px, py, cr, cg, cb) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const idx = py * cols + px;
      region[idx] = COZY_DECOR;
      const p = idx * 3;
      baseRgb[p] = cr;
      baseRgb[p + 1] = cg;
      baseRgb[p + 2] = cb;
    };
    const starCx = Math.round(-0.34 * scaleX + cols * 0.5 - 0.5);
    const treeTopCy = Math.ceil(0.145 * rows - 0.5);
    const starCy = treeTopCy - 2;
    state.cozyStarPos = { cx: starCx, cy: starCy };
    const starPalette = {
      W: [255, 255, 232],
      Y: [255, 238, 92],
      G: [255, 212, 58],
    };
    const starCells = [
      [0, -3, 'G'],
      [-1, -2, 'Y'], [0, -2, 'Y'], [1, -2, 'Y'],
      [-4, -1, 'G'], [-3, -1, 'Y'], [-2, -1, 'Y'], [-1, -1, 'Y'], [0, -1, 'Y'], [1, -1, 'Y'], [2, -1, 'Y'], [3, -1, 'Y'], [4, -1, 'G'],
      [-3, 0, 'Y'], [-2, 0, 'Y'], [-1, 0, 'Y'], [0, 0, 'W'], [1, 0, 'Y'], [2, 0, 'Y'], [3, 0, 'Y'],
      [-2, 1, 'Y'], [-1, 1, 'Y'], [0, 1, 'Y'], [1, 1, 'Y'], [2, 1, 'Y'],
      [-2, 2, 'Y'], [-1, 2, 'Y'], [1, 2, 'Y'], [2, 2, 'Y'],
      [-3, 3, 'Y'], [-2, 3, 'Y'], [2, 3, 'Y'], [3, 3, 'Y'],
      [-3, 4, 'G'], [3, 4, 'G'],
    ];
    for (let sc = 0; sc < starCells.length; sc++) {
      const scCell = starCells[sc];
      const scCol = starPalette[scCell[2]];
      setStarCell(starCx + scCell[0], starCy + scCell[1], scCol[0], scCol[1], scCol[2]);
    }

    // Collect 26 ceiling string light bulbs across viewport
    const bulbCount = 26;
    for (let i = 0; i < bulbCount; i++) {
      const frac = (i + 0.5) / bulbCount;
      const rx = lerp(-0.75, 0.75, frac);
      const ry = 0.052 + 0.020 * Math.abs(Math.sin(rx * 11.5)) + 0.008;
      const cx = Math.round(rx * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round(ry * rows - 0.5);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        state.cozyStringLights.push({
          cx: cx,
          cy: cy,
          col: LIGHT_COLORS[i % LIGHT_COLORS.length],
          phase: i * 0.85,
          u: frac,
          group: i % 2,
        });
      }
    }

    // Collect 66 well-spaced sparkling tree fairy lights across all 5 tiers + snowy-white base row (total = 92)
    const treeUpperCells = [];
    const treeBaseRowCells = [];
    for (let i = 0; i < size; i++) {
      if (region[i] !== COZY_TREE) continue;
      const py = ryArr[i];
      if (py >= 0.602 && py <= 0.648) {
        treeBaseRowCells.push(i);
      } else if (py >= 0.165 && py < 0.602) {
        treeUpperCells.push(i);
      }
    }
    const minBulbDist = rows >= 95 ? 2.25 : 1.85;
    function pushSpacedTreeLight(cellIdx, col, idxSeed) {
      const lx = cellIdx % cols;
      const ly = Math.floor(cellIdx / cols);
      const prx = rxArr[cellIdx];
      const pry = ryArr[cellIdx];
      const ty = clamp01((pry - 0.145) / 0.52);
      const tierIdx = Math.min(4, Math.floor(ty * 5));
      const diagPhase = clamp01(ty + (prx + 0.34) * 1.45);
      state.cozyTreeLights.push({
        cx: lx,
        cy: ly,
        col: col,
        phase: hash2(idxSeed, 419) * Math.PI * 2,
        ty: ty,
        tierIdx: tierIdx,
        diagPhase: diagPhase,
        group: state.cozyTreeLights.length % 2,
      });
    }
    function isBulbClear(lx, ly, distSq) {
      for (let k = 0; k < state.cozyTreeLights.length; k++) {
        const ex = state.cozyTreeLights[k];
        const dx = lx - ex.cx;
        const dy = ly - ex.cy;
        if (dx * dx + dy * dy < distSq) return false;
      }
      return true;
    }

    // 1. Curated sparkling white-ice row right above the gift boxes (matches reference base row)
    if (treeBaseRowCells.length > 0) {
      const targetBase = 8;
      let tries = 0;
      for (let i = 0; i < targetBase * 10 && state.cozyTreeLights.length < targetBase; i++) {
        tries++;
        const pick = Math.floor(hash2(tries, 461) * treeBaseRowCells.length);
        const cellIdx = treeBaseRowCells[pick];
        const lx = cellIdx % cols;
        const ly = Math.floor(cellIdx / cols);
        if (isBulbClear(lx, ly, minBulbDist * minBulbDist)) {
          const wCol = state.cozyTreeLights.length % 3 === 0 ? [255, 246, 214] : [238, 248, 255];
          pushSpacedTreeLight(cellIdx, wCol, tries + 100);
        }
      }
    }

    // 2. Remaining jewel-tone fairy lights evenly spread across the 5 tiers (up to 66 total)
    const allTreePool = treeUpperCells.length > 0 ? treeUpperCells : treeBaseRowCells;
    if (allTreePool.length > 0) {
      const targetTreeLights = 66;
      const distSq = minBulbDist * minBulbDist;
      for (let attempt = 0; attempt < 900 && state.cozyTreeLights.length < targetTreeLights; attempt++) {
        const pick = Math.floor(hash2(attempt, 401) * allTreePool.length);
        const cellIdx = allTreePool[pick];
        const lx = cellIdx % cols;
        const ly = Math.floor(cellIdx / cols);
        const relaxedSq = attempt > 550 ? distSq * 0.45 : distSq;
        if (isBulbClear(lx, ly, relaxedSq)) {
          const colIdx = state.cozyTreeLights.length % TREE_LIGHT_COLORS.length;
          pushSpacedTreeLight(cellIdx, TREE_LIGHT_COLORS[colIdx], attempt + 200);
        }
      }
    }

    // Stamp 24x10 pixel-art curled-loaf ginger tabby cat on rug & record blinking eyes
    const catLeftCx = Math.round(0.138 * scaleX + cols * 0.5 - 0.5);
    const catBaseCy = Math.round(0.855 * rows - 0.5);
    const catPalette = {
      K: [34, 18, 12],
      O: [228, 114, 40],
      L: [248, 148, 62],
      S: [162, 64, 20],
      P: [248, 178, 146],
      C: [246, 218, 182],
      N: [232, 108, 112],
      E: [30, 16, 10],
      G: [242, 186, 62],
      R: [174, 34, 38],
    };
    const catSprite = [
      '.K.....K................',
      'KPK...KPK.KKKKKKKKK.....',
      'KPOKKKOPKKLSLOSLOSLK....',
      'KOOSOSOOKOLOLSOLOSOLK...',
      'KOEEOEEOKLOSOOLOSOOLOK..',
      'KOCCNCCOKOSOOLOSOOLOOK..',
      '.KCCCCCKOOOSOOOSOOOSOK..',
      '..KRGRKKKKKKKKKKKKKKOK..',
      '.KCCKOSOOOSOOOSOOOSOLK..',
      '..KKKKKKKKKKKKKKKKKKKK..',
    ];
    for (let rowIdx = 0; rowIdx < catSprite.length; rowIdx++) {
      const py = catBaseCy - 9 + rowIdx;
      if (py < 0 || py >= rows) continue;
      const rowStr = catSprite[rowIdx];
      for (let colIdx = 0; colIdx < rowStr.length; colIdx++) {
        const ch = rowStr[colIdx];
        if (ch === '.') continue;
        const px = catLeftCx + colIdx;
        if (px < 0 || px >= cols) continue;
        const idx = py * cols + px;
        const col = catPalette[ch];
        region[idx] = COZY_CAT;
        const p = idx * 3;
        baseRgb[p] = col[0];
        baseRgb[p + 1] = col[1];
        baseRgb[p + 2] = col[2];
      }
    }
    const catEyeCy = catBaseCy - 5;
    const catEyeLx = catLeftCx + 2;
    const catEyeRx = catLeftCx + 5;
    if (catEyeCy >= 0 && catEyeCy < rows) {
      if (catEyeLx >= 0 && catEyeLx < cols) state.cozyCatEyes.push({ cx: catEyeLx, cy: catEyeCy });
      if (catEyeRx >= 0 && catEyeRx < cols) state.cozyCatEyes.push({ cx: catEyeRx, cy: catEyeCy });
    }

    state.cozyTvBounds = {
      minCx: tvMinCx,
      maxCx: tvMaxCx,
      minCy: tvMinCy,
      maxCy: tvMaxCy,
    };
    state.cozyClockBox = {
      minCx: clkMinCx,
      maxCx: clkMaxCx,
      minCy: clkMinCy,
      maxCy: clkMaxCy,
    };
  }

  function rebuildScene() {
    if (!state.canvas) return;
    const vw = Math.max(320, window.innerWidth || 1280);
    const vh = Math.max(240, window.innerHeight || 720);
    const viewAspect = vw / vh;

    let cols, rows, cellAspect;
    if (state.style === 'dots') {
      rows = state.scene === 'lakeside' ? 148 : 104;
      cols = state.scene === 'lakeside'
        ? Math.max(120, Math.min(288, Math.round(rows * viewAspect)))
        : Math.max(96, Math.min(220, Math.round(rows * viewAspect)));
      cellAspect = 1.0;
      state.canvas.width = cols * DOT_CELL;
      state.canvas.height = rows * DOT_CELL;
    } else if (state.style === 'pixel') {
      rows = state.scene === 'lakeside' ? 152 : 104;
      cols = state.scene === 'lakeside'
        ? Math.max(120, Math.min(296, Math.round(rows * viewAspect)))
        : Math.max(96, Math.min(220, Math.round(rows * viewAspect)));
      cellAspect = 1.0;
      state.canvas.width = cols;
      state.canvas.height = rows;
    } else {
      rows = state.scene === 'cozy'
        ? Math.min(88, Math.max(66, Math.round(vh / 10.8)))
        : Math.min(90, Math.max(66, Math.round(vh / 10.5)));
      cols = Math.round(rows * viewAspect * (CELL_H / CELL_W));
      if (cols > 200) {
        cols = 200;
        rows = Math.max(54, Math.round((cols * CELL_W) / (viewAspect * CELL_H)));
      } else if (cols < 88) {
        cols = 88;
      }
      cellAspect = CELL_H / CELL_W;
      state.canvas.width = cols * CELL_W;
      state.canvas.height = rows * CELL_H;
    }

    const size = cols * rows;
    state.cols = cols;
    state.rows = rows;
    state.size = size;
    state.cellAspect = cellAspect;

    state.ctx = state.canvas.getContext('2d');
    if (!state.ctx) return;
    state.imageData = state.ctx.createImageData(state.canvas.width, state.canvas.height);
    state.frameRgb = new Float32Array(size * 3);
    state.frameGlyph = new Uint8Array(size);

    if (state.scene === 'cozy') {
      rebuildCozyScene(cols, rows, cellAspect);
    } else {
      rebuildLakesideScene(cols, rows, cellAspect);
    }
  }

  function pickRampGlyph(ramp, lum, extraShift) {
    const t = clamp01(lum + (extraShift || 0));
    const idx = Math.min(ramp.length - 1, Math.max(0, Math.floor(t * ramp.length)));
    return ramp[idx];
  }

  function addLightGlow(frameRgb, cols, rows, cx, cy, col, pulse) {
    if (cx < 0 || cx >= cols || cy < 0 || cy >= rows) return;
    const idx = (cy * cols + cx) * 3;
    frameRgb[idx] = lerp(frameRgb[idx], col[0], 0.92 * pulse);
    frameRgb[idx + 1] = lerp(frameRgb[idx + 1], col[1], 0.92 * pulse);
    frameRgb[idx + 2] = lerp(frameRgb[idx + 2], col[2], 0.92 * pulse);

    if (pulse > 0.65) {
      const halo = (pulse - 0.65) * 0.9;
      const dirs = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ];
      for (let d = 0; d < 4; d++) {
        const nx = cx + dirs[d][0];
        const ny = cy + dirs[d][1];
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
          const nIdx = (ny * cols + nx) * 3;
          frameRgb[nIdx] += col[0] * halo * 0.28;
          frameRgb[nIdx + 1] += col[1] * halo * 0.28;
          frameRgb[nIdx + 2] += col[2] * halo * 0.28;
        }
      }
    }
  }

  function addTreeBulbGlow(frameRgb, cols, rows, cx, cy, col, pulse) {
    if (cx < 0 || cx >= cols || cy < 0 || cy >= rows) return;
    const idx = (cy * cols + cx) * 3;
    if (pulse <= 0.14) {
      // Soft unlit glass bulb resting inside pine needles during off-beat
      frameRgb[idx] = lerp(frameRgb[idx], col[0] * 0.36, 0.26);
      frameRgb[idx + 1] = lerp(frameRgb[idx + 1], col[1] * 0.36, 0.26);
      frameRgb[idx + 2] = lerp(frameRgb[idx + 2], col[2] * 0.36, 0.26);
      return;
    }

    // Bright white-hot jewel center pixel
    const whiteCore = smoothstep(0.50, 0.98, pulse) * 0.72;
    const coreR = lerp(col[0], 255, whiteCore);
    const coreG = lerp(col[1], 255, whiteCore);
    const coreB = lerp(col[2], 255, whiteCore);
    const coreAlpha = clamp01(0.38 + pulse * 0.62);
    frameRgb[idx] = lerp(frameRgb[idx], coreR, coreAlpha);
    frameRgb[idx + 1] = lerp(frameRgb[idx + 1], coreG, coreAlpha);
    frameRgb[idx + 2] = lerp(frameRgb[idx + 2], coreB, coreAlpha);

    // 4-neighbor glowing colored halo cross
    if (pulse > 0.36) {
      const halo = smoothstep(0.36, 1.0, pulse) * 0.56;
      const dirs = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ];
      for (let d = 0; d < 4; d++) {
        const nx = cx + dirs[d][0];
        const ny = cy + dirs[d][1];
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
          const nIdx = (ny * cols + nx) * 3;
          frameRgb[nIdx] = Math.min(255, frameRgb[nIdx] + col[0] * halo);
          frameRgb[nIdx + 1] = Math.min(255, frameRgb[nIdx + 1] + col[1] * halo);
          frameRgb[nIdx + 2] = Math.min(255, frameRgb[nIdx + 2] + col[2] * halo);
        }
      }
    }

    // Soft diagonal sparkle sheen on peak flashes
    if (pulse > 0.74) {
      const diag = smoothstep(0.74, 1.0, pulse) * 0.20;
      const dDirs = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ];
      for (let d = 0; d < 4; d++) {
        const nx = cx + dDirs[d][0];
        const ny = cy + dDirs[d][1];
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
          const nIdx = (ny * cols + nx) * 3;
          frameRgb[nIdx] = Math.min(255, frameRgb[nIdx] + col[0] * diag);
          frameRgb[nIdx + 1] = Math.min(255, frameRgb[nIdx + 1] + col[1] * diag);
          frameRgb[nIdx + 2] = Math.min(255, frameRgb[nIdx + 2] + col[2] * diag);
        }
      }
    }
  }

  function resolveCozyLightMode(tSec) {
    if (state.lightMode === 'auto') {
      return COZY_ACTIVE_MODES[Math.floor(Math.max(0, tSec) / 7.0) % COZY_ACTIVE_MODES.length];
    }
    return state.lightMode;
  }

  function computeTreeLightPulse(lt, tSec, activeMode) {
    if (activeMode === 'cascade') {
      const w = 0.5 + 0.5 * Math.sin(tSec * 3.8 - lt.ty * 10.5);
      return 0.08 + 0.92 * Math.pow(w, 1.75);
    }
    if (activeMode === 'alternate') {
      const beat = Math.sin(tSec * 3.6);
      const raw = lt.group === 0 ? beat : -beat;
      return 0.06 + 0.94 * smoothstep(-0.30, 0.30, raw);
    }
    if (activeMode === 'chase') {
      const w = 0.5 + 0.5 * Math.sin(tSec * 4.6 - lt.diagPhase * 12.0);
      return 0.08 + 0.92 * Math.pow(w, 2.1);
    }
    // Default 'twinkle': lively staggered glittering star bursts
    const baseTw = Math.pow(
      0.5 + 0.5 * Math.sin(tSec * (2.6 + (lt.group ? 0.85 : 0)) + lt.phase),
      1.85
    );
    const glint = Math.pow(0.5 + 0.5 * Math.sin(tSec * 5.2 + lt.phase * 2.7), 6.0) * 0.45;
    return clamp01(0.10 + baseTw * 0.78 + glint);
  }

  function drawDigitalClock(frameRgb, cols, rows, nowMs) {
    const box = state.cozyClockBox;
    const boxW = box.maxCx - box.minCx + 1;
    const boxH = box.maxCy - box.minCy + 1;
    if (boxW < 15 || boxH < 5) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const blinkOn = Math.floor(nowMs / 500) % 2 === 0;

    // 4 digits * 3px + 3 gaps * 1px + 1 colon * 1px + 1 extra gap = 17px wide, 5px tall
    const totalW = 17;
    const startCx = box.minCx + Math.floor((boxW - totalW) * 0.5);
    const startCy = box.minCy + Math.floor((boxH - 5) * 0.5);

    const drawDigit = function (ch, ox) {
      const bmp = DIGIT_FONT[ch];
      if (!bmp) return;
      for (let dy = 0; dy < 5; dy++) {
        for (let dx = 0; dx < 3; dx++) {
          if (!bmp[dy * 3 + dx]) continue;
          const cx = ox + dx;
          const cy = startCy + dy;
          if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
            const p = (cy * cols + cx) * 3;
            frameRgb[p] = 72;
            frameRgb[p + 1] = 246;
            frameRgb[p + 2] = 112;
          }
        }
      }
    };

    drawDigit(hh[0], startCx);
    drawDigit(hh[1], startCx + 4);
    if (blinkOn) {
      const colX = startCx + 8;
      for (let k = 0; k < 2; k++) {
        const cy = startCy + (k === 0 ? 1 : 3);
        if (colX >= 0 && colX < cols && cy >= 0 && cy < rows) {
          const p = (cy * cols + colX) * 3;
          frameRgb[p] = 72;
          frameRgb[p + 1] = 246;
          frameRgb[p + 2] = 112;
        }
      }
    }
    drawDigit(mm[0], startCx + 10);
    drawDigit(mm[1], startCx + 14);
  }

  function renderTvProgramme(frameRgb, cols, rows, tSec) {
    const tv = state.cozyTvBounds;
    const tvW = tv.maxCx - tv.minCx + 1;
    const tvH = tv.maxCy - tv.minCy + 1;
    if (tvW < 4 || tvH < 3) return;

    const kind = Math.floor(tSec / TV_PROGRAM_SECONDS) % 5;
    const ls = tSec % TV_PROGRAM_SECONDS;
    const tvMask = state.cozyTvMask;
    const textTopCy = tv.minCy + Math.floor((tvH - 5) * 0.5);
    const bannerW = TV_TSUNN_BANNER[0].length;
    const scrollProg = ls / TV_PROGRAM_SECONDS;
    const scrollOriginX = Math.round(lerp(tvW - 3, -bannerW, scrollProg));
    const heartPulse = 0.86 + 0.14 * Math.sin(tSec * 7.5);

    for (let cy = tv.minCy; cy <= tv.maxCy; cy++) {
      const tvV = (cy - tv.minCy + 0.5) / tvH;
      const scanline = cy % 2 === 0 ? 0.84 : 1.0;
      for (let cx = tv.minCx; cx <= tv.maxCx; cx++) {
        const idx = cy * cols + cx;
        if (!tvMask[idx]) continue;
        const tvU = (cx - tv.minCx + 0.5) / tvW;
        const p = idx * 3;

        let tr = 20, tg = 20, tb = 40;
        let isLitGlyph = false;
        if (kind === 0) {
          // Scrolling marquee programme: "I <3 Tsunn"
          tr = lerp(22, 34, tvV);
          tg = lerp(12, 18, tvV);
          tb = lerp(42, 62, tvV);
          if (tvV < 0.16 || tvV > 0.84) {
            tr += 22;
            tb += 28;
          }
          const rowRel = cy - textTopCy;
          const colRel = (cx - tv.minCx) - scrollOriginX;
          if (rowRel >= 0 && rowRel < 5 && colRel >= 0 && colRel < bannerW) {
            const ch = TV_TSUNN_BANNER[rowRel][colRel];
            if (ch === 'W') {
              tr = 255;
              tg = 248;
              tb = 232;
              isLitGlyph = true;
            } else if (ch === 'H') {
              tr = 255;
              tg = Math.round(62 * heartPulse);
              tb = Math.round(114 * heartPulse);
              isLitGlyph = true;
            }
          }
        } else if (kind === 1) {
          // Cartoon sky, sun & rolling hills
          tr = lerp(74, 185, tvV);
          tg = lerp(148, 218, tvV);
          tb = lerp(246, 255, tvV);
          if (tvV > 0.58 + 0.14 * Math.sin(tvU * 7 + ls * 1.6)) {
            tr = 62; tg = 192; tb = 84;
          }
          if (Math.hypot((tvU - (0.2 + 0.14 * ls)) * 1.4, tvV - 0.28) < 0.14) {
            tr = 255; tg = 238; tb = 104;
          }
        } else if (kind === 2) {
          // Purple theatre stage with sweeping spotlight
          tr = 68; tg = 22; tb = 98;
          const beamX = 0.5 + 0.28 * Math.sin(ls * 2.4);
          if (Math.abs(tvU - beamX) < 0.16 * (tvV + 0.25)) {
            tr = 238; tg = 216; tb = 112;
          }
          if (tvV > 0.72 || (Math.abs(tvU - 0.5) < 0.08 && tvV > 0.45)) {
            tr = 24; tg = 14; tb = 34;
          }
        } else if (kind === 3) {
          // Snowy pine mini-scene
          tr = lerp(16, 36, tvV);
          tg = lerp(28, 56, tvV);
          tb = lerp(64, 108, tvV);
          if (tvV > 0.72) {
            tr = 212; tg = 226; tb = 246;
          }
          if (hash2(cx, cy + Math.floor(tSec * 6)) > 0.92) {
            tr = 245; tg = 250; tb = 255;
          }
        } else {
          // Classic retro color bars + sweep line
          const bars = [
            [230, 230, 230],
            [236, 206, 62],
            [68, 214, 224],
            [72, 212, 86],
            [212, 74, 214],
            [224, 62, 62],
            [62, 84, 224],
          ];
          const bIdx = Math.min(bars.length - 1, Math.floor(tvU * bars.length));
          tr = bars[bIdx][0];
          tg = bars[bIdx][1];
          tb = bars[bIdx][2];
          if (Math.abs(tvV - ((ls * 0.45) % 1)) < 0.08) {
            tr += 40; tg += 40; tb += 40;
          }
        }

        const effScan = isLitGlyph ? 0.96 : scanline;
        frameRgb[p] = Math.min(255, tr * effScan);
        frameRgb[p + 1] = Math.min(255, tg * effScan);
        frameRgb[p + 2] = Math.min(255, tb * effScan);
      }
    }
  }

  function renderCozyFrame(tSec, dt, nowMs) {
    const cols = state.cols;
    const rows = state.rows;
    const size = state.size;
    const frameRgb = state.frameRgb;
    const frameGlyph = state.frameGlyph;
    const baseRgb = state.cozyBaseRgb;
    const region = state.cozyRegion;
    const winMask = state.cozyWindowMask;
    const fireMask = state.cozyFireMask;
    const treeRibbonMask = state.cozyTreeRibbonMask;
    const rxArr = state.cozyRx;
    const ryArr = state.cozyRy;

    const flameLevel = clamp01(
      0.84 + 0.1 * Math.sin(tSec * 7.3) + 0.14 * (fbm2(tSec * 3.1, 1.7) - 0.5)
    );
    const scaleX = rows * state.cellAspect * COZY_ZOOM_X;

    for (let idx = 0; idx < size; idx++) {
      const rgbIdx = idx * 3;
      const reg = region[idx];
      const rx = rxArr[idx];
      const ry = ryArr[idx];

      let r = baseRgb[rgbIdx];
      let g = baseRgb[rgbIdx + 1];
      let b = baseRgb[rgbIdx + 2];

      if (reg === COZY_FIREBOX) {
        // 1. White-hot ember bed beneath wrought-iron grate
        if (ry >= 0.703 && Math.abs(rx - 0.345) < 0.068) {
          const bedHeat =
            clamp01(1 - Math.abs(rx - 0.345) / 0.072) *
            (0.85 + 0.15 * Math.sin(tSec * 5.2 + rx * 45));
          r = 255;
          g = lerp(168, 246, bedHeat);
          b = lerp(64, 196, bedHeat * bedHeat);
        } else {
          // 2. Fuller roaring pyramidal flames + illuminated soot firebricks
          const relY = clamp01((0.704 - ry) / 0.215);
          const relX = (rx - 0.345) / 0.078;
          const turb = fbm2(rx * 34 + Math.sin(tSec * 2.1) * 0.25, ry * 24 + tSec * 6.2);
          const flameShape =
            1.16 - relX * relX * (0.88 + relY * 1.95) - relY * 0.90 + (turb - 0.48) * 0.58;
          if (flameShape > 0.16) {
            const heat = clamp01((flameShape - 0.16) * 1.12 * flameLevel);
            if (heat > 0.78) {
              const coreT = (heat - 0.78) / 0.22;
              r = 255;
              g = lerp(228, 252, coreT);
              b = lerp(110, 208, coreT);
            } else {
              const fT = heat / 0.78;
              r = lerp(218, 255, fT);
              g = lerp(64, 228, Math.pow(fT, 1.35));
              b = lerp(14, 108, Math.pow(fT, 2.4));
            }
          } else {
            const wallGlow = (0.35 + 0.65 * (1 - relY)) * flameLevel;
            r += 34 * wallGlow;
            g += 14 * wallGlow;
            b += 5 * wallGlow;
          }

          // 3. Crossed glowing burning firewood logs inside lower hearth
          if (ry >= 0.660 && ry <= 0.704 && Math.abs(rx - 0.345) < 0.072) {
            const dLogL = distToSegment(rx, ry, 0.284, 0.697, 0.388, 0.672);
            const dLogR = distToSegment(rx, ry, 0.406, 0.697, 0.302, 0.672);
            const dLogMin = Math.min(dLogL, dLogR);
            if (dLogMin < 0.0135 && flameShape <= 0.92) {
              const emberEdge = clamp01(dLogMin / 0.0135);
              const pulse = 0.65 + 0.35 * Math.sin(tSec * 4.8 + rx * 52 + ry * 31);
              const glowMix = emberEdge > 0.60 ? ((emberEdge - 0.60) / 0.40) * pulse : emberEdge * 0.28 * pulse;
              r = lerp(48, 244, glowMix);
              g = lerp(20, 96, glowMix);
              b = lerp(12, 22, glowMix);
            }
          }
        }

        // 4. Black wrought-iron fire grate & andiron posts in front of logs/flames
        const onAndironPost =
          (Math.abs(rx - 0.284) < 0.0085 || Math.abs(rx - 0.406) < 0.0085) &&
          ry >= 0.666 &&
          ry <= 0.716;
        const onGrateBar =
          rx >= 0.275 && rx <= 0.415 && ry >= 0.690 && ry < 0.703;
        const onGrateProng =
          (Math.abs(rx - 0.315) < 0.0045 ||
            Math.abs(rx - 0.345) < 0.0045 ||
            Math.abs(rx - 0.375) < 0.0045) &&
          ry >= 0.684 &&
          ry < 0.703;
        if (onAndironPost || onGrateBar || onGrateProng) {
          if (onAndironPost && ry < 0.673) {
            r = 38; g = 20; b = 14;
          } else {
            r = 22; g = 14; b = 14;
          }
        }
      } else if (reg !== COZY_WINDOW && reg !== COZY_TV_SCREEN && reg !== COZY_CLOCK_PANEL) {
        // HDR firelight + candle glow + luminance quantization (inspired by christmas_eve.py)
        const dFire = Math.hypot((rx - 0.345) * 1.05, ry - 0.61);
        const fireFalloff = Math.exp(-dFire * 3.6) * flameLevel;

        let candleFalloff = 0;
        for (let c = 0; c < state.cozyCandlePositions.length; c++) {
          const cp = state.cozyCandlePositions[c];
          const dc = Math.hypot(rx - cp.rx, ry - cp.ry);
          candleFalloff += Math.exp(-dc * 11.5) * 0.42;
        }

        const dStar = Math.hypot(rx + 0.34, ry - 0.125);
        const starFalloff = Math.exp(-dStar * 7.5) * 0.35;
        const picLift =
          reg === COZY_DECOR && rx >= -0.742 && rx <= -0.568 && ry >= 0.238 && ry <= 0.432
            ? 0.30
            : 0;

        const lr = r / 255 * (0.58 + picLift + fireFalloff * 1.48 + candleFalloff * 1.1 + starFalloff * 0.85) + fireFalloff * 0.12;
        const lg = g / 255 * (0.56 + picLift + fireFalloff * 0.72 + candleFalloff * 0.78 + starFalloff * 0.78) + fireFalloff * 0.03;
        const lb = b / 255 * (0.62 + picLift + fireFalloff * 0.26 + candleFalloff * 0.34 + starFalloff * 0.32);

        const lum = 0.299 * lr + 0.587 * lg + 0.114 * lb;
        const quant = Math.floor(lum * 16) / 16;
        const lumRatio = lum > 1e-4 ? lerp(lum, quant, 0.5) / lum : 1.0;

        r = clamp01(lr * lumRatio) * 255;
        g = clamp01(lg * lumRatio) * 255;
        b = clamp01(lb * lumRatio) * 255;

        // Warm metallic shimmer gliding along the golden Christmas tree ribbon
        if (treeRibbonMask && treeRibbonMask[idx]) {
          const sheen = Math.pow(0.5 + 0.5 * Math.sin(tSec * 2.5 + rx * 28 - ry * 22), 3.0);
          r = Math.min(255, r + 34 + sheen * 32);
          g = Math.min(255, g + 22 + sheen * 24);
          b = Math.min(255, b + 6 + sheen * 12);
        }
      }

      frameRgb[rgbIdx] = r;
      frameRgb[rgbIdx + 1] = g;
      frameRgb[rgbIdx + 2] = b;
    }

    // Candle flame pixels on mantle
    for (let c = 0; c < state.cozyCandlePositions.length; c++) {
      const cp = state.cozyCandlePositions[c];
      const sway = Math.sin(tSec * 9.5 + c * 2.1) * 0.003;
      const cx = Math.round((cp.rx + sway) * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round((cp.ry - 0.002) * rows - 0.5);
      addLightGlow(frameRgb, cols, rows, cx, cy, [255, 232, 118], 0.96);
    }

    // Fireplace rising ember sparks
    for (let i = 0; i < state.cozyEmbers.length; i++) {
      const em = state.cozyEmbers[i];
      em.phase = (em.phase + dt * em.speed) % 1;
      const erx = 0.345 + em.rxOff + 0.015 * Math.sin(tSec * 5 + em.wobble);
      const ery = 0.665 - em.phase * 0.18;
      const cx = Math.round(erx * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round(ery * rows - 0.5);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        const idx = cy * cols + cx;
        if (fireMask[idx]) {
          const p = idx * 3;
          const fade = 1 - em.phase;
          frameRgb[p] = lerp(frameRgb[p], 255, fade);
          frameRgb[p + 1] = lerp(frameRgb[p + 1], 198, fade);
          frameRgb[p + 2] = lerp(frameRgb[p + 2], 82, fade);
        }
      }
    }

    // Animated Santa Claus riding his sleigh pulled by galloping reindeer outside window
    const plotWinPixel = function (px, py, sr, sg, sb, alpha, silMode) {
      if (px < 0 || px >= cols || py < 0 || py >= rows) return;
      const idx = py * cols + px;
      if (!winMask[idx]) return;
      const p = idx * 3;
      const bgR = frameRgb[p];
      const bgG = frameRgb[p + 1];
      const bgB = frameRgb[p + 2];
      let tr = sr;
      let tg = sg;
      let tb = sb;
      if (silMode) {
        const bgLum = (0.299 * bgR + 0.587 * bgG + 0.114 * bgB) / 255;
        const moonBlend = clamp01((bgLum - 0.35) / 0.35);
        tr = lerp(sr, 18, moonBlend * 0.88);
        tg = lerp(sg, 18, moonBlend * 0.88);
        tb = lerp(sb, 26, moonBlend * 0.88);
      }
      frameRgb[p] = lerp(bgR, tr, alpha);
      frameRgb[p + 1] = lerp(bgG, tg, alpha);
      frameRgb[p + 2] = lerp(bgB, tb, alpha);
    };

    const santaCycle = 12.0;
    const santaFlyDur = 6.8;
    const santaAge = ((tSec % santaCycle) + santaCycle) % santaCycle;
    if (santaAge < santaFlyDur) {
      const prog = santaAge / santaFlyDur;
      const santaRx = lerp(0.195, -0.215, prog);
      const santaRy = 0.184 - 0.022 * (prog - 0.30) + Math.sin(tSec * 2.8) * 0.006;
      const scx = Math.round(santaRx * scaleX + cols * 0.5 - 0.5);
      const scy = Math.round(santaRy * rows - 0.5);
      const gallop = Math.sin(tSec * 11.0) > 0 ? 1 : 0;

      // Lead reindeer (Rudolph) with glowing red nose
      plotWinPixel(scx - 9, scy - 1, 255, 72, 62, 0.38, false);
      plotWinPixel(scx - 8, scy - 1, 255, 38, 38, 1.0, false);
      plotWinPixel(scx - 7, scy - 1, 134, 92, 58, 0.96, true);
      plotWinPixel(scx - 6, scy - 1, 134, 92, 58, 0.96, true);
      plotWinPixel(scx - 6, scy - 2, 182, 150, 114, 0.92, true);
      plotWinPixel(scx - 5, scy - 2, 164, 134, 100, 0.72, true);
      plotWinPixel(scx - 6, scy, 124, 84, 52, 0.98, true);
      plotWinPixel(scx - 5, scy, 124, 84, 52, 0.98, true);
      plotWinPixel(scx - 4, scy, 124, 84, 52, 0.98, true);
      if (gallop === 0) {
        plotWinPixel(scx - 7, scy + 1, 108, 72, 44, 0.94, true);
        plotWinPixel(scx - 3, scy + 1, 108, 72, 44, 0.94, true);
      } else {
        plotWinPixel(scx - 6, scy + 1, 108, 72, 44, 0.94, true);
        plotWinPixel(scx - 4, scy + 1, 108, 72, 44, 0.94, true);
      }

      // Second reindeer in tandem
      plotWinPixel(scx - 1, scy - 2, 174, 142, 108, 0.90, true);
      plotWinPixel(scx - 2, scy - 1, 126, 86, 54, 0.96, true);
      plotWinPixel(scx - 1, scy - 1, 126, 86, 54, 0.96, true);
      plotWinPixel(scx - 1, scy, 118, 80, 50, 0.98, true);
      plotWinPixel(scx, scy, 118, 80, 50, 0.98, true);
      plotWinPixel(scx + 1, scy, 118, 80, 50, 0.98, true);
      if (gallop === 0) {
        plotWinPixel(scx - 1, scy + 1, 102, 68, 42, 0.94, true);
        plotWinPixel(scx + 1, scy + 1, 102, 68, 42, 0.94, true);
      } else {
        plotWinPixel(scx - 2, scy + 1, 102, 68, 42, 0.94, true);
        plotWinPixel(scx + 2, scy + 1, 102, 68, 42, 0.94, true);
      }

      // Golden reins / harness
      plotWinPixel(scx + 2, scy, 212, 178, 96, 0.80, true);
      plotWinPixel(scx + 3, scy, 212, 178, 96, 0.80, true);

      // Santa & sleigh
      plotWinPixel(scx + 5, scy - 2, 236, 40, 46, 0.96, false);
      plotWinPixel(scx + 6, scy - 2, 246, 248, 255, 0.95, false);
      plotWinPixel(scx + 5, scy - 1, 246, 238, 224, 0.96, false);
      plotWinPixel(scx + 6, scy - 1, 224, 34, 42, 0.98, false);
      plotWinPixel(scx + 7, scy - 1, 126, 78, 44, 0.96, true);
      plotWinPixel(scx + 8, scy - 1, 196, 30, 40, 0.98, true);
      for (let sxOff = 4; sxOff <= 8; sxOff++) {
        plotWinPixel(scx + sxOff, scy, 196, 30, 40, 0.98, true);
      }
      plotWinPixel(scx + 3, scy + 1, 236, 192, 88, 0.65, true);
      for (let rxOff = 4; rxOff <= 7; rxOff++) {
        plotWinPixel(scx + rxOff, scy + 1, 236, 192, 88, 0.96, true);
      }

      // Twinkling stardust trail behind sleigh
      for (let k = 0; k < 4; k++) {
        const tx = scx + 9 + k * 2;
        const ty = scy + Math.round(Math.sin(tSec * 7.5 + k * 1.8));
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tSec * 10.0 + k * 2.3));
        plotWinPixel(tx, ty, 255, 242, 188, tw * (0.78 - k * 0.14), false);
      }
    }

    // Outdoor snow falling inside window panes (clipped behind mullions)
    const winLeftRx = -0.132;
    const winRightRx = 0.132;
    const winTopRy = 0.113;
    const winBotRy = 0.427;
    for (let i = 0; i < state.cozyWindowFlakes.length; i++) {
      const fl = state.cozyWindowFlakes[i];
      fl.v = (fl.v + fl.speed * dt) % 1;
      const uWin = (fl.u + 0.04 * Math.sin(tSec * fl.driftFreq + fl.driftPhase) + 1) % 1;
      const frx = lerp(winLeftRx, winRightRx, uWin);
      const fry = lerp(winTopRy, winBotRy, fl.v);
      const cx = Math.round(frx * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round(fry * rows - 0.5);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        const idx = cy * cols + cx;
        if (winMask[idx]) {
          const p = idx * 3;
          frameRgb[p] = 236;
          frameRgb[p + 1] = 244;
          frameRgb[p + 2] = 255;
        }
      }
    }

    // Ceiling & Tree fairy lights (92 total) driven by active blinking mode
    const activeLightMode = resolveCozyLightMode(tSec);
    for (let i = 0; i < state.cozyStringLights.length; i++) {
      const lt = state.cozyStringLights[i];
      let pulse;
      if (activeLightMode === 'alternate') {
        const beat = Math.sin(tSec * 3.6);
        pulse = 0.14 + 0.86 * smoothstep(-0.30, 0.30, lt.group === 0 ? beat : -beat);
      } else if (activeLightMode === 'cascade' || activeLightMode === 'chase') {
        const w = 0.5 + 0.5 * Math.sin(tSec * 4.2 - (lt.u || 0) * 10.0);
        pulse = 0.16 + 0.84 * Math.pow(w, 1.8);
      } else {
        pulse = 0.45 + 0.55 * Math.sin(tSec * 2.6 + lt.phase);
      }
      addLightGlow(frameRgb, cols, rows, lt.cx, lt.cy, lt.col, pulse);
    }
    for (let i = 0; i < state.cozyTreeLights.length; i++) {
      const lt = state.cozyTreeLights[i];
      const pulse = computeTreeLightPulse(lt, tSec, activeLightMode);
      addTreeBulbGlow(frameRgb, cols, rows, lt.cx, lt.cy, lt.col, pulse);
    }
    if (state.cozyStarPos) {
      const starPulse = 0.86 + 0.14 * Math.sin(tSec * 3.4);
      addLightGlow(
        frameRgb,
        cols,
        rows,
        state.cozyStarPos.cx,
        state.cozyStarPos.cy,
        [255, 252, 214],
        starPulse
      );
    }

    // Retro TV programmes + real-time digital clock
    renderTvProgramme(frameRgb, cols, rows, tSec);
    drawDigitalClock(frameRgb, cols, rows, nowMs);

    // Cat gentle blink every ~6s (2px wide sleepy eyes)
    const blinkCycle = tSec % 6.0;
    const eyeOpen = blinkCycle > 0.24;
    for (let e = 0; e < state.cozyCatEyes.length; e++) {
      const eye = state.cozyCatEyes[e];
      for (let ex = 0; ex < 2; ex++) {
        const px = eye.cx + ex;
        if (px < 0 || px >= cols || eye.cy < 0 || eye.cy >= rows) continue;
        const p = (eye.cy * cols + px) * 3;
        if (eyeOpen) {
          frameRgb[p] = 30;
          frameRgb[p + 1] = 16;
          frameRgb[p + 2] = 10;
        } else {
          frameRgb[p] = 216;
          frameRgb[p + 1] = 112;
          frameRgb[p + 2] = 42;
        }
      }
    }

    // Populate glyph indices if style === 'ascii'
    if (state.style === 'ascii') {
      for (let idx = 0; idx < size; idx++) {
        const p = idx * 3;
        const lum = (0.299 * frameRgb[p] + 0.587 * frameRgb[p + 1] + 0.114 * frameRgb[p + 2]) / 255;
        const reg = region[idx];
        let ramp = RAMP_ROCK;
        if (reg === COZY_WINDOW) ramp = RAMP_SKY;
        else if (reg === COZY_TREE || reg === COZY_DECOR) ramp = RAMP_FOLIAGE;
        frameGlyph[idx] = pickRampGlyph(ramp, lum, 0);
      }
    }

    if (state.statusEl && nowMs - state.lastHudMs > 250) {
      state.lastHudMs = nowMs;
      const totalLights = state.cozyStringLights.length + state.cozyTreeLights.length;
      state.statusEl.textContent =
        `lights ${totalLights} (${activeLightMode}) | flame ${flameLevel.toFixed(2)} | flakes ${COZY_FLAKES_COUNT}`;
    }
  }

  function seasonBell(phase, target) {
    const diff = Math.abs(phase - target);
    const circ = diff > 2 ? 4 - diff : diff;
    return 1 - smoothstep(0.15, 0.85, circ);
  }

  function seasonTargetPhase(mode) {
    if (mode === 'spring') return 0.0;
    if (mode === 'summer') return 1.0;
    if (mode === 'autumn') return 2.0;
    if (mode === 'winter') return 3.0;
    return -1;
  }

  function calcLeafage(phase) {
    if (phase <= 1.65 || phase >= 3.82) return 1.0;
    if (phase < 2.68) return 1.0 - smoothstep(1.65, 2.68, phase);
    if (phase <= 3.32) return 0.0;
    return smoothstep(3.32, 3.82, phase);
  }

  function calcSnowCover(phase) {
    if (phase <= 2.48 || phase >= 3.72) return 0.0;
    if (phase < 2.98) return smoothstep(2.48, 2.98, phase);
    if (phase <= 3.16) return 1.0;
    return 1.0 - smoothstep(3.16, 3.72, phase);
  }

  function calcFrostAmt(phase) {
    if (phase > 2.52 && phase < 2.96) return smoothstep(2.52, 2.96, phase);
    if (phase >= 2.96 && phase <= 3.12) return 1.0;
    if (phase > 3.12 && phase < 3.48) return 1.0 - smoothstep(3.12, 3.48, phase);
    return 0.0;
  }

  function calcIceFreeze(phase) {
    if (phase > 2.70 && phase < 3.54) {
      return smoothstep(2.70, 2.98, phase) * (1.0 - smoothstep(3.06, 3.54, phase));
    }
    return 0.0;
  }

  function calcFallenLeaves(phase) {
    return smoothstep(1.75, 2.55, phase) * (1.0 - smoothstep(3.02, 3.25, phase));
  }

  function calcBlossomAmt(phase) {
    if (phase <= 0.22 || phase >= 3.96) return 1.0;
    if (phase < 0.72) return 1.0 - smoothstep(0.22, 0.72, phase);
    if (phase > 3.58) return smoothstep(3.58, 3.96, phase);
    return 0.0;
  }

  function calcPetalRate(phase) {
    if (phase <= 0.28 || phase >= 3.98) return 1.0;
    if (phase < 0.78) return 1.0 - smoothstep(0.28, 0.78, phase);
    if (phase > 3.74) return smoothstep(3.74, 3.98, phase);
    return 0.0;
  }

  function calcMeadowFlowerAmt(phase) {
    // Ground wildflowers bloom across Spring (0.0) & Summer (1.0), fade cleanly before Autumn (2.0) & Winter (3.0)
    if (phase <= 1.45 || phase >= 3.98) return 1.0;
    if (phase < 1.85) return 1.0 - smoothstep(1.45, 1.85, phase);
    if (phase > 3.78) return smoothstep(3.78, 3.98, phase);
    return 0.0;
  }

  function plotLakePixel(frameRgb, cols, rows, cx, cy, r, g, b, alpha) {
    if (cx < 0 || cx >= cols || cy < 0 || cy >= rows) return;
    const p = (cy * cols + cx) * 3;
    frameRgb[p] = lerp(frameRgb[p], r, alpha);
    frameRgb[p + 1] = lerp(frameRgb[p + 1], g, alpha);
    frameRgb[p + 2] = lerp(frameRgb[p + 2], b, alpha);
  }

  function drawPixelLine(frameRgb, cols, rows, x0, y0, x1, y1, r, g, b, alpha) {
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let cx = x0;
    let cy = y0;
    const maxSteps = dx + dy + 2;
    for (let s = 0; s < maxSteps; s++) {
      plotLakePixel(frameRgb, cols, rows, cx, cy, r, g, b, alpha);
      if (cx === x1 && cy === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        cx += sx;
      }
      if (e2 < dx) {
        err += dx;
        cy += sy;
      }
    }
  }

  function drawWaterRipple(frameRgb, cols, rows, scaleX, waterMask, centerLx, centerV, u, maxRad, strength) {
    if (u <= 0 || u >= 1) return;
    const rMax = maxRad || 0.078;
    const str = strength || 0.85;
    const r = 0.014 + rMax * u;
    const ry = r * 0.35;
    const minCx = Math.max(0, Math.floor((centerLx - r * 1.15) * scaleX + cols * 0.5));
    const maxCx = Math.min(cols - 1, Math.ceil((centerLx + r * 1.15) * scaleX + cols * 0.5));
    const minCy = Math.max(0, Math.floor(lsVToRow(centerV - ry * 1.25, rows)));
    const maxCy = Math.min(rows - 1, Math.ceil(lsVToRow(centerV + ry * 1.25, rows)));
    const fade = (1 - u) * str;
    const band = 0.015 / Math.max(0.025, r);

    for (let cy = minCy; cy <= maxCy; cy++) {
      const v = lsRowToV(cy, rows);
      for (let cx = minCx; cx <= maxCx; cx++) {
        const idx = cy * cols + cx;
        if (!waterMask[idx]) continue;
        const lx = (cx + 0.5 - cols * 0.5) / scaleX;
        const d = Math.hypot((lx - centerLx) / r, (v - centerV) / ry);
        if (Math.abs(d - 1.0) < band) {
          const p = idx * 3;
          frameRgb[p] = lerp(frameRgb[p], 204, fade);
          frameRgb[p + 1] = lerp(frameRgb[p + 1], 240, fade);
          frameRgb[p + 2] = lerp(frameRgb[p + 2], 226, fade);
        }
      }
    }
  }

  function drawSplashDrops(frameRgb, cols, rows, scaleX, lxCenter, vCenter, a, seedOffset) {
    if (a < 0 || a >= 0.55) return;
    const u = a / 0.55;
    for (let j = 0; j < 9; j++) {
      const spread = (hash2(j, seedOffset + 13) - 0.5) * 0.065;
      const peak = 0.024 + hash2(j, seedOffset + 29) * 0.028;
      const dropLx = lxCenter + spread * u;
      const dropV = vCenter - peak * 4 * u * (1 - u);
      const cx = Math.round(dropLx * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round(lsVToRow(dropV, rows));
      plotLakePixel(frameRgb, cols, rows, cx, cy, 232, 248, 246, (1 - u) * 0.9);
    }
  }

  function drawDetailedLeapingFish(frameRgb, cols, rows, region, fcx, fcy, way, p, isKoi, hiRes) {
    const pal = isKoi
      ? {
          B: [228, 86, 30],   // warm orange-red dorsal back
          H: [255, 162, 54],  // sunlit metallic koi flank
          L: [255, 242, 218], // ivory-white belly
          T: [244, 118, 38],  // forked tail & fins
          E: [22, 22, 28],    // crisp dark eye
        }
      : {
          B: [34, 86, 124],   // steel-teal trout dorsal back
          H: [176, 222, 242], // shimmering silver flank
          L: [242, 250, 255], // pearl-white belly
          T: [76, 138, 168],  // forked tail & fins
          E: [18, 22, 28],    // crisp dark eye
        };

    const pose = p < 0.34 ? 0 : p > 0.66 ? 2 : 1;
    let pts;
    if (hiRes) {
      if (pose === 0) {
        // Ascending curved upward leap
        pts = [
          [-4, 2, 'T'], [-3, 1, 'T'], [-2, 2, 'T'], [-2, 1, 'T'],
          [-1, 0, 'B'], [-1, 1, 'L'],
          [0, -1, 'B'], [0, 0, 'H'], [0, 1, 'L'],
          [1, -2, 'T'], [1, -1, 'B'], [1, 0, 'H'], [1, 1, 'L'],
          [2, -2, 'B'], [2, -1, 'H'], [2, 0, 'L'],
          [3, -2, 'E'], [3, -1, 'H'], [4, -2, 'B'],
        ];
      } else if (pose === 2) {
        // Diving nose-first back into the lake
        pts = [
          [-4, -2, 'T'], [-3, -1, 'T'], [-2, -2, 'T'], [-2, -1, 'T'],
          [-1, -1, 'B'], [-1, 0, 'L'],
          [0, -1, 'B'], [0, 0, 'H'], [0, 1, 'L'],
          [1, -1, 'T'], [1, 0, 'B'], [1, 1, 'H'], [1, 2, 'L'],
          [2, 0, 'B'], [2, 1, 'H'], [2, 2, 'L'],
          [3, 1, 'E'], [3, 2, 'H'], [4, 2, 'B'],
        ];
      } else {
        // Cresting gracefully at peak of leap (9x5 profile with forked tail, fins & eye)
        pts = [
          [-4, -1, 'T'], [-4, 1, 'T'], [-3, 0, 'T'], [-2, 0, 'T'],
          [0, -2, 'T'], [1, -2, 'T'], [0, 2, 'T'],
          [-1, -1, 'B'], [0, -1, 'B'], [1, -1, 'B'], [2, -1, 'B'],
          [-1, 0, 'H'], [0, 0, 'H'], [1, 0, 'H'], [2, 0, 'H'], [3, 0, 'E'], [4, 0, 'B'],
          [-1, 1, 'L'], [0, 1, 'L'], [1, 1, 'L'], [2, 1, 'L'],
        ];
      }
    } else {
      const tiltF = pose === 0 ? -1 : pose === 2 ? 1 : 0;
      const tiltB = -tiltF;
      pts = [
        [-3, tiltB, 'T'], [-2, 0, 'T'],
        [-1, -1, 'B'], [0, -1, 'B'], [1, -1, 'B'],
        [-1, 0, 'H'], [0, 0, 'L'], [1, 0, 'H'],
        [2, tiltF, 'E'], [3, tiltF, 'B'],
      ];
    }

    for (let i = 0; i < pts.length; i++) {
      const px = fcx + pts[i][0] * way;
      const py = fcy + pts[i][1];
      if (px < 0 || px >= cols || py < 0 || py >= rows) continue;
      const idx = py * cols + px;
      if (region[idx] === LS_TRUNK) continue;
      const c = pal[pts[i][2]];
      plotLakePixel(frameRgb, cols, rows, px, py, c[0], c[1], c[2], 0.96);
    }
  }

  function drawSubmergedFish(frameRgb, cols, rows, region, waterMask, fcx, fcy, dir, wag, isKoi, alpha, diveTilt) {
    const body = isKoi ? [232, 124, 54] : [30, 68, 86];
    const head = isKoi ? [248, 168, 76] : [56, 108, 128];
    const tail = isKoi ? [214, 92, 42] : [24, 56, 72];
    const dHead = diveTilt ? 1 : 0;
    const dTail = diveTilt ? -1 : wag;
    const cells = [
      [-3, dTail, tail, 0.72],
      [-2, diveTilt ? -1 : 0, tail, 0.85],
      [-1, 0, body, 1.0],
      [0, 0, body, 1.0],
      [1, dHead, head, 0.96],
      [0, diveTilt ? 1 : -1, body, 0.55],
    ];
    for (let i = 0; i < cells.length; i++) {
      const px = fcx + cells[i][0] * dir;
      const py = fcy + cells[i][1];
      if (px < 0 || px >= cols || py < 0 || py >= rows) continue;
      const idx = py * cols + px;
      if (!waterMask[idx] || region[idx] !== LS_WATER) continue;
      const c = cells[i][2];
      plotLakePixel(frameRgb, cols, rows, px, py, c[0], c[1], c[2], alpha * cells[i][3]);
    }
  }

  function drawSwimmingSwan(
    frameRgb,
    cols,
    rows,
    scaleX,
    region,
    waterMask,
    lxCenter,
    vWater,
    dir,
    tSec,
    hiRes,
    warmTint,
    isMate,
    alphaMul
  ) {
    if (alphaMul <= 0.02) return null;
    const scx = Math.round(lxCenter * scaleX + cols * 0.5 - 0.5);
    const bob = Math.round(Math.sin(tSec * 2.1 + (isMate ? 2.2 : 0)) * 0.45);
    const scy = Math.round(lsVToRow(vWater, rows)) + bob;
    if (scx < -12 || scx >= cols + 12 || scy < 6 || scy >= rows - 4) return null;

    const pal = {
      W: [lerp(246, 255, warmTint), lerp(249, 240, warmTint), lerp(255, 224, warmTint)],
      H: [255, lerp(255, 248, warmTint), lerp(255, 236, warmTint)],
      S: [lerp(182, 204, warmTint), lerp(196, 192, warmTint), lerp(218, 186, warmTint)],
      E: [24, 24, 30],
      O: [248, 132, 34],
      K: [216, 82, 24],
    };

    const dip = !isMate && Math.sin(tSec * 0.42) > 0.88 ? 1 : 0;
    let pts;
    if (hiRes && !isMate) {
      // 13x9 graceful mute swan with S-curved neck, raised wing plume & orange beak
      pts = [
        [3 + dip, -8 + dip, 'W'], [4 + dip, -8 + dip, 'H'],
        [2 + dip, -7 + dip, 'W'], [3 + dip, -7 + dip, 'W'], [4 + dip, -7 + dip, 'E'],
        [5 + dip, -7 + dip, 'O'], [6 + dip, -7 + dip, 'K'],
        [2, -6, 'W'], [3, -6, 'S'],
        [2, -5, 'W'], [3, -5, 'W'],
        [1, -4, 'W'], [2, -4, 'H'], [3, -4, 'S'],
        [-5, -4, 'W'], [-4, -4, 'H'], [-3, -4, 'W'],
        [-6, -3, 'W'], [-5, -3, 'H'], [-4, -3, 'W'], [-3, -3, 'H'], [-2, -3, 'W'], [-1, -3, 'S'],
        [1, -3, 'W'], [2, -3, 'W'], [3, -3, 'W'],
        [-6, -2, 'S'], [-5, -2, 'W'], [-4, -2, 'H'], [-3, -2, 'W'], [-2, -2, 'H'], [-1, -2, 'W'],
        [0, -2, 'W'], [1, -2, 'W'], [2, -2, 'H'], [3, -2, 'W'], [4, -2, 'W'],
        [-5, -1, 'S'], [-4, -1, 'S'], [-3, -1, 'W'], [-2, -1, 'W'], [-1, -1, 'W'],
        [0, -1, 'W'], [1, -1, 'W'], [2, -1, 'W'], [3, -1, 'S'], [4, -1, 'S'],
      ];
    } else {
      // Compact crisp 9x6 swan (used for ASCII grid & smaller Spring companion mate)
      pts = [
        [2 + dip, -6 + dip, 'W'], [3 + dip, -6 + dip, 'H'],
        [2 + dip, -5 + dip, 'W'], [3 + dip, -5 + dip, 'E'], [4 + dip, -5 + dip, 'O'],
        [2, -4, 'W'],
        [-4, -3, 'W'], [-3, -3, 'H'], [-2, -3, 'W'], [1, -3, 'W'], [2, -3, 'W'],
        [-4, -2, 'S'], [-3, -2, 'W'], [-2, -2, 'H'], [-1, -2, 'W'], [0, -2, 'W'], [1, -2, 'W'], [2, -2, 'H'], [3, -2, 'W'],
        [-3, -1, 'S'], [-2, -1, 'W'], [-1, -1, 'W'], [0, -1, 'W'], [1, -1, 'W'], [2, -1, 'S'], [3, -1, 'S'],
      ];
    }

    // Trailing V-wake & soft waterline ripples behind the swimming swan
    const wakeLen = hiRes && !isMate ? 14 : 9;
    for (let wk = 1; wk <= wakeLen; wk++) {
      const fade = (1 - wk / (wakeLen + 1)) * 0.48 * alphaMul;
      const wx = scx - dir * (4 + wk);
      const spread = Math.floor(wk / 5);
      const wyA = scy + spread;
      const wyB = scy - Math.max(0, spread - 1);
      for (let m = 0; m < 2; m++) {
        const wy = m === 0 ? wyA : wyB;
        if (wx >= 0 && wx < cols && wy >= 0 && wy < rows) {
          const wIdx = wy * cols + wx;
          if (waterMask[wIdx] && region[wIdx] === LS_WATER) {
            plotLakePixel(frameRgb, cols, rows, wx, wy, 228, 246, 252, fade);
          }
        }
      }
    }

    // Soft shimmering reflection on water directly underneath the swan
    const refW = hiRes && !isMate ? 5 : 3;
    for (let ryOff = 1; ryOff <= 3; ryOff++) {
      const rFade = (0.34 - ryOff * 0.08) * alphaMul;
      const rShift = Math.round(Math.sin(tSec * 4.2 + ryOff * 2.1 + lxCenter * 18) * 1.1);
      const halfR = Math.max(1, refW - ryOff);
      for (let rxOff = -halfR; rxOff <= halfR; rxOff++) {
        const rxp = scx + rxOff + rShift;
        const ryp = scy + ryOff - 1;
        if (rxp >= 0 && rxp < cols && ryp >= 0 && ryp < rows) {
          const rIdx = ryp * cols + rxp;
          if (waterMask[rIdx] && region[rIdx] === LS_WATER) {
            plotLakePixel(frameRgb, cols, rows, rxp, ryp, 232, 244, 250, rFade);
          }
        }
      }
    }

    // Plot swan pixels (occluded cleanly behind foreground hero tree trunk)
    let plotted = 0;
    for (let i = 0; i < pts.length; i++) {
      const px = scx + pts[i][0] * dir;
      const py = scy + pts[i][1];
      if (px < 0 || px >= cols || py < 0 || py >= rows) continue;
      const idx = py * cols + px;
      if (region[idx] === LS_TRUNK) continue;
      const c = pal[pts[i][2]];
      plotLakePixel(frameRgb, cols, rows, px, py, c[0], c[1], c[2], 0.98 * alphaMul);
      plotted++;
    }
    return { cx: scx, cy: scy, lx: lxCenter, v: vWater, plotted: plotted };
  }

  function drawSkyBird(
    frameRgb,
    cols,
    rows,
    region,
    leafMask,
    vineMask,
    leafage,
    bcx,
    bcy,
    flap,
    big,
    bodyCol,
    bellyCol,
    alpha
  ) {
    if (alpha <= 0.02) return 0;
    let pts;
    if (flap > 0.32) {
      // Wings UP
      pts = big
        ? [[-3, -2, 0], [-2, -1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [2, -1, 0], [3, -2, 0]]
        : [[-2, -1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [2, -1, 0]];
    } else if (flap < -0.32) {
      // Wings DOWN
      pts = big
        ? [[-3, 1, 0], [-2, 1, 0], [-1, 0, 0], [0, -1, 0], [0, 0, 1], [1, 0, 0], [2, 1, 0], [3, 1, 0]]
        : [[-2, 1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [2, 1, 0]];
    } else {
      // Level soaring glide
      pts = big
        ? [[-3, 0, 0], [-2, -1, 0], [-1, -1, 0], [0, 0, 1], [1, -1, 0], [2, -1, 0], [3, 0, 0]]
        : [[-2, 0, 0], [-1, -1, 0], [0, 0, 1], [1, -1, 0], [2, 0, 0]];
    }

    let drawn = 0;
    for (let i = 0; i < pts.length; i++) {
      const px = bcx + pts[i][0];
      const py = bcy + pts[i][1];
      if (px < 0 || px >= cols || py < 0 || py >= rows) continue;
      const idx = py * cols + px;
      // Clip to open sky or far horizon backdrop behind foreground tree canopy, vines & trunk
      if (region[idx] !== LS_SKY && region[idx] !== LS_FAR_FOREST) continue;
      if (leafage > 0.15 && leafMask[idx] > 45) continue;
      if (vineMask[idx] > 110) continue;
      const c = pts[i][2] === 1 && bellyCol ? bellyCol : bodyCol;
      plotLakePixel(frameRgb, cols, rows, px, py, c[0], c[1], c[2], alpha);
      drawn++;
    }
    return drawn;
  }

  function syncWildlifeToPhase(phase) {
    const birds = state.lsSkyBirds;
    const flock = state.lsMigrateFlock;
    const swans = state.lsSwans;
    const swimmers = state.lsSwimmers;

    if (phase >= 2.58 && phase < 3.66) {
      // Winter: all resident & migratory birds + swans have exited offscreen; fish dormant at lakebed or offscreen
      for (let i = 0; i < birds.length; i++) {
        birds[i].lx = birds[i].dir >= 0 ? 0.96 : -0.96;
        birds[i].v = birds[i].baseV;
        birds[i].restTimer = 3.0;
      }
      flock.leadLx = -1.02;
      flock.active = false;
      flock.restTimer = 3.0;
      for (let s = 0; s < swans.length; s++) {
        swans[s].lx = -0.96;
        swans[s].dir = -1;
        swans[s].v = swans[s].baseV;
        swans[s].restTimer = 4.0;
      }
      for (let f = 0; f < swimmers.length; f++) {
        swimmers[f].lx = swimmers[f].winterExit === 'edge' ? -0.94 : [-0.32, -0.06, -0.44][f];
        swimmers[f].v = swimmers[f].winterExit === 'dive' ? 0.765 : swimmers[f].baseV;
        swimmers[f].restTimer = 0;
      }
    } else if (phase >= 1.56 && phase < 2.58) {
      // Autumn: zero random resident birds; synchronized North->South < V-flock crossing RIGHT -> LEFT
      for (let i = 0; i < birds.length; i++) {
        birds[i].lx = birds[i].dir >= 0 ? 0.96 : -0.96;
        birds[i].v = birds[i].baseV;
        birds[i].restTimer = 3.0;
      }
      flock.leadLx = lerp(0.86, -0.98, clamp01((phase - 1.58) / (2.58 - 1.58)));
      flock.active = phase >= 1.58 && flock.leadLx > -0.98;
      flock.restTimer = 0;
      swans[0].lx = phase < 2.22 ? -0.24 : lerp(-0.24, -0.92, clamp01((phase - 2.22) / 0.36));
      swans[0].v = swans[0].baseV;
      swans[0].dir = -1;
      swans[0].restTimer = 0;
      swans[1].lx = -0.96;
      swans[1].v = swans[1].baseV;
      swans[1].dir = -1;
      swans[1].restTimer = 3.0;
      const auXs = [-0.32, -0.08, -0.44];
      for (let f = 0; f < swimmers.length; f++) {
        swimmers[f].lx = auXs[f];
        swimmers[f].v = phase < 2.26 ? swimmers[f].baseV + 0.018 : swimmers[f].winterExit === 'dive' ? lerp(swimmers[f].baseV + 0.018, 0.765, clamp01((phase - 2.26) / 0.32)) : swimmers[f].baseV;
        swimmers[f].dir = f % 2 === 0 ? 1 : -1;
        swimmers[f].restTimer = 0;
      }
    } else if (phase < 0.65 || phase >= 3.66) {
      // Spring: all 6 resident swallows active, pair of swans gliding across lake, lively fish
      const spBirds = [
        [-0.46, 0.145, 1],
        [-0.34, 0.195, 1],
        [-0.18, 0.248, -1],
        [-0.56, 0.278, 1],
        [0.48, 0.265, -1],
        [-0.26, 0.125, 1],
      ];
      for (let i = 0; i < birds.length; i++) {
        birds[i].lx = spBirds[i][0];
        birds[i].v = spBirds[i][1];
        birds[i].baseV = spBirds[i][1];
        birds[i].dir = spBirds[i][2];
        birds[i].restTimer = 0;
      }
      flock.leadLx = 0.90;
      flock.active = false;
      flock.restTimer = 0;
      swans[0].lx = -0.26;
      swans[0].v = swans[0].baseV;
      swans[0].dir = 1;
      swans[0].restTimer = 0;
      swans[1].lx = -0.40;
      swans[1].v = swans[1].baseV;
      swans[1].dir = 1;
      swans[1].restTimer = 0;
      const spXs = [-0.34, -0.06, -0.46];
      for (let f = 0; f < swimmers.length; f++) {
        swimmers[f].lx = spXs[f];
        swimmers[f].v = swimmers[f].baseV;
        swimmers[f].dir = f % 2 === 0 ? 1 : -1;
        swimmers[f].restTimer = 0;
      }
    } else {
      // Summer: 5 calm soaring birds (exiting smoothly if past 1.42), single serene swan, lively warm-water fish
      const suBirds = [
        [-0.44, 0.155, 1],
        [-0.30, 0.205, 1],
        [-0.16, 0.245, -1],
        [-0.54, 0.275, 1],
        [0.46, 0.260, -1],
        [0.96, 0.140, 1],
      ];
      for (let i = 0; i < birds.length; i++) {
        birds[i].lx = phase >= 1.32 ? (suBirds[i][2] > 0 ? 0.96 : -0.96) : suBirds[i][0];
        birds[i].v = suBirds[i][1];
        birds[i].baseV = suBirds[i][1];
        birds[i].dir = suBirds[i][2];
        birds[i].restTimer = i === 5 ? 4.0 : 0;
      }
      flock.leadLx = 0.90;
      flock.active = false;
      flock.restTimer = 0;
      swans[0].lx = -0.22;
      swans[0].v = swans[0].baseV;
      swans[0].dir = 1;
      swans[0].restTimer = 0;
      swans[1].lx = -0.96;
      swans[1].v = swans[1].baseV;
      swans[1].dir = 1;
      swans[1].restTimer = 4.0;
      const suXs = [-0.30, -0.10, -0.44];
      for (let f = 0; f < swimmers.length; f++) {
        swimmers[f].lx = suXs[f];
        swimmers[f].v = swimmers[f].baseV;
        swimmers[f].dir = f % 2 === 0 ? 1 : -1;
        swimmers[f].restTimer = 0;
      }
    }
  }

  function renderLakesideFrame(tSec, dt, nowMs) {
    if (state.lsPhase === null) {
      state.lsPhase = state.season === 'auto' ? 1.0 : seasonTargetPhase(state.season);
    }

    if (state.season === 'auto') {
      state.lsPhase = ((state.lsPhase + dt * 0.078) % 4 + 4) % 4;
    } else {
      const target = seasonTargetPhase(state.season);
      let diff = ((target - state.lsPhase + 6) % 4) - 2;
      if (diff <= -1.999) diff = 2;
      if (Math.abs(diff) < 0.002) {
        state.lsPhase = target;
      } else {
        const rate = Math.abs(diff) <= 1.05 ? 0.22 : 0.48;
        const step = Math.min(Math.abs(diff), dt * rate);
        state.lsPhase = ((state.lsPhase + Math.sign(diff) * step) % 4 + 4) % 4;
      }
    }

    const seasonPhase = state.lsPhase;
    const idxA = Math.floor(seasonPhase) % 4;
    const idxB = (idxA + 1) % 4;
    const frac = seasonPhase - Math.floor(seasonPhase);

    let atmosBlend = smoothstep(0.15, 0.85, frac);
    if (idxA === 2 && idxB === 3) {
      atmosBlend = smoothstep(0.18, 0.78, frac);
    } else if (idxA === 3 && idxB === 0) {
      atmosBlend = smoothstep(0.10, 0.78, frac);
    }

    const springW = seasonBell(seasonPhase, 0);
    const summerW = seasonBell(seasonPhase, 1);
    const autumnW = seasonBell(seasonPhase, 2);
    const winterW = seasonBell(seasonPhase, 3);
    const leafage = calcLeafage(seasonPhase);
    const snowCover = calcSnowCover(seasonPhase);
    const frostAmt = calcFrostAmt(seasonPhase);
    const iceAmt = calcIceFreeze(seasonPhase);
    const fallenAmt = calcFallenLeaves(seasonPhase);
    const blossomAmt = calcBlossomAmt(seasonPhase);
    const petalRate = calcPetalRate(seasonPhase);
    const meadowFlowerAmt = calcMeadowFlowerAmt(seasonPhase);

    const cols = state.cols;
    const rows = state.rows;
    const size = state.size;
    const drift = Math.sin(tSec * 0.45);
    const frameRgb = state.frameRgb;
    const frameGlyph = state.frameGlyph;
    const bufA = state.lsBaseSeasons[idxA];
    const bufB = state.lsBaseSeasons[idxB];
    const autumnBase = state.lsBaseSeasons[2];
    const winterBase = state.lsBaseSeasons[3];
    const springBase = state.lsBaseSeasons[0];
    const leafMask = state.lsLeafMask;
    const leafKeep = state.lsLeafKeep;
    const blossomMask = state.lsBlossomMask;
    const blossomOrder = state.lsBlossomOrder;
    const leafSeasons = state.lsLeafSeasons;
    const vineMask = state.lsVineMask;
    const vineA = state.lsVineSeasons[idxA];
    const vineB = state.lsVineSeasons[idxB];
    const canopyOcc = state.lsCanopyOcc;
    const snowDrift = state.lsSnowDrift;
    const fallenLeaf = state.lsFallenLeaf;
    const shadeZone = state.lsShadeZone;
    const grassDapple = state.lsGrassDapple;
    const grassBlades = state.lsGrassBlades;
    const contactAO = state.lsContactAO;
    const trunkSnow = state.lsTrunkSnow;
    const groundFlowerMask = state.lsGroundFlowerMask;
    const groundFlowerOrder = state.lsGroundFlowerOrder;

    const GRASS_SUN = [
      [172, 228, 86],
      [184, 232, 72],
      [236, 174, 58],
      [240, 246, 255],
    ];
    const GRASS_SHADE = [
      [32, 88, 46],
      [24, 70, 32],
      [64, 52, 24],
      [152, 178, 214],
    ];

    let bareSunR = lerp(GRASS_SUN[idxA][0], GRASS_SUN[idxB][0], atmosBlend);
    let bareSunG = lerp(GRASS_SUN[idxA][1], GRASS_SUN[idxB][1], atmosBlend);
    let bareSunB = lerp(GRASS_SUN[idxA][2], GRASS_SUN[idxB][2], atmosBlend);
    let bareShdR = lerp(GRASS_SHADE[idxA][0], GRASS_SHADE[idxB][0], atmosBlend);
    let bareShdG = lerp(GRASS_SHADE[idxA][1], GRASS_SHADE[idxB][1], atmosBlend);
    let bareShdB = lerp(GRASS_SHADE[idxA][2], GRASS_SHADE[idxB][2], atmosBlend);

    if (idxA === 2 && idxB === 3) {
      const cool = smoothstep(2.25, 2.85, seasonPhase) * 0.22;
      bareSunR = lerp(GRASS_SUN[2][0], 176, cool);
      bareSunG = lerp(GRASS_SUN[2][1], 144, cool);
      bareSunB = lerp(GRASS_SUN[2][2], 78, cool);
      bareShdR = lerp(GRASS_SHADE[2][0], 58, cool);
      bareShdG = lerp(GRASS_SHADE[2][1], 52, cool);
      bareShdB = lerp(GRASS_SHADE[2][2], 34, cool);
    } else if (idxA === 3 && idxB === 0) {
      const mute = snowCover * 0.20;
      bareSunR = lerp(GRASS_SUN[0][0], 146, mute);
      bareSunG = lerp(GRASS_SUN[0][1], 168, mute);
      bareSunB = lerp(GRASS_SUN[0][2], 122, mute);
      bareShdR = lerp(GRASS_SHADE[0][0], 38, mute);
      bareShdG = lerp(GRASS_SHADE[0][1], 78, mute);
      bareShdB = lerp(GRASS_SHADE[0][2], 52, mute);
    }
    const region = state.lsRegion;
    const waterMask = state.lsWaterMask;
    const waterEdge = state.lsWaterEdge;
    const cracks = state.lsCracks;
    const beamAngle = state.lsBeamAngle;
    const lxArr = state.lsLx;
    const scaleX = rows * state.cellAspect * LS_ZOOM_X;

    const rayStrength = springW * 0.14 + summerW * 0.22 + autumnW * 0.18 + winterW * 0.045;
    const rayR = springW * 246 + summerW * 255 + autumnW * 255 + winterW * 224;
    const rayG = springW * 234 + summerW * 248 + autumnW * 216 + winterW * 234;
    const rayB = springW * 222 + summerW * 204 + autumnW * 156 + winterW * 248;

    const leafNonWinterSum = springW + summerW + autumnW;
    const lSpringW = leafNonWinterSum > 0.01 ? springW / leafNonWinterSum : 0;
    const lSummerW = leafNonWinterSum > 0.01 ? summerW / leafNonWinterSum : 0;
    const lAutumnW = leafNonWinterSum > 0.01 ? autumnW / leafNonWinterSum : 1;

    for (let cy = 0; cy < rows; cy++) {
      const v = lsRowToV(cy, rows);
      for (let cx = 0; cx < cols; cx++) {
        const idx = cy * cols + cx;
        const rgbIdx = idx * 3;
        const reg = region[idx];
        const lx = lxArr[idx];

        let r = bufA[rgbIdx] + (bufB[rgbIdx] - bufA[rgbIdx]) * atmosBlend;
        let g = bufA[rgbIdx + 1] + (bufB[rgbIdx + 1] - bufA[rgbIdx + 1]) * atmosBlend;
        let b = bufA[rgbIdx + 2] + (bufB[rgbIdx + 2] - bufA[rgbIdx + 2]) * atmosBlend;

        // Foreground meadow: crisp wind-dappled canopy shadows, grass blades, fallen leaves & patchy snowdrifts
        if (reg === LS_GRASS) {
          const windDapple =
            Math.sin(tSec * 0.72 + lx * 14.0 + v * 9.0) * 0.042 +
            Math.cos(tSec * 1.12 - lx * 21.0 + v * 13.0) * 0.022;
          const canopyAmt = shadeZone[idx] * lerp(0.14, 0.90, leafage);
          const dappleLit = smoothstep(-0.12, 0.12, grassDapple[idx] + windDapple - canopyAmt);
          const solidShade = contactAO[idx];
          const lit = dappleLit * (1.0 - solidShade * 0.85);
          const blades = grassBlades[idx];

          r = lerp(bareShdR, bareSunR, lit) * blades;
          g = lerp(bareShdG, bareSunG, lit) * blades;
          b = lerp(bareShdB, bareSunB, lit) * blades;

          const dropShade = lerp(0.62, 1.0, lit);
          if (fallenAmt > 0.02 && fallenLeaf[idx] > 0) {
            const fThresh = fallenLeaf[idx] / 255;
            const fVis = smoothstep(fThresh - 0.04, fThresh + 0.04, fallenAmt) * 0.92;
            if (fVis > 0.01) {
              const tintSel = (cx * 7 + cy * 13) % 3;
              const flR = (tintSel === 0 ? 236 : tintSel === 1 ? 246 : 186) * dropShade;
              const flG = (tintSel === 0 ? 118 : tintSel === 1 ? 178 : 62) * dropShade;
              const flB = (tintSel === 0 ? 38 : tintSel === 1 ? 56 : 36) * dropShade;
              r = lerp(r, flR, fVis);
              g = lerp(g, flG, fVis);
              b = lerp(b, flB, fVis);
            }
          }

          if (petalRate > 0.04 && fallenLeaf[idx] > 0) {
            const pThresh = fallenLeaf[idx] / 255;
            const pVis = smoothstep(pThresh - 0.05, pThresh + 0.05, petalRate * 0.72) * 0.46;
            if (pVis > 0.01) {
              const ptSel = (cx * 5 + cy * 11) % 3;
              const spR = (ptSel === 0 ? 255 : ptSel === 1 ? 252 : 255) * dropShade;
              const spG = (ptSel === 0 ? 210 : ptSel === 1 ? 172 : 234) * dropShade;
              const spB = (ptSel === 0 ? 228 : ptSel === 1 ? 204 : 244) * dropShade;
              r = lerp(r, spR, pVis);
              g = lerp(g, spG, pVis);
              b = lerp(b, spB, pVis);
            }
          }

          if (meadowFlowerAmt > 0.01 && groundFlowerMask && groundFlowerMask[idx] > 0) {
            const gCode = groundFlowerMask[idx];
            const gThresh = groundFlowerOrder[idx] / 255;
            const gVis = smoothstep(gThresh - 0.06, gThresh + 0.06, meadowFlowerAmt);
            if (gVis > 0.01) {
              const summerTint = clamp01(summerW / Math.max(0.01, springW + summerW));
              let fr = 24;
              let fg = 98;
              let fb = 34;
              if (gCode === 1) {
                fr = lerp(24, 20, summerTint);
                fg = lerp(102, 92, summerTint);
                fb = lerp(34, 28, summerTint);
              } else if (gCode === 2) {
                fr = 255;
                fg = 253;
                fb = 246;
              } else if (gCode === 3) {
                fr = 255;
                fg = 204;
                fb = 38;
              } else if (gCode === 4) {
                fr = 255;
                fg = lerp(132, 108, summerTint);
                fb = lerp(188, 152, summerTint);
              } else if (gCode === 5) {
                fr = 255;
                fg = 238;
                fb = 128;
              } else if (gCode === 6) {
                fr = 255;
                fg = lerp(212, 198, summerTint);
                fb = lerp(42, 32, summerTint);
              } else if (gCode === 7) {
                fr = 228;
                fg = 108;
                fb = 20;
              } else if (gCode === 8) {
                fr = lerp(186, 134, summerTint);
                fg = lerp(152, 174, summerTint);
                fb = 255;
              } else if (gCode === 9) {
                fr = 252;
                fg = lerp(92, 76, summerTint);
                fb = lerp(96, 72, summerTint);
              } else if (gCode === 10) {
                fr = 92;
                fg = 26;
                fb = 18;
              }
              const fShade = lerp(0.62, 1.0, lit);
              const fAlpha = gVis * (gCode === 1 ? 0.90 : 0.98);
              r = lerp(r, fr * fShade, fAlpha);
              g = lerp(g, fg * fShade, fAlpha);
              b = lerp(b, fb * fShade, fAlpha);
            }
          }

          if (snowCover > 0.005) {
            const sDrift = snowDrift[idx];
            const patchAlpha = smoothstep(sDrift - 0.075, sDrift + 0.075, snowCover);
            if (patchAlpha > 0.005) {
              const snowLit = clamp01(1.0 - solidShade * 0.80 - shadeZone[idx] * 0.16 * (1.0 - grassDapple[idx]));
              const snowR = lerp(152, 240, snowLit);
              const snowG = lerp(178, 246, snowLit);
              const snowB = lerp(214, 255, snowLit);
              r = lerp(r, snowR, patchAlpha);
              g = lerp(g, snowG, patchAlpha);
              b = lerp(b, snowB, patchAlpha);
            }
          }
        }

        // Gentle animated lake shimmer & staged winter freeze
        if (reg === LS_WATER) {
          const wave = Math.sin(v * 145 - tSec * 2.1 + fbm2(lx * 14, v * 16) * 4.5);
          const damp = lerp(1, 0.28, iceAmt) * (1 - winterW * 0.35);
          const shimmer = wave * 7 * damp;
          r += shimmer;
          g += shimmer;
          b += shimmer;

          if (iceAmt > 0.02) {
            const reach = waterEdge[idx] / 0.52;
            const freezeAlpha = smoothstep(0, 0.30, iceAmt - reach);
            if (freezeAlpha > 0.01) {
              const thawing = seasonPhase > 3.06 && seasonPhase < 3.56;
              const iceR = cracks[idx] ? (thawing ? 212 : 196) : 122;
              const iceG = cracks[idx] ? (thawing ? 232 : 216) : 154;
              const iceB = cracks[idx] ? (thawing ? 248 : 238) : 186;
              const mixIce = freezeAlpha * 0.34;
              r = lerp(r, iceR, mixIce);
              g = lerp(g, iceG, mixIce);
              b = lerp(b, iceB, mixIce);
            }
          }
        }

        // Progressive frost rim on branches, far forest crests & stones
        if (trunkSnow[idx] > 0 && frostAmt > 0.01) {
          const frostBlend = (trunkSnow[idx] / 255) * frostAmt;
          r = lerp(r, 226, frostBlend);
          g = lerp(g, 236, frostBlend);
          b = lerp(b, 250, frostBlend);
        }

        // Composite wind-swaying weeping willow vines (thins gracefully into dried winter tendrils)
        const swayPx = Math.round(Math.sin(tSec * 1.1 + v * 9 + lx * 8) * Math.max(0, v - 0.18) * 3.5);
        const srcCx = cx - swayPx;
        if (srcCx >= 0 && srcCx < cols) {
          const vIdx = cy * cols + srcCx;
          const vMask = vineMask[vIdx];
          if (vMask > 0 && reg !== LS_TRUNK) {
            const vRgb = vIdx * 3;
            const vr = vineA[vRgb] + (vineB[vRgb] - vineA[vRgb]) * atmosBlend;
            const vg = vineA[vRgb + 1] + (vineB[vRgb + 1] - vineA[vRgb + 1]) * atmosBlend;
            const vb = vineA[vRgb + 2] + (vineB[vRgb + 2] - vineA[vRgb + 2]) * atmosBlend;
            const vKeep = leafage > 0.25 ? 1.0 : smoothstep(0.28, 0.65, (vMask / 255) + leafage * 1.4);
            const vAlpha = (vMask / 255) * lerp(0.76, 0.92, leafage) * vKeep;
            r = lerp(r, vr, vAlpha);
            g = lerp(g, vg, vAlpha);
            b = lerp(b, vb, vAlpha);
          }
        }

        // Lacy dithered deciduous leaf canopy (sheds cluster-by-cluster instead of muddying into sky)
        const lm = leafMask[idx];
        if (leafage > 0.005 && lm > 0) {
          const keepThresh = 1.0 - leafKeep[idx] / 255;
          const vis = smoothstep(keepThresh - 0.04, keepThresh + 0.04, leafage);
          if (vis > 0.01) {
            let lr =
              leafSeasons[0][rgbIdx] * lSpringW +
              leafSeasons[1][rgbIdx] * lSummerW +
              leafSeasons[2][rgbIdx] * lAutumnW;
            let lg =
              leafSeasons[0][rgbIdx + 1] * lSpringW +
              leafSeasons[1][rgbIdx + 1] * lSummerW +
              leafSeasons[2][rgbIdx + 1] * lAutumnW;
            let lb =
              leafSeasons[0][rgbIdx + 2] * lSpringW +
              leafSeasons[1][rgbIdx + 2] * lSummerW +
              leafSeasons[2][rgbIdx + 2] * lAutumnW;
            if (seasonPhase > 3.30 && seasonPhase < 3.88) {
              const youngBud = (1 - leafage) * 0.30;
              lr = lerp(lr, 168, youngBud);
              lg = lerp(lg, 242, youngBud);
              lb = lerp(lb, 98, youngBud);
            }
            const lAlpha = clamp01((lm / 255) * 1.35) * vis;
            r = lerp(r, lr, lAlpha);
            g = lerp(g, lg, lAlpha);
            b = lerp(b, lb, lAlpha);
          }
        }

        // Scattered Spring blossom clusters blooming atop sprouted green canopy
        const bType = blossomMask[idx];
        if (blossomAmt > 0.005 && bType > 0 && leafage > 0.25) {
          const bThresh = blossomOrder[idx] / 255;
          const bVis = smoothstep(bThresh - 0.05, bThresh + 0.05, blossomAmt);
          if (bVis > 0.01) {
            let br = 255;
            let bg = 214;
            let bb = 232;
            if (bType === 2) {
              br = 252;
              bg = 166;
              bb = 202;
            } else if (bType === 3) {
              br = 255;
              bg = 246;
              bb = 216;
            } else if (bType === 4) {
              br = 255;
              bg = 236;
              bb = 244;
            }
            const bAlpha = bVis * 0.96;
            r = lerp(r, br, bAlpha);
            g = lerp(g, bg, bAlpha);
            b = lerp(b, bb, bAlpha);
          }
        }

        // Smooth volumetric diagonal sunbeams (brighten through thinning autumn canopy)
        if (reg !== LS_TRUNK) {
          const ang = beamAngle[idx];
          const beams =
            0.5 +
            0.5 *
              Math.sin(ang * 40 + 0.85 * drift) *
              Math.sin(ang * 19 - 0.5 * drift);
          const canopyLightPass = 1 - canopyOcc[idx] * 0.72 * leafage;
          const vFade = 1 - smoothstep(0.28, 0.96, v);
          const beamMask = smoothstep(0.42, 0.88, beams) * canopyLightPass * vFade * rayStrength;
          r += beamMask * rayR;
          g += beamMask * rayG;
          b += beamMask * rayB;
        }

        frameRgb[rgbIdx] = r < 0 ? 0 : r > 255 ? 255 : r;
        frameRgb[rgbIdx + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        frameRgb[rgbIdx + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
      }
    }

    // 1. Twinkling water sparkles (wake cleanly as winter ice melts)
    const waterFrost = Math.max(iceAmt, snowCover * 0.65);
    const activeSparkles = Math.round(lerp(state.lsSparkles.length, 16, waterFrost));
    const sparklePower = 1 - waterFrost * 0.35;
    for (let i = 0; i < activeSparkles; i++) {
      const sp = state.lsSparkles[i];
      const glint = Math.pow(0.5 + 0.5 * Math.sin(tSec * sp.speed + sp.phase), 3) * sparklePower;
      if (glint > 0.16) {
        plotLakePixel(frameRgb, cols, rows, sp.cx, sp.cy, 255, 252, 232, glint * 0.9);
      }
    }

    // 1b. Floating autumn leaves on the lake surface
    const floatVis = smoothstep(1.88, 2.40, seasonPhase) * (1 - smoothstep(2.74, 2.96, seasonPhase));
    if (floatVis > 0.02) {
      for (let i = 0; i < state.lsFloatLeaves.length; i++) {
        const fl = state.lsFloatLeaves[i];
        if (fl.appearAt > floatVis) continue;
        const flx = ((fl.lx + fl.driftSpeed * tSec + 0.65) % 1.30) - 0.65;
        const fcx = Math.round(flx * scaleX + cols * 0.5 - 0.5);
        const fcy = Math.round(lsVToRow(fl.v + Math.sin(tSec * 1.4 + fl.bobPhase) * 0.004, rows));
        if (fcx >= 0 && fcx < cols && fcy >= 0 && fcy < rows) {
          const idx = fcy * cols + fcx;
          if (waterMask[idx] && region[idx] === LS_WATER) {
            const lr = fl.tintIdx === 0 ? 236 : fl.tintIdx === 1 ? 246 : 196;
            const lg = fl.tintIdx === 0 ? 116 : fl.tintIdx === 1 ? 182 : 64;
            const lb = fl.tintIdx === 0 ? 40 : fl.tintIdx === 1 ? 58 : 38;
            const fAlpha = clamp01((floatVis - fl.appearAt) * 3.0) * 0.92;
            plotLakePixel(frameRgb, cols, rows, fcx, fcy, lr, lg, lb, fAlpha);
            if (fcx + 1 < cols && waterMask[idx + 1] && region[idx + 1] === LS_WATER) {
              plotLakePixel(frameRgb, cols, rows, fcx + 1, fcy, lr * 0.85, lg * 0.85, lb * 0.85, fAlpha * 0.7);
            }
          }
        }
      }
    }

    // 1c. Early-winter snowflake & Spring thaw ripples on unfrozen water
    const dropRippleVis = smoothstep(2.15, 2.55, seasonPhase) * (1 - smoothstep(2.84, 3.00, seasonPhase));
    const thawRippleVis = smoothstep(3.10, 3.28, seasonPhase) * (1 - smoothstep(3.50, 3.68, seasonPhase));
    const subtleRipple = Math.max(dropRippleVis, thawRippleVis * 0.85);
    if (subtleRipple > 0.02) {
      for (let k = 0; k < 6; k++) {
        const period = 2.6 + (k % 3) * 0.7;
        const phaseU = ((tSec * 0.75 + hash2(k, 811) * period) % period) / period;
        const ripLx = lerp(-0.52, 0.42, hash2(k, 823));
        const ripV = lerp(0.535, 0.725, hash2(k, 829));
        drawWaterRipple(frameRgb, cols, rows, scaleX, waterMask, ripLx, ripV, phaseU, 0.042, 0.42 * subtleRipple);
      }
    }

    // 1d. Realistic Stateful Wildlife: Resident Swallows/Soaring Birds, North->South Autumn V-Flock (Right->Left) & Winter Departure
    const hiResWildlife = rows >= 115;
    const dtSim = Math.min(0.12, Math.max(0.0, dt));
    if (state.lsWildlifePhase === null) {
      syncWildlifeToPhase(seasonPhase);
    } else {
      const pDiff = Math.abs(seasonPhase - state.lsWildlifePhase);
      const circDiff = pDiff > 2 ? 4 - pDiff : pDiff;
      if (circDiff > 0.35) {
        syncWildlifeToPhase(seasonPhase);
      }
    }
    state.lsWildlifePhase = seasonPhase;

    const OFF_EDGE = 0.88;
    const warmResidentWindow = seasonPhase < 1.32 || seasonPhase >= 3.68;
    const springPairWindow = seasonPhase < 0.68 || seasonPhase >= 3.64;
    const lakeFrozen = iceAmt >= 0.22 || snowCover >= 0.55;

    let activeBirdsDrawn = 0;
    let residentDrawn = 0;
    let flockDrawn = 0;
    const isSpringDom = springW >= summerW;
    const residentTarget = isSpringDom ? state.lsSkyBirds.length : 5;

    for (let b = 0; b < state.lsSkyBirds.length; b++) {
      const bd = state.lsSkyBirds[b];
      const wantThisBird = warmResidentWindow && b < residentTarget;
      const offScreen = Math.abs(bd.lx) >= OFF_EDGE;

      if (!wantThisBird) {
        if (!offScreen) {
          if (bd.dir === 0) bd.dir = bd.lx >= 0 ? 1 : -1;
          bd.lx += bd.dir * Math.max(bd.speed * 2.8, 0.32) * dtSim;
        }
      } else if (offScreen) {
        if (bd.restTimer > 0) {
          bd.restTimer = Math.max(0, bd.restTimer - dtSim);
        } else {
          bd.dir = b % 2 === 0 ? 1 : -1;
          bd.lx = -bd.dir * (OFF_EDGE - 0.01);
          bd.v = bd.baseV;
        }
      } else {
        const speedMul = isSpringDom ? 1.08 : 0.72;
        bd.lx += bd.dir * bd.speed * speedMul * dtSim;
        bd.v = bd.baseV + Math.sin(tSec * bd.freq * speedMul + bd.phase) * bd.amp;
        if (Math.abs(bd.lx) >= OFF_EDGE) {
          bd.restTimer = 2.0 + hash2(b + Math.floor(tSec), 911) * 4.0;
        }
      }

      if (Math.abs(bd.lx) < OFF_EDGE) {
        const speedMul = isSpringDom ? 1.08 : 0.72;
        const flapMul = isSpringDom ? 1.05 : 0.58;
        const bcx = Math.round(bd.lx * scaleX + cols * 0.5 - 0.5);
        const bcy = Math.round(lsVToRow(bd.v, rows));
        const rawFlap = Math.sin(tSec * bd.flapSpeed * flapMul + bd.phase);
        const flap = isSpringDom ? rawFlap : Math.abs(rawFlap) < 0.55 ? 0 : rawFlap;
        const bodyCol = isSpringDom ? [42, 54, 78] : [52, 62, 74];
        const bellyCol = isSpringDom ? [208, 220, 236] : [132, 146, 158];
        const bAlpha = 0.88;
        const dCnt = drawSkyBird(
          frameRgb, cols, rows, region, leafMask, vineMask, leafage,
          bcx, bcy, flap, hiResWildlife && bd.big,
          bodyCol, bellyCol, bAlpha
        );
        residentDrawn += dCnt;
        activeBirdsDrawn += dCnt;
      }
    }

    // Autumn North->South migrating < V-formation flying RIGHT -> LEFT
    // Synchronized so it enters at early Autumn (1.58) and finishes exiting left edge right as Winter arrives (2.58)
    const flock = state.lsMigrateFlock;
    const pinnedAutumn = state.season === 'autumn' && Math.abs(seasonPhase - 2.0) < 0.05;
    if (pinnedAutumn) {
      if (!flock.active) {
        if (flock.restTimer > 0) {
          flock.restTimer = Math.max(0, flock.restTimer - dtSim);
        } else {
          flock.leadLx = 0.88;
          flock.active = true;
        }
      }
      if (flock.active) {
        flock.leadLx -= flock.speed * dtSim;
        if (flock.leadLx <= -1.02) {
          flock.active = false;
          flock.restTimer = 2.6;
        }
      }
    } else if (seasonPhase >= 1.58 && seasonPhase <= 2.58) {
      const targetLeadLx = lerp(0.86, -0.98, clamp01((seasonPhase - 1.58) / (2.58 - 1.58)));
      if (!flock.active && seasonPhase < 2.45) {
        flock.leadLx = Math.max(0.86, targetLeadLx);
        flock.active = true;
      }
      if (flock.active) {
        if (state.season === 'auto') {
          flock.leadLx = targetLeadLx;
        } else {
          flock.leadLx = Math.min(flock.leadLx - 0.22 * dtSim, targetLeadLx);
        }
        if (flock.leadLx <= -0.98) {
          flock.active = false;
          flock.restTimer = 3.0;
        }
      }
    } else if (flock.active) {
      // Never cut off mid-sky: keep gliding off the left edge until completely clear
      flock.leadLx -= 0.20 * dtSim;
      if (flock.leadLx <= -0.98) {
        flock.active = false;
        flock.restTimer = 3.0;
      }
    }

    if (flock.active) {
      const leadV = flock.baseV + Math.sin(tSec * 0.7) * 0.010;
      const vOffsets = [
        [0, 0, true],
        [0.044, -0.013, false],
        [0.088, -0.025, false],
        [0.132, -0.036, false],
        [0.046, 0.012, false],
        [0.090, 0.024, false],
        [0.134, 0.035, false],
      ];
      for (let b = 0; b < vOffsets.length; b++) {
        const blx = flock.leadLx + vOffsets[b][0];
        const bv = leadV + vOffsets[b][1] + Math.sin(tSec * 1.8 + b * 0.9) * 0.004;
        const bcx = Math.round(blx * scaleX + cols * 0.5 - 0.5);
        const bcy = Math.round(lsVToRow(bv, rows));
        const flap = Math.sin(tSec * 6.8 - b * 0.75);
        const dCnt = drawSkyBird(
          frameRgb, cols, rows, region, leafMask, vineMask, leafage,
          bcx, bcy, flap, hiResWildlife && vOffsets[b][2],
          [54, 42, 46], [108, 86, 78], 0.90
        );
        flockDrawn += dCnt;
        activeBirdsDrawn += dCnt;
      }
    }

    let birdBehavior = 'migrated_away';
    if (flockDrawn > 0) {
      birdBehavior = 'migrate_v_rtl';
    } else if (residentDrawn > 0) {
      birdBehavior = isSpringDom ? 'spring_swoop' : 'summer_soar';
    }

    // 2. Detailed Weather-Reactive Fish: dive deep to lakebed or swim offscreen when Winter approaches
    const fishShouldHide = seasonPhase >= 2.26 && seasonPhase < 3.64;
    const fishActivity = fishShouldHide || lakeFrozen
      ? 0.0
      : clamp01(summerW * 1.0 + springW * 0.82 + autumnW * 0.52);
    const swimSpeedMul = fishShouldHide ? 0.55 : lerp(0.68, 1.22, fishActivity);
    const swimAlpha = fishShouldHide ? 0.28 : lerp(0.34, 0.48, fishActivity);
    let fishVisibleCount = 0;

    for (let f = 0; f < state.lsSwimmers.length; f++) {
      const sw = state.lsSwimmers[f];
      let diveTilt = 0;
      if (fishShouldHide) {
        if (sw.winterExit === 'dive') {
          if (sw.v < 0.765) {
            sw.v = Math.min(0.765, sw.v + 0.034 * dtSim);
            sw.lx += sw.dir * sw.speed * 0.45 * dtSim;
            diveTilt = 1;
          }
        } else {
          if (Math.abs(sw.lx) < OFF_EDGE) {
            sw.dir = sw.lx > 0.20 ? 1 : -1;
            sw.lx += sw.dir * 0.18 * dtSim;
          }
        }
      } else {
        if (sw.winterExit === 'dive' && sw.v > sw.baseV) {
          sw.v = Math.max(sw.baseV, sw.v - 0.036 * dtSim);
        }
        if (Math.abs(sw.lx) >= OFF_EDGE) {
          if (sw.restTimer > 0) {
            sw.restTimer = Math.max(0, sw.restTimer - dtSim);
          } else {
            sw.dir = sw.lx < 0 ? 1 : -1;
            sw.lx = -sw.dir * (OFF_EDGE - 0.01);
          }
        } else {
          sw.lx += sw.dir * sw.speed * swimSpeedMul * dtSim;
          if (sw.v <= sw.baseV + 0.015) {
            sw.v = sw.baseV + Math.sin(tSec * 1.1 + sw.phase) * 0.010;
          }
          if (Math.abs(sw.lx) >= OFF_EDGE) {
            sw.restTimer = 1.6 + hash2(f + Math.floor(tSec), 751) * 2.2;
          }
        }
      }

      const depthFade = 1.0 - smoothstep(0.718, 0.756, sw.v);
      if (Math.abs(sw.lx) < 0.82 && depthFade > 0.04) {
        const fcx = Math.round(sw.lx * scaleX + cols * 0.5 - 0.5);
        const fcy = Math.round(lsVToRow(sw.v, rows));
        const wag = Math.round(Math.sin(tSec * 6.2 + sw.phase) * 0.7);
        drawSubmergedFish(frameRgb, cols, rows, region, waterMask, fcx, fcy, sw.dir, wag, sw.isKoi, swimAlpha * depthFade, diveTilt);
        fishVisibleCount++;
      }
    }

    let fishLeaping = false;
    if (!lakeFrozen && !fishShouldHide && (seasonPhase < 2.24 || seasonPhase >= 3.70)) {
      const cycleSec = summerW > 0.45 ? 4.2 : autumnW > 0.45 ? 7.4 : 5.2;
      const leapDur = LS_T_LEAP * (summerW > 0.45 ? 1.08 : 1.0);
      const cycleIdx = Math.floor(tSec / cycleSec);
      const age = tSec % cycleSec;
      const way = cycleIdx % 2 === 0 ? 1 : -1;
      const x0 = way > 0 ? -0.17 : -0.02;
      const y0 = 0.635;
      const x1 = x0 + way * (summerW > 0.45 ? 0.125 : 0.105);
      const leapPeak = summerW > 0.45 ? 0.095 : autumnW > 0.45 ? 0.068 : 0.084;

      drawWaterRipple(frameRgb, cols, rows, scaleX, waterMask, x0, y0, age / 1.35);
      drawWaterRipple(frameRgb, cols, rows, scaleX, waterMask, x1, y0, (age - leapDur) / 1.35);
      drawSplashDrops(frameRgb, cols, rows, scaleX, x0, y0, age, cycleIdx * 31);
      drawSplashDrops(frameRgb, cols, rows, scaleX, x1, y0, age - leapDur, cycleIdx * 31 + 17);

      if (age >= 0 && age <= leapDur) {
        fishLeaping = true;
        const p = age / leapDur;
        const fishLx = lerp(x0, x1, p);
        const fishV = y0 - leapPeak * 4 * p * (1 - p);
        const fcx = Math.round(fishLx * scaleX + cols * 0.5 - 0.5);
        const fcy = Math.round(lsVToRow(fishV, rows));
        const isKoi = cycleIdx % 2 === 0;
        drawDetailedLeapingFish(frameRgb, cols, rows, region, fcx, fcy, way, p, isKoi, hiResWildlife);
      }
    }

    // 2b. Graceful Swimming Swans: full edge-to-edge crossings, zero mid-lake fades, migrate offscreen before Winter
    const swanWantActive = seasonPhase < 2.22 || seasonPhase >= 3.66;
    const warmTint = clamp01(autumnW * 0.85);
    let swanCount = 0;
    let swanMainInfo = null;

    const mainSwan = state.lsSwans[0];
    if (!swanWantActive || lakeFrozen) {
      if (Math.abs(mainSwan.lx) < OFF_EDGE) {
        if (mainSwan.dir === 0) {
          mainSwan.dir = mainSwan.lx > 0.25 ? 1 : -1;
        }
        mainSwan.lx += mainSwan.dir * 0.18 * dtSim;
      }
    } else if (Math.abs(mainSwan.lx) >= OFF_EDGE) {
      if (mainSwan.restTimer > 0) {
        mainSwan.restTimer = Math.max(0, mainSwan.restTimer - dtSim);
      } else {
        mainSwan.dir = mainSwan.lx < 0 ? 1 : -1;
        mainSwan.lx = -mainSwan.dir * (OFF_EDGE - 0.01);
      }
    } else {
      mainSwan.lx += mainSwan.dir * mainSwan.speed * dtSim;
      mainSwan.v = mainSwan.baseV + Math.sin(tSec * 0.45) * 0.008;
      if (Math.abs(mainSwan.lx) >= OFF_EDGE) {
        mainSwan.restTimer = 4.5;
      }
    }

    if (Math.abs(mainSwan.lx) < OFF_EDGE) {
      swanMainInfo = drawSwimmingSwan(
        frameRgb, cols, rows, scaleX, region, waterMask,
        mainSwan.lx, mainSwan.v, mainSwan.dir, tSec, hiResWildlife, warmTint, false, 1.0
      );
      if (swanMainInfo && swanMainInfo.plotted > 0) swanCount++;
    }

    const mateSwan = state.lsSwans[1];
    const mateWantActive = swanWantActive && springPairWindow && !lakeFrozen;
    if (!mateWantActive) {
      if (Math.abs(mateSwan.lx) < OFF_EDGE) {
        mateSwan.lx += mateSwan.dir * (swanWantActive ? 0.055 : 0.18) * dtSim;
      }
    } else if (Math.abs(mateSwan.lx) >= OFF_EDGE) {
      if (
        Math.abs(mainSwan.lx) < OFF_EDGE &&
        mainSwan.lx * mainSwan.dir >= -(OFF_EDGE - 0.16)
      ) {
        mateSwan.dir = mainSwan.dir;
        mateSwan.lx = -mateSwan.dir * (OFF_EDGE - 0.01);
        mateSwan.v = mateSwan.baseV + 0.020;
      }
    } else {
      mateSwan.lx += mateSwan.dir * mateSwan.speed * dtSim;
      mateSwan.v = mateSwan.baseV + 0.020 + Math.cos(tSec * 0.55) * 0.004;
    }

    if (Math.abs(mateSwan.lx) < OFF_EDGE) {
      const mateInfo = drawSwimmingSwan(
        frameRgb, cols, rows, scaleX, region, waterMask,
        mateSwan.lx, mateSwan.v, mateSwan.dir, tSec, hiResWildlife, warmTint, true, 1.0
      );
      if (mateInfo && mateInfo.plotted > 0) swanCount++;
    }

    state.lsWildlife = {
      fishMode: (fishVisibleCount === 0 && !fishLeaping)
        ? 'winter_dormant'
        : summerW > 0.45
          ? 'lively_summer'
          : autumnW > 0.45
            ? 'calm_autumn'
            : 'playful_spring',
      fishLeaping: fishLeaping,
      fishVisibleCount: fishVisibleCount,
      swanCount: swanCount,
      swanInfo: swanMainInfo,
      birdBehavior: birdBehavior,
      birdPixels: activeBirdsDrawn,
      residentBirdPixels: residentDrawn,
      flockBirdPixels: flockDrawn,
      flockLeadLx: state.lsMigrateFlock ? state.lsMigrateFlock.leadLx : null,
    };

    // 3. Pendulum Rope Swing attached seamlessly to heroBoughY(lx)
    const swingDeg = 2.8 * Math.sin(tSec * 1.1) + 0.9 * Math.sin(tSec * 0.45);
    const swingRad = (swingDeg * Math.PI) / 180;
    const ropeLxL = 0.005;
    const ropeLxR = 0.155;
    const anchorVL = heroBoughY(ropeLxL) + 0.006;
    const anchorVR = heroBoughY(ropeLxR) + 0.006;
    const baseSeatV = 0.715;
    const lenL = baseSeatV - anchorVL;
    const lenR = baseSeatV - anchorVR;
    const swingDx = Math.sin(swingRad) * ((lenL + lenR) * 0.5);
    const swingDy = (1 - Math.cos(swingRad)) * ((lenL + lenR) * 0.5);
    const seatV = baseSeatV - swingDy;

    // Clean soft swaying shadow on snow/grass beneath the swing
    const shCenterLx = 0.08 + swingDx * 0.85;
    const shCenterV = 0.818;
    const shMinCx = Math.max(0, Math.floor((shCenterLx - 0.09) * scaleX + cols * 0.5));
    const shMaxCx = Math.min(cols - 1, Math.ceil((shCenterLx + 0.09) * scaleX + cols * 0.5));
    const shMinCy = Math.max(0, Math.floor(lsVToRow(shCenterV - 0.022, rows)));
    const shMaxCy = Math.min(rows - 1, Math.ceil(lsVToRow(shCenterV + 0.022, rows)));
    for (let cy = shMinCy; cy <= shMaxCy; cy++) {
      const v = lsRowToV(cy, rows);
      for (let cx = shMinCx; cx <= shMaxCx; cx++) {
        const idx = cy * cols + cx;
        if (region[idx] !== LS_GRASS) continue;
        const lx = (cx + 0.5 - cols * 0.5) / scaleX;
        const sd = Math.hypot((lx - shCenterLx) / 0.084, (v - shCenterV) / 0.015);
        if (sd < 1.0) {
          const core = smoothstep(1.0, 0.22, sd);
          const k = core * lerp(0.76, 0.46, snowCover);
          const p = idx * 3;
          frameRgb[p] = lerp(frameRgb[p], lerp(12, 138, snowCover), k);
          frameRgb[p + 1] = lerp(frameRgb[p + 1], lerp(34, 166, snowCover), k);
          frameRgb[p + 2] = lerp(frameRgb[p + 2], lerp(16, 202, snowCover), k);
        }
      }
    }

    // Two taut warm-hemp ropes anchored solidly to arching branch, splitting into curved bridle loops above seat
    const axL = Math.round(ropeLxL * scaleX + cols * 0.5 - 0.5);
    const axR = Math.round(ropeLxR * scaleX + cols * 0.5 - 0.5);
    const ayTopL = Math.round(lsVToRow(anchorVL, rows));
    const ayTopR = Math.round(lsVToRow(anchorVR, rows));
    const bxL = Math.round((ropeLxL + swingDx) * scaleX + cols * 0.5 - 0.5);
    const bxR = Math.round((ropeLxR + swingDx) * scaleX + cols * 0.5 - 0.5);
    const bySeat = Math.round(lsVToRow(seatV, rows));
    const seatTopCy = Math.max(0, bySeat - 1);
    const seatBotCy = Math.min(rows - 1, bySeat + 1);
    const bridleH = hiResWildlife ? 4 : 3;
    const splitCy = Math.max(ayTopL + 2, seatTopCy - bridleH);
    const tSplitL = clamp01((splitCy - ayTopL) / Math.max(1, bySeat - ayTopL));
    const tSplitR = clamp01((splitCy - ayTopR) / Math.max(1, bySeat - ayTopR));
    const jxL = Math.round(lerp(axL, bxL, tSplitL));
    const jxR = Math.round(lerp(axR, bxR, tSplitR));

    drawPixelLine(frameRgb, cols, rows, axL, ayTopL, jxL, splitCy, 206, 182, 134, 0.94);
    drawPixelLine(frameRgb, cols, rows, axR, ayTopR, jxR, splitCy, 194, 170, 124, 0.94);

    // Curved wishbone / inverted-U bridle loops connecting each rope junction cleanly into the front & back of the seat
    if (jxL !== bxL) {
      drawPixelLine(frameRgb, cols, rows, jxL, splitCy, bxL, splitCy, 210, 186, 138, 0.92);
    }
    if (jxR !== bxR) {
      drawPixelLine(frameRgb, cols, rows, jxR, splitCy, bxR, splitCy, 200, 176, 130, 0.92);
    }
    plotLakePixel(frameRgb, cols, rows, bxL, splitCy, 214, 190, 144, 0.96);
    plotLakePixel(frameRgb, cols, rows, bxL - 1, splitCy, 204, 180, 134, 0.62);
    plotLakePixel(frameRgb, cols, rows, bxR, splitCy, 204, 180, 134, 0.96);
    plotLakePixel(frameRgb, cols, rows, bxR - 1, splitCy, 196, 174, 128, 0.72);
    for (let cy = splitCy + 1; cy < seatTopCy; cy++) {
      const topShoulder = cy === splitCy + 1;
      plotLakePixel(frameRgb, cols, rows, bxL - 1, cy, 222, 200, 148, 0.96);
      plotLakePixel(frameRgb, cols, rows, bxL + 1, cy, 166, 142, 102, topShoulder ? 0.80 : 0.90);
      plotLakePixel(frameRgb, cols, rows, bxR - 1, cy, 216, 194, 142, 0.96);
      plotLakePixel(frameRgb, cols, rows, bxR + 1, cy, 158, 134, 96, topShoulder ? 0.80 : 0.90);
    }

    // 3-tier shaded wooden swing seat plank (progressively snow-capped via frostAmt) + twin bridle knots
    const seatMinCx = Math.max(0, Math.floor((-0.012 + swingDx) * scaleX + cols * 0.5));
    const seatMaxCx = Math.min(cols - 1, Math.ceil((0.172 + swingDx) * scaleX + cols * 0.5));
    const topR = lerp(214, 236, frostAmt);
    const topG = lerp(172, 242, frostAmt);
    const topB = lerp(114, 252, frostAmt);
    for (let cy = seatTopCy; cy <= seatBotCy; cy++) {
      const isTop = cy === seatTopCy;
      const isMid = cy === bySeat;
      const pR = isTop ? topR : isMid ? 138 : 84;
      const pG = isTop ? topG : isMid ? 92 : 52;
      const pB = isTop ? topB : isMid ? 54 : 30;
      for (let cx = seatMinCx; cx <= seatMaxCx; cx++) {
        plotLakePixel(frameRgb, cols, rows, cx, cy, pR, pG, pB, 0.98);
      }
    }
    plotLakePixel(frameRgb, cols, rows, bxL - 1, seatTopCy, 224, 202, 154, 0.98);
    plotLakePixel(frameRgb, cols, rows, bxL + 1, seatTopCy, 176, 152, 112, 0.96);
    plotLakePixel(frameRgb, cols, rows, bxR - 1, seatTopCy, 218, 196, 148, 0.98);
    plotLakePixel(frameRgb, cols, rows, bxR + 1, seatTopCy, 168, 144, 106, 0.96);
    state.lsSwingInfo = { bxL: bxL, bxR: bxR, seatTopCy: seatTopCy, splitCy: splitCy };

    // 4. Partitioned 4-Season Atmospheric Particles + Canopy-Spawned Spring Petals
    const fallBurst = smoothstep(1.68, 2.28, seasonPhase) * (1 - smoothstep(2.58, 2.86, seasonPhase));
    const autumnLeafCount = Math.round(fallBurst * 160);
    const summerMoteCount = autumnLeafCount === 0 && blossomAmt < 0.2 ? Math.round(summerW * 10) : 0;
    const p1Count = Math.min(160, Math.max(autumnLeafCount, summerMoteCount));

    if (p1Count > 0) {
      const p1Wind = autumnLeafCount > 0 ? 0.038 : 0.015;
      const p1Sway = autumnLeafCount > 0 ? 0.036 : 0.022;

      for (let i = 0; i < p1Count; i++) {
        const fl = state.lsLeaves[i];
        fl.v = (fl.v + fl.speed * dt + 1.0) % 1.0;
        const pu = (fl.u + p1Wind * tSec + p1Sway * Math.sin(tSec * fl.driftFreq + fl.driftPhase)) % 1;
        const cx = Math.floor((pu < 0 ? pu + 1 : pu) * cols);
        const cy = Math.floor(fl.v * rows);
        if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
          let pr = 182;
          let pg = 228;
          let pb = 92;
          if (autumnLeafCount > 0) {
            pr = fl.tintIdx === 0 ? 252 : fl.tintIdx === 1 ? 232 : 196;
            pg = fl.tintIdx === 0 ? 204 : fl.tintIdx === 1 ? 108 : 46;
            pb = fl.tintIdx === 0 ? 72 : fl.tintIdx === 1 ? 42 : 44;
          } else if (fl.tintIdx !== 0) {
            pr = 224;
            pg = 216;
            pb = 112;
          }
          plotLakePixel(frameRgb, cols, rows, cx, cy, pr, pg, pb, clamp01(0.78 * fl.depth));
        }
      }
    }

    // Spring petals falling directly from canopy flower clusters
    const spawns = state.lsBlossomSpawns;
    const springPetalCount = spawns.length > 0 ? Math.round(petalRate * state.lsPetals.length) : 0;
    for (let i = 0; i < springPetalCount; i++) {
      const pt = state.lsPetals[i];
      pt.age += pt.speed * dt;
      if (pt.age >= 1.0) {
        pt.age = pt.age % 1.0;
        pt.spawnIdx = (pt.spawnIdx + 7) % spawns.length;
      }
      const sp = spawns[pt.spawnIdx % spawns.length];
      const curV = lerp(sp.v, pt.landV, pt.age);
      const swayStart = smoothstep(0.0, 0.22, pt.age);
      const curLx =
        sp.lx +
        pt.age * pt.windDrift +
        Math.sin(tSec * pt.driftFreq + pt.driftPhase) * 0.028 * swayStart;
      const cx = Math.round(curLx * scaleX + cols * 0.5 - 0.5);
      const cy = Math.round(lsVToRow(curV, rows));
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        const lifeAlpha =
          smoothstep(0.0, 0.06, pt.age) * (1 - smoothstep(0.90, 1.0, pt.age));
        const pAlpha = lifeAlpha * clamp01(0.86 * pt.depth);
        if (pAlpha > 0.02) {
          let pr = 255;
          let pg = 214;
          let pb = 232;
          if (pt.tintIdx === 1) {
            pr = 252;
            pg = 172;
            pb = 204;
          } else if (pt.tintIdx === 2) {
            pr = 255;
            pg = 236;
            pb = 244;
          } else if (pt.tintIdx === 3) {
            pr = 255;
            pg = 226;
            pb = 238;
          }
          plotLakePixel(frameRgb, cols, rows, cx, cy, pr, pg, pb, pAlpha);
        }
      }
    }

    // Dedicated Snowflakes partition (indices 160..279)
    const snowFlakeAmt = smoothstep(2.50, 2.84, seasonPhase) * (1 - smoothstep(3.06, 3.42, seasonPhase));
    const flakeCount = Math.round(snowFlakeAmt * 116);
    for (let j = 0; j < flakeCount; j++) {
      const fl = state.lsLeaves[160 + j];
      fl.v = (fl.v + fl.speed * 0.72 * dt + 1.0) % 1.0;
      const pu = (fl.u + 0.013 * tSec + 0.015 * Math.sin(tSec * fl.driftFreq + fl.driftPhase)) % 1;
      const cx = Math.floor((pu < 0 ? pu + 1 : pu) * cols);
      const cy = Math.floor(fl.v * rows);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        plotLakePixel(frameRgb, cols, rows, cx, cy, 244, 249, 255, clamp01(0.82 * fl.depth));
      }
    }

    // 5. Populate ASCII glyph ramps if style === 'ascii'
    if (state.style === 'ascii') {
      for (let idx = 0; idx < size; idx++) {
        const p = idx * 3;
        const lum = (0.299 * frameRgb[p] + 0.587 * frameRgb[p + 1] + 0.114 * frameRgb[p + 2]) / 255;
        const reg = region[idx];
        let ramp = RAMP_ROCK;
        if (reg === LS_SKY || reg === LS_FAR_FOREST) ramp = RAMP_SKY;
        else if (reg === LS_WATER) ramp = RAMP_WATER;
        else if (
          leafMask[idx] > 0 ||
          vineMask[idx] > 0 ||
          blossomMask[idx] > 0 ||
          (meadowFlowerAmt > 0.05 && groundFlowerMask && groundFlowerMask[idx] > 1)
        ) ramp = RAMP_FOLIAGE;
        frameGlyph[idx] = pickRampGlyph(ramp, lum, 0);
      }
    }

    // 6. HUD telemetry readout (plain ASCII, modeled after lakeside.py)
    if (state.statusEl && nowMs - state.lastHudMs > 250) {
      state.lastHudMs = nowMs;
      let seasonTag = SEASON_NAMES[idxA];
      if (frac > 0.06 && frac < 0.94) {
        seasonTag = `${SEASON_NAMES[idxA]} -> ${SEASON_NAMES[idxB]}`;
      } else if (frac >= 0.94) {
        seasonTag = SEASON_NAMES[idxB];
      }
      let midTag = `sparkles ${activeSparkles}`;
      if (autumnLeafCount > 0 && flakeCount > 0) {
        midTag = `sparkles ${activeSparkles} | leaves ${autumnLeafCount} | flakes ${flakeCount}`;
      } else if (flakeCount > 0) {
        midTag = `sparkles ${activeSparkles} | flakes ${flakeCount}`;
      } else if (springPetalCount > 0) {
        midTag = `sparkles ${activeSparkles} | petals ${springPetalCount}`;
      } else if (autumnLeafCount > 0 || summerMoteCount > 0) {
        midTag = `sparkles ${activeSparkles} | leaves ${autumnLeafCount || summerMoteCount}`;
      }
      const sign = swingDeg >= 0 ? '+' : '-';
      state.statusEl.textContent =
        `${seasonTag} | ${midTag} | swing ${sign}${Math.abs(swingDeg).toFixed(1)} deg`;
    }
  }

  function blitToCanvas() {
    const out = state.imageData.data;
    const cols = state.cols;
    const rows = state.rows;
    const frameRgb = state.frameRgb;

    if (state.style === 'dots') {
      const imgW = cols * DOT_CELL;
      for (let cy = 0; cy < rows; cy++) {
        const basePy = cy * DOT_CELL;
        for (let cx = 0; cx < cols; cx++) {
          const idx = cy * cols + cx;
          const rgbIdx = idx * 3;
          const r = frameRgb[rgbIdx] < 0 ? 0 : frameRgb[rgbIdx] > 255 ? 255 : frameRgb[rgbIdx];
          const g = frameRgb[rgbIdx + 1] < 0 ? 0 : frameRgb[rgbIdx + 1] > 255 ? 255 : frameRgb[rgbIdx + 1];
          const b = frameRgb[rgbIdx + 2] < 0 ? 0 : frameRgb[rgbIdx + 2] > 255 ? 255 : frameRgb[rgbIdx + 2];

          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const bloom = lum > 0.65 ? Math.min(0.24, (lum - 0.65) * 0.68) : 0;
          const basePx = cx * DOT_CELL;

          for (let dy = 0; dy < DOT_CELL; dy++) {
            const rowStart = ((basePy + dy) * imgW + basePx) * 4;
            const kRow = dy * DOT_CELL;
            for (let dx = 0; dx < DOT_CELL; dx++) {
              const kv = DOT_KERNEL[kRow + dx];
              const k = bloom > 0 ? kv + bloom * (1.0 - kv * 0.55) : kv;
              const pOff = rowStart + dx * 4;
              out[pOff] = r * k;
              out[pOff + 1] = g * k;
              out[pOff + 2] = b * k;
              out[pOff + 3] = 255;
            }
          }
        }
      }
      state.ctx.putImageData(state.imageData, 0, 0);
      return;
    }

    if (state.style === 'pixel') {
      const total = cols * rows;
      for (let idx = 0; idx < total; idx++) {
        const rgbIdx = idx * 3;
        const pOff = idx * 4;
        const r = frameRgb[rgbIdx];
        const g = frameRgb[rgbIdx + 1];
        const b = frameRgb[rgbIdx + 2];
        out[pOff] = r < 0 ? 0 : r > 255 ? 255 : r;
        out[pOff + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        out[pOff + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
        out[pOff + 3] = 255;
      }
      state.ctx.putImageData(state.imageData, 0, 0);
      return;
    }

    const imgW = cols * CELL_W;
    const atlas = state.atlas;
    const frameGlyph = state.frameGlyph;

    for (let cy = 0; cy < rows; cy++) {
      const basePy = cy * CELL_H;
      for (let cx = 0; cx < cols; cx++) {
        const idx = cy * cols + cx;
        const rgbIdx = idx * 3;
        const r = frameRgb[rgbIdx] < 0 ? 0 : frameRgb[rgbIdx] > 255 ? 255 : frameRgb[rgbIdx];
        const g = frameRgb[rgbIdx + 1] < 0 ? 0 : frameRgb[rgbIdx + 1] > 255 ? 255 : frameRgb[rgbIdx + 1];
        const b = frameRgb[rgbIdx + 2] < 0 ? 0 : frameRgb[rgbIdx + 2] > 255 ? 255 : frameRgb[rgbIdx + 2];

        const bgR = r * 0.42;
        const bgG = g * 0.42;
        const bgB = b * 0.42;
        const fgR = r * 1.14 > 255 ? 255 : r * 1.14;
        const fgG = g * 1.14 > 255 ? 255 : g * 1.14;
        const fgB = b * 1.14 > 255 ? 255 : b * 1.14;

        const mask = atlas[frameGlyph[idx]] || atlas[0];
        const basePx = cx * CELL_W;

        for (let ly = 0; ly < CELL_H; ly++) {
          const rowStart = ((basePy + ly) * imgW + basePx) * 4;
          const mRow = ly * CELL_W;
          for (let lx = 0; lx < CELL_W; lx++) {
            const alpha = mask[mRow + lx] / 255;
            const pOff = rowStart + lx * 4;
            out[pOff] = bgR + (fgR - bgR) * alpha;
            out[pOff + 1] = bgG + (fgG - bgG) * alpha;
            out[pOff + 2] = bgB + (fgB - bgB) * alpha;
            out[pOff + 3] = 255;
          }
        }
      }
    }

    state.ctx.putImageData(state.imageData, 0, 0);
  }

  function renderFrame(nowMs) {
    if (!state.enabled) return;
    state.rafId = window.requestAnimationFrame(renderFrame);

    if (document.hidden || !state.ctx || !state.imageData) return;
    const minInterval =
      state.style === 'ascii'
        ? FRAME_INTERVAL_ASCII_MS
        : state.style === 'pixel'
          ? FRAME_INTERVAL_PIXEL_MS
          : FRAME_INTERVAL_DOTS_MS;
    if (nowMs - state.lastFrameMs < minInterval) return;

    const dt = state.lastFrameMs ? Math.min(0.12, (nowMs - state.lastFrameMs) / 1000) : 0.035;
    state.lastFrameMs = nowMs;
    const tSec = (nowMs - state.startMs) / 1000;

    if (state.scene === 'cozy') {
      renderCozyFrame(tSec, dt, nowMs);
    } else {
      renderLakesideFrame(tSec, dt, nowMs);
    }

    blitToCanvas();
  }

  function startLoop() {
    if (state.rafId) return;
    if (!state.startMs) state.startMs = performance.now();
    state.lastFrameMs = 0;
    state.rafId = window.requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
  }

  function syncHudMetrics() {
    const rootStyle = document.documentElement && document.documentElement.style;
    if (!rootStyle) return;
    if (!state.enabled || !state.hudEl) {
      rootStyle.setProperty('--ascii-hud-height', '0px');
      return;
    }
    const rect = state.hudEl.getBoundingClientRect();
    const h = Math.ceil((rect && rect.height) || 0);
    rootStyle.setProperty('--ascii-hud-height', `${h}px`);
  }

  function syncUi() {
    document.documentElement.setAttribute('data-ascii-bg', state.enabled ? 'on' : 'off');
    document.documentElement.setAttribute('data-ascii-scene', state.scene);
    document.documentElement.setAttribute('data-ascii-style', state.style);
    document.documentElement.setAttribute(
      'data-ascii-preview',
      state.enabled && state.preview ? 'on' : 'off'
    );
    document.documentElement.setAttribute(
      'data-ascii-hud-open',
      state.enabled && state.hudOpen ? 'on' : 'off'
    );

    if (state.navBtn) {
      state.navBtn.setAttribute('aria-pressed', state.enabled ? 'true' : 'false');
      state.navBtn.setAttribute('aria-checked', state.enabled ? 'true' : 'false');
      const hasSwitch =
        typeof state.navBtn.querySelector === 'function' &&
        state.navBtn.querySelector('.nav-switch');
      if (hasSwitch) {
        state.navBtn.classList.toggle('is-on', state.enabled);
      } else {
        state.navBtn.classList.toggle('nav-active', state.enabled);
        state.navBtn.textContent = state.enabled ? 'Nền động: Bật' : 'Nền động';
      }
    }
    if (state.sceneBtn) {
      state.sceneBtn.textContent =
        state.scene === 'cozy' ? 'Cảnh: Lò sưởi' : 'Cảnh: Hồ & Xích đu';
    }
    if (state.styleBtn) {
      state.styleBtn.textContent =
        state.style === 'ascii'
          ? 'Kiểu: ASCII'
          : state.style === 'pixel'
            ? 'Kiểu: Pixel'
            : 'Kiểu: Dots';
    }
    if (state.seasonBtn) {
      state.seasonBtn.hidden = state.scene !== 'lakeside';
      let label = 'Mùa: Hạ';
      if (state.season === 'spring') label = 'Mùa: Xuân';
      else if (state.season === 'summer') label = 'Mùa: Hạ';
      else if (state.season === 'autumn') label = 'Mùa: Thu';
      else if (state.season === 'winter') label = 'Mùa: Đông';
      else if (state.season === 'auto') label = 'Mùa: 4 mùa';
      state.seasonBtn.textContent = label;
    }
    if (state.lightsBtn) {
      state.lightsBtn.hidden = state.scene !== 'cozy';
      let lLabel = 'Đèn: Tự động';
      if (state.lightMode === 'twinkle') lLabel = 'Đèn: Lấp lánh';
      else if (state.lightMode === 'cascade') lLabel = 'Đèn: Sóng tầng';
      else if (state.lightMode === 'alternate') lLabel = 'Đèn: Xen kẽ';
      else if (state.lightMode === 'chase') lLabel = 'Đèn: Ruy băng';
      state.lightsBtn.textContent = lLabel;
    }
    if (state.previewBtn) {
      state.previewBtn.textContent = state.preview ? 'Hiện bài' : 'Xem nền';
      state.previewBtn.classList.toggle('active', state.preview);
    }
    if (state.hudActionsEl) {
      state.hudActionsEl.classList.toggle('is-open', state.enabled && state.hudOpen);
    }
    if (state.hudToggleBtn) {
      const open = Boolean(state.enabled && state.hudOpen);
      state.hudToggleBtn.classList.toggle('is-open', open);
      state.hudToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      state.hudToggleBtn.setAttribute(
        'title',
        open ? 'Thu gọn công cụ nền động' : 'Mở công cụ nền động'
      );
    }
    syncHudMetrics();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(syncHudMetrics);
    }
  }

  function setEnabled(enabled) {
    state.enabled = Boolean(enabled);
    if (!state.enabled) {
      state.preview = false;
      state.hudOpen = false;
      stopLoop();
    } else {
      if (!state.cols) rebuildScene();
      startLoop();
    }
    try {
      localStorage.setItem(STORAGE_BG_KEY, state.enabled ? 'on' : 'off');
    } catch {
      // Ignore storage error
    }
    syncUi();
  }

  function setScene(scene) {
    state.scene = scene === 'cozy' ? 'cozy' : 'lakeside';
    try {
      localStorage.setItem(STORAGE_SCENE_KEY, state.scene);
    } catch {
      // Ignore storage error
    }
    state.lastHudMs = 0;
    if (state.enabled) {
      rebuildScene();
    } else {
      state.cols = 0;
    }
    syncUi();
  }

  function cycleScene() {
    setScene(state.scene === 'cozy' ? 'lakeside' : 'cozy');
  }

  function setStyle(style) {
    if (style === 'ascii' || style === 'pixel' || style === 'dots') {
      state.style = style;
    } else {
      state.style = 'dots';
    }
    try {
      localStorage.setItem(STORAGE_STYLE_KEY, state.style);
    } catch {
      // Ignore storage error
    }
    state.lastHudMs = 0;
    if (state.enabled) {
      rebuildScene();
    } else {
      state.cols = 0;
    }
    syncUi();
  }

  function cycleStyle() {
    const order = ['dots', 'pixel', 'ascii'];
    const next = order[(order.indexOf(state.style) + 1) % order.length];
    setStyle(next);
  }

  function setSeason(mode) {
    if (
      mode === 'spring' ||
      mode === 'summer' ||
      mode === 'autumn' ||
      mode === 'winter' ||
      mode === 'auto'
    ) {
      state.season = mode;
    } else {
      state.season = 'summer';
    }
    try {
      localStorage.setItem(STORAGE_SEASON_KEY, state.season);
    } catch {
      // Ignore storage error
    }
    if (!state.enabled) {
      state.lsPhase = state.season === 'auto' ? 1.0 : seasonTargetPhase(state.season);
    }
    state.lastHudMs = 0;
    syncUi();
  }

  function cycleSeason() {
    const order = ['summer', 'autumn', 'winter', 'spring', 'auto'];
    const curIdx = order.indexOf(state.season);
    const next = order[(curIdx + 1) % order.length];
    setSeason(next);
  }

  function setLightMode(mode) {
    if (COZY_LIGHT_MODES.indexOf(mode) >= 0) {
      state.lightMode = mode;
    } else {
      state.lightMode = 'auto';
    }
    try {
      localStorage.setItem(STORAGE_LIGHTS_KEY, state.lightMode);
    } catch {
      // Ignore storage error
    }
    state.lastHudMs = 0;
    syncUi();
  }

  function cycleLightMode() {
    const curIdx = COZY_LIGHT_MODES.indexOf(state.lightMode);
    const next = COZY_LIGHT_MODES[(curIdx + 1) % COZY_LIGHT_MODES.length];
    setLightMode(next);
  }

  function setPreview(active) {
    state.preview = Boolean(active) && state.enabled;
    syncUi();
  }

  function init(options) {
    state.onToggle = options && typeof options.onToggle === 'function' ? options.onToggle : null;
    if (state.initialized) return;
    state.initialized = true;

    state.canvas = document.getElementById('asciiBgCanvas');
    state.hudEl = document.getElementById('asciiBgHud');
    state.hudActionsEl = document.getElementById('asciiHudActions');
    state.hudToggleBtn = document.getElementById('asciiHudToggleBtn');
    state.statusEl = document.getElementById('asciiHudStatus');
    state.sceneBtn = document.getElementById('asciiSceneBtn');
    state.styleBtn = document.getElementById('asciiStyleBtn');
    state.seasonBtn = document.getElementById('asciiSeasonBtn');
    state.lightsBtn = document.getElementById('asciiLightsBtn');
    state.previewBtn = document.getElementById('asciiPreviewBtn');
    state.navBtn = document.getElementById('navAsciiBtn');

    if (!state.atlas) state.atlas = buildGlyphAtlas();
    initLakesideParticles();
    initCozyParticles();

    try {
      const savedBg = localStorage.getItem(STORAGE_BG_KEY);
      state.enabled = savedBg === 'on';
      const savedScene = localStorage.getItem(STORAGE_SCENE_KEY);
      if (savedScene === 'cozy' || savedScene === 'lakeside') {
        state.scene = savedScene;
      } else if (savedScene) {
        state.scene = 'lakeside';
      }
      const savedStyle = localStorage.getItem(STORAGE_STYLE_KEY);
      if (savedStyle === 'ascii' || savedStyle === 'pixel' || savedStyle === 'dots') {
        state.style = savedStyle;
      }
      const savedSeason = localStorage.getItem(STORAGE_SEASON_KEY);
      if (
        savedSeason === 'winter' ||
        savedSeason === 'spring' ||
        savedSeason === 'summer' ||
        savedSeason === 'autumn' ||
        savedSeason === 'auto'
      ) {
        state.season = savedSeason;
      }
      const savedLights = localStorage.getItem(STORAGE_LIGHTS_KEY);
      if (savedLights && COZY_LIGHT_MODES.indexOf(savedLights) >= 0) {
        state.lightMode = savedLights;
      }
    } catch {
      state.enabled = false;
    }

    state.lsPhase = state.season === 'auto' ? 1.0 : seasonTargetPhase(state.season);

    if (state.navBtn) {
      state.navBtn.addEventListener('click', function () {
        setEnabled(!state.enabled);
        if (state.onToggle) state.onToggle(state.enabled);
      });
    }
    if (state.sceneBtn) {
      state.sceneBtn.addEventListener('click', function () {
        cycleScene();
      });
    }
    if (state.styleBtn) {
      state.styleBtn.addEventListener('click', function () {
        cycleStyle();
      });
    }
    if (state.seasonBtn) {
      state.seasonBtn.addEventListener('click', function () {
        cycleSeason();
      });
    }
    if (state.lightsBtn) {
      state.lightsBtn.addEventListener('click', function () {
        cycleLightMode();
      });
    }
    if (state.previewBtn) {
      state.previewBtn.addEventListener('click', function () {
        setPreview(!state.preview);
      });
    }
    if (state.hudToggleBtn) {
      state.hudToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        state.hudOpen = !state.hudOpen;
        syncUi();
      });
    }

    document.addEventListener('click', function (e) {
      if (!state.hudOpen || !state.hudEl) return;
      if (state.hudEl.contains(e.target)) return;
      if (state.navBtn && state.navBtn.contains(e.target)) return;
      state.hudOpen = false;
      syncUi();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.hudOpen) {
        state.hudOpen = false;
        syncUi();
      }
    });

    if (typeof ResizeObserver === 'function' && state.hudEl) {
      new ResizeObserver(syncHudMetrics).observe(state.hudEl);
    }

    window.addEventListener('resize', function () {
      syncHudMetrics();
      if (state.resizeTimer) window.clearTimeout(state.resizeTimer);
      state.resizeTimer = window.setTimeout(function () {
        if (state.enabled) {
          rebuildScene();
        } else {
          state.cols = 0;
        }
        syncHudMetrics();
      }, 150);
    });

    document.addEventListener('visibilitychange', function () {
      if (!state.enabled) return;
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    if (state.enabled) {
      rebuildScene();
      startLoop();
    }
    syncUi();
  }

  window.QuizAsciiBg = {
    init: init,
    isEnabled: function () {
      return state.enabled;
    },
    setEnabled: setEnabled,
    toggle: function () {
      setEnabled(!state.enabled);
      return state.enabled;
    },
    setScene: setScene,
    cycleScene: cycleScene,
    setStyle: setStyle,
    cycleStyle: cycleStyle,
    setSeason: setSeason,
    cycleSeason: cycleSeason,
    setLightMode: setLightMode,
    cycleLightMode: cycleLightMode,
    setPreview: setPreview,
  };
})();
