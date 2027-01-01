// Screens, buttons, saving, and the link between rules, drawing and sound.
{
  const KK = window.KK, A = KK.audio, $ = (i) => document.getElementById(i), app = $('app'), cv = $('view');
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('kk-' + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('kk-' + k, JSON.stringify(v)); } catch (e) {} } };
  let W = null, index = 0, carry = {}, unlocked = store.get('level', 0), last = 0, acc = 0, capT, totalVotes = 0, t = 0; const inp = { l: false, r: false, j: false, t: false }, quick = {}, keys = new Set(), fingers = new Map();
  // A key counts while a finger or the keyboard holds it. quick remembers a tap shorter than one frame, so it is never lost.
  const sync = () => { for (const k in inp) { const on = keys.has(k) || [...fingers.values()].includes(k); if (on && !inp[k]) quick[k] = true; inp[k] = on; } document.querySelectorAll('.pads button').forEach((b) => b.classList.toggle('on', inp[b.dataset.k])); };
  const release = () => { keys.clear(); fingers.clear(); sync(); for (const k in quick) quick[k] = false; };
  KK.preload(); if (document.fonts) document.fonts.load('20px Bungee').catch(() => {});
  const show = (s) => { app.dataset.screen = s; if (s === 'map') drawMap(); const b = document.querySelector(`[data-for=${s}] .go`); if (b && s !== 'game') b.focus({ preventScroll: true }); };
  // ---- size, sideways play and full screen
  const touch = matchMedia('(pointer:coarse)').matches, root = document.documentElement; let sideways = store.get('sideways', false); const view = { edge: 0, top: 0, tall: 400 };
  app.toggleAttribute('data-tip', /iPhone|iPod/.test(navigator.userAgent) && !navigator.standalone);
  const size = () => { const tall = innerHeight > innerWidth, turn = tall && touch && sideways, up = tall && !turn, W0 = turn ? innerHeight : innerWidth, H0 = turn ? innerWidth : innerHeight;
    app.classList.toggle('turn', turn); app.toggleAttribute('data-up', tall && touch); app.style.width = W0 + 'px'; app.style.height = H0 + 'px'; document.querySelectorAll('.turnb').forEach((b) => (b.textContent = turn ? 'Seedha khelo' : 'Aada khelo'));
    const h = up ? Math.min(H0 * 0.6, W0 / 1.02) : H0, d = Math.min(2, devicePixelRatio || 1), cw = Math.round(W0 * d), ch = Math.round(h * d); cv.style.height = h + 'px'; cv.style.top = up ? 'calc(92px + max(8px, var(--st)))' : 0; if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    const low = !up && H0 < 350; view.top = low ? 40 : 0; view.tall = low ? 340 : 400; const pad = document.querySelector('.pads'); view.edge = up || getComputedStyle(pad).display === 'none' ? 0 : (pad.firstElementChild.offsetWidth + pad.offsetLeft + 6) / (h / view.tall); };
  // Phone browsers report the new size late after turning or when their bars move, so look again shortly after
  const resize = () => { size(); setTimeout(size, 150); setTimeout(size, 600); }; for (const e of ['resize', 'orientationchange', 'pageshow', 'fullscreenchange']) addEventListener(e, resize); if (window.visualViewport) visualViewport.addEventListener('resize', size); size();
  const full = async () => { if (!touch) return; try { if (!document.fullscreenElement && root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' }); if (sideways || innerWidth > innerHeight) await screen.orientation.lock('landscape'); } catch (e) {} };

  // ---- captions, sound and vibration for each event
  KK.onCaption((l) => { if (app.dataset.screen !== 'game') return; const c = $('cap'); c.textContent = ''; const b = document.createElement('b'); b.textContent = KK.CAST[l.who].name + ': '; const s = document.createElement('span'); s.append(b, l.c); c.append(s); c.classList.add('on'); clearTimeout(capT); capT = setTimeout(() => c.classList.remove('on'), 2600); });
  const BUZZ = { vote: 8, jump: 6, stomp: 25, big: [30, 40, 60], hurt: 90, die: [80, 60, 160], free: [20, 30, 20, 30, 60], bag: [15, 20, 15], backfire: 120, flash: 40, boss: [100, 60, 100], bosshit: 50, bossdead: [60, 40, 60, 40, 200], whistle: [15, 20, 15], protest: [40, 40, 40], right: [20, 30, 60], wrong: 120, charge: [60, 50, 60, 50, 60, 50, 60], clear: [30, 40, 30, 40, 90], thud: 12 };
  const LOUD = ['big', 'free', 'die', 'boss', 'bossdead', 'locked', 'gate', 'whistle', 'right', 'wrong', 'charge', 'charged'];
  function on(e, d) { A.sfx(e); if (BUZZ[e]) KK.buzz(BUZZ[e]); if (e === 'vote') totalVotes++;
    if (e === 'stomp') KK.react(d); else if (e === 'free') KK.say({ who: 'janata', c: d + ' azaad!', s: KK.TAGLINES[d] }, 'free-' + d); else if (e !== 'over' && e !== 'win' && e !== 'clear') KK.react(e, LOUD.includes(e));
    if (e === 'protest') ask(d); if (e === 'boss') A.music(3); if (e === 'bossdead') A.music(0); if (e === 'over' || e === 'clear' || e === 'win') finish(e, d); }
  function finish(e, d) { A.music(null); release(); setTimeout(() => {
      if (e === 'over') { $('oTitle').textContent = d === 'trust' ? 'Bharosa khatam!' : 'Paanch saal poore!'; $('oText').textContent = d === 'trust' ? 'Janata ne kaha: chanda tumne khaya, vote hum kisi aur ko denge.' : 'Kursi toh door, ab ghar ka raasta bhi pata nahi.'; show('over'); KK.react(d, true); }
      else if (e === 'clear') { carry = { trust: W.trust, lives: Math.max(3, W.lives), votes: W.votes, police: W.police }; unlocked = Math.max(unlocked, index + 1); store.set('level', unlocked); $('cText').textContent = `Bharosa ${Math.round(W.trust)}%. Jeb mein ${W.votes} vote, aur ${carry.lives} saal baaki.`; show('clear'); }
      else story(KK.ENDING, theEnd); }, e === 'over' ? 700 : 900); }
  // ---- a protest asks its riddle. The world stands still until an answer
  let asked = 0; function ask(n) { const q = KK.RIDDLES[W.L.id][n]; release(); asked = performance.now(); $('rText').textContent = q.c; $('rOpts').innerHTML = ''; q.options.forEach((o, i) => { const b = document.createElement('button'); b.textContent = o; b.addEventListener('click', () => reply(() => W.answer(i))); $('rOpts').append(b); }); $('bPolice').style.display = W.police ? '' : 'none'; show('riddle'); KK.say({ who: 'didi', c: q.c, s: q.s }, `riddle-${W.L.id}-${n + 1}`); }
  // The short wait stops a thumb that was still jumping from answering by accident
  function reply(f) { if (!W || !W.ask || performance.now() - asked < 400) return; last = 0; acc = 0; show('game'); f(); }
  function theEnd() { KK.hush(); const r = W ? Math.round(W.trust) : 50; $('eScore').textContent = `Kumar ne ${totalVotes} vote khaye. Janata ka bharosa: ${r}%. ${r >= 80 ? 'Shayad ab sudhar gaya.' : r >= 45 ? 'Nazar rakhna is par.' : 'Agli baar soch ke vote dena.'}`; show('end'); A.music(0); }

  function play(i, fresh) { index = i; if (fresh) { carry = {}; totalVotes = 0; } carry.riddle = Math.floor(Math.random() * 2); W = KK.createWorld(i, carry, on); release(); acc = 0; A.start(); A.music(KK.LEVELS[i].music); show('game'); size(); KK.warm(cv, W, view); last = 0; KK.react('start', true); }
  const pause = () => { if (app.dataset.screen === 'game' && W && !W.over) { KK.hush(); A.pause(true); show('pause'); } }, resume = () => { A.pause(false); last = 0; show('game'); };

  // ---- story
  let slides = [], si = 0, after = null;
  function slide() { const s = slides[si]; $('sArt').style.background = s.bg; $('sArt').innerHTML = s.art.map(([n, a, x, z]) => `<div style="left:${x}%;--z:${z}">${KK.S[n](a)}</div>`).join(''); $('sText').textContent = s.t; $('sWho').textContent = KK.CAST[s.who].name; $('sLine').textContent = s.c; show('story'); KK.say(s, (slides === KK.STORY ? 'story-' : 'end-') + (si + 1)); }
  function story(list, then) { slides = list; si = 0; after = then; slide(); }
  const skip = () => { KK.hush(); const f = after; after = null; if (f) f(); };

  // ---- level map
  function drawMap() { $('levels').innerHTML = KK.LEVELS.map((l, i) => `<button data-l="${i}" ${i > unlocked ? 'disabled' : ''}><canvas width="480" height="240" aria-hidden="true"></canvas><b>${l.name}</b><span>${i > unlocked ? 'Pehle pichhla level paar karo' : l.sub}</span></button>`).join(''); const paint = () => document.querySelectorAll('#levels canvas').forEach((c, i) => { const w = KK.createWorld(i); w.p.x = 300; KK.draw(c, w, 0); }); paint(); setTimeout(paint, 250); }
  $('levels').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.disabled) { full(); A.start(); KK.loadVoices(); play(+b.dataset.l, true); } });

  // ---- buttons
  const tap = (id, f) => $(id).addEventListener('click', () => { A.start(); KK.loadVoices(); A.sfx('click'); f(); });
  tap('bPlay', () => { full(); A.music(0); story(KK.STORY, () => play(0, true)); }); tap('bMap', () => show('map')); tap('bHow', () => show('how')); tap('bSkip', skip); tap('bNext', () => { si++; si < slides.length ? slide() : skip(); });
  tap('bPause', pause); tap('bResume', () => { full(); resume(); }); tap('bRetry', () => { A.pause(false); play(index, false); }); tap('bQuit', () => { A.pause(false); A.music(null); W = null; show('title'); }); tap('bAgain', () => play(index, true)); tap('bNextLevel', () => play(index + 1, false)); tap('bEndAgain', () => story(KK.STORY, () => play(0, true)));
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { A.start(); A.sfx('click'); KK.hush(); A.music(null); W = null; show(b.dataset.go); }));
  const toggle = (id, label, get, set) => { const b = $(id), paint = () => { b.textContent = `${label}: ${get() ? 'on' : 'off'}`; b.setAttribute('aria-pressed', get()); }; set(store.get(id, true)); paint(); b.addEventListener('click', () => { set(!get()); store.set(id, get()); paint(); }); };
  toggle('tSound', 'Awaaz', () => !A.muted, (v) => A.mute(!v)); toggle('tVoice', 'Bolna', () => !KK.noVoice, (v) => { KK.noVoice = !v; if (!v) KK.hush(); }); toggle('tBuzz', 'Vibration', () => !KK.noBuzz, (v) => (KK.noBuzz = !v));
  document.querySelectorAll('.turnb').forEach((b) => b.addEventListener('click', () => { sideways = !sideways; store.set('sideways', sideways); if (sideways) full(); else try { screen.orientation.unlock(); } catch (e) {} resize(); }));
  tap('bPolice', () => reply(() => W.callPolice()));
  const KEYS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'j', KeyW: 'j', Space: 'j', KeyX: 't', KeyK: 't', ShiftLeft: 't' };
  addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'KeyP') { app.dataset.screen === 'pause' ? resume() : pause(); return; } if (app.dataset.screen === 'riddle' && /^Digit[123]$/.test(e.code)) { reply(() => W.answer(+e.code[5] - 1)); return; } const k = KEYS[e.code]; if (k && app.dataset.screen === 'game') { keys.add(k); sync(); e.preventDefault(); } });
  addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) { keys.delete(k); sync(); } });
  // Touch: the nearest button wins, so a thumb can land a little outside, or slide between back and forward without lifting
  const near = (e, only) => { let best = null, far = 1e9; document.querySelectorAll('.pads button').forEach((b) => { const r = b.getBoundingClientRect(); if (!r.width || (only && !only.includes(b.dataset.k))) return; const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); if (d < far && (only || d < r.width * 0.95)) { far = d; best = b.dataset.k; } }); return best; };
  app.addEventListener('pointerdown', (e) => { if (app.dataset.screen !== 'game' || e.target.closest('#bPause')) return; const k = near(e); if (k) { e.preventDefault(); fingers.set(e.pointerId, k); sync(); } });
  addEventListener('pointermove', (e) => { const k = fingers.get(e.pointerId); if (k !== 'l' && k !== 'r') return; const n = near(e, 'lr'); if (n && n !== k) { fingers.set(e.pointerId, n); sync(); } });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (fingers.delete(e.pointerId)) sync(); });
  app.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (app.dataset.screen === 'game') e.preventDefault(); }, { passive: false });
  addEventListener('blur', () => { release(); pause(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); A.pause(true); } else if (app.dataset.screen !== 'pause') A.pause(false); });

  // ---- main loop: rules always run at 60 steps a second, whatever the screen does
  function frame(now) { requestAnimationFrame(frame); const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; if (!W) return; if (app.dataset.screen === 'game') { acc += dt; while (acc >= 1 / 60) { for (const o of movers()) { o.px = o.x; o.py = o.y; } W.step(1 / 60, { l: inp.l, r: inp.r, j: inp.j || !!quick.j, t: inp.t || !!quick.t }); quick.j = quick.t = false; acc -= 1 / 60; if (!W) return; } t += dt; }
    if (['game', 'pause', 'over', 'clear', 'riddle'].includes(app.dataset.screen)) { smooth(dt); hud(); } }
  // Draw between the last two rule steps, so movement is even on 60, 90 and 120 Hz screens. Real positions are put back straight after.
  const movers = () => [W.p, W.boss, ...W.enemies, ...W.shots].filter(Boolean);
  function smooth(dt) { const a = Math.min(1, acc * 60), list = movers().filter((o) => o.px != null && Math.abs(o.x - o.px) < 40 && Math.abs(o.y - o.py) < 40), real = list.map((o) => [o.x, o.y]); for (const o of list) { o.x = o.px + (o.x - o.px) * a; o.y = o.py + (o.y - o.py) * a; } KK.draw(cv, W, t, dt, view); list.forEach((o, i) => { [o.x, o.y] = real[i]; }); }
  // Touch the page only when a number changed
  let shown = ''; function hud() { const now = [W.votes, W.lives, W.freed, W.trust, W.police].join(); if (now === shown) return; shown = now; $('hSeeti').hidden = !W.police; $('hVotes').textContent = W.votes; $('hLives').textContent = W.lives; $('hFree').textContent = W.freed + '/3'; $('hTrust').style.width = W.trust + '%'; $('hTrust').className = W.trust < 25 ? 'low' : ''; $('padT').classList.toggle('fake', !W.votes); $('padT').textContent = W.votes ? 'Vaada' : 'Jhooth'; }
  requestAnimationFrame(frame);
  $('rArt').innerHTML = KK.S.didi(1); $('tKumar').innerHTML = KK.S.kumar(1); $('tKursi').innerHTML = KK.S.kursi(); $('crowd').innerHTML = [0, 1, 2].map((i) => `<div>${KK.S.janata(i)}</div>`).join('') + `<div class="k">${KK.S.kursi()}</div>` + [3, 4, 0].map((i) => `<div>${KK.S.janata(i)}</div>`).join('');
  KK.debug = { play, story, theEnd, world: () => W };
}
