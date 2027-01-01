// Levels. Units are tiles of 40 px. The ground is at row 8, row 0 is the top.
// gaps [x, length]   plats [x, row, length] (jump up through them)   crates [x, height]
// votes [x, row, count]   boxes [x, row] (hit from below)   bags [x, row]
// protest x (a crowd that blocks the road, 5 tiles wide)   whistles [x, row] (the police power)
// locks [x, label] (free all of them to open the exit)   enemies [type, x]
(function (G) {
  const KK = (G.KK = G.KK || {});
  KK.LEVELS = [
    { id: 'gaon', name: 'Chunavi Gaon', sub: 'Vaade taaze, sadak purani', w: 104, sky: ['#FFD36B', '#FF8FB1'], ground: '#C4552D', top: '#FFB800', scene: 'gaon', music: 0,
      gaps: [[24, 2], [45, 3], [70, 3]], plats: [[14, 5, 4], [44, 5, 4], [58, 5, 3], [62, 3, 4], [82, 5, 4]], crates: [[20, 1], [36, 1], [37, 2], [66, 1], [90, 1], [91, 2]],
      votes: [[6, 7, 4], [14, 4, 4], [28, 7, 4], [45, 4, 3], [62, 2, 4], [74, 7, 4], [82, 4, 4]], boxes: [[10, 5], [31, 5], [54, 5], [77, 5]], bags: [[38, 3], [88, 7]],
      locks: [[30, 'Kuan'], [56, 'School'], [80, 'Sadak']], enemies: [['paltu', 17], ['paltu', 33], ['babu', 42], ['paltu', 52], ['paltu', 64], ['selfie', 76], ['paltu', 86]], protest: 60, whistles: [[50, 5]], exit: 99 },
    { id: 'news', name: 'Breaking Nagar', sub: 'Khabar kam, shor zyada', w: 116, sky: ['#3A2A8C', '#F0347F'], ground: '#33307A', top: '#3BD6C6', scene: 'news', music: 1,
      gaps: [[18, 3], [34, 3], [39, 3], [62, 3], [84, 3]], plats: [[10, 5, 3], [26, 5, 4], [33, 5, 3], [48, 5, 3], [52, 3, 4], [70, 5, 4], [76, 3, 3], [94, 5, 4]], crates: [[14, 1], [30, 1], [56, 1], [57, 2], [90, 1]],
      votes: [[5, 7, 4], [10, 4, 3], [26, 4, 4], [43, 7, 4], [52, 2, 4], [70, 4, 4], [76, 2, 3], [94, 4, 4]], boxes: [[8, 5], [45, 5], [67, 5], [100, 5]], bags: [[53, 2], [87, 7]],
      locks: [[24, 'Radio'], [60, 'Hospital'], [98, 'Bijli']], enemies: [['paltu', 12], ['breaking', 23], ['paltu', 28], ['breaking', 47], ['selfie', 54], ['babu', 68], ['breaking', 74], ['paltu', 71], ['selfie', 92], ['paltu', 102], ['breaking', 106]], protest: 78, whistles: [[73, 3]], exit: 111 },
    { id: 'tower', name: 'Seth Tower', sub: 'Hawa bhi kiraye pe', w: 112, sky: ['#0E3B4A', '#0E9AA7'], ground: '#6B4A12', top: '#FFD76B', scene: 'tower', music: 2,
      gaps: [[16, 2], [28, 2], [34, 2], [54, 3], [68, 2]], plats: [[8, 5, 3], [22, 5, 4], [40, 5, 3], [44, 3, 4], [60, 5, 4], [76, 5, 3]], crates: [[12, 1], [25, 1], [48, 1], [49, 2], [64, 1], [79, 1]],
      votes: [[5, 7, 4], [22, 4, 4], [37, 7, 3], [44, 2, 4], [60, 4, 4], [72, 7, 4], [84, 7, 5]], boxes: [[6, 5], [37, 5], [58, 5], [82, 5]], bags: [[45, 2], [89, 7]],
      locks: [[20, 'Bus'], [52, 'Rail'], [78, 'Paani']], enemies: [['babu', 10], ['paltu', 20], ['breaking', 26], ['selfie', 42], ['paltu', 46], ['babu', 51], ['breaking', 62], ['selfie', 73], ['paltu', 82]], protest: 84, whistles: [[76, 3]], boss: [90, 109], exit: 200 },
    // ---- Janata mode (side: 'janata'). Same format. Here the police block the road and the crowd is the power
    { id: 'gali', side: 'janata', name: 'Mehengai Gali', sub: 'Pyaaz bhi ab locker mein', w: 106, sky: ['#A6E3D7', '#FFC54D'], ground: '#A8552B', top: '#FFF3D6', scene: 'gali', music: 4,
      gaps: [[22, 2], [40, 3], [66, 3]], plats: [[12, 5, 4], [39, 5, 4], [50, 5, 3], [54, 3, 4], [74, 5, 3], [88, 5, 3]], crates: [[18, 1], [34, 1], [62, 1], [63, 2], [93, 1]],
      votes: [[6, 7, 4], [12, 4, 4], [25, 7, 3], [40, 4, 3], [54, 2, 4], [69, 7, 3], [74, 4, 3], [88, 4, 3]], boxes: [[9, 5], [30, 5], [48, 5], [85, 5]], bags: [[56, 2], [91, 7]],
      locks: [[28, 'Gas'], [47, 'Pyaaz'], [72, 'Tel']], enemies: [['chamcha', 15], ['babu', 32], ['chamcha', 45], ['paltu', 52], ['chamcha', 60], ['selfie', 86], ['chamcha', 96]], protest: 78, whistles: [[75, 3]], exit: 101 },
    { id: 'pariksha', side: 'janata', name: 'Pariksha Nagar', sub: 'Parcha bahar, chhatra pareshan', w: 118, sky: ['#FFB26B', '#E8505B'], ground: '#5A4632', top: '#FFB800', scene: 'pariksha', music: 5,
      gaps: [[16, 3], [30, 3], [48, 3], [66, 3], [90, 3]], plats: [[22, 5, 4], [29, 5, 3], [40, 5, 3], [44, 3, 4], [54, 5, 4], [73, 5, 3], [96, 5, 4]], crates: [[12, 1], [26, 1], [37, 1], [38, 2], [62, 1], [86, 1], [105, 1]],
      votes: [[5, 7, 4], [22, 4, 4], [33, 7, 3], [44, 2, 4], [54, 4, 4], [70, 7, 3], [73, 4, 3], [96, 4, 4]], boxes: [[9, 5], [52, 5], [71, 5], [102, 5]], bags: [[45, 2], [94, 7]],
      locks: [[20, 'Parcha'], [59, 'Library'], [88, 'Naukri']], enemies: [['chamcha', 10], ['breaking', 24], ['chamcha', 35], ['babu', 43], ['breaking', 56], ['chamcha', 64], ['selfie', 72], ['paltu', 84], ['chamcha', 98], ['breaking', 108]], protest: 77, whistles: [[74, 3]], exit: 113 },
    { id: 'mahal', side: 'janata', name: 'Mantri Mahal', sub: 'Malai upar, bill neeche', w: 114, sky: ['#2A1A5E', '#8E4BE0'], ground: '#4A2A6B', top: '#FFD76B', scene: 'mahal', music: 2,
      gaps: [[16, 2], [29, 3], [40, 2], [58, 2], [67, 2]], plats: [[7, 5, 3], [21, 5, 3], [34, 5, 3], [44, 5, 3], [48, 3, 4], [62, 5, 4], [75, 5, 3]], crates: [[11, 1], [25, 1], [37, 1], [52, 1], [53, 2], [80, 1]],
      votes: [[4, 7, 4], [21, 4, 3], [33, 7, 3], [48, 2, 4], [62, 4, 4], [73, 7, 3], [75, 4, 3]], boxes: [[5, 5], [26, 5], [83, 5]], bags: [[50, 2], [91, 7]],
      locks: [[20, 'List'], [46, 'Zameen'], [78, 'Khazana']], enemies: [['chamcha', 13], ['babu', 23], ['chamcha', 35], ['selfie', 47], ['chamcha', 65], ['selfie', 75]], protest: 86, whistles: [[76, 3]], boss: [92, 111], bossArt: 'mantri', bossName: 'MANTRI MALAIDAAR', bill: 'NOTE', exit: 200 },
  ];
// Two riddles per protest. A wrong answer brings up the other one. right = the correct option, counted from 0. All invented.
  const Q = (c, s, options, right) => ({ c, s, options, right });
  KK.RIDDLES = {
    gaon: [
      Q('Pariksha ka parcha leak ho gaya, chhatra dharne pe hain. Mantri ji kya karein?', 'परीक्षा का पर्चा लीक हो गया, छात्र धरने पे हैं। मंत्री जी क्या करें?', ['Zimmedari lein, istifa dein', 'Chhatron ko hi daantein', 'Committee banayein, chai piyein'], 0),
      Q('Naya pul udghaatan ke agle din gir gaya. Ab kya hona chahiye?', 'नया पुल उद्घाटन के अगले दिन गिर गया। अब क्या होना चाहिए?', ['Ribbon phir se kaato', 'Jaanch ho, mantri istifa de', 'Nadi ko notice bhejo'], 1)],
    news: [
      Q('Mantri ji pe ghotale ka aarop hai, aur jaanch bhi wahi kar rahe hain. Hal kya hai?', 'मंत्री जी पे घोटाले का आरोप है, और जाँच भी वही कर रहे हैं। हल क्या है?', ['Khud ko clean chit', 'TV pe zor se chillana', 'Pehle istifa, phir azaad jaanch'], 2),
      Q('Kursi milte hi sawaal shuru. Jawab na doon, toh kursi chhodni pade. Main kaun?', 'कुर्सी मिलते ही सवाल शुरू। जवाब न दूँ, तो कुर्सी छोड़नी पड़े। मैं कौन?', ['News anchor', 'Mantri', 'Kursi ka cover'], 1)],
    tower: [
      Q('Saare theke Seth ko mile, aur mantri ji unke business partner nikle. Janata kya maange?', 'सारे ठेके सेठ को मिले, और मंत्री जी उनके बिज़नेस पार्टनर निकले। जनता क्या माँगे?', ['Seth ko ek aur theka', 'Mantri ka istifa, naya tender', 'Partnership mein discount'], 1),
      Q('Dikhta nahi hoon, par toot jaaun toh sarkar gir jaati hai. Main kaun?', 'दिखता नहीं हूँ, पर टूट जाऊँ तो सरकार गिर जाती है। मैं कौन?', ['Wi-Fi', 'Mic', 'Bharosa'], 2)],
    // Janata mode: Seeti Hawaldar asks
    gali: [
      Q('Upar se order hai ki gas ki line hatao. Par bolo, main naukri kiski karta hoon?', 'ऊपर से ऑर्डर है कि गैस की लाइन हटाओ। पर बोलो, मैं नौकरी किसकी करता हूँ?', ['Mantri ji ki', 'Janata ki', 'Seth ji ki'], 1),
      Q('Seth ne saara pyaaz godown mein chhupaya, ab bhav aasmaan pe. Pakdun kise?', 'सेठ ने सारा प्याज़ गोदाम में छुपाया, अब भाव आसमान पे। पकड़ूँ किसे?', ['Jamakhor Seth ko', 'Pyaaz ko', 'Sabzi khareedne wale ko'], 0)],
    pariksha: [
      Q('Parcha leak hua, aur order hai ki chhatron ko hataun. Asli mujrim kaun?', 'पर्चा लीक हुआ, और ऑर्डर है कि छात्रों को हटाऊँ। असली मुजरिम कौन?', ['Chhatra', 'Photocopy machine', 'Parcha bechne wala'], 2),
      Q('Khareedo toh bikti nahi, dabao toh badhti hai. Main kaun?', 'ख़रीदो तो बिकती नहीं, दबाओ तो बढ़ती है। मैं कौन?', ['Pyaaz', 'Janata ki awaaz', 'Toothpaste'], 1)],
    mahal: [
      Q('Zinda dadi ka naam voter list se kat gaya. Ab kya hona chahiye?', 'ज़िंदा दादी का नाम वोटर लिस्ट से कट गया। अब क्या होना चाहिए?', ['Naam turant wapas jude', 'Dadi saans lekar dikhayein', 'Dadi paanch saal rukein'], 0),
      Q('Baantne se ghatta nahi, chhupane se sadta hai. Main kaun?', 'बाँटने से घटता नहीं, छुपाने से सड़ता है। मैं कौन?', ['Samosa', 'Mantri ji ka mood', 'Sach'], 2)],
  };
  KK.TAGLINES = { Kuan: 'कुआँ आज़ाद!', School: 'स्कूल आज़ाद!', Sadak: 'सड़क आज़ाद!', Radio: 'रेडियो आज़ाद!', Hospital: 'हॉस्पिटल आज़ाद!', Bijli: 'बिजली आज़ाद!', Bus: 'बस आज़ाद!', Rail: 'रेल आज़ाद!', Paani: 'पानी आज़ाद!', Gas: 'गैस आज़ाद!', Pyaaz: 'प्याज़ आज़ाद!', Tel: 'तेल आज़ाद!', Parcha: 'पर्चा आज़ाद!', Library: 'लाइब्रेरी आज़ाद!', Naukri: 'नौकरी आज़ाद!', List: 'वोटर लिस्ट आज़ाद!', Khazana: 'ख़ज़ाना आज़ाद!', Zameen: 'ज़मीन आज़ाद!' }; // spoken form
})(typeof window !== 'undefined' ? window : globalThis);
