// Draws the world. Reads the world, never changes it.
(function (G) {
  const KK = (G.KK = G.KK || {}), C = KK.C, INK = C.ink, T = 40, F = "'Bungee','Arial Black',sans-serif", VH = 400; let calm = false; try { calm = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
  const box = (c, x, y, w, h, fill, r = 4, lw = 3) => { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const text = (c, s, x, y, size, fill, max) => { c.font = `${size}px ${F}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = fill; c.fillText(s, x, y, max); };
  // SVG pictures are slow to draw on phones, so each is turned into pixels once and reused
  const layer = (w, h) => { const k = document.createElement('canvas'); k.width = Math.ceil(w); k.height = Math.ceil(h); return k; }, ras = new WeakMap(); let big = 1;
  const pixels = (src) => { if (!src.complete || !src.naturalWidth) return null; let im = ras.get(src); if (!im || im.big < big) { im = layer(src.naturalWidth * big, src.naturalHeight * big); im.big = big; im.getContext('2d').drawImage(src, 0, 0, im.width, im.height); ras.set(src, im); } return im; };
  const pic = (c, src, x, y, w, h, flip) => { const im = pixels(src); if (!im) return; c.save(); if (flip) { c.translate(x + w, y); c.scale(-1, 1); c.drawImage(im, 0, 0, w, h); } else c.drawImage(im, x, y, w, h); c.restore(); };
  const h = (n) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); };

  function sky(c, L, vw) {
    const [a, b] = L.sky; c.fillStyle = a; c.fillRect(0, 0, vw, VH); c.fillStyle = b; c.beginPath(); c.arc(vw * 0.72, 190, 210, 0, 7); c.fill();
    // rays, like an old election poster
    c.save(); c.globalAlpha = 0.16; c.fillStyle = b; c.translate(vw * 0.72, 190); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(900, -70); c.lineTo(900, 70); c.fill(); } c.restore();
  }
  // Sky and buildings are painted once per level and screen size, then only moved
  let art = { key: '' };
  function ready(L, vw, s) {
    const key = [L.id, vw, s, document.fonts ? document.fonts.check('20px Bungee') : 1].join(); if (art.key !== key) { const k = layer(vw * s, VH * s), g = k.getContext('2d'); g.scale(s, s); sky(g, L, vw); art = { key, sky: k, tiles: new Map() }; } scale = s;
  }
  const tile = (L, far, i, q) => { const id = i + (far ? 'f' : 'n'); let m = art.tiles.get(id); if (!m) { m = layer(270 * q, 310 * q); const g = m.getContext('2d'); g.scale(q, q); g.translate(45, -35); building(g, L, far, i); art.tiles.set(id, m); } return m; };
  // Small things that look the same each time are painted once at screen size and then stamped
  let scale = 1; const stamp = (c, key, x, y, w, h, paint, pad = 6) => { let m = art.tiles.get(key); const W = w + pad * 2, H = h + pad * 2; if (!m) { m = layer(W * scale, H * scale); const g = m.getContext('2d'); g.scale(scale, scale); g.translate(pad, pad); paint(g); art.tiles.set(key, m); } c.drawImage(m, x - pad, y - pad, m.width / scale, m.height / scale); };
  // Called when a level starts: prepares everything it will show, so nothing has to be made in the middle of a run
  KK.warm = function (cv, W, { edge = 0, tall = VH } = {}) {
    const c = cv.getContext('2d', { alpha: false }), s = cv.height / tall, vw = cv.width / s, L = W.L, q = Math.min(2, s); big = s > 2.2 ? 2 : 1; ready(L, vw, s); c.setTransform(1, 0, 0, 1, 0, 0);
    for (const [k, far, gap] of [[0.25, 1, 190], [0.5, 0, 250]]) for (let i = Math.floor((-edge * k) / gap) - 1, end = ((L.w * T - vw + edge) * k + vw) / gap + 2; i <= end; i++) c.drawImage(tile(L, far, i, q), 0, 0, 2, 2);
    for (const im of KK.allImages()) { const p = pixels(im); if (p) c.drawImage(p, 0, 0, 2, 2); }
  };
  function back(c, L, cam, vw, s) {
    ready(L, vw, s); c.drawImage(art.sky, 0, 0, art.sky.width / s, art.sky.height / s); const q = Math.min(2, s);
    for (const [k, far] of [[0.25, 1], [0.5, 0]]) { const gap = far ? 190 : 250, off = cam * k, first = Math.floor(off / gap) - 1;
      for (let i = first; i < first + vw / gap + 3; i++) { const m = tile(L, far, i, q); c.globalAlpha = far ? 0.45 : 0.9; c.drawImage(m, i * gap - off - 45, 35, 270, 310); }
    } c.globalAlpha = 1;
    c.fillStyle = L.ground; c.globalAlpha = 0.35; c.fillRect(0, 338, vw, 70); c.globalAlpha = 1;
  }
  function building(c, L, far, i) { const x = 0, r = h(i + (far ? 40 : 0));
        if (L.scene === 'gaon') { if (far) { c.fillStyle = '#C4552D'; c.beginPath(); c.ellipse(x + 90, 330, 130, 90 + r * 70, 0, 0, 7); c.fill(); } else { const y = 250 - r * 24; box(c, x, y, 104, 90, r > 0.5 ? '#FFF3D6' : '#7FD3C8', 2); c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 52, y - 46); c.lineTo(x + 118, y); c.closePath(); c.fillStyle = '#B5432A'; c.fill(); c.stroke(); box(c, x + 38, y + 34, 28, 60, C.purple, 2); box(c, x + 150, 190, 6, 150, INK, 0, 0); box(c, x + 126, 184, 54, 42, r > 0.5 ? C.gold : C.pink, 3); text(c, 'VOTE', x + 153, 198, 11, INK); text(c, 'DO NA', x + 153, 213, 10, INK); } }
        else if (L.scene === 'news') { const hh = (far ? 150 : 110) + r * 120; box(c, x, 330 - hh, 120, hh + 10, far ? '#241A66' : '#4A3BB0', 2, far ? 0 : 3); if (!far) { box(c, x + 12, 342 - hh, 96, 44, C.red, 4); text(c, 'BREAKING', x + 60, 356 - hh, 13, '#fff', 88); text(c, ['KUCH BHI', 'SHOR HAI', 'PHIR SE'][Math.abs(i) % 3], x + 60, 373 - hh, 11, C.gold, 88); for (let q = 0; q < 6; q++) { c.fillStyle = h(i * 9 + q) > 0.4 ? C.gold : '#241A66'; c.fillRect(x + 16 + (q % 3) * 32, 400 - hh + (q > 2 ? 26 : 0), 20, 16); } c.fillStyle = INK; c.fillRect(x + 57, 300 - hh, 5, 30); } }
        else { const hh = (far ? 170 : 130) + r * 130; box(c, x, 330 - hh, 110, hh + 10, far ? '#0A5C66' : '#D99A1E', 2, far ? 0 : 3); if (!far) { for (let q = 0; q < 4; q++) { c.fillStyle = '#8A5A08'; c.fillRect(x + 14 + q * 23, 380 - hh, 11, hh - 60); } box(c, x + 6, 340 - hh, 98, 26, INK, 3, 0); text(c, 'SETH & CO.', x + 55, 354 - hh, 12, C.gold, 90); } }
  }
  function ground(c, s, L, a, b) { c.fillStyle = L.ground; c.fillRect(s.x, s.y, s.w, 90); c.fillStyle = L.top; c.fillRect(s.x, s.y, s.w, 15); c.save(); c.beginPath(); c.rect(s.x, s.y, s.w, 40); c.clip(); for (let x = s.x + Math.max(0, Math.floor((a - s.x) / 200) * 200); x < Math.min(b, s.x + s.w); x += 200) stamp(c, 'flags', x, s.y + 15, 200, 12, (g) => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? C.teal : C.pink; g.beginPath(); g.moveTo(i * 20, 0); g.lineTo(i * 20 + 10, 12); g.lineTo(i * 20 + 20, 0); g.fill(); } }, 0); c.restore(); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(s.x, s.y, s.w, 100); c.beginPath(); c.moveTo(s.x, s.y + 15); c.lineTo(s.x + s.w, s.y + 15); c.stroke(); }
  function vote(c, x, y, t) { stamp(c, 'vote', x, y + (calm ? 0 : Math.sin(t * 4 + x) * 2.5), 22, 26, voteArt); }
  function voteArt(c) { c.save(); c.translate(11, 13); c.rotate(-0.12); box(c, -10, -13, 20, 26, '#fff', 3, 2.6); c.strokeStyle = C.purple; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(-1, 5); c.lineTo(6, -6); c.stroke(); c.restore(); }
  function bag(c, x, y) { c.beginPath(); c.moveTo(x + 9, y + 9); c.bezierCurveTo(x - 7, y + 20, x - 2, y + 35, x + 16, y + 34); c.bezierCurveTo(x + 34, y + 35, x + 39, y + 20, x + 23, y + 9); c.lineTo(x + 28, y); c.lineTo(x + 4, y); c.closePath(); c.fillStyle = C.red; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); box(c, x + 7, y + 7, 18, 5, C.gold, 2, 2); text(c, '₹', x + 16, y + 23, 15, C.gold); }
  function whistle(c, x, y) { box(c, x + 12, y + 3, 20, 10, '#C9CED6', 3, 2.6); c.beginPath(); c.arc(x + 12, y + 15, 11, 0, 7); c.fillStyle = '#C9CED6'; c.fill(); c.stroke(); c.beginPath(); c.arc(x + 12, y + 15, 4, 0, 7); c.fillStyle = C.red; c.fill(); c.stroke(); }
  const SIGNS = ['ISTIFA DO', 'JAWAB DO', 'HISAAB DO', 'SACH BOLO', 'AB BAS'];
  const sign = (c, s, x, y, fill, ink = INK) => stamp(c, 'sign' + s + fill, x - 33, y - 22, 66, 68, (g) => signArt(g, s, 33, 22, fill, ink));
  const signArt = (c, s, x, y, fill, ink) => { box(c, x - 2, y, 4, 46, '#D9A04A', 1, 2); box(c, x - 33, y - 22, 66, 26, fill, 4); text(c, s, x, y - 8, 10.5, ink, 58); };
  // The crowd stands in the road, cheers after a right answer, or is chased off by the police
  function protest(c, q, t) {
    const hop = (i) => (calm ? 0 : Math.abs(Math.sin(t * 5 + i * 1.3)) * 7), ok = q.state === 'solved', run = q.state === 'charge' ? Math.max(0, q.age - 1.3) : 0;
    if (q.state === 'gone') { for (const i of [0, 1, 2]) { c.save(); c.translate(q.x + 30 + i * 66, 312); c.rotate([-0.14, 0.1, -0.08][i]); box(c, -34, -20, 68, 24, '#fff', 4); text(c, ['SAWAAL', 'ZINDA', 'HAI'][i], 0, -7, 12, C.red); c.restore(); } return; }
    c.globalAlpha = Math.max(0, 1 - run / 1.3) * (ok ? 0.9 : 1);
    for (let i = 0; i < 5; i++) { const x = q.x + 34 + i * 37 + run * (260 + i * 40), y = 320 - 76 - (i % 2 ? 9 : 0) - hop(i); sign(c, ok ? 'WAH!' : SIGNS[i], x + 26, y - 20 - (i % 2) * 24, ok ? C.teal : i % 2 ? C.gold : '#fff', ok ? '#fff' : INK); pic(c, KK.img('janata', i), x, y, 55, 76); }
    pic(c, KK.img('didi', 1), q.x - 2 + run * 240, 320 - 84 - (ok ? hop(2) : 0), 61, 84, !run); c.globalAlpha = 1;
    if (q.state === 'charge') { const a = q.age; for (let i = 0; i < 5; i++) { const x = Math.min(q.x + 10 + i * 34, q.x - 420 - i * 46 + a * 560) + run * 120; c.globalAlpha = Math.max(0, Math.min(1, (2.6 - a) * 3)); pic(c, KK.img('hawaldar', calm ? 1 : Math.floor(t * 10 + i) % 4), x, 320 - 80, 58, 80); } c.globalAlpha = 1;
      if (a > 0.8 && a < 2.2) { c.globalAlpha = Math.min(1, (2.2 - a) * 3); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(q.x + 15 + i * 22, 292 - h(i) * 46, 20 + h(i + 9) * 12 + (calm ? 0 : Math.sin(t * 14 + i) * 4), 0, 7); c.fillStyle = i % 2 ? '#fff' : C.paper; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke(); } text(c, ['DHISHOOM!', 'THAAD!', 'ARRE ARRE!'][Math.floor(a * 2.4) % 3], q.x + 100, 268, 25, C.red); c.globalAlpha = 1; } }
  }
  function lock(c, k, t) { const x = k.x, y = 320 - 84; box(c, x + 6, y + 30, 48, 54, k.open ? C.gold : '#8B8798', 3); c.beginPath(); c.moveTo(x, y + 32); c.lineTo(x + 30, y + 8); c.lineTo(x + 60, y + 32); c.closePath(); c.fillStyle = k.open ? C.pink : '#5E5A6E'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); text(c, k.label.toUpperCase(), x + 30, y + 42, 9.5, INK, 46);
    if (k.open) { box(c, x + 21, y + 54, 18, 30, INK, 2, 0); box(c, x - 8, y - 24, 76, 24, C.teal, 5); text(c, 'AZAAD!', x + 30, y - 11, 13, '#fff'); } else { c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(x + 4, y + 50); c.lineTo(x + 56, y + 82); c.moveTo(x + 56, y + 50); c.lineTo(x + 4, y + 82); c.stroke(); c.strokeStyle = C.gold; c.lineWidth = 3; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]); box(c, x + 19, y + 56, 22, 19, C.red, 4); box(c, x - 14, y - 26, 88, 26, INK, 5, 0); text(c, 'SETH & CO.', x + 30, y - 12, 12, C.gold, 80); } }

  // edge: room kept free at both ends of a level, so touch buttons never cover Kumar. top and tall: which part of the 400 px high world to show
  KK.draw = function (cv, W, t, dt = 1 / 60, { edge = 0, top = 0, tall = VH } = {}) {
    const c = cv.getContext('2d', { alpha: false }), s = cv.height / tall, vw = cv.width / s, L = W.L, P = W.p; let cam = Math.max(-edge, Math.min(L.w * T - vw + edge, P.x - vw * 0.38)); if (L.w * T < vw) cam = 0;
    W.cam = W.cam == null ? cam : W.cam + (cam - W.cam) * (1 - Math.exp(-12 * dt)); cam = Math.round(W.cam * s) / s; big = s > 2.2 ? 2 : 1;
    c.setTransform(s, 0, 0, s, 0, -top * s); back(c, L, cam, vw, s); const sh = W.shake > 0 && !calm ? Math.sin(t * 90) * 4 * W.shake * 3 : 0; c.translate(-cam, sh); const on = (o, m = 80) => o.x + o.w > cam - m && o.x < cam + vw + m;
    for (const k of W.locks) if (on(k)) stamp(c, 'lock' + k.label + k.open, k.x, 210, 60, 110, (g) => { g.translate(0, -210); lock(g, { x: 0, label: k.label, open: k.open }); }, 22);
    if (!L.boss) { const e = W.exit, open = W.freed === W.locks.length; if (on(e)) { box(c, e.x - 4, e.y, 12, 120, C.purple, 2); box(c, e.x + 62, e.y, 12, 120, C.purple, 2); box(c, e.x - 16, e.y - 26, 102, 34, open ? C.teal : C.red, 6); text(c, open ? 'AAGE' : 'BAND HAI', e.x + 35, e.y - 8, open ? 19 : 14, '#fff'); if (!open) for (let i = 0; i < 4; i++) box(c, e.x + 14 + i * 13, e.y + 20, 6, 100, '#5E5A6E', 2, 2); } }
    for (const o of W.solids) { if (!on(o)) continue; if (o.kind === 'ground') { const a = o.x === 0 ? -600 : o.x, b = o.x + o.w + (o.x + o.w === L.w * T ? 600 : 0); ground(c, { x: a, y: o.y, w: b - a }, L, cam - 20, cam + vw + 20); } else if (o.kind === 'crate') for (let y = o.y; y < o.y + o.h; y += T) stamp(c, 'crate', o.x, y, T, T, (g) => { box(g, 0, 0, T, T, '#D9A04A', 4); g.beginPath(); g.moveTo(7, 7); g.lineTo(33, 33); g.moveTo(33, 7); g.lineTo(7, 33); g.lineWidth = 3; g.stroke(); }); else { const y = o.y - (o.bump > 0 ? 7 : 0); stamp(c, 'peti' + !!o.left, o.x, y, T, T, (g) => { box(g, 0, 0, T, T, o.left ? C.purple : '#8B8798', 5); box(g, 10, 7, 20, 5, INK, 2, 0); text(g, 'MAT', 20, 22, 11, '#fff'); text(g, 'PETI', 20, 32, 10, C.gold); }); } }
    for (const p of W.plats) if (on(p)) stamp(c, 'plat' + p.w, p.x, p.y, p.w, 15, (g) => { box(g, 0, 0, p.w, 15, C.gold, 5); for (let x = 10; x < p.w - 6; x += 20) { g.fillStyle = C.pink; g.beginPath(); g.arc(x, 7.5, 3.6, 0, 7); g.fill(); } });
    for (const i of W.items) if (on(i)) i.t === 'vote' ? vote(c, i.x, i.y, t) : stamp(c, i.t, i.x, i.y, 34, 36, (g) => (i.t === 'whistle' ? whistle : bag)(g, 0, 0), 10);
    if (W.protest && on(W.protest, 500)) protest(c, W.protest, t);
    if (W.chair) pic(c, KK.img('kursi'), W.chair.x, W.chair.y, 60, 82);
    for (const e of W.enemies) { if (!on(e)) continue; const walk = Math.floor(t * 7) % 4, im = e.t === 'paltu' ? KK.img('paltu', walk, e.alt) : e.t === 'babu' ? KK.img('babu', Math.floor(t * 4) % 4) : e.t === 'breaking' ? KK.img('breaking', 1, e.mad > 0 ? 1 : 0) : KK.img('selfie', 1); const sq = e.dead ? 0.35 : 1, w = e.w + 20, hh = (e.h + 12) * sq; pic(c, im, e.x - 10, 320 - hh + 1, w, hh, e.t === 'selfie' ? e.dir > 0 : e.dir < 0); }
    const b = W.boss; if (b && on(b)) { const im = KK.img('seth', Math.floor(t * 5) % 4, b.hurt > 0 || b.dead ? 1 : 0); c.globalAlpha = b.dead ? 0.55 : 1; const hh = b.dead ? 60 : 130; pic(c, im, b.x - 12, b.y + b.h - hh + 2, 107, hh, b.dir < 0); c.globalAlpha = 1; }
    for (const q of W.shots) { c.save(); c.translate(q.x + q.w / 2, q.y + q.h / 2); if (q.t === 'sach' || q.t === 'jhooth') { c.rotate(q.age * 11); box(c, -12, -8, 24, 16, q.t === 'sach' ? '#fff' : C.red, 4, 2.6); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-7, -2); c.lineTo(7, -2); c.moveTo(-7, 3); c.lineTo(4, 3); c.stroke(); } else if (q.t === 'shor') { c.strokeStyle = INK; for (const lw of [8, 4]) { c.lineWidth = lw; if (lw === 4) c.strokeStyle = C.gold; for (const r of [7, 16]) { c.beginPath(); q.vx < 0 ? c.arc(8, 0, r, 2.2, 4.1) : c.arc(-8, 0, r, -0.95, 0.95); c.stroke(); } } } else if (q.t === 'tape') { c.rotate(q.age * 8); c.beginPath(); c.arc(0, 0, 8, 0, 7); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.strokeStyle = C.red; c.lineWidth = 5; c.stroke(); } else { c.rotate(Math.sin(q.age * 9) * 0.5); box(c, -14, -11, 28, 22, C.gold, 3, 2.6); text(c, 'BILL', 0, 1, 10, INK); } c.restore(); }
    // player
    if (!(P.inv > 0 && Math.floor(t * 12) % 2 && !calm)) { const fr = !P.ground ? 1 : Math.abs(P.vx) > 20 ? Math.floor(P.step / 24) % 4 : 0, hh = P.h + 10, w = hh * 0.732; if (P.sup > 0) { c.fillStyle = C.gold; c.globalAlpha = 0.55; c.beginPath(); c.arc(P.x + P.w / 2, P.y + P.h / 2, P.h * 0.72, 0, 7); c.fill(); c.globalAlpha = 1; } pic(c, KK.img('kumar', fr), P.x + P.w / 2 - w / 2, P.y - 8, w, hh, P.face < 0); if (P.tape > 0) { c.strokeStyle = INK; c.lineWidth = 8; for (const k of [0, 1]) { c.beginPath(); for (const dy of [0.45, 0.65, 0.85]) { c.moveTo(P.x - 6, P.y + P.h * dy); c.lineTo(P.x + P.w + 6, P.y + P.h * dy - 5); } c.stroke(); c.strokeStyle = C.red; c.lineWidth = 4; } } }
    c.setTransform(s, 0, 0, s, 0, -top * s);
    if (b && b.awake && !b.dead) { const w = Math.min(260, vw * 0.5), x = vw / 2 - w / 2; const y = top + tall - 28; box(c, x, y, w, 16, INK, 8, 0); box(c, x + 3, y + 3, Math.max(8, (w - 6) * b.hp / KK.TUNE.bossHp), 10, C.pink, 5, 0); text(c, 'SETH SABKUCHH', vw / 2, y - 10, 13, '#fff'); }
    if (W.flash > 0) { c.fillStyle = `rgba(255,250,235,${Math.min(0.82, W.flash * (calm ? 0.4 : 0.9))})`; c.fillRect(0, 0, vw, VH); } // one soft fade, never a strobe
  };
})(window);
