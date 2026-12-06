// state.js — the whole game state in one place: where Wren stands, what she carries,
// and every story flag the puzzles and Tomas's memory read from.

export const state = {
  scene: 'yard',
  time: 0,
  clicks: 0,
  startedAt: 0,
  wren: { x: 300, y: 408, targetX: 300, targetY: 408, facing: 1, walking: false, walkPhase: 0 },
  pendingAction: null,
  selectedItem: null,
  inventory: [],
  flags: {
    metTomas: false,
    kettleTaken: false,
    kettleFilled: false,
    driftwoodTaken: false,
    stoveLit: false,
    teaBrewed: false,
    teaGiven: false,
    keyGiven: false,
    shedOpen: false,
    oilTaken: false,
    scissorsTaken: false,
    matchesTaken: false,
    matchesDry: false,
    lampOiled: false,
    wickTrimmed: false,
    lampLit: false,
    crankTurned: false,
    won: false,
    askedAboutBoat: false,
    askedAboutGull: false,
  },
  dialogue: null,
  sayLine: null,
  hoverHotspot: null,
  hoverItem: null,
  endingAt: 0,
};

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function giveItem(id) {
  if (!hasItem(id)) state.inventory.push(id);
}

export function takeItem(id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function say(text, seconds = 3.4) {
  state.sayLine = { text, until: state.time + seconds };
}

export function objectiveText() {
  const f = state.flags;
  if (f.won) return 'The light turns. The mail boat is safe.';
  if (f.lampLit) return 'Turn the crank to set the beam sweeping.';
  if (f.lampOiled && f.wickTrimmed && f.matchesDry) return 'Strike a dry match and light the lamp.';
  if (f.oilTaken || f.scissorsTaken || f.matchesTaken) return 'Prepare the great lamp: oil, a trimmed wick, a dry match.';
  if (f.keyGiven) return 'The brass key opens the yard shed. The oil can is inside.';
  if (f.teaBrewed) return 'Take the tea to Tomas.';
  if (f.stoveLit && f.kettleFilled) return 'Put the kettle on the stove and brew Tomas his tea.';
  if (f.metTomas) return 'Tomas wants tea: fill the kettle at the well, light the stove with driftwood.';
  return 'Light the lamp before the mail boat reaches the rocks. Ask Tomas in the cottage.';
}
