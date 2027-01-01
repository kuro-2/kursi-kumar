// Game rules and physics. No drawing, no sound and no page code here, so it can be tested without a browser.
(function (G) {
  const KK = (G.KK = G.KK || {});
  const T = 40, GY = 320;
  const TUNE = (KK.TUNE = { gravity: 2000, jump: 790, run: 225, superRun: 330, slowRun: 140, accel: 1700, big: 12, superTime: 6, tiredTime: 4, lives: 5, trust: 50, throwGap: 0.45, bossHp: 5, right: 10, gift: 5, arenaSafe: 3.5, wrong: -6, police: -25, charge: 2.6, crowd: 8 });
  const SIZE = { paltu: [34, 54], babu: [38, 56], breaking: [40, 60], selfie: [38, 60], chamcha: [32, 58] };
  const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  KK.createWorld = function (index, carry = {}, emit = () => {}) {
    const L = KK.LEVELS[index], W = { L, index, t: 0, over: null, trust: carry.trust ?? TUNE.trust, lives: carry.lives ?? TUNE.lives, votes: carry.votes ?? 0, freed: 0, solids: [], plats: [], boxes: [], items: [], locks: [], enemies: [], shots: [], flash: 0, shake: 0, boss: null, chair: null, protest: null, ask: null, police: carry.police ?? 0 };
    let x = 0;
    for (const [gx, len] of [...L.gaps].sort((a, b) => a[0] - b[0]).concat([[L.w, 0]])) { W.solids.push({ x: x * T, y: GY, w: (gx - x) * T, h: 120, kind: 'ground' }); x = gx + len; }
    for (const [cx, h] of L.crates) W.solids.push({ x: cx * T, y: GY - h * T, w: T, h: h * T, kind: 'crate' });
    for (const [px, row, len] of L.plats) W.plats.push({ x: px * T, y: row * T, w: len * T, h: 14 });
    for (const [bx, row] of L.boxes) { const b = { x: bx * T, y: row * T - 20, w: T, h: T, kind: 'box', left: 4, bump: 0 }; W.boxes.push(b); W.solids.push(b); }
    for (const [vx, row, n] of L.votes) for (let i = 0; i < n; i++) W.items.push({ t: 'vote', x: (vx + i) * T + 9, y: row * T + 4, w: 22, h: 26 });
    for (const [vx, row] of L.bags) W.items.push({ t: 'bag', x: vx * T + 4, y: row * T + 4, w: 32, h: 34 });
    for (const [vx, row] of L.whistles || []) W.items.push({ t: 'whistle', x: vx * T + 4, y: row * T + 6, w: 32, h: 28 });
    if (L.protest) W.protest = { x: L.protest * T, w: 200, state: 'block', age: 0, n: (carry.riddle ?? 0) % KK.RIDDLES[L.id].length };
    for (const [lx, label] of L.locks) W.locks.push({ x: lx * T, y: GY - 230, w: 60, h: 230, label, open: false });
    for (const [t, ex] of L.enemies) { const [w, h] = SIZE[t]; W.enemies.push({ t, x: ex * T, y: GY - h, w, h, dir: -1, cd: 1 + (ex % 3) * 0.5, flip: 1.5 + (ex % 4) * 0.4, alt: 0, mad: 0, vy: 0, dead: 0 }); }
    if (L.boss) W.boss = { x: (L.boss[1] - 5) * T, y: GY - 122, w: 84, h: 122, vx: 0, vy: 0, dir: -1, hp: TUNE.bossHp, awake: false, cd: 1.4, jump: 3, hurt: 0, dead: 0 };
    W.exit = { x: L.exit * T, y: GY - 120, w: 70, h: 120 };
    const P = (W.p = { x: 80, y: GY - 54, w: 26, h: 54, vx: 0, vy: 0, face: 1, ground: false, coyote: 0, buffer: 0, big: false, power: 0, inv: 0, sup: 0, tired: 0, tape: 0, cd: 0, hold: false, check: 80, step: 0 });

    const setBig = (on) => { if (P.big === on) return; P.big = on; const h = on ? 72 : 54, w = on ? 34 : 26; P.y += P.h - h; P.h = h; P.w = w; };
    const trust = (d) => { W.trust = Math.max(0, Math.min(100, W.trust + d)); if (W.trust <= 0 && !W.over) { W.over = 'trust'; emit('over', 'trust'); } };
    const eatVote = () => { W.votes++; P.power++; trust(0.5); emit('vote'); if (P.power >= TUNE.big && !P.big) { setBig(true); emit('big'); } };
    const die = () => { if (W.over) return; W.lives--; W.shake = 0.3; emit('die'); if (W.lives <= 0) { W.over = 'lives'; emit('over', 'lives'); return; } setBig(false); Object.assign(P, { x: P.check, y: GY - 54, vx: 0, vy: 0, power: 0, inv: P.arena ? TUNE.arenaSafe : 2, sup: 0, tired: 0, tape: 0 }); W.shots = []; if (W.boss && !W.boss.dead) { W.boss.x = (L.boss[1] - 5) * T; W.boss.cd = 1.5; } };
    const hurt = () => { if (P.inv > 0 || P.sup > 0 || W.over) return; if (P.big) { setBig(false); P.power = 0; P.inv = 1.6; W.shake = 0.2; emit('hurt'); } else die(); };
    const kill = (e) => { e.dead = 0.5; trust(1); emit('stomp', e.t); };
    const hitBoss = () => { const b = W.boss; if (b.hurt > 0 || b.dead) return; b.hp--; b.hurt = 1; W.shake = 0.25; emit('bosshit', b.hp); if (b.hp <= 0) { b.dead = 0.01; W.shots = []; W.chair = { x: b.x + 10, y: GY - 82, w: 60, h: 82 }; trust(15); emit('bossdead'); } };

    function moveX(o, dx) { o.x += dx; for (const s of W.solids) if (hit(o, s)) { if (dx > 0) o.x = s.x - o.w; else if (dx < 0) o.x = s.x + s.w; return true; } return false; }
    function moveY(o, dy, usePlats) {
      const foot = o.y + o.h; o.y += dy; let landed = false;
      for (const s of W.solids) if (hit(o, s)) { if (dy > 0) { o.y = s.y - o.h; landed = true; } else if (dy < 0) { o.y = s.y + s.h; if (s.kind === 'box' && o === P) bump(s); } o.vy = 0; }
      if (usePlats && dy > 0) for (const s of W.plats) if (foot <= s.y + 1 && o.y + o.h >= s.y && o.x + o.w > s.x && o.x < s.x + s.w) { o.y = s.y - o.h; o.vy = 0; landed = true; }
      return landed;
    }
    function bump(b) { if (b.bump > 0) return; b.bump = 0.2; if (b.left > 0) { b.left--; W.items.push({ t: 'vote', x: b.x + 9, y: b.y - 28, w: 22, h: 26, pop: 0.35 }); } else emit('thud'); }

    // A protest: the world waits while W.ask is set, until the page calls answer or callPolice
    W.answer = function (i) {
      const q = W.protest; if (!W.ask || W.over) return; W.ask = null; q.age = 0; P.inv = Math.max(P.inv, 1);
      if (i === KK.RIDDLES[L.id][q.n].right) { q.state = 'solved'; trust(TUNE.right); for (let k = 0; k < TUNE.gift; k++) eatVote(); emit('right'); }
      else { q.n = (q.n + 1) % KK.RIDDLES[L.id].length; P.x = Math.max(0, P.x - 90); P.vx = -160; emit('wrong'); trust(TUNE.wrong); }
    };
    W.callPolice = function () { const q = W.protest; if (!W.ask || !W.police || W.over) return; W.ask = null; W.police = 0; q.state = 'charge'; q.age = 0; P.inv = Math.max(P.inv, TUNE.charge + 0.5); emit('charge'); trust(L.side ? TUNE.crowd : TUNE.police); }; // in Janata mode this calls the crowd, which costs nothing
    function protest(dt) {
      const q = W.protest; if (!q) return; q.age += dt;
      if (q.state === 'charge' && q.age > TUNE.charge) { q.state = 'gone'; q.age = 0; emit('charged'); }
      if ((q.state === 'block' || q.state === 'charge') && P.x + P.w > q.x) { P.x = q.x - P.w; P.vx = 0; if (q.state === 'block') { W.ask = { n: q.n }; W.shots = []; emit('protest', q.n); } }
    }

    W.step = function (dt, inp) {
      if (W.over || W.ask) return; W.t += dt; W.flash = Math.max(0, W.flash - dt); W.shake = Math.max(0, W.shake - dt);
      for (const k of ['inv', 'tape', 'cd', 'buffer', 'coyote']) P[k] = Math.max(0, P[k] - dt);
      if (P.sup > 0) { P.sup -= dt; if (P.sup <= 0) { P.sup = 0; P.tired = TUNE.tiredTime; emit('tired'); } } else P.tired = Math.max(0, P.tired - dt);

      // player
      const max = P.sup > 0 ? TUNE.superRun : P.tired > 0 || P.tape > 0 ? TUNE.slowRun : TUNE.run, want = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
      if (want) P.face = want;
      const goal = want * max, d = goal - P.vx, a = TUNE.accel * dt; P.vx += Math.abs(d) < a ? d : Math.sign(d) * a;
      if (inp.j && !P.hold) P.buffer = 0.12; if (!inp.j && P.hold && P.vy < -300) P.vy = -300; P.hold = inp.j;
      if (P.buffer > 0 && (P.ground || P.coyote > 0)) { P.vy = -TUNE.jump; P.buffer = 0; P.coyote = 0; P.ground = false; emit('jump'); }
      P.vy = Math.min(900, P.vy + TUNE.gravity * dt);
      const prevFoot = P.y + P.h;
      if (moveX(P, P.vx * dt)) P.vx = 0; P.x = Math.max(0, Math.min(L.w * T - P.w, P.x));
      const was = P.ground; P.ground = moveY(P, P.vy * dt, true); if (was && !P.ground && P.vy >= 0) P.coyote = 0.09;
      P.step += Math.abs(P.vx) * dt; if (P.y > 470) { die(); return; }
      protest(dt); if (W.ask) return;

      // throwing a promise: a true one costs a vote, a false one is free but comes back
      if (inp.t && P.cd <= 0) { P.cd = TUNE.throwGap; const real = W.votes > 0; if (real) W.votes--; else trust(-3); W.shots.push({ t: real ? 'sach' : 'jhooth', x: P.x + P.w / 2 - 10, y: P.y + 12, w: 20, h: 16, vx: P.face * 430, vy: real ? -120 : 0, age: 0 }); emit('throw', real); }

      for (const b of W.boxes) b.bump = Math.max(0, b.bump - dt);
      W.items = W.items.filter((i) => { if (i.pop) { i.pop -= dt; i.y -= 60 * dt; if (i.pop <= 0) { eatVote(); return false; } return true; } if (!hit(P, i)) return true; if (i.t === 'vote') eatVote(); else if (i.t === 'whistle') { W.police = 1; emit('whistle'); } else { P.sup = TUNE.superTime; P.tired = 0; if (!L.side) trust(-12); emit('bag'); } return false; });
      for (const k of W.locks) if (!k.open && hit(P, k)) { k.open = true; W.freed++; P.check = k.x; trust(8); emit('free', k.label); if (W.freed === W.locks.length) emit('gate'); }

      // opponents
      for (const e of W.enemies) {
        if (e.dead) { e.dead -= dt; if (e.dead <= 0) e.gone = true; continue; }
        const near = Math.abs(e.x - P.x) < 480; if (!near) continue; e.mad = Math.max(0, e.mad - dt);
        if (e.t === 'chamcha') { e.vy += 1700 * dt; e.y += e.vy * dt; if (e.y >= GY - e.h) { e.y = GY - e.h; e.vy = 0; } } // hops as he walks
        if (e.t === 'paltu' || e.t === 'babu' || e.t === 'chamcha') {
          const sp = e.t === 'paltu' ? 75 : e.t === 'chamcha' ? 60 : 38; if (e.t === 'paltu') { e.flip -= dt; if (e.flip <= 0) { e.flip = 1.4 + ((W.t * 7) % 1.6); e.dir *= -1; e.alt ^= 1; emit('palti'); } }
          const nx = e.x + e.dir * sp * dt, edge = e.dir > 0 ? nx + e.w : nx, grounded = W.solids.some((s) => s.kind === 'ground' && edge > s.x + 2 && edge < s.x + s.w - 2); const blocked = W.solids.some((s) => s.kind !== 'ground' && hit({ x: nx, y: e.y, w: e.w, h: e.h }, s));
          if (!grounded || blocked) { e.dir *= -1; e.alt ^= 1; } else e.x = nx;
        } else e.dir = P.x < e.x ? -1 : 1;
        e.cd -= dt;
        if (e.cd <= 0) {
          if (e.t === 'breaking') { e.cd = 2.6; e.mad = 0.6; W.shots.push({ t: 'shor', x: e.x + (e.dir < 0 ? -20 : e.w), y: e.y + 20, w: 24, h: 30, vx: e.dir * 170, vy: 0, age: 0 }); emit('shout'); }
          else if (e.t === 'babu') { e.cd = 3.2; W.shots.push({ t: 'tape', x: e.x + 8, y: e.y, w: 22, h: 22, vx: e.dir * (Math.abs(P.x - e.x) > 160 ? 170 : 110), vy: -430, age: 0 }); emit('tape'); }
          else if (e.t === 'selfie') { e.cd = 3.6; e.mad = 0.4; if (Math.abs(e.x - P.x) < 260) { W.flash = 1.3; emit('flash'); } }
          else if (e.t === 'chamcha') { e.cd = 1.7; e.vy = -470; }
          else e.cd = 9;
        }
        if (hit(P, e)) { if (P.sup > 0) kill(e); else if (P.vy > 0 && prevFoot <= e.y + 22) { kill(e); P.vy = inp.j ? -TUNE.jump * 0.85 : -420; } else hurt(); }
      }
      W.enemies = W.enemies.filter((e) => !e.gone);

      // flying things
      for (const s of W.shots) {
        s.age += dt; if (s.t === 'sach' || s.t === 'tape' || s.t === 'bill') s.vy += 900 * dt; if (s.t === 'jhooth') { if (s.age > 0.55) { const tx = P.x - s.x, ty = P.y + 10 - s.y, m = Math.hypot(tx, ty) || 1; s.vx = (tx / m) * 300; s.vy = (ty / m) * 300; } }
        s.x += s.vx * dt; s.y += s.vy * dt;
        const mine = s.t === 'sach' || (s.t === 'jhooth' && s.age < 0.55);
        if (mine) { for (const e of W.enemies) if (!e.dead && hit(s, e)) { kill(e); s.gone = true; } if (W.boss && W.boss.awake && !W.boss.dead && hit(s, W.boss)) { s.gone = true; if (s.t === 'sach') hitBoss(); else emit('thud'); } }
        else if (hit(P, s)) { s.gone = true; if (s.t === 'tape') { if (P.sup <= 0) { P.tape = 1.8; emit('stuck'); } } else if (s.t === 'jhooth') { emit('backfire'); hurt(); } else hurt(); if (W.over) return; }
        if (s.t === 'sach' && W.solids.some((b) => hit(s, b))) s.gone = true; if (s.t === 'bill' && s.y > GY - s.h) s.gone = true; if (s.t === 'shor' && W.solids.some((b) => b.kind === 'crate' && hit(s, b))) s.gone = true;
        if (s.age > 3.2 || s.y > 480) s.gone = true;
      }
      W.shots = W.shots.filter((s) => !s.gone);

      // boss
      const b = W.boss;
      if (b && !b.dead) {
        if (!b.awake && P.x > L.boss[0] * T && W.freed === W.locks.length) { b.awake = true; emit('boss'); }
        if (b.awake) {
          P.x = Math.max(L.boss[0] * T - 40, P.x); if (!P.arena) { P.arena = true; P.check = L.boss[0] * T + 10; }
          b.hurt = Math.max(0, b.hurt - dt); b.cd -= dt; b.jump -= dt; b.dir = P.x < b.x + b.w / 2 ? -1 : 1;
          const low = b.hp <= 3, air = b.y < GY - b.h - 1;
          if (b.jump <= 0 && !air) { b.vy = -760; b.vx = b.dir * 150; b.jump = low ? 2.6 : 3.6; } b.vy += 1700 * dt; b.y += b.vy * dt;
          if (b.y >= GY - b.h) { if (b.vy > 300) { W.shake = 0.2; emit('thud'); } b.y = GY - b.h; b.vy = 0; b.vx = b.dir * (low ? 55 : 35); }
          b.x = Math.max((L.boss[0] + 4) * T, Math.min(L.boss[1] * T - b.w, b.x + b.vx * dt));
          if (b.cd <= 0) { b.cd = low ? 1.6 : 2.1; const gap = Math.abs(P.x - b.x - 40); W.shots.push({ t: 'bill', x: b.x + 40, y: b.y + 20, w: 26, h: 20, vx: b.dir * Math.min(330, gap / 0.95), vy: -420, age: 0 }); emit('bill'); }
          // votes keep landing on Kumar's side, so there is always something to throw
          if (W.votes < 2 && !W.items.some((i) => i.arena)) { const away = P.x < b.x + b.w / 2 ? -1 : 1, vx = Math.max(L.boss[0] * T - 20, Math.min((L.boss[1] + 1) * T, P.x + away * 70)); for (const d of [0, 30, 60]) W.items.push({ t: 'vote', arena: 1, x: vx + d, y: GY - 30, w: 22, h: 26 }); }
          if (b.hurt <= 0 && hit(P, b)) { if (P.sup > 0 || (P.vy > 0 && prevFoot <= b.y + 26)) { hitBoss(); P.vy = -560; P.vx = -b.dir * 200; P.inv = Math.max(P.inv, 0.7); } else hurt(); }
        } else if (P.x > L.boss[0] * T + 20) { P.x = L.boss[0] * T + 20; if (!W.warned || W.t - W.warned > 4) { W.warned = W.t; emit('locked'); } }
      }
      if (W.chair && hit(P, W.chair)) { W.over = 'win'; emit('win'); return; }
      if (!L.boss && hit(P, W.exit)) { if (W.freed === W.locks.length) { W.over = 'clear'; emit('clear'); } else { P.x = W.exit.x - P.w - 1; if (!W.warned || W.t - W.warned > 4) { W.warned = W.t; emit('locked'); } } }
    };
    return W;
  };
})(typeof window !== 'undefined' ? window : globalThis);
