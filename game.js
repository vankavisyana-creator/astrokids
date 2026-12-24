(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');
  const miniMap = $('miniMap');
  const miniCtx = miniMap.getContext('2d');
  const setupOverlay = $('setupOverlay');
  const profileForm = $('profileForm');
  const toastEl = $('toast');
  const joystick = $('joystick');
  const joystickKnob = $('joystickKnob');

  const WORLD = { width: 2400, height: 1640 };
  const PLAYER_RADIUS = 15;
  const SPEED = 225;
  const SAVE_KEY = 'astrokids-space-word-explorer-v1';
  const roomDefs = [
    { id: 'base', x: 80, y: 90, w: 1000, h: 650, fill: '#25396f', edge: '#678bd5', tile: '#38508a', accent: '#83dced' },
    { id: 'observatory', x: 1320, y: 90, w: 1000, h: 650, fill: '#433b7b', edge: '#a28fe8', tile: '#5a4e91', accent: '#f4a9e7' },
    { id: 'gear', x: 80, y: 900, w: 1000, h: 650, fill: '#206575', edge: '#6bd6cf', tile: '#2d7d86', accent: '#a5f1d8' },
    { id: 'launch', x: 1320, y: 900, w: 1000, h: 650, fill: '#71477d', edge: '#e7a0d6', tile: '#8a588b', accent: '#ffcf86' }
  ];
  const corridors = [
    { x: 1056, y: 330, w: 288, h: 160, color: '#344b82' },
    { x: 1740, y: 716, w: 160, h: 208, color: '#554a83' },
    { x: 1056, y: 1160, w: 288, h: 160, color: '#326b78' },
    { x: 520, y: 716, w: 160, h: 208, color: '#315f7b' }
  ];

  const walls = [
    // Space Base perimeter, with east and south doorways.
    { x: 80, y: 90, w: 1000, h: 24 }, { x: 80, y: 90, w: 24, h: 650 },
    { x: 1056, y: 90, w: 24, h: 240 }, { x: 1056, y: 490, w: 24, h: 250 },
    { x: 80, y: 716, w: 440, h: 24 }, { x: 680, y: 716, w: 400, h: 24 },
    // Star Observatory, with west and south doorways.
    { x: 1320, y: 90, w: 1000, h: 24 }, { x: 2296, y: 90, w: 24, h: 650 },
    { x: 1320, y: 90, w: 24, h: 240 }, { x: 1320, y: 490, w: 24, h: 250 },
    { x: 1320, y: 716, w: 420, h: 24 }, { x: 1900, y: 716, w: 420, h: 24 },
    // Gear Lab, with north and east doorways.
    { x: 80, y: 900, w: 440, h: 24 }, { x: 680, y: 900, w: 400, h: 24 },
    { x: 80, y: 900, w: 24, h: 650 }, { x: 80, y: 1526, w: 1000, h: 24 },
    { x: 1056, y: 900, w: 24, h: 260 }, { x: 1056, y: 1320, w: 24, h: 230 },
    // Launch Pad, with north and west doorways.
    { x: 1320, y: 900, w: 420, h: 24 }, { x: 1900, y: 900, w: 420, h: 24 },
    { x: 1320, y: 900, w: 24, h: 260 }, { x: 1320, y: 1320, w: 24, h: 230 },
    { x: 2296, y: 900, w: 24, h: 650 }, { x: 1320, y: 1526, w: 1000, h: 24 },
    // Corridor rails keep the player inside the passages.
    { x: 1056, y: 306, w: 288, h: 24 }, { x: 1056, y: 490, w: 288, h: 24 },
    { x: 1716, y: 716, w: 24, h: 208 }, { x: 1900, y: 716, w: 24, h: 208 },
    { x: 1056, y: 1136, w: 288, h: 24 }, { x: 1056, y: 1320, w: 288, h: 24 },
    { x: 496, y: 716, w: 24, h: 208 }, { x: 680, y: 716, w: 24, h: 208 }
  ];

  // Decorative objects also act as solid obstacles so the explorer cannot walk through them.
  const solids = [
    // Base: mission desk, storage and solar panel stands.
    { x: 205, y: 180, w: 155, h: 76, type: 'console', label: 'Pusat kendali' },
    { x: 420, y: 180, w: 100, h: 74, type: 'crate', label: 'Kotak' },
    { x: 760, y: 170, w: 170, h: 65, type: 'solar', label: 'Panel surya' },
    { x: 250, y: 520, w: 120, h: 70, type: 'crate' },
    { x: 790, y: 515, w: 150, h: 85, type: 'console' },
    { x: 570, y: 265, w: 70, h: 55, type: 'plant' },
    // Observatory: telescope and meteor rocks.
    { x: 1570, y: 185, w: 150, h: 120, type: 'telescope', label: 'Teleskop' },
    { x: 1910, y: 190, w: 165, h: 68, type: 'solar' },
    { x: 2050, y: 500, w: 120, h: 95, type: 'rock' },
    { x: 1450, y: 520, w: 95, h: 75, type: 'rock' },
    { x: 1840, y: 420, w: 100, h: 64, type: 'console' },
    // Gear Lab: shelves, suit pods and equipment crates.
    { x: 210, y: 1010, w: 165, h: 85, type: 'rack' },
    { x: 490, y: 1015, w: 100, h: 90, type: 'crate' },
    { x: 790, y: 1010, w: 165, h: 90, type: 'suitpod' },
    { x: 240, y: 1325, w: 115, h: 75, type: 'crate' },
    { x: 740, y: 1320, w: 165, h: 80, type: 'rack' },
    { x: 520, y: 1190, w: 95, h: 70, type: 'console' },
    // Launch Pad: rocket pedestal, launch consoles and floating training stones.
    { x: 1710, y: 1035, w: 180, h: 165, type: 'rocketbase', label: 'Roket' },
    { x: 2010, y: 1010, w: 145, h: 75, type: 'console' },
    { x: 1450, y: 1330, w: 160, h: 75, type: 'solar' },
    { x: 2040, y: 1320, w: 95, h: 82, type: 'rock' },
    { x: 1930, y: 1210, w: 90, h: 65, type: 'crate' }
  ];

  let view = { width: 0, height: 0, dpr: 1 };
  let camera = { x: 0, y: 0 };
  let player = { x: 570, y: 410, vx: 0, vy: 0, facing: 'down', moving: false, walkTime: 0 };
  let profile = { name: 'Astronaut', className: '1', gender: 'girl', color: 'blue' };
  let selectedGender = 'girl';
  let selectedColor = 'blue';
  let keys = Object.create(null);
  let joystickVector = { x: 0, y: 0 };
  let joystickPointer = null;
  let currentArea = 'base';
  let visited = new Set(['base']);
  let toastTimer = 0;
  let lastTime = 0;
  let saveTimer = 0;
  let isStarted = false;
  let isPaused = false;
  let xp = 0;
  let showWelcomeToast = false;

  const colorMap = {
    blue: { suit: '#4f9ff0', shade: '#2870c7', trim: '#b9f5ff' },
    red: { suit: '#f06b7f', shade: '#b53f62', trim: '#ffe0b5' },
    yellow: { suit: '#ffd15d', shade: '#d69b2c', trim: '#fff6bf' },
    purple: { suit: '#a78af2', shade: '#7058c5', trim: '#f2dbff' }
  };
  const areaById = Object.fromEntries((window.ASTRO_DATA?.areas || []).map((area) => [area.id, area]));
  const npcDefs = window.ASTRO_DATA?.npcs || [];
  const questStates = Object.fromEntries(npcDefs.map((npc) => [npc.id, 'new']));
  const npcDialog = $('npcDialog');
  const npcHint = $('npcHint');
  let activeNpc = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    view.width = Math.max(1, rect.width);
    view.height = Math.max(1, rect.height);
    view.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(view.width * view.dpr);
    canvas.height = Math.floor(view.height * view.dpr);
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  }

  function roundedRect(context, x, y, w, h, r, fill, stroke, lineWidth = 1) {
    context.beginPath();
    context.roundRect(x, y, w, h, r);
    if (fill) { context.fillStyle = fill; context.fill(); }
    if (stroke) { context.lineWidth = lineWidth; context.strokeStyle = stroke; context.stroke(); }
  }

  function drawFloorRect(rect, fill, tile, accent) {
    ctx.fillStyle = fill;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    ctx.save();
    ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
    const tileSize = 68;
    for (let x = Math.floor(rect.x / tileSize) * tileSize; x < rect.x + rect.w; x += tileSize) {
      for (let y = Math.floor(rect.y / tileSize) * tileSize; y < rect.y + rect.h; y += tileSize) {
        const odd = ((Math.floor(x / tileSize) + Math.floor(y / tileSize)) % 2) === 0;
        ctx.fillStyle = odd ? `${tile}44` : '#ffffff07';
        ctx.fillRect(x + 2, y + 2, tileSize - 4, tileSize - 4);
        ctx.strokeStyle = '#ffffff0c'; ctx.lineWidth = 1;
        ctx.strokeRect(x, y, tileSize, tileSize);
      }
    }
    ctx.strokeStyle = `${accent}20`; ctx.lineWidth = 3;
    for (let x = rect.x + 34; x < rect.x + rect.w; x += 136) {
      ctx.beginPath(); ctx.moveTo(x, rect.y + 25); ctx.lineTo(x, rect.y + rect.h - 25); ctx.stroke();
    }
    ctx.restore();
  }

  function drawWorldBackground(time) {
    const bg = ctx.createLinearGradient(0, 0, WORLD.width, WORLD.height);
    bg.addColorStop(0, '#101a45'); bg.addColorStop(.55, '#172354'); bg.addColorStop(1, '#101a3d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, WORLD.width, WORLD.height);

    // Distant stars remain subtle behind the station's connected rooms.
    for (let i = 0; i < 95; i++) {
      const x = (i * 197 + 41) % WORLD.width;
      const y = (i * 113 + 23) % WORLD.height;
      const pulse = .35 + .25 * Math.sin(time * .0014 + i * 1.7);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = i % 7 === 0 ? '#baf8ff' : '#ffffff';
      ctx.beginPath(); ctx.arc(x, y, i % 9 === 0 ? 2.1 : 1.15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    roomDefs.forEach((room) => {
      drawFloorRect({ x: room.x, y: room.y, w: room.w, h: room.h }, room.fill, room.tile, room.accent);
      roundedRect(ctx, room.x + 11, room.y + 11, room.w - 22, room.h - 22, 17, null, `${room.edge}65`, 3);
      drawRoomLabel(room);
    });
    corridors.forEach((corridor, i) => {
      drawFloorRect(corridor, corridor.color, '#8dc7e7', '#d4f7ff');
      ctx.save();
      ctx.setLineDash([9, 13]); ctx.strokeStyle = '#d6edff55'; ctx.lineWidth = 3;
      if (corridor.w > corridor.h) {
        ctx.beginPath(); ctx.moveTo(corridor.x + 17, corridor.y + corridor.h / 2); ctx.lineTo(corridor.x + corridor.w - 17, corridor.y + corridor.h / 2); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(corridor.x + corridor.w / 2, corridor.y + 17); ctx.lineTo(corridor.x + corridor.w / 2, corridor.y + corridor.h - 17); ctx.stroke();
      }
      ctx.restore();
    });
    drawSpaceDecor(time);
  }

  function drawRoomLabel(room) {
    const area = areaById[room.id];
    if (!area) return;
    ctx.save();
    ctx.fillStyle = '#0b143b88';
    roundedRect(ctx, room.x + 28, room.y + 27, 190, 38, 12, '#111a477a', '#ffffff20', 1);
    ctx.font = '900 13px Nunito, sans-serif'; ctx.fillStyle = '#ffffff';
    ctx.fillText(`${area.icon}  ${area.name}`, room.x + 42, room.y + 51);
    ctx.restore();
  }

  function drawSpaceDecor(time) {
    // Small star lights placed on the floors.
    const sparkles = [
      [150, 330], [940, 330], [900, 650], [1450, 370], [2150, 360], [2150, 650],
      [140, 1190], [920, 1450], [1460, 1450], [2180, 1450], [1200, 600], [1200, 1080]
    ];
    sparkles.forEach(([x, y], i) => {
      const s = 5 + Math.sin(time * .002 + i) * 1.2;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(time * .001 + i) * .2);
      ctx.globalAlpha = .56 + .28 * Math.sin(time * .002 + i * 2);
      ctx.fillStyle = i % 2 ? '#ffe99b' : '#b8f5ff';
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .26, -s * .26); ctx.lineTo(s, 0); ctx.lineTo(s * .26, s * .26); ctx.lineTo(0, s); ctx.lineTo(-s * .26, s * .26); ctx.lineTo(-s, 0); ctx.lineTo(-s * .26, -s * .26); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    // Moons and tiny satellite silhouettes decorate the outer room corners.
    drawMoon(985, 620, 22, '#8ca9df', '#a8c2ef');
    drawMoon(2190, 620, 20, '#d1b3ed', '#eed0f5');
    drawSatellite(900, 1080, time * .0004);
    drawSatellite(1450, 580, time * .0003 + 1);
  }

  function drawMoon(x, y, r, base, light) {
    ctx.save(); ctx.fillStyle = base; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = light; ctx.globalAlpha = .65; ctx.beginPath(); ctx.arc(x - 7, y - 7, r * .58, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .22; ctx.fillStyle = '#17234f';
    [[7, 4, 4], [-3, 9, 3], [9, -7, 2.5]].forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.arc(x + dx, y + dy, rr, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }

  function drawSatellite(x, y, angle) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    roundedRect(ctx, -13, -8, 26, 16, 5, '#d8e4ff', '#ffffffaa', 1);
    ctx.fillStyle = '#7095db'; ctx.fillRect(-31, -6, 15, 12); ctx.fillRect(16, -6, 15, 12);
    ctx.strokeStyle = '#d9e7ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -18); ctx.stroke();
    ctx.fillStyle = '#ffeaa0'; ctx.beginPath(); ctx.arc(0, -19, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawWalls() {
    walls.forEach((wall) => {
      roundedRect(ctx, wall.x, wall.y, wall.w, wall.h, 5, '#17264f', '#8ba4e0', 2);
      ctx.save(); ctx.globalAlpha = .42; ctx.fillStyle = '#b7d7ff';
      if (wall.w > wall.h) ctx.fillRect(wall.x + 8, wall.y + 5, Math.max(0, wall.w - 16), 3);
      else ctx.fillRect(wall.x + 5, wall.y + 8, 3, Math.max(0, wall.h - 16));
      ctx.restore();
    });
    // Doorway lights are decorative and mark the connected exits.
    [[1058, 350, 10, 120], [1332, 350, 10, 120], [535, 718, 130, 8], [1755, 718, 130, 8], [1058, 1178, 10, 120], [1332, 1178, 10, 120]].forEach(([x, y, w, h]) => {
      ctx.save(); ctx.shadowColor = '#9ef8ff'; ctx.shadowBlur = 14; ctx.fillStyle = '#86edf2'; ctx.globalAlpha = .75; ctx.fillRect(x, y, w, h); ctx.restore();
    });
  }

  function drawSolidObject(obj, time) {
    const { x, y, w, h, type } = obj;
    ctx.save();
    if (type === 'console') {
      roundedRect(ctx, x, y + 8, w, h - 8, 13, '#253365', '#8da4ed', 2);
      roundedRect(ctx, x + 10, y + 14, w - 20, h * .42, 8, '#75dce8', '#d7ffff', 1);
      ctx.fillStyle = '#2f4886';
      for (let i = 0; i < 4; i++) roundedRect(ctx, x + 15 + i * ((w - 42) / 4), y + h * .62, 13, 6, 3, i % 2 ? '#ffcf78' : '#9cf2dc');
      ctx.fillStyle = '#ffffff'; ctx.globalAlpha = .7; ctx.font = '800 9px Nunito'; ctx.fillText('CONTROL', x + 15, y + h - 7);
    } else if (type === 'crate') {
      roundedRect(ctx, x, y, w, h, 9, '#a97758', '#ffd5a3', 2);
      ctx.strokeStyle = '#f7c893'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 9, y + 9); ctx.lineTo(x + w - 9, y + h - 9); ctx.moveTo(x + w - 9, y + 9); ctx.lineTo(x + 9, y + h - 9); ctx.stroke();
      roundedRect(ctx, x + w * .36, y + h * .36, w * .28, h * .28, 4, '#dba875', '#ffe0b0', 1);
    } else if (type === 'solar') {
      ctx.fillStyle = '#b3d6ff'; ctx.strokeStyle = '#e6f3ff'; ctx.lineWidth = 3;
      roundedRect(ctx, x, y, w, h, 7, '#31519b', '#b3d6ff', 2);
      for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 5, y + 4); ctx.lineTo(x + i * w / 5, y + h - 4); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(x + 4, y + h / 2); ctx.lineTo(x + w - 4, y + h / 2); ctx.stroke();
      ctx.fillStyle = '#d2e9ff'; ctx.fillRect(x + w / 2 - 3, y + h, 6, 12);
    } else if (type === 'telescope') {
      ctx.fillStyle = '#d9e4fa'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .76, w * .34, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#cbdcf7'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + w / 2, y + h * .66); ctx.lineTo(x + w * .75, y + h * .17); ctx.stroke();
      ctx.strokeStyle = '#8cb6ed'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x + w * .68, y + h * .22); ctx.lineTo(x + w * .84, y + h * .04); ctx.stroke();
      ctx.fillStyle = '#6ce0ee'; ctx.beginPath(); ctx.arc(x + w * .84, y + h * .05, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f0f4ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + w / 2, y + h * .72); ctx.lineTo(x + w * .25, y + h - 3); ctx.moveTo(x + w / 2, y + h * .72); ctx.lineTo(x + w * .75, y + h - 3); ctx.stroke();
    } else if (type === 'rock') {
      ctx.fillStyle = '#8e93bd'; ctx.strokeStyle = '#cbd5f5'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + w * .05, y + h * .7); ctx.lineTo(x + w * .18, y + h * .22); ctx.lineTo(x + w * .5, y + h * .04); ctx.lineTo(x + w * .85, y + h * .28); ctx.lineTo(x + w * .98, y + h * .78); ctx.lineTo(x + w * .7, y + h * .95); ctx.lineTo(x + w * .22, y + h * .92); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#707ba8'; ctx.beginPath(); ctx.arc(x + w * .47, y + h * .54, Math.min(w, h) * .13, 0, Math.PI * 2); ctx.fill();
    } else if (type === 'rack') {
      roundedRect(ctx, x, y, w, h, 10, '#28526c', '#8ee6df', 2);
      for (let i = 0; i < 3; i++) {
        roundedRect(ctx, x + 10, y + 10 + i * ((h - 25) / 3), w - 20, 14, 5, i % 2 ? '#476e94' : '#3b8790', '#a6f6e9', 1);
      }
      ctx.fillStyle = '#ffdf91'; ctx.beginPath(); ctx.arc(x + w * .26, y + h * .22, 5, 0, Math.PI * 2); ctx.fill();
    } else if (type === 'plant') {
      ctx.fillStyle = '#e9a17f'; roundedRect(ctx, x + 15, y + 28, w - 30, h - 28, 8, '#cf886c', '#ffd5ae', 2);
      ctx.strokeStyle = '#9af0c6'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + w / 2, y + 35); ctx.lineTo(x + w / 2, y + 4); ctx.moveTo(x + w / 2, y + 20); ctx.lineTo(x + w * .25, y + 10); ctx.moveTo(x + w / 2, y + 25); ctx.lineTo(x + w * .75, y + 9); ctx.stroke();
    } else if (type === 'suitpod') {
      roundedRect(ctx, x, y, w, h, 18, '#344d7b', '#b5ecff', 2);
      roundedRect(ctx, x + 22, y + 13, w - 44, h - 27, 28, '#a4eaf3', '#e7ffff', 2);
      ctx.fillStyle = '#fff1a9'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .36, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6684c6'; roundedRect(ctx, x + w / 2 - 17, y + h * .61, 34, 25, 9, '#6585c7');
    } else if (type === 'rocketbase') {
      roundedRect(ctx, x + 13, y + h - 43, w - 26, 38, 12, '#394a80', '#c8d6ff', 2);
      ctx.save(); ctx.translate(x + w / 2, y + h * .46 + Math.sin(time * .002) * 2); 
      ctx.fillStyle = '#f4f3fa'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -h * .43); ctx.quadraticCurveTo(w * .35, -h * .18, w * .2, h * .22); ctx.lineTo(-w * .2, h * .22); ctx.quadraticCurveTo(-w * .35, -h * .18, 0, -h * .43); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f08ba9'; ctx.beginPath(); ctx.moveTo(-w * .19, h * .08); ctx.lineTo(-w * .35, h * .28); ctx.lineTo(-w * .12, h * .25); ctx.fill();
      ctx.beginPath(); ctx.moveTo(w * .19, h * .08); ctx.lineTo(w * .35, h * .28); ctx.lineTo(w * .12, h * .25); ctx.fill();
      ctx.fillStyle = '#72dce9'; ctx.beginPath(); ctx.arc(0, -h * .08, 13, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawObjects(time) {
    solids.forEach((obj) => {
      ctx.save(); ctx.fillStyle = '#06122e44';
      ctx.beginPath(); ctx.ellipse(obj.x + obj.w / 2, obj.y + obj.h + 5, obj.w * .46, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      drawSolidObject(obj, time);
    });
  }

  function drawNPCs(time) {
    npcDefs.forEach((npc) => {
      const status = questStates[npc.id] || 'new';
      const bob = Math.sin(time * .0022 + npc.phase) * 4;
      const x = npc.x, y = npc.y + bob;
      ctx.save();
      ctx.fillStyle = '#050d2a55';
      ctx.beginPath(); ctx.ellipse(x, y + 23, 20, 7, 0, 0, Math.PI * 2); ctx.fill();

      // Colorful little space-suit body, arms and boots.
      roundedRect(ctx, x - 14, y - 2, 28, 27, 9, npc.color, '#f4fbff', 2);
      roundedRect(ctx, x - 21, y + 2, 8, 16, 5, npc.color, '#f4fbff', 1.5);
      roundedRect(ctx, x + 13, y + 2, 8, 16, 5, npc.color, '#f4fbff', 1.5);
      roundedRect(ctx, x - 11, y + 22, 9, 8, 4, '#eaf3ff', '#9db6e3', 1);
      roundedRect(ctx, x + 2, y + 22, 9, 8, 4, '#eaf3ff', '#9db6e3', 1);
      ctx.fillStyle = '#f4fbff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y - 13, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#83dced'; ctx.globalAlpha = .85;
      ctx.beginPath(); ctx.ellipse(x + 1, y - 13, 12, 10, -.08, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#26345f';
      if (npc.id === 'roboEye') {
        ctx.beginPath(); ctx.arc(x, y - 14, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a5fbff'; ctx.beginPath(); ctx.arc(x + 1, y - 15, 2.1, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(x - 4, y - 14, 1.6, 0, Math.PI * 2); ctx.arc(x + 4, y - 14, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#53618a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y - 10, 3, .15, Math.PI - .15); ctx.stroke();
      }
      // A gentle waving antenna makes the bots feel alive.
      if (npc.id !== 'captain') {
        ctx.strokeStyle = '#dffbff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 29); ctx.lineTo(x + 3, y - 37); ctx.stroke();
        ctx.fillStyle = '#ffe89a'; ctx.beginPath(); ctx.arc(x + 3, y - 38, 3, 0, Math.PI * 2); ctx.fill();
      }

      // Quest bubble: ! means new, sparkle means accepted, and check means completed.
      const symbol = status === 'complete' ? '✓' : status === 'accepted' ? '✦' : '!';
      const bubbleColor = status === 'complete' ? '#9af0c8' : status === 'accepted' ? '#ffe49a' : '#ff9fbd';
      ctx.shadowColor = '#07102b88'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#fff8e9'; ctx.strokeStyle = bubbleColor; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(x + 19, y - 48, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.fillStyle = '#29345f'; ctx.font = '1000 14px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(symbol, x + 19, y - 47);

      ctx.font = '900 10px Nunito, sans-serif';
      const labelWidth = Math.max(62, ctx.measureText(npc.name).width + 18);
      roundedRect(ctx, x - labelWidth / 2, y + 35, labelWidth, 20, 8, '#101a49e8', '#ffffff55', 1);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(npc.name, x, y + 45);
      ctx.restore();
    });
  }

  function drawPlayer(time) {
    const colors = colorMap[profile.color] || colorMap.blue;
    const bob = player.moving ? Math.sin(player.walkTime * 13) * 2.5 : Math.sin(time * .0025) * 1.8;
    const x = player.x, y = player.y + bob;
    ctx.save();
    // Soft shadow.
    ctx.fillStyle = '#050d2a66'; ctx.beginPath(); ctx.ellipse(x, y + 18, 19, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Backpack.
    roundedRect(ctx, x - 15, y - 5, 30, 25, 8, '#dce9ff', '#7189bd', 2);
    roundedRect(ctx, x - 19, y + 1, 7, 14, 4, colors.shade, '#c7e7ff', 1);
    roundedRect(ctx, x + 12, y + 1, 7, 14, 4, colors.shade, '#c7e7ff', 1);
    // Legs and boots.
    const legSwing = player.moving ? Math.sin(player.walkTime * 13) * 4 : 0;
    roundedRect(ctx, x - 10 + legSwing * .35, y + 12, 8, 12, 4, colors.shade, '#d9edff', 1);
    roundedRect(ctx, x + 2 - legSwing * .35, y + 12, 8, 12, 4, colors.shade, '#d9edff', 1);
    roundedRect(ctx, x - 12 + legSwing * .35, y + 21, 12, 7, 4, '#e8f1ff', '#9eb7e6', 1);
    roundedRect(ctx, x + 1 - legSwing * .35, y + 21, 12, 7, 4, '#e8f1ff', '#9eb7e6', 1);
    // Suit body.
    roundedRect(ctx, x - 15, y - 5, 30, 25, 9, colors.suit, '#edf6ff', 2);
    roundedRect(ctx, x - 5, y + 2, 10, 10, 3, colors.trim, '#ffffffaa', 1);
    // Arms.
    const armSwing = player.moving ? Math.sin(player.walkTime * 13 + Math.PI) * 4 : 0;
    roundedRect(ctx, x - 22, y - 2 + armSwing, 9, 17, 5, colors.shade, '#e4f4ff', 1);
    roundedRect(ctx, x + 13, y - 2 - armSwing, 9, 17, 5, colors.shade, '#e4f4ff', 1);
    // Helmet with face window.
    ctx.fillStyle = '#eaf8ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y - 15, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#83d8e9'; ctx.globalAlpha = .8;
    ctx.beginPath(); ctx.ellipse(x + 1, y - 15, 12, 10, -.12, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#293760';
    if (player.facing === 'up') {
      ctx.beginPath(); ctx.arc(x - 4, y - 16, 1.5, 0, Math.PI * 2); ctx.arc(x + 4, y - 16, 1.5, 0, Math.PI * 2); ctx.fill();
    } else {
      const look = player.facing === 'left' ? -2 : player.facing === 'right' ? 2 : 0;
      ctx.beginPath(); ctx.arc(x - 4 + look, y - 16, 1.7, 0, Math.PI * 2); ctx.arc(x + 4 + look, y - 16, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#52618a'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, y - 12, 3, .15, Math.PI - .15); ctx.stroke();
    }
    // Suit badge.
    ctx.fillStyle = '#fff1a7'; ctx.beginPath(); ctx.arc(x + 10, y + 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function isInRect(x, y, rect) {
    return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  }

  function isInsideFloor(x, y) {
    const inRoom = roomDefs.some((r) => x >= r.x + 24 && x <= r.x + r.w - 24 && y >= r.y + 24 && y <= r.y + r.h - 24);
    const inCorridor = corridors.some((r) => x >= r.x - 1 && x <= r.x + r.w + 1 && y >= r.y - 1 && y <= r.y + r.h + 1);
    return inRoom || inCorridor;
  }

  function circleRectCollision(cx, cy, radius, rect) {
    const nearestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const nearestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - nearestX, dy = cy - nearestY;
    return dx * dx + dy * dy < radius * radius;
  }

  function collides(x, y) {
    const sample = [
      [x, y], [x - PLAYER_RADIUS * .72, y], [x + PLAYER_RADIUS * .72, y],
      [x, y - PLAYER_RADIUS * .72], [x, y + PLAYER_RADIUS * .72]
    ];
    if (!sample.every(([sx, sy]) => isInsideFloor(sx, sy))) return true;
    for (const wall of walls) if (circleRectCollision(x, y, PLAYER_RADIUS * .82, wall)) return true;
    for (const solid of solids) if (circleRectCollision(x, y, PLAYER_RADIUS * .86, solid)) return true;
    for (const npc of npcDefs) if (Math.hypot(x - npc.x, y - npc.y) < PLAYER_RADIUS + 14) return true;
    return false;
  }

  function updatePlayer(dt) {
    let dx = 0, dy = 0;
    if (keys.ArrowLeft || keys.KeyA) dx -= 1;
    if (keys.ArrowRight || keys.KeyD) dx += 1;
    if (keys.ArrowUp || keys.KeyW) dy -= 1;
    if (keys.ArrowDown || keys.KeyS) dy += 1;
    dx += joystickVector.x; dy += joystickVector.y;
    const length = Math.hypot(dx, dy);
    if (length > 1) { dx /= length; dy /= length; }
    player.moving = length > .08 && !isPaused;
    if (!player.moving) { player.vx = 0; player.vy = 0; return; }
    player.vx = dx * SPEED; player.vy = dy * SPEED;
    if (Math.abs(dx) > Math.abs(dy)) player.facing = dx < 0 ? 'left' : 'right';
    else if (Math.abs(dy) > .1) player.facing = dy < 0 ? 'up' : 'down';
    player.walkTime += dt;
    const moveX = player.vx * dt;
    const moveY = player.vy * dt;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(moveX), Math.abs(moveY)) / 7));
    for (let i = 0; i < steps; i++) {
      const sx = moveX / steps, sy = moveY / steps;
      if (!collides(player.x + sx, player.y)) player.x += sx;
      if (!collides(player.x, player.y + sy)) player.y += sy;
    }
  }

  function determineArea() {
    for (const room of roomDefs) {
      if (player.x >= room.x + 24 && player.x <= room.x + room.w - 24 && player.y >= room.y + 24 && player.y <= room.y + room.h - 24) return room.id;
    }
    return 'corridor';
  }

  function updateArea() {
    const detected = determineArea();
    if (detected !== 'corridor' && detected !== currentArea) {
      currentArea = detected;
      if (!visited.has(detected)) {
        visited.add(detected);
        showToast(`✨ Area baru ditemukan: ${areaById[detected]?.name || detected}!`);
        xp += 10;
        updateXpUI();
      }
      $('areaName').textContent = areaById[detected]?.name || 'Stasiun Galaksi';
      updateAreaProgress();
    } else if (detected === 'corridor') {
      $('areaName').textContent = 'Koridor Galaksi';
    } else if (detected === currentArea) {
      $('areaName').textContent = areaById[currentArea]?.name || 'Markas Utama';
    }
  }

  function updateXpUI() {
    $('xpValue').textContent = `${xp} XP`;
    const rank = xp >= 70 ? 'Captain' : xp >= 30 ? 'Explorer' : 'Cadet';
    const rankEl = $('rankName');
    if (rankEl) rankEl.textContent = rank;
  }

  function updateQuestProgress() {
    document.querySelectorAll('.quest-progress-row').forEach((row) => {
      const id = row.dataset.quest;
      const status = questStates[id] || 'new';
      row.classList.toggle('quest-done', status === 'complete');
      row.classList.toggle('quest-active', status === 'accepted');
      const marker = row.querySelector('.quest-state');
      if (marker) marker.textContent = status === 'complete' ? '✓' : status === 'accepted' ? '✦' : '!';
      const npc = npcDefs.find((item) => item.id === id);
      const label = row.querySelector('span:nth-child(2)');
      if (label && npc) label.textContent = npc.name;
    });
  }

  function getNearbyNpc() {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const npc of npcDefs) {
      const distance = Math.hypot(player.x - npc.x, player.y - npc.y);
      if (distance < nearestDistance) { nearest = npc; nearestDistance = distance; }
    }
    return nearestDistance <= 92 ? nearest : null;
  }

  function updateNpcHint() {
    if (!isStarted || isPaused || npcDialog.classList.contains('open')) {
      npcHint.classList.remove('show');
      return;
    }
    const npc = getNearbyNpc();
    if (!npc) { npcHint.classList.remove('show'); return; }
    npcHint.textContent = `✦  Tekan E / AKSI untuk bicara dengan ${npc.name}`;
    npcHint.classList.add('show');
  }

  function speakEnglish(text) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      showToast('Audio suara belum didukung browser ini. Coba Chrome atau Edge, ya.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.82;
    utterance.pitch = 1.08;
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find((voice) => /^en(-|_)/i.test(voice.lang) && /US|GB|AU|CA/i.test(voice.lang))
      || voices.find((voice) => /^en(-|_)/i.test(voice.lang));
    if (englishVoice) utterance.voice = englishVoice;
    window.speechSynthesis.speak(utterance);
  }

  function openNpcDialog(npc) {
    if (!npc) return;
    activeNpc = npc;
    isPaused = true;
    keys = Object.create(null);
    joystickVector = { x: 0, y: 0 };
    joystickKnob.style.transform = 'translate(-50%, -50%)';
    $('npcDialogAvatar').textContent = npc.emoji;
    $('npcDialogAvatar').style.background = `linear-gradient(145deg, ${npc.color}, #ffffff)`;
    $('npcDialogTitle').textContent = npc.title;
    $('npcDialogName').textContent = npc.name;
    $('npcDialogLesson').textContent = npc.lesson;
    $('npcDialogEnglish').textContent = npc.english;
    $('npcDialogIndonesian').textContent = npc.indonesian;
    $('npcQuestTitle').textContent = `Misi: ${npc.questTitle}`;
    $('npcQuestObjective').textContent = npc.objective;
    const status = questStates[npc.id] || 'new';
    const acceptButton = $('acceptNpcQuest');
    acceptButton.disabled = status !== 'new';
    acceptButton.textContent = status === 'complete' ? 'TUTORIAL SELESAI ✓' : status === 'accepted' ? 'MISI SUDAH AKTIF ✦' : (npc.completeOnAccept ? 'MULAI JELAJAH! ✦' : 'TERIMA MISI ✦');
    npcDialog.classList.add('open');
    npcDialog.setAttribute('aria-hidden', 'false');
    npcHint.classList.remove('show');
    $('pauseChip').classList.remove('show');
    $('closeNpcDialog').focus();
  }

  function closeNpcDialog() {
    npcDialog.classList.remove('open');
    npcDialog.setAttribute('aria-hidden', 'true');
    activeNpc = null;
    isPaused = false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (isStarted) saveGame();
    updateNpcHint();
  }

  function acceptNpcQuest() {
    if (!activeNpc || questStates[activeNpc.id] !== 'new') return;
    questStates[activeNpc.id] = activeNpc.completeOnAccept ? 'complete' : 'accepted';
    xp += 5;
    updateXpUI();
    updateQuestProgress();
    showToast(activeNpc.completeOnAccept ? '✨ Petualangan dimulai! Temui teman-teman Kapten.' : `✨ Misi ${activeNpc.questTitle} disiapkan!`);
    saveGame();
    closeNpcDialog();
  }

  function updateAreaProgress() {
    document.querySelectorAll('.area-progress-row').forEach((row) => {
      const id = row.dataset.area;
      row.classList.toggle('visited', visited.has(id));
      row.classList.toggle('active', id === currentArea);
      const check = row.querySelector('.area-check');
      if (check) check.textContent = visited.has(id) ? '✓' : '○';
    });
  }

  function drawMiniMap() {
    const w = miniMap.width, h = miniMap.height;
    miniCtx.clearRect(0, 0, w, h);
    miniCtx.fillStyle = '#0b1439'; miniCtx.fillRect(0, 0, w, h);
    const scale = .064;
    const mapRooms = [
      { id: 'base', x: 8, y: 7, w: 62, h: 42, fill: '#526fb4' },
      { id: 'observatory', x: 110, y: 7, w: 62, h: 42, fill: '#8170c3' },
      { id: 'gear', x: 8, y: 76, w: 62, h: 42, fill: '#3e9a9e' },
      { id: 'launch', x: 110, y: 76, w: 62, h: 42, fill: '#b26da7' }
    ];
    miniCtx.strokeStyle = '#9cb8f5'; miniCtx.lineWidth = 5;
    miniCtx.beginPath(); miniCtx.moveTo(70, 28); miniCtx.lineTo(110, 28); miniCtx.moveTo(141, 49); miniCtx.lineTo(141, 76); miniCtx.moveTo(70, 97); miniCtx.lineTo(110, 97); miniCtx.moveTo(39, 49); miniCtx.lineTo(39, 76); miniCtx.stroke();
    mapRooms.forEach((r) => {
      miniCtx.globalAlpha = visited.has(r.id) ? 1 : .45;
      miniCtx.fillStyle = r.fill; miniCtx.beginPath(); miniCtx.roundRect(r.x, r.y, r.w, r.h, 7); miniCtx.fill();
      miniCtx.strokeStyle = visited.has(r.id) ? '#d8f5ff' : '#8494c5'; miniCtx.lineWidth = r.id === currentArea ? 2.5 : 1; miniCtx.stroke();
      miniCtx.globalAlpha = 1;
      const label = { base: 'BASE', observatory: 'TELESKOP', gear: 'GEAR', launch: 'ROKET' }[r.id];
      miniCtx.fillStyle = '#fff'; miniCtx.font = '900 7px Nunito'; miniCtx.textAlign = 'center'; miniCtx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 2);
    });
    const px = 8 + (player.x / WORLD.width) * (w - 16);
    const py = 5 + (player.y / WORLD.height) * (h - 10);
    miniCtx.save(); miniCtx.shadowColor = '#a9ffff'; miniCtx.shadowBlur = 7; miniCtx.fillStyle = '#fff'; miniCtx.beginPath(); miniCtx.arc(px, py, 4, 0, Math.PI * 2); miniCtx.fill(); miniCtx.restore();
  }

  function showToast(message, duration = 2600) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    toastTimer = duration;
  }

  function interact() {
    if (!isStarted || isPaused) return;
    const nearbyNpc = getNearbyNpc();
    if (nearbyNpc) { openNpcDialog(nearbyNpc); return; }
    const areaId = determineArea();
    if (areaId === 'corridor') {
      showToast('Terus berjalan untuk masuk ke area berikutnya! 🚀');
    } else {
      const area = areaById[areaId];
      showToast(`${area?.icon || '🌟'} Kamu berada di ${area?.name || 'Stasiun Galaksi'}. Cari teman galaksi untuk memulai misi!`);
    }
  }

  function updateCamera(dt) {
    const targetX = Math.max(0, Math.min(WORLD.width - view.width, player.x - view.width / 2));
    const targetY = Math.max(0, Math.min(WORLD.height - view.height, player.y - view.height / 2));
    const smooth = 1 - Math.pow(.001, dt);
    camera.x += (targetX - camera.x) * smooth;
    camera.y += (targetY - camera.y) * smooth;
  }

  function render(time) {
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.clearRect(0, 0, view.width, view.height);
    ctx.save(); ctx.translate(-camera.x, -camera.y);
    drawWorldBackground(time);
    drawWalls();
    drawObjects(time);
    drawNPCs(time);
    drawPlayer(time);
    ctx.restore();
    drawMiniMap();
  }

  function saveGame() {
    if (!isStarted) return;
    const payload = {
      profile, player: { x: player.x, y: player.y },
      visited: Array.from(visited), quests: { ...questStates }, xp, savedAt: Date.now()
    };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(payload)); } catch (error) { /* localStorage may be disabled */ }
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || !data.profile) return null;
      return data;
    } catch (error) { return null; }
  }

  function applyProfile(nextProfile) {
    profile = { ...profile, ...nextProfile };
    $('playerName').textContent = profile.name || 'Astronaut';
    $('playerClass').textContent = `Kelas ${profile.className || '1'}`;
    $('playerChipAvatar').textContent = profile.gender === 'boy' ? '👨‍🚀' : '👩‍🚀';
  }

  function startGame(event) {
    event.preventDefault();
    const name = $('nameInput').value.trim().slice(0, 18);
    const className = $('classInput').value.trim().slice(0, 16);
    if (!name || !className) {
      showToast('Isi nama dan kelas dulu, ya!');
      return;
    }
    applyProfile({ name, className, gender: selectedGender, color: selectedColor });
    const saved = loadSave();
    if (saved && saved.profile && saved.profile.name === name && saved.profile.className === className) {
      player.x = Number.isFinite(saved.player?.x) ? saved.player.x : 570;
      player.y = Number.isFinite(saved.player?.y) ? saved.player.y : 410;
      visited = new Set(Array.isArray(saved.visited) ? saved.visited : ['base']);
      visited.add('base'); xp = Number(saved.xp) || 0;
      npcDefs.forEach((npc) => {
        const savedStatus = saved.quests?.[npc.id];
        questStates[npc.id] = ['new', 'accepted', 'complete'].includes(savedStatus) ? savedStatus : 'new';
      });
    } else {
      player.x = 570; player.y = 410; visited = new Set(['base']); xp = 0;
      npcDefs.forEach((npc) => { questStates[npc.id] = 'new'; });
    }
    currentArea = determineArea();
    updateXpUI();
    $('areaName').textContent = areaById[currentArea]?.name || 'Koridor Galaksi';
    updateAreaProgress();
    updateQuestProgress();
    setupOverlay.style.display = 'none';
    isStarted = true;
    isPaused = false;
    showToast(`Selamat datang, ${profile.name}! Gunakan WASD atau joystick untuk bergerak.`, 3600);
    saveGame();
  }

  function chooseOptions() {
    document.querySelectorAll('.gender-choice').forEach((button) => {
      button.addEventListener('click', () => {
        selectedGender = button.dataset.gender;
        document.querySelectorAll('.gender-choice').forEach((item) => item.classList.toggle('selected', item === button));
      });
    });
    document.querySelectorAll('.color-swatch').forEach((button) => {
      button.addEventListener('click', () => {
        selectedColor = button.dataset.color;
        document.querySelectorAll('.color-swatch').forEach((item) => item.classList.toggle('selected', item === button));
      });
    });
  }

  function setupJoystick() {
    const maxRadius = 34;
    function setFromPointer(event) {
      const rect = joystick.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = event.clientX - cx;
      let dy = event.clientY - cy;
      const length = Math.hypot(dx, dy);
      if (length > maxRadius) { dx = dx / length * maxRadius; dy = dy / length * maxRadius; }
      joystickVector = { x: dx / maxRadius, y: dy / maxRadius };
      joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    }
    joystick.addEventListener('pointerdown', (event) => {
      event.preventDefault(); joystickPointer = event.pointerId;
      joystick.setPointerCapture(event.pointerId); setFromPointer(event);
    });
    joystick.addEventListener('pointermove', (event) => {
      if (joystickPointer === event.pointerId) { event.preventDefault(); setFromPointer(event); }
    });
    const release = (event) => {
      if (joystickPointer !== event.pointerId) return;
      joystickPointer = null; joystickVector = { x: 0, y: 0 };
      joystickKnob.style.transform = 'translate(-50%, -50%)';
    };
    joystick.addEventListener('pointerup', release);
    joystick.addEventListener('pointercancel', release);
    joystick.addEventListener('lostpointercapture', () => {
      joystickPointer = null; joystickVector = { x: 0, y: 0 };
      joystickKnob.style.transform = 'translate(-50%, -50%)';
    });
    $('interactButton').addEventListener('click', interact);
  }

  function handleKeyDown(event) {
    const code = event.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) event.preventDefault();
    keys[code] = true;
    if (!event.repeat && (code === 'KeyE' || code === 'Space') && !npcDialog.classList.contains('open')) interact();
    if (!event.repeat && code === 'Escape' && isStarted) {
      if (npcDialog.classList.contains('open')) { closeNpcDialog(); return; }
      isPaused = !isPaused;
      $('pauseChip').classList.toggle('show', isPaused);
      if (isPaused) showToast('Petualangan dijeda. Tekan Esc untuk lanjut.', 2200);
    }
  }
  function handleKeyUp(event) { keys[event.code] = false; }

  function frame(time) {
    if (!lastTime) lastTime = time;
    const dt = Math.min((time - lastTime) / 1000, .04);
    lastTime = time;
    if (isStarted) {
      if (!isPaused) {
        updatePlayer(dt);
        updateArea();
        updateCamera(dt);
        updateNpcHint();
        saveTimer += dt;
        if (saveTimer > 2.5) { saveGame(); saveTimer = 0; }
      }
      if (toastTimer > 0) {
        toastTimer -= dt * 1000;
        if (toastTimer <= 0) toastEl.classList.remove('show');
      }
    }
    render(time);
    requestAnimationFrame(frame);
  }

  function initSavedProfile() {
    const saved = loadSave();
    if (!saved) return;
    const p = saved.profile || {};
    $('nameInput').value = p.name || '';
    $('classInput').value = p.className || '1';
    selectedGender = p.gender || 'girl'; selectedColor = p.color || 'blue';
    document.querySelectorAll('.gender-choice').forEach((button) => button.classList.toggle('selected', button.dataset.gender === selectedGender));
    document.querySelectorAll('.color-swatch').forEach((button) => button.classList.toggle('selected', button.dataset.color === selectedColor));
    const submit = profileForm.querySelector('.start-button');
    if (submit) submit.innerHTML = 'LANJUTKAN PETUALANGAN <span>✦</span>';
  }

  function init() {
    resize();
    chooseOptions();
    setupJoystick();
    initSavedProfile();
    profileForm.addEventListener('submit', startGame);
    $('speakNpcButton').addEventListener('click', () => { if (activeNpc) speakEnglish(activeNpc.english); });
    $('acceptNpcQuest').addEventListener('click', acceptNpcQuest);
    $('closeNpcDialog').addEventListener('click', closeNpcDialog);
    npcDialog.addEventListener('click', (event) => { if (event.target === npcDialog) closeNpcDialog(); });
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp, { passive: true });
    window.addEventListener('blur', () => { keys = Object.create(null); joystickVector = { x: 0, y: 0 }; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { saveGame(); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } });
    updateAreaProgress();
    updateQuestProgress();
    requestAnimationFrame(frame);
  }

  init();
})();
