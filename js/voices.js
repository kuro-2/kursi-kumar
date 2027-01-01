// What everyone says. c = caption in Hinglish, s = the same line in Devanagari so a Hindi computer voice says it properly.
// To use your own recording, put it in the voices folder and add it to voices/list.json. See voices/README.md.
(function (G) {
  const KK = (G.KK = G.KK || {});
  KK.CAST = { kumar: { name: 'Kursi Kumar', pitch: 1.7, rate: 1.12 }, sawaal: { name: 'Sawaal Singh', pitch: 0.7, rate: 0.95 }, seth: { name: 'Seth Sabkuchh', pitch: 0.25, rate: 0.85 }, paltu: { name: 'Paltu Ram', pitch: 1.3, rate: 1.35 }, breaking: { name: 'Breaking Bhaiya', pitch: 1.1, rate: 1.5 }, babu: { name: 'File Babu', pitch: 0.5, rate: 0.7 }, selfie: { name: 'Selfie Star', pitch: 1.5, rate: 1.1 }, janata: { name: 'Janata', pitch: 1, rate: 1 }, didi: { name: 'Naara Didi', pitch: 1.35, rate: 1.05 }, hawaldar: { name: 'Seeti Hawaldar', pitch: 0.55, rate: 1.2 }, mahaul: { name: 'Mahaul Mastana', pitch: 1.1, rate: 1.1 }, mantri: { name: 'Mantri Malaidaar', pitch: 0.6, rate: 0.9 }, chamcha: { name: 'Chamcha Chintu', pitch: 1.9, rate: 1.3 } };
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
    chamcha: [L('chamcha', 'Mantri ji ne sach bola hoga!', 'मंत्री जी ने सच बोला होगा!'), L('chamcha', 'Main toh bas chammach hoon!', 'मैं तो बस चम्मच हूँ!')],
    // Janata mode: m_ lines are used in place of the same line above
    m_start: [L('mahaul', 'Dhol bajega, hisaab hoga!', 'ढोल बजेगा, हिसाब होगा!'), L('mahaul', 'Chalo mohalle walon, sawaal poochhne!', 'चलो मोहल्ले वालों, सवाल पूछने!')],
    m_big: [L('mahaul', 'Ab akela nahi, poora mohalla hoon!', 'अब अकेला नहीं, पूरा मोहल्ला हूँ!'), L('mahaul', 'Itni awaazein! Ab kaun dabayega?', 'इतनी आवाज़ें! अब कौन दबाएगा?')],
    m_bag: [L('mahaul', 'Kadak chai! Ab rukna mana hai!', 'कड़क चाय! अब रुकना मना है!'), L('mahaul', 'Cutting chai, full josh!', 'कटिंग चाय, फुल जोश!')],
    m_tired: [L('mahaul', 'Chai utar gayi, yaar...', 'चाय उतर गई, यार...')],
    m_backfire: [L('mahaul', 'Bina saboot bola, khud pe aaya!', 'बिना सबूत बोला, ख़ुद पे आया!'), L('didi', 'Pehle saboot, phir sawaal!', 'पहले सबूत, फिर सवाल!')],
    m_die: [L('mahaul', 'Gira hoon, chup nahi hua!', 'गिरा हूँ, चुप नहीं हुआ!'), L('mahaul', 'Dhol phata nahi, hausla bhi nahi!', 'ढोल फटा नहीं, हौसला भी नहीं!'), L('mahaul', 'Ek baar aur, poore taal mein!', 'एक बार और, पूरे ताल में!')],
    m_locked: [L('didi', 'Ruko! Pehle janata ka haq chhudao!', 'रुको! पहले जनता का हक़ छुड़ाओ!')],
    m_gate: [L('janata', 'Haq mil gaya! Aage badho, Mahaul!', 'हक़ मिल गया! आगे बढ़ो, माहौल!')],
    m_whistle: [L('mahaul', 'Bada dhol! Ab poora sheher sunega!', 'बड़ा ढोल! अब पूरा शहर सुनेगा!')],
    m_right: [L('hawaldar', 'Baat toh sahi hai. Jao, main nahi rokunga!', 'बात तो सही है। जाओ, मैं नहीं रोकूँगा!'), L('hawaldar', 'Meri maa bhi isi line mein khadi hai!', 'मेरी माँ भी इसी लाइन में खड़ी है!')],
    m_wrong: [L('hawaldar', 'Galat! Lagta hai tum bhi neta banoge!', 'ग़लत! लगता है तुम भी नेता बनोगे!'), L('hawaldar', 'Yeh jawab upar se aaya hai kya?', 'ये जवाब ऊपर से आया है क्या?')],
    m_charge: [L('janata', 'Hum sab saath hain!', 'हम सब साथ हैं!'), L('janata', 'Ek dhol, laakh awaaz!', 'एक ढोल, लाख आवाज़!')],
    m_charged: [L('hawaldar', 'Sir, itni janata ka order nahi tha!', 'सर, इतनी जनता का ऑर्डर नहीं था!')],
    m_boss: [L('mantri', 'Sawaal? Mere mahal mein? Security!', 'सवाल? मेरे महल में? सिक्योरिटी!')],
    m_bosshit: [L('mantri', 'Meri malai!', 'मेरी मलाई!'), L('mantri', 'Iski jaanch main khud karunga!', 'इसकी जाँच मैं ख़ुद करूँगा!')],
    m_bossdead: [L('mantri', 'Theek hai, istifa! Par pension milegi na?', 'ठीक है, इस्तीफ़ा! पर पेंशन मिलेगी ना?')],
    m_trust: [L('janata', 'Tum bhi unke jaise nikle!', 'तुम भी उनके जैसे निकले!')],
    m_lives: [L('didi', 'Thak gaye? Dhol idhar do, hum bajayenge!', 'थक गए? ढोल इधर दो, हम बजाएँगे!')],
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
  // ---- Janata mode. The city, minister and businessman are invented. The problems are ones everybody knows
  const P = (art, bg, line, t) => ({ art, bg, ...line, t });
  KK.MSTORY = [
    P([['mahaul', 1, 48, 1.15]], '#0E9AA7', L('mahaul', 'Dhol mera, taal sabki!', 'ढोल मेरा, ताल सबकी!'), 'Mohalle mein ek dholwala tha, Mahaul Mastana. Jahan woh, wahan raunak.'),
    P([['seth', 0, 48, 1.35]], '#1F9D7A', L('seth', 'Bhav badhne do, phir bechenge!', 'भाव बढ़ने दो, फिर बेचेंगे!'), 'Phir mehengai aayi. Pyaaz, tel, gas, sab Seth Sabkuchh ke godown mein band.'),
    P([['mantri', 0, 48, 1.35]], '#F0347F', L('mantri', 'Parcha leak nahi hua, bas jaldi chhap gaya!', 'पर्चा लीक नहीं हुआ, बस जल्दी छप गया!'), 'Idhar pariksha ka parcha, pariksha se pehle bik gaya. Laakhon chhatra phir se line mein.'),
    P([['janata', 0, 32, 1], ['babu', 0, 70, 1]], '#FFB800', L('janata', 'Main zinda hoon, beta! List ko batao!', 'मैं ज़िंदा हूँ, बेटा! लिस्ट को बताओ!'), 'Aur dadi vote dene gayin, toh voter list mein unka naam hi nahi tha.'),
    P([['didi', 1, 24, 1], ['mahaul', 1, 50, 1.15], ['janata', 3, 78, 1]], '#6C3BD1', L('mahaul', 'Main akela nahi poochhunga, hum sab poochhenge!', 'मैं अकेला नहीं पूछूँगा, हम सब पूछेंगे!'), 'Mahaul ne dhol uthaya. Is baar shaadi ke liye nahi.'),
  ];
  KK.MID = {
    4: [P([['babu', 1, 34, 1.1], ['mahaul', 0, 70, 1]], '#E8505B', L('babu', 'Yeh toh bas... sample paper hai!', 'ये तो बस... सैंपल पेपर है!'), 'Godown khula. Pyaaz ke neeche ek dabba nikla. Andar, agli pariksha ka parcha.'),
      P([['janata', 3, 26, 1], ['janata', 1, 50, 1], ['mahaul', 1, 76, 1]], '#0E9AA7', L('mahaul', 'Mehnat inki, setting unki? Nahi chalega!', 'मेहनत इनकी, सेटिंग उनकी? नहीं चलेगा!'), 'Chhatra raat bhar padhe. Parcha raat bhar bika.')],
    5: [P([['mantri', 0, 48, 1.35]], '#8E4BE0', L('mantri', 'Sabka naam kaat do, sawaal khud kam ho jayenge!', 'सबका नाम काट दो, सवाल ख़ुद कम हो जाएँगे!'), 'Har parche pe, har bill pe, ek hi dastakhat. Mantri Malaidaar.'),
      P([['seth', 0, 48, 1.35]], '#1F9D7A', L('seth', 'Bol, kitne mein chup hoga?', 'बोल, कितने में चुप होगा?'), 'Us raat Seth ne Mahaul ko ek mota lifafa bheja.'),
      P([['mahaul', 1, 48, 1.15]], '#FFB800', L('mahaul', 'Dhol kabhi chup hua hai, Seth ji?', 'ढोल कभी चुप हुआ है, सेठ जी?'), 'Mahaul ne lifafa wapas bhej diya. Dhol ke saath.')],
  };
  KK.MENDING = [
    P([['mantri', 1, 34, 1.25], ['mahaul', 0, 76, 1]], '#8E4BE0', L('mantri', 'Malai toh sabki thi, main bas chakh raha tha!', 'मलाई तो सबकी थी, मैं बस चख रहा था!'), 'Tijori khuli. Andar the kate hue naam, bike hue parche, aur poore sheher ka tel.'),
    P([['didi', 1, 24, 1], ['seth', 1, 64, 1.2]], '#F0347F', L('didi', 'Pehla sawaal. Paisa kahan gaya?', 'पहला सवाल। पैसा कहाँ गया?'), 'Mantri ko istifa dena pada, aur Seth ko hisaab. Live, sabke saamne.'),
    P([['kursi', 0, 34, 1], ['mahaul', 1, 68, 1.1]], '#0E9AA7', L('mahaul', 'Yeh inaam nahi, zimmedari hai. Baari baari sab uthayenge!', 'ये इनाम नहीं, ज़िम्मेदारी है। बारी बारी सब उठाएँगे!'), 'Log Mahaul ke liye kursi laaye. Usne kursi beech chowk mein rakh di.'),
    P([['janata', 0, 30, 1], ['mahaul', 0, 62, 1.1]], '#6C3BD1', L('janata', 'Aur hisaab tujhse bhi lenge, beta!', 'और हिसाब तुझसे भी लेंगे, बेटा!'), 'Taaliyan bajeen. Phir dadi khadi hui, voter card haath mein.'),
    P([['kumar', 1, 30, 1], ['kursi', 0, 72, 0.9]], '#FFB800', L('kumar', 'Woh kursi... kisi ko chahiye toh nahi?', 'वो कुर्सी... किसी को चाहिए तो नहीं?'), 'Aur bheed ke peeche, kisi ki nazar ab bhi kursi pe thi.'),
  ];
  for (const [l, k] of [[KK.STORY, 'story-'], [KK.ENDING, 'end-'], [KK.MSTORY, 'm_story-'], [KK.MID[4], 'm_mid4-'], [KK.MID[5], 'm_mid5-'], [KK.MENDING, 'm_end-']]) l.key = k;
  // Which mode a voice file belongs to, so a phone only loads the ones it needs
  const side = (key) => key.startsWith('m_') || key.startsWith('chamcha') || KK.LEVELS.some((l) => l.side && (key.startsWith('riddle-' + l.id) || l.locks.some((k) => key === 'free-' + k[1])));
  let list = {}, turn = 0, last = 0, onCap = () => {}; KK.onCaption = (f) => (onCap = f);
  try { if (location.protocol.startsWith('http')) fetch('voices/list.json').then((r) => (r.ok ? r.json() : {})).then((j) => { list = j || {}; }).catch(() => {}); } catch (e) {}
  KK.loadVoices = (janata) => { for (const [k, f] of Object.entries(list)) if (janata ? side(k) || KK.LINES[k.split('-')[0]] : !side(k)) KK.audio.fetchVoice('voices/' + f); };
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
