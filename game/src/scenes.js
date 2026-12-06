// scenes.js — paints the three places of Gull Rock: the lighthouse yard at storm
// dusk, Tomas's cottage, and the lamp room. Every scene is drawn from gradients
// and shapes, with one clear focal point and weather that keeps moving.

import { state } from './state.js';
import { drawWren, drawTomas } from './character.js';

export const SCENE_NAMES = {
  yard: 'Gull Rock — the yard',
  cottage: "Tomas's cottage",
  lamp: 'The lamp room',
};

export function drawScene(ctx) {
  if (state.scene === 'yard') drawYard(ctx);
  else if (state.scene === 'cottage') drawCottage(ctx);
  else drawLampRoom(ctx);
  drawWren(ctx, state.wren, state.time);
  drawWeather(ctx);
}

function skyGradient(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, 470);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 960, 470);
}

function drawSea(ctx, y, time, lit) {
  const g = ctx.createLinearGradient(0, y, 0, 470);
  g.addColorStop(0, '#274b5e');
  g.addColorStop(1, '#12242f');
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 960, 470 - y);
  ctx.strokeStyle = 'rgba(220,238,248,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const wy = y + 14 + i * 16;
    ctx.beginPath();
    for (let x = 0; x <= 960; x += 24) {
      const yy = wy + Math.sin(x * 0.02 + time * 1.6 + i) * 2.4;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // the mail boat, closer once the light turns
  const bx = lit ? 700 + Math.sin(time * 0.4) * 6 : 640 + Math.sin(time * 0.7) * 10;
  const by = y + 40 + Math.sin(time * 1.3) * 3;
  ctx.fillStyle = '#0d1821';
  ctx.beginPath();
  ctx.moveTo(bx - 34, by);
  ctx.lineTo(bx + 34, by);
  ctx.lineTo(bx + 22, by + 12);
  ctx.lineTo(bx - 22, by + 12);
  ctx.fill();
  ctx.fillRect(bx - 3, by - 26, 5, 26);
  ctx.fillStyle = lit ? '#ffd98a' : '#8fa5b3';
  ctx.fillRect(bx - 12, by - 10, 10, 8);
}

