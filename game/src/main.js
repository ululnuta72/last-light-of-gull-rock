// main.js — the game loop and input: click to walk, click a hotspot to use it,
// select an inventory object then a hotspot to combine them. Keyboard walks
// with the arrows, Space uses the nearest hotspot, Esc puts an object down.

import { state, objectiveText } from './state.js';
import { drawScene, SCENE_NAMES } from './scenes.js';
import { HOTSPOTS, hotspotAt, drawHotspotHighlight } from './hotspots.js';
import { ITEMS, itemAt, drawInventoryStrip } from './inventory.js';
import { drawDialogue, dialogueChoiceAt, pickChoice } from './dialogue.js';
import { ensureAudio, playClick, playStep } from './audio.js';
import { applyShotPreset } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShotPreset(shot);
state.startedAt = performance.now();

const WALK_SPEED = 210;
let lastStepPhase = 0;

function verbLine() {
  if (state.dialogue) return 'Choose a reply — click it, or press its number';
  const item = state.selectedItem ? ITEMS[state.selectedItem].name : null;
  if (state.hoverItem) return `Look at ${ITEMS[state.hoverItem].name}`;
  if (state.hoverHotspot) {
    if (item && state.hoverHotspot.id === 'greatLamp') return state.hoverHotspot.verb();
    if (item) return `Use ${item} with ${state.hoverHotspot.name}`;
    return state.hoverHotspot.verb();
  }
  if (item) return `Use ${item} with …`;
  return 'Walk to';
}

function draw() {
  ctx.clearRect(0, 0, 960, 540);
  drawScene(ctx);
  drawHotspotHighlight(ctx);
  drawTopBar();
  drawSayLine();
  drawDialogue(ctx);
  drawInventoryStrip(ctx);
  drawVerbLine();
  if (state.flags.won) drawEndingCard();
}

function drawTopBar() {
  ctx.fillStyle = 'rgba(10,18,28,0.78)';
  ctx.fillRect(0, 0, 960, 40);
  ctx.fillStyle = '#ffc460';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(SCENE_NAMES[state.scene], 16, 26);
  ctx.fillStyle = '#cfe0ec';
  ctx.font = 'italic 14px Georgia, serif';
  const objective = objectiveText();
  ctx.fillText(objective, 960 - ctx.measureText(objective).width - 16, 26);
}

function drawVerbLine() {
  ctx.fillStyle = '#e8f2fa';
  ctx.font = '16px Georgia, serif';
  const text = verbLine();
  ctx.fillText(text, 960 - ctx.measureText(text).width - 16, 500);
}

function drawSayLine() {
  const s = state.sayLine;
  if (!s || state.time > s.until || state.dialogue) return;
  ctx.font = '16px Georgia, serif';
  const w = Math.min(840, ctx.measureText(s.text).width + 32);
  const x = (960 - w) / 2;
  ctx.fillStyle = 'rgba(10,18,28,0.88)';
  ctx.fillRect(x, 52, w, 40);
  ctx.strokeStyle = '#41597a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, 52, w, 40);
  ctx.fillStyle = '#f4ecd8';
  ctx.fillText(s.text, x + 16, 78, w - 32);
}

function drawEndingCard() {
  if (state.time - state.endingAt < 2.5 && !shot) return;
  const seconds = Math.max(1, Math.round((performance.now() - state.startedAt) / 1000));
  ctx.fillStyle = 'rgba(8,14,22,0.82)';
  ctx.fillRect(230, 150, 500, 200);
  ctx.strokeStyle = '#ffc460';
  ctx.lineWidth = 2;
  ctx.strokeRect(230, 150, 500, 200);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('The light turns.', 330, 205);
  ctx.fillStyle = '#e8f2fa';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('The mail boat threads the rocks and sails on,', 300, 240);
  ctx.fillText('letters for three islands safe aboard.', 322, 264);
  ctx.fillText(`Kept in ${seconds} seconds · ${state.clicks} clicks`, 352, 300);
  ctx.fillStyle = '#9fd0ff';
  ctx.fillText('Click anywhere to keep exploring Gull Rock', 316, 330);
}

