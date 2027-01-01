// Every sound is made in code, so there are no audio files to license or download.
(function (G) {
  const KK = (G.KK = G.KK || {}); let ac, master, musicBus, timer, step = 0, next = 0, song = null; const A = (KK.audio = { muted: false });
  A.start = () => { if (!ac) { const X = G.AudioContext || G.webkitAudioContext; if (!X) return; ac = new X(); master = ac.createGain(); master.gain.value = A.muted ? 0 : 0.5; master.connect(ac.destination); musicBus = ac.createGain(); musicBus.gain.value = 0.34; musicBus.connect(master); } if (ac.state === 'suspended') ac.resume().catch(() => {}); };
  A.mute = (m) => { A.muted = m; if (master) master.gain.value = m ? 0 : 0.5; if (m && G.speechSynthesis) G.speechSynthesis.cancel(); };
  A.duck = (on) => { if (musicBus) musicBus.gain.setTargetAtTime(on ? 0.1 : 0.34, ac.currentTime, 0.05); };
  const tone = (f0, f1, dur, type = 'square', vol = 0.25, at = 0, out = master) => { if (!ac) return; const t = Math.max(ac.currentTime, at || ac.currentTime), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02); };
  let noiseBuf; const noise = (dur, freq, vol = 0.3, at = 0, out = master, q = 1) => { if (!ac) return; if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = at || ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + dur); };
  const seq = (list, type, vol) => { if (ac) list.forEach(([f, d, w, g]) => tone(f, g || f, d, type, vol, ac.currentTime + w)); };
  const SFX = {
    jump: () => tone(240, 620, 0.16, 'square', 0.13), vote: () => seq([[880, 0.07, 0], [1320, 0.13, 0.06]], 'triangle', 0.3), throw: () => noise(0.14, 1800, 0.3), stomp: () => { tone(190, 50, 0.2, 'sine', 0.6); tone(700, 1500, 0.1, 'square', 0.1); },
    big: () => seq([[392, 0.1, 0], [494, 0.1, 0.09], [587, 0.1, 0.18], [784, 0.3, 0.27]], 'sawtooth', 0.2), bag: () => { seq([[1568, 0.08, 0], [2093, 0.3, 0.08]], 'square', 0.14); noise(0.25, 5000, 0.2); }, tired: () => tone(420, 120, 0.7, 'sawtooth', 0.2),
    hurt: () => tone(300, 90, 0.3, 'square', 0.25), die: () => seq([[392, 0.22, 0, 370], [349, 0.22, 0.24, 330], [311, 0.22, 0.48, 293], [277, 0.8, 0.72, 150]], 'sawtooth', 0.22), // sad trombone
    shout: () => { for (let i = 0; i < 3; i++) tone(466, 440, 0.11, 'sawtooth', 0.14, ac ? ac.currentTime + i * 0.13 : 0); }, flash: () => { tone(1800, 4200, 0.3, 'sine', 0.1); noise(0.07, 6000, 0.3); }, tape: () => noise(0.22, 900, 0.3, 0, master, 4), stuck: () => tone(160, 110, 0.35, 'square', 0.18), palti: () => tone(500, 900, 0.12, 'sine', 0.12),
    free: () => { seq([[523, 0.12, 0], [659, 0.12, 0.1], [784, 0.12, 0.2], [1047, 0.4, 0.3]], 'triangle', 0.35); noise(0.3, 3000, 0.25); }, gate: () => seq([[784, 0.15, 0], [784, 0.15, 0.16], [1175, 0.5, 0.32]], 'sawtooth', 0.2), backfire: () => seq([[500, 0.16, 0, 300], [300, 0.3, 0.15, 140]], 'triangle', 0.35),
    bill: () => tone(300, 500, 0.15, 'triangle', 0.25), bosshit: () => { tone(150, 60, 0.3, 'sine', 0.6); seq([[1900, 0.08, 0.02], [1500, 0.08, 0.08], [2200, 0.12, 0.14]], 'square', 0.1); }, bossdead: () => { for (let i = 0; i < 9; i++) tone(1200 + ((i * 331) % 1400), 700, 0.14, 'triangle', 0.2, ac ? ac.currentTime + i * 0.07 : 0); tone(200, 40, 1, 'sine', 0.6); },
    whistle: () => seq([[2100, 0.1, 0, 2500], [2100, 0.3, 0.13, 2600]], 'square', 0.1), protest: () => { for (let i = 0; i < 4; i++) noise(0.12, 900, 0.5, ac ? ac.currentTime + i * 0.17 : 0); tone(330, 440, 0.5, 'sawtooth', 0.15); }, right: () => SFX.free(), wrong: () => seq([[220, 0.2, 0, 200], [165, 0.4, 0.2, 120]], 'sawtooth', 0.25),
    charge: () => { SFX.whistle(); for (let i = 0; i < 9; i++) { tone(160, 60, 0.12, 'sine', 0.5, ac ? ac.currentTime + 0.8 + i * 0.15 : 0); noise(0.07, 1400, 0.4, ac ? ac.currentTime + 0.8 + i * 0.15 : 0); } }, charged: () => tone(300, 150, 0.6, 'triangle', 0.3),
    thud: () => tone(110, 45, 0.16, 'sine', 0.5), locked: () => seq([[196, 0.14, 0], [165, 0.25, 0.15]], 'square', 0.16), clear: () => seq([[523, 0.14, 0], [659, 0.14, 0.13], [784, 0.14, 0.26], [1047, 0.2, 0.39], [784, 0.12, 0.6], [1047, 0.6, 0.73]], 'sawtooth', 0.2), win: () => SFX.clear(), over: () => SFX.die(), click: () => tone(600, 800, 0.06, 'triangle', 0.2), boss: () => seq([[98, 0.35, 0], [98, 0.35, 0.4], [117, 0.9, 0.8]], 'sawtooth', 0.35),
  };
  A.sfx = (n) => { if (ac && !A.muted && SFX[n]) SFX[n](); };
  // Original wedding-band tunes: 32 steps, numbers are semitones above the root, '.' holds
  const SONGS = [
    { bpm: 126, root: 220, lead: '0 . 4 5 7 . 5 4 7 . 8 7 5 4 5 . 0 . 4 5 7 . 11 12 8 . 7 5 4 . . .', bass: '0 0 5 0', type: 'sawtooth' },
    { bpm: 138, root: 196, lead: '12 12 . 12 10 . 12 . 7 . 10 . 12 . . . 12 12 . 15 13 . 12 . 10 . 8 . 7 . . .', bass: '0 0 -2 0', type: 'square' },
    { bpm: 118, root: 165, lead: '0 . 1 . 4 . 5 4 1 . 0 . . . -1 0 4 . 5 . 7 . 8 7 5 . 4 . 1 . 0 .', bass: '0 1 0 -4', type: 'sawtooth' },
    { bpm: 156, root: 165, lead: '0 0 1 0 4 4 5 4 7 7 8 7 5 4 1 0 12 . 11 . 8 . 7 . 8 7 5 4 5 4 1 0', bass: '0 0 1 1', type: 'square' },
    { bpm: 132, root: 196, lead: '0 . 4 7 . 7 9 7 4 . 2 . 4 . . . 7 . 9 12 . 12 9 7 9 . 7 4 2 . 0 .', bass: '0 0 5 7', type: 'sawtooth' },
    { bpm: 144, root: 220, lead: '0 3 . 5 7 . 7 . 10 . 7 5 3 . 5 . 0 3 . 5 7 . 12 . 10 . 7 5 3 2 0 .', bass: '0 -2 -4 -2', type: 'square' } ].map((s) => ({ ...s, lead: s.lead.split(' '), bass: s.bass.split(' ').map(Number) }));
  const semi = (r, n) => r * Math.pow(2, n / 12);
  const tick = () => { if (!ac || !song) return; const d = 60 / song.bpm / 4; if (next < ac.currentTime - 0.3) next = ac.currentTime; while (next < ac.currentTime + 0.14) { const i = step % 32, n = song.lead[i], t = next + 0.01;
      if (n !== '.') { const f = semi(song.root * 2, +n); tone(f * 0.97, f, d * 1.8, song.type, 0.14, t, musicBus); tone(f * 2, f * 2, d, 'triangle', 0.05, t, musicBus); }
      if (i % 4 === 0) tone(semi(song.root / 2, song.bass[i >> 3]), semi(song.root / 2, song.bass[i >> 3]), d * 2.6, 'triangle', 0.5, t, musicBus);
      if ([0, 3, 6, 8, 11, 14].includes(i % 16)) tone(130, 52, 0.17, 'sine', 0.85, t, musicBus); if ([2, 4, 7, 10, 12, 13, 15].includes(i % 16)) noise(0.06, 2100, i % 4 ? 0.3 : 0.5, t, musicBus, 2); // dhol
      step++; next += d; } };
  A.music = (n) => { clearInterval(timer); song = n == null ? null : SONGS[n]; step = 0; if (song && ac) { next = ac.currentTime + 0.05; timer = setInterval(tick, 40); } };
  A.pause = (p) => { if (ac) (p ? ac.suspend() : ac.resume()).catch(() => {}); };
  // Recorded voices go through the same mixer, so mute and pause work on them too
  const clips = {}; let talking = null;
  A.fetchVoice = (url) => clips[url] || (clips[url] = fetch(url).then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then((b) => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).catch(() => { delete clips[url]; return null; }));
  A.stopVoice = () => { if (talking) { talking.onended = null; try { talking.stop(); } catch (e) {} talking = null; } };
  A.voice = async (url, current) => { if (!ac) return false; const b = await A.fetchVoice(url); if (!b) return false; if (!current()) return true; A.stopVoice(); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = 1.5; s.connect(g).connect(master); talking = s; A.duck(true); s.onended = () => { talking = null; A.duck(false); }; s.start(); return true; };
  KK.buzz = (p) => { try { if (!KK.noBuzz && G.navigator && navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
})(window);
