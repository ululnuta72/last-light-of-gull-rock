// inventory.js — the objects Wren can carry, their painted icons, and the
// inventory strip along the bottom of the screen.

import { state } from './state.js';

export const ITEMS = {
  kettle: { name: 'kettle', look: 'The cottage kettle. Tomas drinks tea strong enough to stand a spoon in.' },
  kettleWater: { name: 'kettle of water', look: 'Filled at the well. Now it wants a lit stove.' },
  driftwood: { name: 'driftwood', look: 'Dry driftwood from the yard pile. It will catch fast.' },
  brassKey: { name: 'brass key', look: 'Tomas\u2019s shed key, warm from his pocket.' },
  oilCan: { name: 'oil can', look: 'Lamp oil, full to the brim. The great lamp drinks deep.' },
  scissors: { name: 'wick scissors', look: 'Short, stout scissors for trimming a charred wick.' },
  dampMatches: { name: 'damp matches', look: 'The matches are damp. They will never strike like this.' },
  dryMatches: { name: 'dry matches', look: 'Dried by the stove. One good strike is all the lamp needs.' },
};

export const STRIP_Y = 470;
export const SLOT = 64;

export function itemAt(x, y) {
  if (y < STRIP_Y + 8 || y > STRIP_Y + 8 + SLOT) return null;
  const i = Math.floor((x - 16) / (SLOT + 8));
  if (i < 0 || i >= state.inventory.length) return null;
  const slotX = 16 + i * (SLOT + 8);
  if (x > slotX + SLOT) return null;
  return state.inventory[i];
}

export function drawInventoryStrip(ctx) {
  ctx.fillStyle = '#101a24';
  ctx.fillRect(0, STRIP_Y, 960, 70);
  ctx.strokeStyle = '#31465c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, STRIP_Y);
  ctx.lineTo(960, STRIP_Y);
  ctx.stroke();

  state.inventory.forEach((id, i) => {
    const x = 16 + i * (SLOT + 8);
    const y = STRIP_Y + 8;
    const selected = state.selectedItem === id;
    ctx.fillStyle = selected ? '#3d5a74' : '#1b2a3a';
    ctx.fillRect(x, y, SLOT, SLOT - 8);
    ctx.strokeStyle = selected ? '#ffc460' : '#41597a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.strokeRect(x, y, SLOT, SLOT - 8);
    drawItemIcon(ctx, id, x + SLOT / 2, y + (SLOT - 8) / 2);
  });

  if (state.inventory.length === 0) {
    ctx.fillStyle = '#5f7488';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('empty pockets', 16, STRIP_Y + 40);
  }
}

export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'kettle' || id === 'kettleWater') {
    ctx.fillStyle = '#8fa5b3';
    ctx.beginPath();
    ctx.ellipse(0, 4, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(13, 0);
    ctx.lineTo(24, -8);
    ctx.lineTo(14, 8);
    ctx.fill();
    ctx.strokeStyle = '#8fa5b3';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -8, 10, Math.PI, Math.PI * 2);
    ctx.stroke();
    if (id === 'kettleWater') {
      ctx.fillStyle = '#5fb2e8';
      ctx.beginPath();
      ctx.ellipse(0, 6, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'driftwood') {
    ctx.strokeStyle = '#b8a583';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, 6);
    ctx.lineTo(18, -4);
    ctx.moveTo(-14, 12);
    ctx.lineTo(20, 6);
    ctx.stroke();
  } else if (id === 'brassKey') {
    ctx.strokeStyle = '#e8b13c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-10, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 8);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 10);
    ctx.stroke();
  } else if (id === 'oilCan') {
    ctx.fillStyle = '#b87333';
    ctx.fillRect(-11, -8, 22, 24);
    ctx.fillRect(-3, -16, 6, 8);
    ctx.fillStyle = '#8a5524';
    ctx.fillRect(-11, 2, 22, 4);
  } else if (id === 'scissors') {
    ctx.strokeStyle = '#c8d4de';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(12, 10);
    ctx.moveTo(14, -14);
    ctx.lineTo(-12, 10);
    ctx.stroke();
    ctx.strokeStyle = '#c23b2e';
    ctx.beginPath();
    ctx.arc(-14, 14, 5, 0, Math.PI * 2);
    ctx.arc(14, 14, 5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (id === 'dampMatches' || id === 'dryMatches') {
    ctx.fillStyle = id === 'dryMatches' ? '#b03a30' : '#6e3a34';
    ctx.fillRect(-16, -8, 32, 16);
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(-12, -4, 24, 4);
    ctx.fillStyle = id === 'dryMatches' ? '#ffc460' : '#5f7488';
    ctx.beginPath();
    ctx.arc(0, -12, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