function drawLighthouseTower(ctx, x, baseY, lampOn) {
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(x - 34, baseY);
  ctx.lineTo(x - 24, baseY - 250);
  ctx.lineTo(x + 24, baseY - 250);
  ctx.lineTo(x + 34, baseY);
  ctx.fill();
  ctx.fillStyle = '#b03a30';
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 60);
  ctx.lineTo(x + 30, baseY - 60);
  ctx.lineTo(x + 28, baseY - 110);
  ctx.lineTo(x - 28, baseY - 110);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 26, baseY - 170);
  ctx.lineTo(x + 26, baseY - 170);
  ctx.lineTo(x + 24, baseY - 215);
  ctx.lineTo(x - 24, baseY - 215);
  ctx.fill();
  // lamp housing
  ctx.fillStyle = '#1c2733';
  ctx.fillRect(x - 26, baseY - 282, 52, 34);
  ctx.beginPath();
  ctx.moveTo(x - 32, baseY - 282);
  ctx.lineTo(x, baseY - 308);
  ctx.lineTo(x + 32, baseY - 282);
  ctx.fill();
  if (lampOn) {
    const glow = ctx.createRadialGradient(x, baseY - 265, 4, x, baseY - 265, 90);
    glow.addColorStop(0, 'rgba(255,214,120,0.85)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, baseY - 265, 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(x - 14, baseY - 276, 28, 22);
    // sweeping beam
    const angle = Math.sin(state.time * 0.5) * 0.35;
    ctx.save();
    ctx.translate(x, baseY - 265);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 560, 0);
    beam.addColorStop(0, 'rgba(255,226,150,0.4)');
    beam.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(560, -46);
    ctx.lineTo(560, 46);
    ctx.lineTo(0, 6);
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = '#3d4c5a';
    ctx.fillRect(x - 14, baseY - 276, 28, 22);
  }
  // door
  ctx.fillStyle = '#4a3320';
  ctx.fillRect(x - 12, baseY - 52, 24, 52);
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.arc(x + 7, baseY - 26, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawYard(ctx) {
  const f = state.flags;
  skyGradient(ctx, '#1d2f45', '#3c5a74', '#7d8f96');
  // low storm sun
  ctx.fillStyle = 'rgba(255,190,110,0.75)';
  ctx.beginPath();
  ctx.arc(830, 120, 30, 0, Math.PI * 2);
  ctx.fill();
  drawSea(ctx, 250, state.time, f.crankTurned);
  // rocky ground
  ctx.fillStyle = '#3a3f3a';
  ctx.fillRect(0, 350, 960, 120);
  ctx.fillStyle = '#2e332e';
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.lineTo(960, 338);
  ctx.lineTo(960, 470);
  ctx.lineTo(0, 470);
  ctx.fill();
  ctx.fillStyle = '#565b50';
  for (let i = 0; i < 26; i++) {
    const rx = (i * 173) % 940 + 8;
    const ry = 360 + ((i * 67) % 95);
    ctx.beginPath();
    ctx.ellipse(rx, ry, 12 + (i % 4) * 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // path
  ctx.fillStyle = '#6d6a58';
  ctx.beginPath();
  ctx.moveTo(120, 470);
  ctx.quadraticCurveTo(320, 400, 560, 392);
  ctx.lineTo(580, 406);
  ctx.quadraticCurveTo(340, 420, 210, 470);
  ctx.fill();

  drawLighthouseTower(ctx, 140, 360, f.crankTurned);

  // cottage
  ctx.fillStyle = '#7a5c3e';
  ctx.fillRect(560, 262, 190, 110);
  ctx.fillStyle = '#4c3423';
  ctx.beginPath();
  ctx.moveTo(548, 264);
  ctx.lineTo(655, 214);
  ctx.lineTo(762, 264);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(592, 288, 30, 26);
  ctx.fillRect(688, 288, 30, 26);
  ctx.strokeStyle = '#4c3423';
  ctx.lineWidth = 3;
  ctx.strokeRect(592, 288, 30, 26);
  ctx.strokeRect(688, 288, 30, 26);
  ctx.fillStyle = '#3d2a18';
  ctx.fillRect(640, 300, 30, 72);
  // chimney smoke
  ctx.fillStyle = 'rgba(225,230,235,0.4)';
  for (let i = 0; i < 4; i++) {
    const rise = (state.time * 12 + i * 22) % 88;
    ctx.beginPath();
    ctx.arc(716 + rise * 0.4, 226 - rise, 6 + rise * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  // shed
  ctx.fillStyle = '#5d4a33';
  ctx.fillRect(800, 296, 96, 76);
  ctx.fillStyle = '#3c2d1d';
  ctx.beginPath();
  ctx.moveTo(792, 298);
  ctx.lineTo(848, 268);
  ctx.lineTo(904, 298);
  ctx.fill();
  ctx.fillStyle = f.shedOpen ? '#191008' : '#4a3823';
  ctx.fillRect(830, 312, 36, 60);
  if (!f.shedOpen) {
    ctx.fillStyle = '#c9a24d';
    ctx.fillRect(844, 336, 9, 11);
  } else if (!f.oilTaken) {
    ctx.fillStyle = '#b87333';
    ctx.fillRect(840, 340, 16, 22);
    ctx.fillRect(846, 332, 5, 8);
  }

  // well
  ctx.fillStyle = '#6b6f6b';
  ctx.fillRect(372, 330, 56, 42);
  ctx.fillStyle = '#22282c';
  ctx.beginPath();
  ctx.ellipse(400, 332, 24, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3823';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(378, 332);
  ctx.lineTo(378, 292);
  ctx.moveTo(422, 332);
  ctx.lineTo(422, 292);
  ctx.moveTo(370, 292);
  ctx.lineTo(430, 292);
  ctx.stroke();
  ctx.strokeStyle = '#cbbf9f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(400, 292);
  ctx.lineTo(400, 318);
  ctx.stroke();
  ctx.fillStyle = '#7d5a33';
  ctx.fillRect(392, 316, 16, 12);

  // driftwood pile
  if (!f.driftwoodTaken) {
    ctx.strokeStyle = '#9a8a72';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(462, 398);
    ctx.lineTo(512, 390);
    ctx.moveTo(468, 406);
    ctx.lineTo(520, 402);
    ctx.moveTo(478, 392);
    ctx.lineTo(516, 384);
    ctx.stroke();
  }

  // gull nest on the rocks
  ctx.fillStyle = '#8a7a5c';
  ctx.beginPath();
  ctx.ellipse(884, 408, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath();
  ctx.ellipse(884, 400, 13, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b13c';
  ctx.beginPath();
  ctx.moveTo(896, 398);
  ctx.lineTo(904, 400);
  ctx.lineTo(896, 402);
  ctx.fill();
}

function drawCottage(ctx) {
  const f = state.flags;
  skyGradient(ctx, '#3d2b1c', '#54402a', '#6b5136');
  // plank wall
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let x = 40; x < 960; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 470);
    ctx.stroke();
  }
  // floor
  ctx.fillStyle = '#4a3823';
  ctx.fillRect(0, 392, 960, 78);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let x = 0; x < 960; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 392);
    ctx.lineTo(x - 30, 470);
    ctx.stroke();
  }
  // window with storm light
  ctx.fillStyle = '#7d96a8';
  ctx.fillRect(760, 70, 130, 130);
  ctx.strokeStyle = '#2e2013';
  ctx.lineWidth = 6;
  ctx.strokeRect(760, 70, 130, 130);
  ctx.beginPath();
  ctx.moveTo(825, 70);
  ctx.lineTo(825, 200);
  ctx.moveTo(760, 135);
  ctx.lineTo(890, 135);
  ctx.stroke();

  // stove
  ctx.fillStyle = '#23282d';
  ctx.fillRect(120, 300, 110, 92);
  ctx.fillRect(164, 210, 22, 92);
  ctx.fillStyle = f.stoveLit ? '#ff9a3c' : '#11151a';
  ctx.fillRect(142, 330, 66, 44);
  if (f.stoveLit) {
    ctx.fillStyle = 'rgba(255,170,70,0.35)';
    ctx.beginPath();
    ctx.arc(175, 350, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    for (let i = 0; i < 3; i++) {
      const fh = 16 + Math.sin(state.time * 7 + i * 2) * 5;
      ctx.beginPath();
      ctx.moveTo(152 + i * 20, 372);
      ctx.lineTo(160 + i * 20, 372 - fh);
      ctx.lineTo(168 + i * 20, 372);
      ctx.fill();
    }
  }
  // kettle: on the stove before Wren takes it, and again while the tea brews
  if (!f.kettleTaken) drawKettle(ctx, 175, 300);
  if (f.kettleFilled && f.stoveLit && !f.teaBrewed) drawKettle(ctx, 175, 300);
  if (f.teaBrewed && !f.teaGiven) drawKettle(ctx, 175, 300);

  // mantel with matches
  ctx.fillStyle = '#5d4326';
  ctx.fillRect(300, 196, 180, 12);
  if (!f.matchesTaken) {
    ctx.fillStyle = '#b03a30';
    ctx.fillRect(356, 180, 34, 16);
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(360, 184, 26, 4);
  }
  ctx.fillStyle = '#c9a24d';
  ctx.fillRect(316, 178, 8, 18);
  ctx.fillRect(440, 178, 8, 18);

  // drawer cabinet
  ctx.fillStyle = '#6b4c2c';
  ctx.fillRect(520, 300, 120, 92);
  ctx.strokeStyle = '#3d2a18';
  ctx.lineWidth = 3;
  ctx.strokeRect(532, 314, 96, 30);
  ctx.strokeRect(532, 352, 96, 30);
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.arc(580, 329, 4, 0, Math.PI * 2);
  ctx.arc(580, 367, 4, 0, Math.PI * 2);
  ctx.fill();

  // table with the letter
  ctx.fillStyle = '#5d4326';
  ctx.fillRect(676, 330, 150, 10);
  ctx.fillRect(686, 340, 10, 52);
  ctx.fillRect(806, 340, 10, 52);
  ctx.fillStyle = '#efe6cf';
  ctx.fillRect(706, 318, 52, 14);
  ctx.strokeStyle = '#9a8a72';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(712, 324);
  ctx.lineTo(752, 324);
  ctx.moveTo(712, 328);
  ctx.lineTo(744, 328);
  ctx.stroke();

  // coat hook
  ctx.strokeStyle = '#2e2013';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(92, 120);
  ctx.lineTo(92, 140);
  ctx.stroke();
  ctx.fillStyle = '#3f5a4a';
  ctx.beginPath();
  ctx.moveTo(74, 140);
  ctx.lineTo(110, 140);
  ctx.lineTo(116, 216);
  ctx.lineTo(68, 216);
  ctx.fill();

  drawTomas(ctx, 430, 408, state.time, f.teaGiven ? 'tea' : 'cold');
}

function drawKettle(ctx, x, y) {
  ctx.fillStyle = '#39424c';
  ctx.beginPath();
  ctx.ellipse(x, y - 8, 20, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 16, y - 12);
  ctx.lineTo(x + 30, y - 20);
  ctx.lineTo(x + 18, y - 4);
  ctx.fill();
  ctx.strokeStyle = '#39424c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 20, 12, Math.PI, Math.PI * 2);
  ctx.stroke();
  if (state.flags.teaBrewed) {
    ctx.fillStyle = 'rgba(240,240,240,0.5)';
    ctx.beginPath();
    ctx.arc(x + 30, y - 30 - (state.time * 10) % 16, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLampRoom(ctx) {
  const f = state.flags;
  skyGradient(ctx, '#243447', '#33465c', '#42566b');
  // iron floor
  ctx.fillStyle = '#2b333c';
  ctx.fillRect(0, 392, 960, 78);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  for (let x = 0; x < 960; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 392);
    ctx.lineTo(x - 24, 470);
    ctx.stroke();
  }
  // glass panes and the sea beyond, clipped to the window band
  ctx.fillStyle = '#5f7d92';
  ctx.fillRect(60, 40, 840, 190);
  ctx.save();
  ctx.beginPath();
  ctx.rect(60, 40, 840, 190);
  ctx.clip();
  drawSea(ctx, 150, state.time, f.crankTurned);
  ctx.restore();
  ctx.strokeStyle = '#141d26';
  ctx.lineWidth = 8;
  for (let x = 60; x <= 900; x += 105) {
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.lineTo(x, 230);
    ctx.stroke();
  }
  ctx.strokeRect(60, 40, 840, 190);

  // the great lamp — the focal point
  const lx = 480;
  const ly = 300;
  if (f.lampLit) {
    const glow = ctx.createRadialGradient(lx, ly - 60, 8, lx, ly - 60, 240);
    glow.addColorStop(0, 'rgba(255,222,140,0.55)');
    glow.addColorStop(1, 'rgba(255,222,140,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly - 60, 240, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1c2733';
  ctx.fillRect(lx - 34, ly - 6, 68, 14);
  ctx.fillRect(lx - 8, ly - 60, 16, 56);
  // Fresnel lens rings
  for (let i = 0; i < 5; i++) {
    const w = 58 - Math.abs(i - 2) * 7;
    ctx.fillStyle = f.lampLit ? '#ffe9a8' : '#8fa5b3';
    ctx.fillRect(lx - w / 2, ly - 118 + i * 13, w, 10);
    ctx.strokeStyle = '#c9a24d';
    ctx.lineWidth = 2;
    ctx.strokeRect(lx - w / 2, ly - 118 + i * 13, w, 10);
  }
  if (f.lampLit) {
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(lx, ly - 84, 12 + Math.sin(state.time * 9) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly - 120);
  ctx.lineTo(lx, ly - 146);
  ctx.lineTo(lx + 34, ly - 120);
  ctx.fill();
  // oil reservoir gauge
  ctx.fillStyle = '#141d26';
  ctx.fillRect(lx - 44, ly + 10, 88, 10);
  ctx.fillStyle = f.lampOiled ? '#d98a2b' : '#3d4c5a';
  ctx.fillRect(lx - 44, ly + 10, f.lampOiled ? 88 : 8, 10);

  // crank wheel
  const cx = 712;
  const cy = 316;
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.stroke();
  const rot = f.crankTurned ? state.time * 0.8 : 0.4;
  for (let i = 0; i < 4; i++) {
    const a = rot + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();

  // logbook desk
  ctx.fillStyle = '#4a3823';
  ctx.fillRect(150, 330, 130, 10);
  ctx.fillRect(160, 340, 10, 52);
  ctx.fillRect(260, 340, 10, 52);
  ctx.fillStyle = '#efe6cf';
  ctx.fillRect(182, 318, 66, 14);
  ctx.strokeStyle = '#9a8a72';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(188, 324);
  ctx.lineTo(242, 324);
  ctx.moveTo(188, 328);
  ctx.lineTo(234, 328);
  ctx.stroke();

  // stair down
  ctx.fillStyle = '#141d26';
  ctx.fillRect(830, 300, 70, 92);
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 3;
  ctx.strokeRect(830, 300, 70, 92);
}

function drawWeather(ctx) {
  if (state.scene !== 'yard') return;
  // wind-blown rain streaks, stronger before the lamp is lit
  const count = state.flags.crankTurned ? 26 : 60;
  ctx.strokeStyle = 'rgba(200,220,235,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const x = ((i * 137 + state.time * 420) % 1000) - 20;
    const y = ((i * 89 + state.time * 520) % 470);
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 16);
  }
  ctx.stroke();
}
