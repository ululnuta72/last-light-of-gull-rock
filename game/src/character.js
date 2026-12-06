// character.js — draws Wren the apprentice and old Tomas the keeper.
// Both read by silhouette: Wren's red scarf and swinging lantern, Tomas's hunched
// shoulders, white beard and pipe smoke. Walk cycle is a simple leg swing.

export function drawWren(ctx, wren, time) {
  const scale = 0.82 + (wren.y - 330) / 220;
  const bob = wren.walking ? Math.abs(Math.sin(wren.walkPhase)) * 3 : Math.sin(time * 1.6) * 0.8;
  ctx.save();
  ctx.translate(wren.x, wren.y - bob);
  ctx.scale(wren.facing * scale, scale);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs with walk swing
  const swing = wren.walking ? Math.sin(wren.walkPhase) * 9 : 0;
  ctx.strokeStyle = '#26313d';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(swing, -2);
  ctx.moveTo(0, -34);
  ctx.lineTo(-swing, -2);
  ctx.stroke();

  // boots
  ctx.fillStyle = '#141a21';
  ctx.fillRect(swing - 4, -5, 11, 5);
  ctx.fillRect(-swing - 4, -5, 11, 5);

  // coat
  ctx.fillStyle = '#31566e';
  ctx.beginPath();
  ctx.moveTo(-11, -36);
  ctx.lineTo(-9, -72);
  ctx.quadraticCurveTo(0, -78, 9, -72);
  ctx.lineTo(11, -36);
  ctx.quadraticCurveTo(0, -30, -11, -36);
  ctx.fill();
  ctx.fillStyle = '#26455a';
  ctx.fillRect(-2, -72, 4, 36);

  // arm holding lantern forward
  ctx.strokeStyle = '#31566e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(8, -66);
  ctx.lineTo(20, -52);
  ctx.stroke();

  // lantern with warm glow
  const sway = Math.sin(time * 2.2) * 1.5;
  const glow = ctx.createRadialGradient(23 + sway, -44, 2, 23 + sway, -44, 30);
  glow.addColorStop(0, 'rgba(255,196,96,0.5)');
  glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(23 + sway, -44, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2733';
  ctx.fillRect(19 + sway, -52, 8, 12);
  ctx.fillStyle = '#ffc460';
  ctx.fillRect(21 + sway, -49, 4, 6);

  // head, hair, red scarf
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(0, -82, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f22';
  ctx.beginPath();
  ctx.arc(-1, -86, 8.5, Math.PI * 0.9, Math.PI * 2.05);
  ctx.fill();
  ctx.fillRect(-9, -86, 5, 14);
  ctx.fillStyle = '#c23b2e';
  ctx.fillRect(-8, -76, 16, 5);
  const scarfWave = Math.sin(time * 3 + wren.walkPhase) * 2;
  ctx.beginPath();
  ctx.moveTo(-8, -74);
  ctx.quadraticCurveTo(-18, -70 + scarfWave, -22, -60 + scarfWave);
  ctx.lineTo(-14, -58);
  ctx.quadraticCurveTo(-12, -66, -6, -70);
  ctx.fill();

  ctx.restore();
}

export function drawTomas(ctx, x, y, time, mood) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.25, 1.25);

  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // hunched coat
  ctx.fillStyle = '#5a4632';
  ctx.beginPath();
  ctx.moveTo(-14, -2);
  ctx.lineTo(-12, -58);
  ctx.quadraticCurveTo(-4, -78, 10, -74);
  ctx.quadraticCurveTo(18, -60, 15, -2);
  ctx.fill();

  // head and beard
  ctx.fillStyle = '#dfa878';
  ctx.beginPath();
  ctx.arc(4, -80, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e9e4da';
  ctx.beginPath();
  ctx.moveTo(-3, -76);
  ctx.quadraticCurveTo(4, -58, 11, -76);
  ctx.quadraticCurveTo(4, -70, -3, -76);
  ctx.fill();
  ctx.fillRect(-5, -90, 18, 5);

  // pipe with drifting smoke
  ctx.strokeStyle = '#2c1f14';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, -74);
  ctx.lineTo(19, -70);
  ctx.stroke();
  ctx.fillStyle = 'rgba(230,230,230,0.35)';
  for (let i = 0; i < 3; i++) {
    const rise = ((time * 9 + i * 14) % 42);
    ctx.beginPath();
    ctx.arc(21 + Math.sin(time + i) * 3, -74 - rise, 3 + rise * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // mug in hand once the tea is given
  if (mood === 'tea') {
    ctx.fillStyle = '#b8c4cc';
    ctx.fillRect(14, -48, 9, 10);
    ctx.strokeStyle = '#b8c4cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(24, -43, 4, -1.2, 1.2);
    ctx.stroke();
  }
  ctx.restore();
}
