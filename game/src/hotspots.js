// hotspots.js — everything in Gull Rock that answers a click, and the puzzle
// logic behind each one. Every solution comes from the story Tomas tells:
// tea first, then the key, then oil, wick and a dry match in that order.

import { state, say, hasItem, giveItem, takeItem } from './state.js';
import { openTomasDialogue, giveTeaToTomas } from './dialogue.js';
import { playChime, playMatchStrike, playKettleWhistle } from './audio.js';

export const HOTSPOTS = {
  yard: [
    {
      id: 'lighthouseDoor', name: 'lighthouse door', rect: [118, 300, 46, 62], walkTo: [150, 410],
      verb: () => 'Climb to the lamp room',
      use: () => changeScene('lamp', 840, 420),
    },
    {
      id: 'cottageDoor', name: 'cottage door', rect: [634, 296, 44, 76], walkTo: [650, 412],
      verb: () => "Enter Tomas's cottage",
      use: () => changeScene('cottage', 120, 420),
    },
    {
      id: 'well', name: 'well', rect: [366, 286, 68, 88], walkTo: [400, 420],
      verb: () => (hasItem('kettle') ? 'Fill the kettle at the well' : 'Look into the well'),
      use: (item) => {
        if (item === 'kettle' || hasItem('kettle')) {
          takeItem('kettle');
          giveItem('kettleWater');
          state.flags.kettleFilled = true;
          playChime();
          say('Wren: Filled. Well water, cold as the sea\u2019s temper.');
        } else {
          say('Wren: The well water is black and still. The kettle is in the cottage.');
        }
      },
    },
    {
      id: 'shed', name: 'shed', rect: [796, 266, 108, 106], walkTo: [840, 420],
      verb: () => (state.flags.shedOpen ? 'Take the oil can' : 'Open the shed'),
      use: (item) => {
        const f = state.flags;
        if (!f.shedOpen) {
          if (item === 'brassKey' || hasItem('brassKey')) {
            f.shedOpen = true;
            playChime();
            say('Wren: The brass key turns like it remembers the way.');
          } else {
            say('Wren: Locked. Tomas keeps the key, and Tomas keeps his tea first.');
          }
        } else if (!f.oilTaken) {
          f.oilTaken = true;
          giveItem('oilCan');
          playChime();
          say('Wren: The oil can. Heavy, full, and exactly what the lamp is thirsting for.');
        } else {
          say('Wren: Empty but for cobwebs and one very offended spider.');
        }
      },
    },
    {
      id: 'driftwood', name: 'driftwood pile', rect: [456, 378, 70, 36], walkTo: [490, 424],
      verb: () => 'Take driftwood',
      use: () => {
        if (!state.flags.driftwoodTaken) {
          state.flags.driftwoodTaken = true;
          giveItem('driftwood');
          say('Wren: Dry driftwood. The stove will love this.');
        } else {
          say('Wren: I have enough wood. Any more and I\u2019d be building a raft.');
        }
      },
    },
    {
      id: 'gullNest', name: 'gull nest', rect: [858, 388, 54, 28], walkTo: [850, 434],
      verb: () => 'Look at the gull',
      use: () => say('Wren: She\u2019s sitting out the storm like she owns it. Tomas says she was here first.'),
    },
    {
      id: 'mailBoat', name: 'mail boat', rect: [600, 282, 90, 44], walkTo: [620, 420],
      verb: () => 'Watch the mail boat',
      use: () => say(state.flags.crankTurned
        ? 'Wren: She\u2019s through the rocks, safe on the beam. Letters for three islands, delivered by light.'
        : 'Wren: The mail boat is feeling for the channel. Without the light, she\u2019ll find the rocks instead.'),
    },
  ],
  cottage: [
    {
      id: 'tomas', name: 'Tomas', rect: [404, 316, 56, 96], walkTo: [380, 420],
      verb: () => 'Talk to Tomas',
      use: (item) => {
        if (state.flags.teaBrewed && !state.flags.teaGiven) {
          giveTeaToTomas();
        } else if (item) {
          say('Wren: Tomas doesn\u2019t need that. He needs tea, then quiet.');
        } else {
          openTomasDialogue();
        }
      },
    },
    {
      id: 'stove', name: 'stove', rect: [114, 296, 122, 100], walkTo: [180, 420],
      verb: () => {
        const f = state.flags;
        if (!f.stoveLit) return 'Light the stove';
        if (f.kettleFilled && !f.teaBrewed) return 'Brew the tea';
        return 'Warm by the stove';
      },
      use: (item) => {
        const f = state.flags;
        if (item === 'dampMatches' || (hasItem('dampMatches') && f.stoveLit)) {
          if (!f.stoveLit) {
            say('Wren: A cold stove dries nothing. Light it first.');
            return;
          }
          takeItem('dampMatches');
          giveItem('dryMatches');
          f.matchesDry = true;
          playChime();
          say('Wren: A minute by the stove and the matches are dry as kindling.');
          return;
        }
        if (!f.stoveLit) {
          if (item === 'driftwood' || hasItem('driftwood')) {
            takeItem('driftwood');
            f.stoveLit = true;
            playChime();
            say('Wren: The driftwood catches. The cottage exhales.');
          } else {
            say('Wren: The stove is cold. Driftwood from the yard pile would light it.');
          }
          return;
        }
        if (f.kettleFilled && !f.teaBrewed) {
          f.teaBrewed = true;
          takeItem('kettleWater');
          playKettleWhistle();
          say('Wren: The kettle sings. Tea, strong enough to stand a spoon in.');
          return;
        }
        say('Wren: Warmth, pipe smoke, and a ticking clock. Tomas\u2019s whole world.');
      },
    },
    {
      id: 'kettleSpot', name: 'kettle', rect: [148, 268, 56, 34], walkTo: [180, 420],
      verb: () => 'Take the kettle',
      use: () => {
        const f = state.flags;
        if (!f.kettleTaken) {
          f.kettleTaken = true;
          giveItem('kettle');
          say('Wren: The kettle. Now the well, then the fire.');
        } else if (f.teaBrewed && !f.teaGiven) {
          say('Wren: The tea is brewed. Tomas is waiting, and so is the storm.');
        } else {
          say('Wren: The kettle\u2019s already with me, or doing its work.');
        }
      },
    },
    {
      id: 'mantel', name: 'mantel', rect: [296, 172, 188, 40], walkTo: [380, 420],
      verb: () => 'Take the matches',
      use: () => {
        const f = state.flags;
        if (!f.matchesTaken) {
          f.matchesTaken = true;
          giveItem('dampMatches');
          say('Wren: Matches — and damp. Tomas and his sea air. The stove can dry them.');
        } else {
          say('Wren: Two candlesticks and a photograph of a younger Tomas, grinning like a smuggler.');
        }
      },
    },
    {
      id: 'drawer', name: 'drawer', rect: [516, 296, 128, 100], walkTo: [580, 420],
      verb: () => 'Open the drawer',
      use: () => {
        const f = state.flags;
        if (!f.scissorsTaken) {
          f.scissorsTaken = true;
          giveItem('scissors');
          playChime();
          say('Wren: Wick scissors, exactly where a keeper would keep them.');
        } else {
          say('Wren: Twine, a button, and a logbook from 1962. Nothing the lamp needs.');
        }
      },
    },
    {
      id: 'letter', name: 'letter', rect: [700, 312, 64, 26], walkTo: [730, 420],
      verb: () => 'Read the letter',
      use: () => say('Wren: "Dear Tomas, the mainland misses you. Come home when the light allows." He never went.'),
    },
    {
      id: 'cottageExit', name: 'door to the yard', rect: [20, 300, 60, 92], walkTo: [60, 420],
      verb: () => 'Go out to the yard',
      use: () => changeScene('yard', 650, 412),
    },
  ],
  lamp: [
    {
      id: 'greatLamp', name: 'great lamp', rect: [420, 150, 120, 176], walkTo: [480, 420],
      verb: () => {
        const f = state.flags;
        if (f.lampLit) return 'The lamp is lit';
        if (state.selectedItem === 'oilCan') return 'Pour oil into the lamp';
        if (state.selectedItem === 'scissors') return 'Trim the wick';
        if (state.selectedItem === 'dryMatches') return 'Light the lamp';
        return 'Examine the great lamp';
      },
      use: (item) => {
        const f = state.flags;
        if (item === 'oilCan') {
          if (f.lampOiled) { say('Wren: The reservoir is full. More oil would only drown the wick.'); return; }
          f.lampOiled = true;
          takeItem('oilCan');
          playChime();
          say('Wren: Oil glugs into the reservoir. The gauge climbs to full.');
          return;
        }
        if (item === 'scissors') {
          if (f.wickTrimmed) { say('Wren: The wick is trimmed clean. It will burn even now.'); return; }
          f.wickTrimmed = true;
          playChime();
          say('Wren: Snip. The charred wick falls away, and a clean edge remains.');
          return;
        }
        if (item === 'dampMatches') {
          say('Wren: Damp matches on a great lamp. The stove downstairs can dry them.');
          return;
        }
        if (item === 'dryMatches') {
          if (!f.lampOiled) { say('Wren: A dry wick and no oil makes smoke, not light. Oil first.'); return; }
          if (!f.wickTrimmed) { say('Wren: That charred wick would smoke the lens black. Trim it first.'); return; }
          f.lampLit = true;
          playMatchStrike();
          playChime();
          say('Wren: It catches. Oh — it catches! Now the crank, set her turning!');
          return;
        }
        if (f.lampLit) {
          say('Wren: She burns steady and bright. The crank will set the beam sweeping.');
        } else {
          const missing = [];
          if (!f.lampOiled) missing.push('oil');
          if (!f.wickTrimmed) missing.push('a trimmed wick');
          if (!f.matchesDry) missing.push('a dry match');
          say(`Wren: The lamp wants ${missing.join(', ')}. Tomas\u2019s order: oil, wick, match.`);
        }
      },
    },
    {
      id: 'crank', name: 'crank', rect: [676, 280, 72, 72], walkTo: [690, 420],
      verb: () => 'Turn the crank',
      use: () => {
        const f = state.flags;
        if (!f.lampLit) {
          say('Wren: The crank turns a dark lamp. Light her first.');
          return;
        }
        if (!f.crankTurned) {
          f.crankTurned = true;
          f.won = true;
          state.endingAt = state.time;
          playChime();
          say('Wren: The beam sweeps out over the water — and the mail boat turns toward it. Safe.');
        } else {
          say('Wren: Round and round she goes, writing light on the storm.');
        }
      },
    },
    {
      id: 'logbook', name: 'logbook', rect: [176, 312, 76, 28], walkTo: [220, 420],
      verb: () => 'Read the logbook',
      use: () => say('Wren: "Wind NW, lamp trimmed, gull judgmental." Forty years of Tomas, in pencil.'),
    },
    {
      id: 'window', name: 'window', rect: [60, 40, 840, 60], walkTo: [480, 420],
      verb: () => 'Look out at the storm',
      use: () => say(state.flags.crankTurned
        ? 'Wren: The beam finds the boat, the boat finds the channel. All is well.'
        : 'Wren: Rain, rocks, and one small boat trusting us. No pressure.'),
    },
    {
      id: 'stairDown', name: 'stair down', rect: [826, 296, 78, 96], walkTo: [860, 420],
      verb: () => 'Climb down to the yard',
      use: () => changeScene('yard', 170, 410),
    },
  ],
};

export function changeScene(scene, x, y) {
  state.scene = scene;
  state.wren.x = x;
  state.wren.y = y;
  state.wren.targetX = x;
  state.wren.targetY = y;
  state.wren.walking = false;
  state.pendingAction = null;
  state.dialogue = null;
}

export function hotspotAt(x, y) {
  const list = HOTSPOTS[state.scene] || [];
  for (const h of list) {
    const [hx, hy, hw, hh] = h.rect;
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return h;
  }
  return null;
}

export function drawHotspotHighlight(ctx) {
  const h = state.hoverHotspot;
  if (!h) return;
  const [x, y, w, hh] = h.rect;
  ctx.strokeStyle = 'rgba(255,196,96,0.85)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(x, y, w, hh);
  ctx.setLineDash([]);
}