function update(dt) {
  state.time += dt;
  const w = state.wren;
  if (w.walking) {
    const dx = w.targetX - w.x;
    const dy = w.targetY - w.y;
    const dist = Math.hypot(dx, dy);
    const step = WALK_SPEED * dt;
    if (dist <= step || dist < 2) {
      w.x = w.targetX;
      w.y = w.targetY;
      w.walking = false;
      if (state.pendingAction) {
        const action = state.pendingAction;
        state.pendingAction = null;
        action();
      }
    } else {
      w.x += (dx / dist) * step;
      w.y += (dy / dist) * step;
      w.facing = dx < 0 ? -1 : 1;
      w.walkPhase += dt * 11;
      if (Math.floor(w.walkPhase / Math.PI) !== Math.floor(lastStepPhase / Math.PI)) playStep();
      lastStepPhase = w.walkPhase;
    }
  }
}

function walkTo(x, y, then) {
  const w = state.wren;
  w.targetX = Math.max(30, Math.min(930, x));
  w.targetY = Math.max(350, Math.min(452, y));
  w.walking = true;
  state.pendingAction = then || null;
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 960,
    y: ((event.clientY - rect.top) / rect.height) * 540,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = canvasPos(event);
  state.hoverItem = itemAt(x, y);
  state.hoverHotspot = state.hoverItem ? null : hotspotAt(x, y);
  canvas.style.cursor = state.hoverHotspot || state.hoverItem ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  ensureAudio();
  state.clicks++;
  const { x, y } = canvasPos(event);

  if (state.dialogue) {
    const choice = dialogueChoiceAt(x, y);
    if (choice >= 0) {
      playClick();
      pickChoice(choice);
    }
    return;
  }

  const item = itemAt(x, y);
  if (item) {
    playClick();
    if (state.selectedItem === item) {
      state.selectedItem = null;
      state.sayLine = { text: `Wren: ${ITEMS[item].look}`, until: state.time + 3.4 };
    } else {
      state.selectedItem = item;
    }
    return;
  }

  const hotspot = hotspotAt(x, y);
  if (hotspot) {
    playClick();
    const useItem = state.selectedItem;
    walkTo(hotspot.walkTo[0], hotspot.walkTo[1], () => {
      state.selectedItem = null;
      hotspot.use(useItem);
    });
    return;
  }

  if (y < 470) {
    state.selectedItem = null;
    walkTo(x, y);
  }
});

window.addEventListener('keydown', (event) => {
  ensureAudio();
  const w = state.wren;
  if (state.dialogue && /^[1-9]$/.test(event.key)) {
    pickChoice(Number(event.key) - 1);
    return;
  }
  if (event.key === 'Escape') {
    state.selectedItem = null;
    state.dialogue = null;
    return;
  }
  const step = 46;
  if (event.key === 'ArrowLeft' || event.key === 'a') walkTo(w.x - step, w.y);
  else if (event.key === 'ArrowRight' || event.key === 'd') walkTo(w.x + step, w.y);
  else if (event.key === 'ArrowUp' || event.key === 'w') walkTo(w.x, w.y - 22);
  else if (event.key === 'ArrowDown' || event.key === 's') walkTo(w.x, w.y + 22);
  else if (event.key === ' ') {
    event.preventDefault();
    const list = HOTSPOTS[state.scene] || [];
    let best = null;
    let bestDist = Infinity;
    for (const h of list) {
      const d = Math.hypot(h.walkTo[0] - w.x, h.walkTo[1] - w.y);
      if (d < bestDist) { bestDist = d; best = h; }
    }
    if (best) {
      const useItem = state.selectedItem;
      walkTo(best.walkTo[0], best.walkTo[1], () => {
        state.selectedItem = null;
        best.use(useItem);
      });
    }
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
