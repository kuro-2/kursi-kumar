// All characters are original. Each function returns an SVG string, so the same art works in the game and on web pages.
(function (G) {
  const KK = (G.KK = G.KK || {});
  const INK = '#1B1440';
  const C = (KK.C = { ink: INK, paper: '#FFF3D6', gold: '#FFB800', pink: '#F0347F', teal: '#0E9AA7', purple: '#6C3BD1', skin: '#B9774A', white: '#FFFFFF', red: '#D7263D' });
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const legs = (p, col, shoe, y = 62) => {
    const o = [-7, 0, 7, 0][p % 4], l = p % 4 === 1 ? 3 : 0, r = p % 4 === 3 ? 3 : 0;
    const leg = (x, d, up) => `<path d="M${x} ${y}L${x + d} ${76 - up}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${x} ${y}L${x + d} ${76 - up}" stroke="${col}" stroke-width="4.6" stroke-linecap="round"/><path d="M${x + d - 3} ${77 - up}h9" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${x + d - 2} ${77 - up}h7" stroke="${shoe}" stroke-width="2.6" stroke-linecap="round"/>`;
    return leg(25, o, l) + leg(35, -o, r);
  };
  const svg = (inner, w = 60, h = 82) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 3}" height="${h * 3}">${inner}</svg>`;
  const S = (KK.S = {});

  S.kumar = (p = 0) => svg(`${legs(p, '#fff', C.pink)}
    <path d="M17 38Q30 33 43 38L46 65Q30 69 14 65Z" fill="${C.purple}" ${st}/><path d="M15 61.500Q30 65 45 61.500" stroke="${C.gold}" stroke-width="3" fill="none"/>
    <path d="M30 37v15" ${st} fill="none"/><path d="M17 39L5 ${p % 2 ? 55 : 50}L13 ${p % 2 ? 60 : 56}L22 47M43 39L56 ${p % 2 ? 50 : 55}L48 ${p % 2 ? 56 : 60}L38 47" fill="${C.purple}" ${st}/>
    <path d="M19 36Q30 46 41 36L39 33H21Z" fill="${C.teal}" ${st}/><path d="M37 39l4 14l5-2l-4-14z" fill="${C.teal}" ${st}/>
    <ellipse cx="30" cy="22" rx="12.5" ry="13" fill="${C.skin}" ${st}/>
    <path d="M19 14C15 7 20 3 25 5C27-1 36-1 37 3C43 1 46 8 41 14C37 11 24 11 19 14Z" fill="${INK}"/><path d="M24 7q5-3 9 0" stroke="${C.purple}" stroke-width="1.800" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-9 30 20)"><rect x="18" y="16" width="11" height="8" rx="3" fill="${C.pink}" ${st}/><rect x="32" y="16" width="11" height="8" rx="3" fill="${C.pink}" ${st}/><path d="M29 19h3" ${st}/><path d="M21 18l3 3M35 18l3 3" stroke="#fff" stroke-width="1.6"/></g>
    <path d="M30 28C24 24 17 33 9 27C5 23 9 19 12 22M30 28C36 24 43 33 51 27C55 23 51 19 48 22" stroke="${INK}" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="M27 33q3 2 6 0" ${st} fill="none"/>`);

  S.sawaal = (p = 0) => svg(`${legs(p, '#7A6A55', '#3B2A1A')}
    <path d="M17 38Q30 34 43 38L44 66Q30 69 16 66Z" fill="${C.teal}" ${st}/><path d="M23 37l7 12l7-12z" fill="#fff" ${st}/><path d="M30 40l-7-4v8zM30 40l7-4v8z" fill="${C.pink}" ${st}/>
    <path d="M17 40L8 54L14 58M43 40L51 50" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M17 40L8 54L14 58M43 40L51 50" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M52 78V42C52 36 58 36 57 30C56 23 46 24 47 31" stroke="${INK}" stroke-width="6.4" stroke-linecap="round" fill="none"/><path d="M52 78V42C52 36 58 36 57 30C56 23 46 24 47 31" stroke="${C.gold}" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M18 20C17 4 43 4 42 20C42 32 37 36 30 36C23 36 18 32 18 20Z" fill="#8A5433" ${st}/><path d="M17 24c-5-2-5-9 1-9M43 24c5-2 5-9-1-9" fill="#fff" ${st}/>
    <circle cx="24.5" cy="21" r="5" fill="#fff" ${st}/><circle cx="35.5" cy="21" r="5" fill="#fff" ${st}/><circle cx="25" cy="21" r="1.8" fill="${INK}"/><circle cx="36" cy="21" r="1.8" fill="${INK}"/>
    <path d="M19 14l8-2M41 14l-8-2" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M26 30q4 3 8 0" ${st} fill="none"/>`);

  S.paltu = (p = 0, alt = 0) => { const a = alt ? C.gold : C.pink, b = alt ? C.pink : C.gold; return svg(`${legs(p, '#fff', '#3B2A1A')}
    <path d="M30 34C10 34 8 50 10 64Q20 69 30 68Z" fill="${a}" ${st}/><path d="M30 34C50 34 52 50 50 64Q40 69 30 68Z" fill="${b}" ${st}/>
    <circle cx="30" cy="26" r="12" fill="#C98A5B" ${st}/><path d="M30 14v24" stroke="${INK}" stroke-width="1.6" stroke-dasharray="2 2.5"/>
    <circle cx="25" cy="24" r="2.2" fill="${INK}"/><circle cx="35" cy="24" r="2.2" fill="${INK}"/><path d="M23 31q3.5 4 7 0q3.5-4 7 0" ${st} fill="none"/>
    <path d="M30 14V6" ${st}/><path d="${alt ? 'M44 6H20M26 1L18 6L26 11' : 'M16 6H40M34 1L42 6L34 11'}" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`); };

  S.breaking = (p = 0, mad = 0) => svg(`${legs(p, '#333A5E', '#111')}
    <path d="M16 42Q30 38 44 42L45 66Q30 69 15 66Z" fill="#333A5E" ${st}/><path d="M25 41l5 9l5-9z" fill="#fff" ${st}/><path d="M30 46l-3 6l3 9l3-9z" fill="${C.red}" ${st}/>
    <path d="M44 44L52 50L50 40" ${st} fill="none"/><circle cx="50" cy="36" r="5" fill="${C.gold}" ${st}/>
    <path d="M22 9L16 1M36 9l7-8" ${st}/><rect x="8" y="8" width="44" height="31" rx="7" fill="${C.red}" ${st}/><rect x="12" y="12" width="36" height="23" rx="4" fill="${C.paper}" ${st}/>
    <path d="M17 15l8 4M43 15l-8 4" ${st}/><circle cx="22" cy="21" r="2.2" fill="${INK}"/><circle cx="38" cy="21" r="2.2" fill="${INK}"/>${mad ? `<ellipse cx="30" cy="28.500" rx="9" ry="5.500" fill="${INK}"/><path d="M25 31q5-3 10 0" stroke="${C.pink}" stroke-width="3" fill="none"/>` : `<path d="M23 29h14" ${st}/>`}`);

  S.babu = (p = 0) => svg(`${legs(p, '#7A6A55', '#3B2A1A')}
    ${[['#F6D58A', 56], ['#9ED8C6', 46], ['#F3A6BE', 36], ['#F6D58A', 26], ['#CDBBF5', 16]].map(([c, y], i) => `<rect x="${10 + (i % 2) * 3}" y="${y}" width="38" height="11" rx="2" fill="${c}" ${st}/>`).join('')}
    <path d="M30 14V67M10 42H51" stroke="${C.red}" stroke-width="4"/><path d="M30 42c-9-9-13 2 0 0c9-9 13 2 0 0" fill="none" stroke="${C.red}" stroke-width="3.400"/>
    <circle cx="22" cy="28" r="6" fill="#fff" ${st}/><circle cx="38" cy="28" r="6" fill="#fff" ${st}/><path d="M28 28h4" ${st}/><path d="M17 27h10M33 27h10" stroke="${INK}" stroke-width="3"/><circle cx="22" cy="30" r="1.700" fill="${INK}"/><circle cx="38" cy="30" r="1.700" fill="${INK}"/><path d="M26 37h8" ${st}/>`);

  S.selfie = (p = 0) => svg(`${legs(p, C.ink, C.pink)}
    <path d="M18 42Q30 37 42 42L43 66Q30 69 17 66Z" fill="${C.pink}" ${st}/><path d="M24 48l4 3l4-3l4 3M22 57l4 3l4-3l4 3l4-3" stroke="${C.gold}" stroke-width="2.600" fill="none"/>
    <path d="M19 45L4 34" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><rect x="0" y="18" width="10" height="17" rx="2.500" fill="${INK}"/><rect x="2" y="21" width="6" height="10" fill="#9BE8F2"/>
    <path d="M31 2L37 15L52 16L41 26L45 41L31 33L18 41L21 26L10 16L25 15Z" fill="${C.gold}" ${st}/><rect x="20" y="18" width="10" height="7" rx="3" fill="${INK}"/><rect x="32" y="18" width="10" height="7" rx="3" fill="${INK}"/><path d="M29 20h4" ${st}/><path d="M25 29q6 5 12 0z" fill="#fff" ${st}/>`);

  S.seth = (p = 0, hurt = 0) => svg(`<g transform="translate(20 20)">${legs(p, '#2B2B3A', C.gold, 84).replace(/76/g, '96').replace(/77/g, '97')}</g>
    <path d="M22 62Q50 48 78 62L86 104Q50 114 14 104Z" fill="#1F5F4A" ${st}/><path d="M50 58V108" ${st}/><path d="M36 58Q50 72 64 58" fill="none" stroke="${C.gold}" stroke-width="5"/>
    <path d="M22 66L6 88M78 66L94 88" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M22 66L6 88M78 66L94 88" stroke="#1F5F4A" stroke-width="10" stroke-linecap="round"/><circle cx="6" cy="90" r="6" fill="${C.gold}" ${st}/><circle cx="94" cy="90" r="6" fill="${C.gold}" ${st}/>
    <path d="M50 8C22 8 14 24 16 38C18 54 34 60 50 60C66 60 82 54 84 38C86 24 78 8 50 8Z" fill="${hurt ? '#FF9A9A' : '#D9743A'}" ${st}/><path d="M20 28Q50 18 80 28" stroke="${C.paper}" stroke-width="3" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>
    <rect x="38" y="11" width="24" height="5" rx="2.500" fill="${INK}"/><path d="M28 30l13 5M72 30l-13 5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${hurt ? `<path d="M31 37l7 6m0-6l-7 6M62 37l7 6m0-6l-7 6" ${st}/>` : `<circle cx="35" cy="40" r="4" fill="${INK}"/><circle cx="65" cy="40" r="4" fill="${INK}"/>`}
    <path d="M34 49Q50 ${hurt ? 44 : 58} 66 49Z" fill="#fff" ${st}/><path d="M50 50v4" stroke="${C.gold}" stroke-width="5"/>`, 100, 122);

  S.kursi = () => svg(`<path d="M12 78V50M48 78V50M18 72V56M42 72V56" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M12 78V50M48 78V50" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>
    <path d="M12 46V14C12 4 22 9 30 2C38 9 48 4 48 14V46Z" fill="${C.gold}" ${st}/><path d="M18 44V17Q30 9 42 17V44Z" fill="${C.pink}" ${st}/><circle cx="30" cy="25" r="2" fill="${C.gold}"/><circle cx="24" cy="34" r="2" fill="${C.gold}"/><circle cx="36" cy="34" r="2" fill="${C.gold}"/>
    <rect x="6" y="44" width="48" height="11" rx="5" fill="${C.pink}" ${st}/><path d="M4 34h9v12M56 34h-9v12" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M4 34h9v12M56 34h-9v12" stroke="${C.gold}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`);

  S.janata = (i = 0) => { const k = [['#8A5433', C.teal, 'bun'], ['#C98A5B', C.pink, 'dupatta'], ['#6B3F26', C.gold, 'cap'], ['#B9774A', C.purple, 'curl'], ['#D9A273', C.red, 'old']][i % 5];
    const hair = { bun: `<circle cx="30" cy="7" r="6" fill="${INK}"/><path d="M17 22C16 6 44 6 43 22C36 14 24 14 17 22Z" fill="${INK}"/>`, dupatta: `<path d="M15 40C10 4 50 4 45 40L40 36C46 12 14 12 20 36Z" fill="${C.gold}" ${st}/>`, cap: `<path d="M17 18C18 5 42 5 43 18L52 20H17Z" fill="${C.teal}" ${st}/>`, curl: `<g fill="${INK}"><circle cx="20" cy="13" r="6"/><circle cx="28" cy="9" r="7"/><circle cx="37" cy="10" r="6"/><circle cx="42" cy="16" r="5"/></g>`, old: `<path d="M17 24c-5-2-3-12 3-13M43 24c5-2 3-12-3-13" fill="#fff" ${st}/>` }[k[2]];
    return svg(`${legs(1, '#fff', '#3B2A1A')}<path d="M17 38Q30 33 43 38L46 66Q30 70 14 66Z" fill="${k[1]}" ${st}/><ellipse cx="30" cy="23" rx="12" ry="13" fill="${k[0]}" ${st}/>${hair}<circle cx="25" cy="23" r="1.900" fill="${INK}"/><circle cx="35" cy="23" r="1.900" fill="${INK}"/><path d="M25 29q5 5 10 0" ${st} fill="none"/>`); };

  // Naara Didi leads the protests. Her megaphone is as big as she is
  S.didi = (p = 0) => svg(`${legs(p, '#fff', '#3B2A1A')}<path d="M17 38Q30 33 43 38L46 66Q30 70 14 66Z" fill="${C.teal}" ${st}/><path d="M18 38L42 66" stroke="${INK}" stroke-width="8"/><path d="M18 38L42 66" stroke="${C.gold}" stroke-width="4"/>
    <circle cx="44" cy="11" r="6" fill="${INK}"/><ellipse cx="30" cy="22" rx="12.5" ry="13" fill="#A4673F" ${st}/><path d="M17 23C14 4 46 4 43 23C38 13 25 11 17 23Z" fill="${INK}"/><path d="M18 14Q30 8 42 14" stroke="${C.pink}" stroke-width="4" fill="none"/>
    <circle cx="34" cy="22" r="2" fill="${INK}"/><circle cx="40" cy="22" r="2" fill="${INK}"/><path d="M31 17l5 1M43 17l-4 1" ${st}/>
    <path d="M43 27L58 17V45L43 35Z" fill="${C.red}" ${st}/><rect x="36" y="27" width="8" height="8" rx="2" fill="#fff" ${st}/><path d="M24 44L38 50L41 36" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 44L38 50L41 36" stroke="#A4673F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  // Seeti Hawaldar: brown uniform, and a whistle for a head
  S.hawaldar = (p = 0) => svg(`${legs(p, '#7A4E22', '#1B1440')}<path d="M16 40Q30 35 44 40L46 66Q30 70 14 66Z" fill="#9A6630" ${st}/><path d="M14 58Q30 62 46 58" stroke="${INK}" stroke-width="5" fill="none"/><rect x="26" y="56" width="8" height="7" fill="${C.gold}" ${st}/><path d="M21 45h7v6h-7z" fill="#7A4E22" ${st}/><circle cx="38" cy="47" r="2.6" fill="${C.gold}" ${st}/>
    <path d="M42 44L53 38" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M42 44L53 38" stroke="#9A6630" stroke-width="4" stroke-linecap="round"/><path d="M48 50L58 ${p % 2 ? 6 : 12}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M48 50L58 ${p % 2 ? 6 : 12}" stroke="#D9A04A" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M28 14H52V24H42A14 13 0 1 1 28 14Z" fill="#C9CED6" ${st}/><path d="M36 14v6h8" ${st} fill="none"/><path d="M12 15Q26 2 42 13L44 17Q28 12 11 19Z" fill="#7A4E22" ${st}/><circle cx="27" cy="11" r="2.4" fill="${C.gold}"/>
    <circle cx="23" cy="25" r="2" fill="${INK}"/><circle cx="33" cy="25" r="2" fill="${INK}"/><path d="M19 21l6 1M37 21l-6 1" ${st}/><path d="M20 32q4-4 8 0q4-4 8 0" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`);

  // ---- Janata mode. Mahaul Mastana plays the dhol: mountain of curls, pink gamcha, gold kurta
  S.mahaul = (p = 0) => svg(`${legs(p, C.teal, '#3B2A1A')}
    <path d="M17 38Q30 33 43 38L47 65Q30 69 13 65Z" fill="${C.gold}" ${st}/><path d="M14 61Q30 65 46 61" stroke="${C.pink}" stroke-width="3" fill="none"/>
    <path d="M18 39L40 56" stroke="${INK}" stroke-width="5"/><path d="M18 39L40 56" stroke="${C.teal}" stroke-width="2"/>
    <g fill="${INK}"><circle cx="17" cy="16" r="7"/><circle cx="21" cy="7" r="7.500"/><circle cx="31" cy="4" r="7"/><circle cx="40" cy="8" r="7"/><circle cx="43" cy="17" r="6.500"/><circle cx="30" cy="11" r="10"/></g>
    <ellipse cx="30" cy="23" rx="12" ry="12.5" fill="#A4673F" ${st}/><path d="M18 17Q30 11 42 17L42 21Q30 15 18 21Z" fill="${C.pink}" ${st}/><path d="M42 18l8-3l-2 6l5 3l-10-1" fill="${C.pink}" ${st}/>
    <circle cx="26" cy="23.500" r="2" fill="${INK}"/><circle cx="36" cy="23.500" r="2" fill="${INK}"/><path d="M24 28Q31 36 38 28Z" fill="#fff" ${st}/>
    <path d="M17 48L43 45V60L17 62Z" fill="${C.red}" ${st}/><path d="M21 49l3 12l3-12.500l3 12l3-12.500l3 12l3-12.500" stroke="${C.gold}" stroke-width="1.200" fill="none"/><path d="M30 46.500V61" stroke="${C.gold}" stroke-width="2.400"/><ellipse cx="16" cy="55" rx="4" ry="7.500" fill="${C.paper}" ${st}/><ellipse cx="44" cy="52.500" rx="4" ry="7.500" fill="${C.paper}" ${st}/>
    <path d="M17 41L7 ${p % 2 ? 46 : 51}M43 41L54 ${p % 2 ? 50 : 44}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M17 41L7 ${p % 2 ? 46 : 51}M43 41L54 ${p % 2 ? 50 : 44}" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/><path d="M7 ${p % 2 ? 46 : 51}L13 ${p % 2 ? 54 : 59}M54 ${p % 2 ? 50 : 44}L47 ${p % 2 ? 56 : 50}" ${st}/>`);

  // Mantri Malaidaar: a clay pot of cream for a head, and most of the cream is on him
  S.mantri = (p = 0, hurt = 0) => svg(`<g transform="translate(20 20)">${legs(p, '#fff', '#3B2A1A', 84).replace(/76/g, '96').replace(/77/g, '97')}</g>
    <path d="M22 62Q50 48 78 62L86 104Q50 114 14 104Z" fill="${C.paper}" ${st}/><path d="M50 60V108" ${st}/><path d="M30 58L66 108" stroke="${INK}" stroke-width="13"/><path d="M30 58L66 108" stroke="${C.purple}" stroke-width="8"/><circle cx="44" cy="74" r="2" fill="${INK}"/><circle cx="56" cy="74" r="2" fill="${INK}"/>
    <path d="M22 66L6 88M78 66L94 88" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M22 66L6 88M78 66L94 88" stroke="${C.paper}" stroke-width="10" stroke-linecap="round"/><circle cx="6" cy="90" r="6" fill="${C.gold}" ${st}/><circle cx="94" cy="90" r="6" fill="${C.gold}" ${st}/>
    <path d="M26 20C8 28 12 60 50 60C88 60 92 28 74 20Z" fill="${hurt ? '#E88A6A' : '#B5532C'}" ${st}/><path d="M22 12H78L74 22H26Z" fill="#C96A3C" ${st}/>
    <path d="M24 13C22 2 40 -1 48 5C56 -2 78 1 76 13C78 24 70 26 69 17C67 15 64 15 62 18C61 30 53 30 52 18C48 14 44 15 42 19C41 25 35 25 34 17C31 14 30 27 26 22Z" fill="#fff" ${st}/>
    <path d="M28 31l14 4M72 31l-14 4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${hurt ? `<path d="M31 37l7 6m0-6l-7 6M62 37l7 6m0-6l-7 6" ${st}/><path d="M80 30l-7 8l5 6l-6 8" ${st} fill="none"/>` : `<ellipse cx="36" cy="40" rx="4" ry="3" fill="${INK}"/><ellipse cx="64" cy="40" rx="4" ry="3" fill="${INK}"/>`}
    <path d="M38 ${hurt ? 52 : 49}Q50 ${hurt ? 46 : 57} 63 ${hurt ? 52 : 47}" ${st} fill="none"/><path d="M43 47q7-4 14 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, 100, 122);

  // Chamcha Chintu: a spoon, hands always folded for the minister
  S.chamcha = (p = 0) => svg(`${legs(p, '#5E5A6E', '#1B1440')}<path d="M18 44Q30 39 42 44L44 66Q30 69 16 66Z" fill="${C.pink}" ${st}/><path d="M18 47L29 54L27 46M42 47L31 54L33 46" fill="${C.pink}" ${st}/>
    <path d="M30 40V46" stroke="${INK}" stroke-width="9"/><path d="M30 40V46" stroke="#C9CED6" stroke-width="5"/><ellipse cx="30" cy="22" rx="14" ry="19" fill="#C9CED6" ${st}/><ellipse cx="30" cy="22" rx="9.500" ry="14" fill="#E8ECF1"/><path d="M21 12q3-6 8-7" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <circle cx="25" cy="20" r="3.600" fill="#fff" ${st}/><circle cx="36" cy="20" r="3.600" fill="#fff" ${st}/><circle cx="26" cy="18.500" r="1.500" fill="${INK}"/><circle cx="37" cy="18.500" r="1.500" fill="${INK}"/><path d="M23 28Q30 36 37 28Z" fill="${C.red}" ${st}/>`);

  // Turns SVG into pictures the canvas can draw
  const cache = {};
  KK.img = (name, a = 0, b = 0) => { const k = name + a + '_' + b; if (!cache[k]) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(S[name](a, b)); cache[k] = i; } return cache[k]; };
  KK.allImages = () => Object.values(cache);
  KK.preload = () => { for (let p = 0; p < 4; p++) { KK.img('kumar', p); for (const b of [0, 1]) { KK.img('paltu', p, b); KK.img('seth', p, b); } KK.img('babu', p); } KK.img('breaking', 1, 0); KK.img('breaking', 1, 1); KK.img('selfie', 1); KK.img('kursi'); for (let p = 0; p < 4; p++) KK.img('hawaldar', p); KK.img('didi', 1); for (let p = 0; p < 4; p++) { KK.img('mahaul', p); KK.img('chamcha', p); KK.img('mantri', p, 0); KK.img('mantri', p, 1); } for (let i = 0; i < 5; i++) KK.img('janata', i); };
})(typeof window !== 'undefined' ? window : globalThis);
