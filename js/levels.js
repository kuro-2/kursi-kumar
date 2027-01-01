// Levels. Units are tiles of 40 px. The ground is at row 8, row 0 is the top.
// gaps [x, length]   plats [x, row, length] (jump up through them)   crates [x, height]
// votes [x, row, count]   boxes [x, row] (hit from below)   bags [x, row]
// locks [x, label] (free all of them to open the exit)   enemies [type, x]
(function (G) {
  const KK = (G.KK = G.KK || {});
  KK.LEVELS = [
    { id: 'gaon', name: 'Chunavi Gaon', sub: 'Vaade taaze, sadak purani', w: 104, sky: ['#FFD36B', '#FF8FB1'], ground: '#C4552D', top: '#FFB800', scene: 'gaon', music: 0,
      gaps: [[24, 2], [45, 3], [70, 3]], plats: [[14, 5, 4], [44, 5, 4], [58, 5, 3], [62, 3, 4], [82, 5, 4]], crates: [[20, 1], [36, 1], [37, 2], [66, 1], [90, 1], [91, 2]],
      votes: [[6, 7, 4], [14, 4, 4], [28, 7, 4], [45, 4, 3], [62, 2, 4], [74, 7, 4], [82, 4, 4]], boxes: [[10, 5], [31, 5], [54, 5], [77, 5]], bags: [[38, 3], [88, 7]],
      locks: [[30, 'Kuan'], [56, 'School'], [80, 'Sadak']], enemies: [['paltu', 17], ['paltu', 33], ['babu', 42], ['paltu', 52], ['paltu', 64], ['selfie', 76], ['paltu', 86]], exit: 99 },
    { id: 'news', name: 'Breaking Nagar', sub: 'Khabar kam, shor zyada', w: 116, sky: ['#3A2A8C', '#F0347F'], ground: '#33307A', top: '#3BD6C6', scene: 'news', music: 1,
      gaps: [[18, 3], [34, 3], [39, 3], [62, 3], [84, 3]], plats: [[10, 5, 3], [26, 5, 4], [33, 5, 3], [48, 5, 3], [52, 3, 4], [70, 5, 4], [76, 3, 3], [94, 5, 4]], crates: [[14, 1], [30, 1], [56, 1], [57, 2], [90, 1]],
      votes: [[5, 7, 4], [10, 4, 3], [26, 4, 4], [43, 7, 4], [52, 2, 4], [70, 4, 4], [76, 2, 3], [94, 4, 4]], boxes: [[8, 5], [45, 5], [67, 5], [100, 5]], bags: [[53, 2], [87, 7]],
      locks: [[24, 'Radio'], [60, 'Hospital'], [98, 'Bijli']], enemies: [['paltu', 12], ['breaking', 23], ['paltu', 28], ['breaking', 47], ['selfie', 54], ['babu', 68], ['breaking', 74], ['paltu', 80], ['selfie', 92], ['paltu', 102], ['breaking', 106]], exit: 111 },
    { id: 'tower', name: 'Seth Tower', sub: 'Hawa bhi kiraye pe', w: 112, sky: ['#0E3B4A', '#0E9AA7'], ground: '#6B4A12', top: '#FFD76B', scene: 'tower', music: 2,
      gaps: [[16, 2], [28, 2], [34, 2], [54, 3], [68, 2]], plats: [[8, 5, 3], [22, 5, 4], [40, 5, 3], [44, 3, 4], [60, 5, 4], [76, 5, 3]], crates: [[12, 1], [25, 1], [48, 1], [49, 2], [64, 1], [79, 1]],
      votes: [[5, 7, 4], [22, 4, 4], [37, 7, 3], [44, 2, 4], [60, 4, 4], [72, 7, 4], [84, 7, 5]], boxes: [[6, 5], [37, 5], [58, 5], [82, 5]], bags: [[45, 2], [74, 7]],
      locks: [[20, 'Bus'], [52, 'Rail'], [78, 'Paani']], enemies: [['babu', 10], ['paltu', 20], ['breaking', 26], ['selfie', 42], ['paltu', 46], ['babu', 51], ['breaking', 62], ['selfie', 73], ['paltu', 84]], boss: [90, 109], exit: 200 },
  ];
KK.TAGLINES = { Kuan: 'कुआँ आज़ाद!', School: 'स्कूल आज़ाद!', Sadak: 'सड़क आज़ाद!', Radio: 'रेडियो आज़ाद!', Hospital: 'हॉस्पिटल आज़ाद!', Bijli: 'बिजली आज़ाद!', Bus: 'बस आज़ाद!', Rail: 'रेल आज़ाद!', Paani: 'पानी आज़ाद!' }; // spoken form
})(typeof window !== 'undefined' ? window : globalThis);
