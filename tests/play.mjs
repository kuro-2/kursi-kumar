// A simple robot plays every level twice: once answering the protest (first wrong, then right), once calling the police. Run: node tests/play.mjs
import fs from 'node:fs';
for (const f of ['levels', 'engine']) (0, eval)(fs.readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'));
const KK = globalThis.KK, T = 40; let fail = 0;
for (const way of ['answer', 'police']) for (let i = 0; i < KK.LEVELS.length; i++) {
  const ev = {}; const W = KK.createWorld(i, { lives: 5 }, (e) => { ev[e] = (ev[e] || 0) + 1; }); let jt = 0;
  while (!W.over && W.t < 300) {
    if (W.ask) { const q = KK.RIDDLES[W.L.id][W.ask.n]; if (way === 'police') { W.police = 1; W.callPolice(); } else W.answer(ev.wrong ? q.right : (q.right + 1) % 3); continue; }
    const p = W.p, b = W.boss, inp = { l: false, r: true, j: false, t: false }, front = p.x + p.w;
    const ahead = (d) => front + d, floor = (x) => W.solids.some((s) => s.kind === 'ground' && x > s.x && x < s.x + s.w);
    const wall = W.solids.some((s) => s.kind === 'crate' && s.x > front - 4 && s.x < ahead(55));
    const foe = W.enemies.find((e) => !e.dead && e.x > p.x && e.x < ahead(75)), shot = W.shots.find((s) => s.t !== 'sach' && s.x > p.x && s.x < ahead(70));
    if (W.chair) { inp.r = W.chair.x > p.x; inp.l = !inp.r; }
    else if (b && b.awake) {
      // step out from under each bill, keep away from the boss, throw when facing him
      const gap = b.x + 42 - p.x, bill = W.shots.find((q) => q.t === 'bill'), L = W.L.boss[0] * T - 40; inp.r = false;
      if (Math.abs(gap) < 170) { const trapped = gap > 0 ? p.x < L + 60 : p.x > (W.L.boss[1] - 2) * T; inp.r = trapped ? gap > 0 : gap < 0; inp.l = !inp.r; if (trapped) inp.j = true; }
      else if (bill) { const land = bill.x + bill.vx * Math.max(0, (330 - bill.y) / 380); if (Math.abs(land - p.x) < 75) { inp.r = land < p.x; inp.l = !inp.r; } }
      else if (!W.votes) { const v = W.items.find((q) => q.arena); if (v) { inp.r = v.x > p.x; inp.l = !inp.r; } }
      if (!inp.r && !inp.l) { if (Math.sign(gap) !== p.face) { inp.r = gap > 0; inp.l = !inp.r; } else inp.t = W.votes > 0 && Math.abs(gap) < 330; if (Math.abs(gap) >= 330) { inp.r = gap > 0; inp.l = !inp.r; } } }
    else { if (p.ground && (!floor(ahead(22)) || wall || foe || shot)) jt = 0.42; inp.t = !!W.enemies.find((e) => !e.dead && e.x > p.x + 60 && e.x < p.x + 260) && W.votes > 4; }
    if (jt > 0) { inp.j = true; jt -= 1 / 60; } if (p.hold && p.ground) inp.j = false;
    W.step(1 / 60, inp);
  }
  const ok = (W.over === 'clear' || W.over === 'win') && (way === 'police' ? ev.charged : ev.right && ev.wrong); if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${KK.LEVELS[i].name} (${way}): ${W.over} in ${W.t.toFixed(0)}s, deaths ${5 - W.lives}, freed ${W.freed}/3, trust ${W.trust}, at tile ${(W.p.x / T).toFixed(1)}`, JSON.stringify(ev));
}
process.exit(fail ? 1 : 0);
