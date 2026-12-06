// dialogue.js — conversations with Tomas. He remembers what Wren has done:
// his lines and topics change after the tea, after the key, and after the light.

import { state, say, giveItem } from './state.js';
import { playChime } from './audio.js';

export function openTomasDialogue() {
  const f = state.flags;
  let greeting;
  if (!f.metTomas) {
    f.metTomas = true;
    greeting = 'Tomas: Wren? That you, girl? The lamp\u2019s out and my bones are too old for the stairs tonight.';
  } else if (f.crankTurned) {
    greeting = 'Tomas: Listen to that beam turn. Forty years I kept that light, and tonight you kept it for me.';
  } else if (f.teaGiven) {
    greeting = 'Tomas: Ah, that tea went down like spring rain. Now — oil, wick, match. In that order, mind.';
  } else if (f.teaBrewed) {
    greeting = 'Tomas: Is that tea I smell? Bring it here before the storm drinks it.';
  } else {
    greeting = 'Tomas: Still no tea, and the mail boat still coming. Priorities, girl.';
  }
  state.dialogue = { speaker: 'Tomas', line: greeting, choices: tomasChoices() };
}

function tomasChoices() {
  const f = state.flags;
  const choices = [];
  if (!f.teaGiven) {
    choices.push({
      label: 'About the lamp',
      reply: 'Tomas: She\u2019s dry as a sermon. Oil can\u2019s in the shed, wick wants trimming, and my matches got damp. A keeper\u2019s work, all of it.',
    });
    choices.push({
      label: 'About the tea',
      reply: 'Tomas: Kettle\u2019s by the stove. Well water, driftwood fire, and don\u2019t you dare let it stew. Then we\u2019ll talk keys.',
    });
  } else {
    choices.push({
      label: 'About the lamp',
      reply: 'Tomas: Shed key\u2019s yours now. Oil first, trim the wick with the drawer scissors, dry those matches by my stove. Then strike.',
    });
  }
  if (!f.askedAboutBoat) {
    choices.push({
      label: 'About the mail boat',
      reply: 'Tomas: She threads the rocks at dusk with letters for three islands. No light, no letters. Worse, maybe.',
      onPick: () => { state.flags.askedAboutBoat = true; },
    });
  }
  if (!f.askedAboutGull) {
    choices.push({
      label: 'About the gull',
      reply: 'Tomas: That gull nests where she pleases and judges us all. Leave her be; she was here before the tower.',
      onPick: () => { state.flags.askedAboutGull = true; },
    });
  }
  choices.push({ label: 'Back to work', reply: null, closes: true });
  return choices;
}

export function pickChoice(index) {
  const d = state.dialogue;
  if (!d) return;
  const choice = d.choices[index];
  if (!choice) return;
  if (choice.onPick) choice.onPick();
  if (choice.closes) {
    state.dialogue = null;
    return;
  }
  d.line = choice.reply;
  d.choices = tomasChoices();
}

export function giveTeaToTomas() {
  const f = state.flags;
  f.teaGiven = true;
  f.keyGiven = true;
  giveItem('brassKey');
  playChime();
  state.dialogue = {
    speaker: 'Tomas',
    line: 'Tomas: …That\u2019s proper tea. Here — the shed key. Oil can\u2019s inside. And Wren? Thank you.',
    choices: tomasChoices(),
  };
}

export function drawDialogue(ctx) {
  const d = state.dialogue;
  if (!d) return;
  const boxY = 360;
  ctx.fillStyle = 'rgba(10,18,28,0.92)';
  ctx.fillRect(40, boxY, 880, 104);
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, boxY, 880, 104);

  ctx.fillStyle = '#ffc460';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(d.speaker.toUpperCase(), 60, boxY + 24);

  ctx.fillStyle = '#eef3f7';
  ctx.font = '16px Georgia, serif';
  wrapText(ctx, d.line, 60, boxY + 44, 840, 19);

  d.choices.forEach((choice, i) => {
    const x = 60 + (i % 3) * 295;
    const y = boxY + 80 + Math.floor(i / 3) * 18;
    ctx.fillStyle = '#9fd0ff';
    ctx.font = '15px Georgia, serif';
    ctx.fillText(`${i + 1}. ${choice.label}`, x, y);
  });
}

export function dialogueChoiceAt(x, y) {
  const d = state.dialogue;
  if (!d) return -1;
  const boxY = 360;
  for (let i = 0; i < d.choices.length; i++) {
    const cx = 60 + (i % 3) * 295;
    const cy = boxY + 80 + Math.floor(i / 3) * 18;
    if (x >= cx - 6 && x <= cx + 285 && y >= cy - 16 && y <= cy + 6) return i;
  }
  return -1;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

export function sayFromWren(text) {
  say(`Wren: ${text}`);
}
