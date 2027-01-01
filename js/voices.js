// What everyone says. c = caption in Hinglish, s = the same line in Devanagari so a Hindi computer voice says it properly.
// To use your own recording, put it in the voices folder and add it to voices/list.json. See voices/README.md.
(function (G) {
  const KK = (G.KK = G.KK || {});
  KK.CAST = { kumar: { name: 'Kursi Kumar', pitch: 1.7, rate: 1.12 }, sawaal: { name: 'Sawaal Singh', pitch: 0.7, rate: 0.95 }, seth: { name: 'Seth Sabkuchh', pitch: 0.25, rate: 0.85 }, paltu: { name: 'Paltu Ram', pitch: 1.3, rate: 1.35 }, breaking: { name: 'Breaking Bhaiya', pitch: 1.1, rate: 1.5 }, babu: { name: 'File Babu', pitch: 0.5, rate: 0.7 }, selfie: { name: 'Selfie Star', pitch: 1.5, rate: 1.1 }, janata: { name: 'Janata', pitch: 1, rate: 1 }, didi: { name: 'Naara Didi', pitch: 1.35, rate: 1.05 }, hawaldar: { name: 'Seeti Hawaldar', pitch: 0.55, rate: 1.2 } };
  const L = (who, c, s) => ({ who, c, s });
  KK.LINES = {
    start: [L('kumar', 'Kursi jaan, main aa raha hoon!', 'कुर्सी जान, मैं आ रहा हूँ!'), L('kumar', 'Chalo, sirf election tak paidal!', 'चलो, सिर्फ इलेक्शन तक पैदल!')],
    big: [L('kumar', 'Ab main bada neta hoon!', 'अब मैं बड़ा नेता हूँ!'), L('kumar', 'Itne vote! Kurta bhi chhota pad gaya!', 'इतने वोट! कुर्ता भी छोटा पड़ गया!')],
    bag: [L('kumar', 'Chanda! Hisaab mat poochna!', 'चंदा! हिसाब मत पूछना!'), L('kumar', 'Yeh toh pyaar ka lifafa hai!', 'ये तो प्यार का लिफ़ाफ़ा है!')],
    tired: [L('kumar', 'Chanda pach nahi raha...', 'चंदा पच नहीं रहा...')],
    backfire: [L('kumar', 'Arre! Jhootha vaada wapas aa gaya!', 'अरे! झूठा वादा वापस आ गया!'), L('janata', 'Yaad hai humein!', 'याद है हमें!')],
    die: [L('kumar', 'Ek saal aur barbaad!', 'एक साल और बर्बाद!'), L('kumar', 'Yeh vipaksh ki saazish hai!', 'ये विपक्ष की साज़िश है!'), L('kumar', 'Main gira nahi, zameen se juda hoon!', 'मैं गिरा नहीं, ज़मीन से जुड़ा हूँ!')],
    paltu: [L('paltu', 'Main toh hamesha aapke saath tha!', 'मैं तो हमेशा आपके साथ था!'), L('paltu', 'Kaunsi party mein hoon main?', 'कौनसी पार्टी में हूँ मैं?')],
    breaking: [L('breaking', 'Breaking news! Main hi toot gaya!', 'ब्रेकिंग न्यूज़! मैं ही टूट गया!')],
    babu: [L('babu', 'Lunch ke baad aana...', 'लंच के बाद आना...')],
    selfie: [L('selfie', 'Filter toh laga dete yaar!', 'फ़िल्टर तो लगा देते यार!')],
    flash: [L('selfie', 'Ek selfie toh banti hai!', 'एक सेल्फ़ी तो बनती है!')],
    stuck: [L('babu', 'Teen copy, do gawah!', 'तीन कॉपी, दो गवाह!')],
    locked: [L('sawaal', 'Pehle janata ki cheezein azaad karo!', 'पहले जनता की चीज़ें आज़ाद करो!')],
    gate: [L('janata', 'Teeno azaad! Aage badho!', 'तीनों आज़ाद! आगे बढ़ो!')],
    whistle: [L('kumar', 'Police ki seeti! Ab sawaal kaun poochhega?', 'पुलिस की सीटी! अब सवाल कौन पूछेगा?')],
    right: [L('didi', 'Yeh hui na baat! Raasta kholo!', 'ये हुई ना बात! रास्ता खोलो!'), L('didi', 'Sahi jawab! Ab yaad bhi rakhna!', 'सही जवाब! अब याद भी रखना!')],
    wrong: [L('didi', 'Galat jawab! Dharna jaari rahega!', 'ग़लत जवाब! धरना जारी रहेगा!'), L('didi', 'Yeh bhaashan hai, jawab nahi!', 'ये भाषण है, जवाब नहीं!')],
    charge: [L('hawaldar', 'Hato hato! Upar se order hai!', 'हटो हटो! ऊपर से ऑर्डर है!'), L('hawaldar', 'Sawaal poochhna mana hai!', 'सवाल पूछना मना है!')],
    charged: [L('janata', 'Danda chal gaya, sawaal abhi zinda hai!', 'डंडा चल गया, सवाल अभी ज़िंदा है!'), L('didi', 'Hum phir aayenge!', 'हम फिर आएँगे!')],
    boss: [L('seth', 'Dosti apni jagah, toll apni jagah!', 'दोस्ती अपनी जगह, टोल अपनी जगह!')],
    bosshit: [L('seth', 'Mera munafa!', 'मेरा मुनाफ़ा!'), L('seth', 'Iska bhi bill banega!', 'इसका भी बिल बनेगा!')],
    bossdead: [L('seth', 'Main toh bas... ek gullak tha!', 'मैं तो बस... एक गुल्लक था!')],
    trust: [L('janata', 'Bharosa khatam, tata bye bye!', 'भरोसा ख़त्म, टाटा बाय बाय!')],
    lives: [L('janata', 'Paanch saal poore. Hisaab do!', 'पाँच साल पूरे। हिसाब दो!')],
  };
  KK.STORY = [
    { art: [['kumar', 0, 30, 1], ['kursi', 0, 71, 0.85]], bg: '#FFB800', ...L('kumar', 'Mummy, shaadi kar li maine. Kursi se!', 'मम्मी, शादी कर ली मैंने। कुर्सी से!'), t: 'Kursi Kumar ko duniya mein sirf ek cheez se pyaar tha. Apni kursi se.' },
    { art: [['seth', 0, 48, 1.35]], bg: '#1F9D7A', ...L('seth', 'Kuan mera, school mera, hawa ka bhi bill dunga!', 'कुआँ मेरा, स्कूल मेरा, हवा का भी बिल दूँगा!'), t: 'Uske dost Seth Sabkuchh ne dheere dheere janata ki har cheez khareed li.' },
    { art: [['sawaal', 1, 30, 1], ['kursi', 0, 72, 0.85]], bg: '#F0347F', ...L('sawaal', 'Jab tak janata ko apne dost ki monopoly se azaad nahi karega, kursi wapas nahi milegi!', 'जब तक जनता को अपने दोस्त की मोनोपोली से आज़ाद नहीं करेगा, कुर्सी वापस नहीं मिलेगी!'), t: 'Ek raat school ke Sawaal Singh sir aaye. Aur kursi le gaye.' },
    { art: [['kumar', 1, 46, 1.15]], bg: '#6C3BD1', ...L('kumar', 'Meri kursiii! Main aa raha hoon!', 'मेरी कुर्सी! मैं आ रहा हूँ!'), t: 'Pehli baar zindagi mein, Kumar ko paidal chalna pada.' },
  ];
  KK.ENDING = [
    { art: [['kumar', 0, 22, 1], ['kursi', 0, 60, 1.1], ['janata', 1, 60, 0.85], ['janata', 4, 86, 1]], bg: '#0E9AA7', ...L('kumar', 'Arre, meri kursi pe yeh kaun baitha hai?', 'अरे, मेरी कुर्सी पे ये कौन बैठा है?'), t: 'Kumar kursi tak pahunch gaya. Par kursi khaali nahi thi.' },
    { art: [['sawaal', 1, 22, 1], ['janata', 0, 44, 1], ['janata', 2, 58, 1], ['janata', 3, 72, 1]], bg: '#F0347F', ...L('janata', 'Teri kab thi? Humne toh bas udhaar di thi!', 'तेरी कब थी? हमने तो बस उधार दी थी!'), t: 'Kursi janata ki thi. Hamesha se.' },
  ];
  let list = {}, turn = 0, last = 0, onCap = () => {}; KK.onCaption = (f) => (onCap = f);
  try { if (location.protocol.startsWith('http')) fetch('voices/list.json').then((r) => (r.ok ? r.json() : {})).then((j) => { list = j || {}; }).catch(() => {}); } catch (e) {}
  KK.loadVoices = () => { for (const f of Object.values(list)) KK.audio.fetchVoice('voices/' + f); };
  const hindi = () => { const v = (G.speechSynthesis && speechSynthesis.getVoices()) || []; return v.find((x) => /^hi/i.test(x.lang)); };
  KK.say = (line, key) => {
    onCap(line); if (KK.audio.muted || KK.noVoice) return; KK.hush();
    const mine = ++turn, file = list[key];
    if (file) { KK.audio.voice('voices/' + file, () => mine === turn).then((ok) => { if (!ok && mine === turn) speak(line); }); return; }
    speak(line);
  };
  // Used only when a line has no recording, or it cannot be loaded
  const speak = (line) => {
    if (!G.speechSynthesis || !G.SpeechSynthesisUtterance) return; const c = KK.CAST[line.who], v = hindi(), u = new SpeechSynthesisUtterance(v ? line.s : line.c); if (v) u.voice = v; u.lang = v ? v.lang : 'en-IN'; u.pitch = c.pitch; u.rate = c.rate; u.onend = u.onerror = () => KK.audio.duck(false); KK.audio.duck(true); speechSynthesis.speak(u);
  };
  KK.hush = () => { turn++; KK.audio.stopVoice(); if (G.speechSynthesis) speechSynthesis.cancel(); KK.audio.duck(false); };
  // During play: not too often, except for the big moments
  KK.react = (key, force) => { const now = Date.now(), l = KK.LINES[key]; if (!l || (!force && now - last < 3800)) return; last = now; const i = Math.floor(Math.random() * l.length); KK.say(l[i], key + '-' + (i + 1)); };
})(window);
