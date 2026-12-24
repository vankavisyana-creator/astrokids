/*
 * AstroKids Sprite Loader
 * File: assets/SPRITE_USAGE.js
 * Purpose: preload and draw all PNG sprites from assets/sprites/.
 * Usage: include this file BEFORE game.js in index.html.
 */
(() => {
  'use strict';

  // All sprite names are taken from assets/manifest.json.
  const SPRITE_NAMES = Object.freeze([
    "astronaut_blue_idle",
    "astronaut_blue_walk",
    "astronaut_red_idle",
    "astronaut_red_walk",
    "astronaut_yellow_idle",
    "astronaut_yellow_walk",
    "astronaut_purple_idle",
    "astronaut_purple_walk",
    "astronaut_blue_back",
    "astronaut_blue_profile_left",
    "astronaut_blue_profile_right",
    "astronaut_blue_back_alt",
    "astronaut_red_back",
    "astronaut_red_profile",
    "astronaut_yellow_back",
    "astronaut_purple_back",
    "captain_astro",
    "robo_eye",
    "bot_gear",
    "jump_bot",
    "friendly_alien",
    "star_mascot",
    "moon_mascot",
    "mini_drone",
    "star",
    "moon",
    "sun",
    "planet",
    "rocket",
    "alien",
    "space_portal",
    "cloud_sky",
    "helmet",
    "astronaut_suit",
    "boots",
    "gloves",
    "bag",
    "flag",
    "map",
    "radar",
    "action_jump",
    "action_fly",
    "action_run",
    "action_walk",
    "action_float",
    "action_look",
    "action_wave",
    "star_sparkle",
    "tile_grass",
    "tile_sand",
    "tile_metal",
    "tile_purple_moon",
    "crater_small",
    "crater_large",
    "solar_panel",
    "telescope",
    "space_base",
    "star_observatory",
    "gear_lab",
    "launch_pad",
    "rocket_pod",
    "crate",
    "canister",
    "barrier",
    "astronaut_blue_profile_a",
    "astronaut_blue_profile_b"
]);

  // Resolve the sprite folder relative to this script, so it also works on
  // GitHub Pages repositories hosted under /repository-name/.
  const scriptUrl = document.currentScript && document.currentScript.src
    ? new URL(document.currentScript.src, document.baseURI)
    : new URL('assets/SPRITE_USAGE.js', document.baseURI);
  const spriteBaseUrl = new URL('./sprites/', scriptUrl);

  const images = Object.create(null);
  const results = Object.create(null);
  let loadedCount = 0;
  let failedCount = 0;

  function load(name) {
    if (!SPRITE_NAMES.includes(name)) {
      return Promise.reject(new Error(`AstroSprites: sprite "${name}" tidak ada di manifest.`));
    }

    if (images[name]) {
      return images[name].promise;
    }

    const image = new Image();
    const url = new URL(`${encodeURIComponent(name)}.png`, spriteBaseUrl);

    const promise = new Promise((resolve) => {
      image.onload = () => {
        loadedCount += 1;
        results[name] = { ok: true, url: url.href };
        resolve(image);
      };
      image.onerror = () => {
        failedCount += 1;
        results[name] = { ok: false, url: url.href };
        console.error(`[AstroSprites] Gagal memuat: ${url.href}`);
        resolve(null);
      };
      image.decoding = 'async';
      image.src = url.href;
    });

    images[name] = { image, promise };
    return promise;
  }

  // Start loading every sprite immediately when this script is included.
  const ready = Promise.all(SPRITE_NAMES.map(load)).then(() => ({
    total: SPRITE_NAMES.length,
    loaded: loadedCount,
    failed: failedCount,
    pending: 0
  }));

  function get(name) {
    const entry = images[name];
    if (!entry) return null;
    const image = entry.image;
    return image.complete && image.naturalWidth > 0 ? image : null;
  }

  function draw(ctx, name, x, y, width, height) {
    const image = get(name);
    if (!ctx || !image) return false;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image, x, y, width, height);
    ctx.restore();
    return true;
  }

  function drawCentered(ctx, name, centerX, centerY, width, height) {
    return draw(ctx, name, centerX - width / 2, centerY - height / 2, width, height);
  }

  function status() {
    return {
      total: SPRITE_NAMES.length,
      loaded: loadedCount,
      failed: failedCount,
      pending: SPRITE_NAMES.length - loadedCount - failedCount
    };
  }

  // Public browser API: window.AstroSprites
  window.AstroSprites = Object.freeze({
    names: SPRITE_NAMES,
    images,
    ready,
    load,
    get,
    draw,
    drawCentered,
    status,
    baseUrl: spriteBaseUrl.href
  });
})();
