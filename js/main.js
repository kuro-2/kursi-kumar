// Screens, buttons, saving, and the link between rules, drawing and sound.
{
  const KK = window.KK, A = KK.audio, $ = (i) => document.getElementById(i), app = $('app'), cv = $('view');
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('kk-' + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('kk-' + k, JSON.stringify(v)); } catch (e) {} } };
  let W = null, index = 0, carry = {}, unlocked = store.get('level', 0), last = 0, acc = 0, capT, totalVotes = 0, t = 0; const inp = { l: false, r: false, j: false, t: false };
  KK.preload(); if (document.fonts) document.fonts.load('20px Bungee').catch(() => {});
  const show = (s) => { app.dataset.screen = s; if (s === 'map') drawMap(); const b = document.querySelector(`[data-for=${s}] .go`); if (b && s !== 'game') b.focus({ preventScroll: true }); };
  const size = () => { const up = innerHeight > innerWidth, w = innerWidth, h = up ? Math.min(innerHeight * 0.6, w / 1.02) : innerHeight, d = Math.min(2, devicePixelRatio || 1), top = up ? 100 : 0; cv.style.cssText = `height:${h}px;top:${top}px`; cv.width = Math.round(w * d); cv.height = Math.round(h * d); }; addEventListener('resize', size); size();

  // ---- captions, sound and vibration for each event
  KK.onCaption((l) => { if (app.dataset.screen !== 'game') return; const c = $('cap'); c.textContent = ''; const b = document.createElement('b'); b.textContent = KK.CAST[l.who].name + ': '; const s = document.createElement('span'); s.append(b, l.c); c.append(s); c.classList.add('on'); clearTimeout(capT); capT = setTimeout(() => c.classList.remove('on'), 2600); });
  const BUZZ = { vote: 8, jump: 6, stomp: 25, big: [30, 40, 60], hurt: 90, die: [80, 60, 160], free: [20, 30, 20, 30, 60], bag: [15, 20, 15], backfire: 120, flash: 40, boss: [100, 60, 100], bosshit: 50, bossdead: [60, 40, 60, 40, 200], clear: [30, 40, 30, 40, 90], thud: 12 };
  const LOUD = ['big', 'free', 'die', 'boss', 'bossdead', 'locked', 'gate'];
  function on(e, d) { A.sfx(e); if (BUZZ[e]) KK.buzz(BUZZ[e]); if (e === 'vote') totalVotes++;
    if (e === 'stomp') KK.react(d); else if (e === 'free') KK.say({ who: 'janata', c: d + ' azaad!', s: KK.TAGLINES[d] }, 'free-' + d); else if (e !== 'over' && e !== 'win' && e !== 'clear') KK.react(e, LOUD.includes(e));
    if (e === 'boss') A.music(3); if (e === 'bossdead') A.music(0); if (e === 'over' || e === 'clear' || e === 'win') finish(e, d); }
  function finish(e, d) { A.music(null); Object.assign(inp, { l: false, r: false, j: false, t: false }); setTimeout(() => {
      if (e === 'over') { $('oTitle').textContent = d === 'trust' ? 'Bharosa khatam!' : 'Paanch saal poore!'; $('oText').textContent = d === 'trust' ? 'Janata ne kaha: chanda tumne khaya, vote hum kisi aur ko denge.' : 'Kursi toh door, ab ghar ka raasta bhi pata nahi.'; show('over'); KK.react(d, true); }
      else if (e === 'clear') { carry = { trust: W.trust, lives: Math.max(3, W.lives), votes: W.votes }; unlocked = Math.max(unlocked, index + 1); store.set('level', unlocked); $('cText').textContent = `Bharosa ${Math.round(W.trust)}%. Jeb mein ${W.votes} vote, aur ${carry.lives} saal baaki.`; show('clear'); }
      else story(KK.ENDING, theEnd); }, e === 'over' ? 700 : 900); }
  function theEnd() { KK.hush(); const r = W ? Math.round(W.trust) : 50; $('eScore').textContent = `Kumar ne ${totalVotes} vote khaye. Janata ka bharosa: ${r}%. ${r >= 80 ? 'Shayad ab sudhar gaya.' : r >= 45 ? 'Nazar rakhna is par.' : 'Agli baar soch ke vote dena.'}`; show('end'); A.music(0); }

  function play(i, fresh) { index = i; if (fresh) { carry = {}; totalVotes = 0; } W = KK.createWorld(i, carry, on); inp.t = inp.j = false; acc = 0; A.start(); A.music(KK.LEVELS[i].music); show('game'); KK.react('start', true); }
  const pause = () => { if (app.dataset.screen === 'game' && W && !W.over) { KK.hush(); A.pause(true); show('pause'); } }, resume = () => { A.pause(false); last = 0; show('game'); };

  // ---- story
  let slides = [], si = 0, after = null;
  function slide() { const s = slides[si]; $('sArt').style.background = s.bg; $('sArt').innerHTML = s.art.map(([n, a, x, z]) => `<div style="left:${x}%;--z:${z}">${KK.S[n](a)}</div>`).join(''); $('sText').textContent = s.t; $('sWho').textContent = KK.CAST[s.who].name; $('sLine').textContent = s.c; show('story'); KK.say(s, (slides === KK.STORY ? 'story-' : 'end-') + (si + 1)); }
  function story(list, then) { slides = list; si = 0; after = then; slide(); }
  const skip = () => { KK.hush(); const f = after; after = null; if (f) f(); };

  // ---- level map
  function drawMap() { $('levels').innerHTML = KK.LEVELS.map((l, i) => `<button data-l="${i}" ${i > unlocked ? 'disabled' : ''}><canvas width="480" height="240" aria-hidden="true"></canvas><b>${l.name}</b><span>${i > unlocked ? 'Pehle pichhla level paar karo' : l.sub}</span></button>`).join(''); const paint = () => document.querySelectorAll('#levels canvas').forEach((c, i) => { const w = KK.createWorld(i); w.p.x = 300; KK.draw(c, w, 0); }); paint(); setTimeout(paint, 250); }
  $('levels').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.disabled) { A.start(); play(+b.dataset.l, true); } });

  // ---- buttons
  const tap = (id, f) => $(id).addEventListener('click', () => { A.start(); KK.loadVoices(); A.sfx('click'); f(); });
  tap('bPlay', () => { A.music(0); story(KK.STORY, () => play(0, true)); }); tap('bMap', () => show('map')); tap('bHow', () => show('how')); tap('bSkip', skip); tap('bNext', () => { si++; si < slides.length ? slide() : skip(); });
  tap('bPause', pause); tap('bResume', resume); tap('bRetry', () => { A.pause(false); play(index, false); }); tap('bQuit', () => { A.pause(false); A.music(null); W = null; show('title'); }); tap('bAgain', () => play(index, true)); tap('bNextLevel', () => play(index + 1, false)); tap('bEndAgain', () => story(KK.STORY, () => play(0, true)));
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { A.start(); A.sfx('click'); KK.hush(); A.music(null); W = null; show(b.dataset.go); }));
  const toggle = (id, label, get, set) => { const b = $(id), paint = () => { b.textContent = `${label}: ${get() ? 'on' : 'off'}`; b.setAttribute('aria-pressed', get()); }; set(store.get(id, true)); paint(); b.addEventListener('click', () => { set(!get()); store.set(id, get()); paint(); }); };
  toggle('tSound', 'Awaaz', () => !A.muted, (v) => A.mute(!v)); toggle('tVoice', 'Bolna', () => !KK.noVoice, (v) => { KK.noVoice = !v; if (!v) KK.hush(); }); toggle('tBuzz', 'Vibration', () => !KK.noBuzz, (v) => (KK.noBuzz = !v));
  const KEYS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'j', KeyW: 'j', Space: 'j', KeyX: 't', KeyK: 't', ShiftLeft: 't' };
  addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'KeyP') { app.dataset.screen === 'pause' ? resume() : pause(); return; } const k = KEYS[e.code]; if (k && app.dataset.screen === 'game') { inp[k] = true; e.preventDefault(); } });
  addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) inp[k] = false; });
  document.querySelectorAll('.pads button').forEach((b) => { const k = b.dataset.k, set = (v) => (e) => { e.preventDefault(); inp[k] = v; if (v) try { b.setPointerCapture(e.pointerId); } catch (x) {} }; b.addEventListener('pointerdown', set(true)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, set(false)); b.addEventListener('contextmenu', (e) => e.preventDefault()); });
  addEventListener('blur', () => { Object.assign(inp, { l: false, r: false, j: false, t: false }); pause(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); A.pause(true); } else if (app.dataset.screen !== 'pause') A.pause(false); });

  // ---- main loop: rules always run at 60 steps a second, whatever the screen does
  function frame(now) { requestAnimationFrame(frame); const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; if (!W) return; if (app.dataset.screen === 'game') { acc += dt; while (acc >= 1 / 60) { W.step(1 / 60, inp); acc -= 1 / 60; if (!W) return; } t += dt; }
    if (['game', 'pause', 'over', 'clear'].includes(app.dataset.screen)) { KK.draw(cv, W, t); $('hVotes').textContent = W.votes; $('hLives').textContent = W.lives; $('hFree').textContent = W.freed + '/3'; $('hTrust').style.width = W.trust + '%'; $('hTrust').className = W.trust < 25 ? 'low' : ''; $('padT').className = W.votes ? '' : 'fake'; $('padT').textContent = W.votes ? 'Vaada' : 'Jhooth'; } }
  requestAnimationFrame(frame);
  $('tKumar').innerHTML = KK.S.kumar(1); $('tKursi').innerHTML = KK.S.kursi(); $('crowd').innerHTML = [0, 1, 2].map((i) => `<div>${KK.S.janata(i)}</div>`).join('') + `<div class="k">${KK.S.kursi()}</div>` + [3, 4, 0].map((i) => `<div>${KK.S.janata(i)}</div>`).join('');
  KK.debug = { play, story, theEnd, world: () => W };
}
