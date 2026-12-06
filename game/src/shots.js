// shots.js — screenshot presets (?shot=cover|cottage|yard|ending). Each one
// arranges a real, playable game state so the screenshots show the game itself:
// a painted scene, the character, usable hotspots, a dialogue line, and an
// inventory strip holding two objects.

import { state, giveItem } from './state.js';
import { changeScene, HOTSPOTS } from './hotspots.js';

export function applyShotPreset(name) {
  const f = state.flags;
  if (name === 'cover') {
    f.metTomas = true;
    f.teaGiven = true;
    f.keyGiven = true;
    f.shedOpen = true;
    f.oilTaken = true;
    f.scissorsTaken = true;
    giveItem('oilCan');
    giveItem('scissors');
    changeScene('lamp', 380, 420);
    state.selectedItem = 'oilCan';
    state.hoverHotspot = HOTSPOTS.lamp.find((h) => h.id === 'greatLamp');
    state.sayLine = {
      text: 'Wren: Oil first, then trim the wick, then the match. Tomas was very clear about the order.',
      until: Infinity,
    };
  } else if (name === 'cottage') {
    f.metTomas = true;
    f.kettleTaken = true;
    f.driftwoodTaken = true;
    giveItem('kettle');
    giveItem('driftwood');
    changeScene('cottage', 300, 420);
    state.dialogue = {
      speaker: 'Tomas',
      line: 'Tomas: The lamp\u2019s dry as a sermon, girl. Oil in the shed, wick wants trimming — but first, an old man wants his tea.',
      choices: [
        { label: 'About the lamp' },
        { label: 'About the tea' },
        { label: 'About the mail boat' },
        { label: 'About the gull' },
        { label: 'Back to work' },
      ],
    };
  } else if (name === 'yard') {
    f.metTomas = true;
    f.kettleTaken = true;
    giveItem('kettle');
    giveItem('driftwood');
    f.driftwoodTaken = true;
    changeScene('yard', 300, 414);
    state.wren.walking = true;
    state.wren.walkPhase = 1.2;
    state.wren.facing = 1;
    state.sayLine = {
      text: 'Wren: Well water, driftwood fire, one pot of tea — then Tomas talks keys.',
      until: Infinity,
    };
  } else if (name === 'ending') {
    f.metTomas = true;
    f.teaGiven = true;
    f.keyGiven = true;
    f.lampOiled = true;
    f.wickTrimmed = true;
    f.matchesDry = true;
    f.lampLit = true;
    f.crankTurned = true;
    f.won = true;
    giveItem('brassKey');
    giveItem('dryMatches');
    changeScene('yard', 320, 414);
    state.endingAt = -10;
    state.sayLine = {
      text: 'Wren: The beam sweeps out — and the mail boat turns toward it. Safe.',
      until: Infinity,
    };
  }
}
