// Ilustrasi untuk video mandi baby. Perlukan baby.js & people.js (miniHead, hand, SKIN...).
const WATER = '#BFE6FA', TUB = '#FFFFFF', TUB_RIM = '#8CCBEA';

// Baby baring (pandangan atas) — guna potret baby.js
function lyingBaby(x, y, w, suit, o = {}) {
  return `<rect x="${x + w * .23}" y="${y + w * .72}" width="${w * .54}" height="${w * 1.0}" rx="${w * .27}" fill="${suit}"/>
    <svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="-220 -200 440 440">${baby(Object.assign({eyes: 'happy', mouth: 'smile', suit}, o)).replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</svg>`;
}

// Tab mandi + baby. opts: {bubbles, gauge, elbow, headHand}
function tub(opts = {}) {
  let s = `<svg viewBox="0 0 600 600" class="baby">`;
  if (opts.headHand) s += `<path d="M600 120 Q470 180 300 250" fill="none" stroke="${SHIRT_D}" stroke-width="54" stroke-linecap="round"/>`;
  s += `<ellipse cx="300" cy="330" rx="250" ry="56" fill="#E3F4FF" stroke="${TUB_RIM}" stroke-width="10"/>
    <rect x="236" y="268" width="128" height="120" rx="56" fill="${SKIN}"/>`;
  if (opts.headHand) s += hand(300, 262, 70, 30);
  s += miniHead(300, 205, 84, {eyes: 'happy', mouth: opts.mouthO ? 'o' : 'smile'});
  s += `<ellipse cx="300" cy="338" rx="222" ry="40" fill="${WATER}"/>
    <path d="M50 330 Q60 540 300 540 Q540 540 550 330 Q540 392 300 394 Q60 392 50 330Z" fill="${TUB}" stroke="${TUB_RIM}" stroke-width="10"/>
    <path d="M120 450 Q300 490 480 450" fill="none" stroke="#DDF1FB" stroke-width="14" stroke-linecap="round"/>
    <rect x="140" y="534" width="60" height="30" rx="12" fill="${TUB_RIM}"/><rect x="400" y="534" width="60" height="30" rx="12" fill="${TUB_RIM}"/>`;
  if (opts.bubbles) s += [[150, 300, 26, 0], [190, 280, 16, .7], [430, 296, 24, 1.3], [470, 270, 14, .4], [380, 285, 12, 1.8]]
    .map(([x, y, r, d]) => `<circle class="bub" style="animation-delay:${-d}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9ED8F0" stroke-width="4"/>`).join('');
  if (opts.gauge) s += `<g><path d="M34 338 V394 M18 338 H50 M18 394 H50" stroke="#F0605D" stroke-width="8" stroke-linecap="round"/>
      <rect x="14" y="200" width="170" height="76" rx="28" fill="#F0605D"/><text x="99" y="252" font-family="Fredoka" font-weight="700" font-size="46" fill="#fff" text-anchor="middle">±5 cm</text>
      <path d="M40 276 L34 330" stroke="#F0605D" stroke-width="6" stroke-dasharray="8 8"/></g>`;
  if (opts.elbowAt != null) s += `<g class="elbowIn" style="animation-delay:${opts.elbowAt}s"><g class="dip"><path d="M660 150 Q570 230 476 326" fill="none" stroke="${SHIRT}" stroke-width="66" stroke-linecap="round"/>
      <path d="M476 326 Q440 240 500 140" fill="none" stroke="${PSKIN}" stroke-width="52" stroke-linecap="round"/>
      <circle cx="502" cy="130" r="34" fill="${PSKIN}"/>
      <path d="M494 290 Q470 350 458 326" fill="none" stroke="#E2AE89" stroke-width="5" stroke-linecap="round"/></g></g>`;
  return s + '</svg>';
}

// Baby atas tuala, dilap dengan span (pandangan atas)
function spongeBath() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <rect x="70" y="40" width="460" height="520" rx="40" fill="#FFE1EA"/>
    <path d="M70 120 H530 M70 480 H530" stroke="#fff" stroke-width="14" opacity=".8"/>
    ${lyingBaby(170, 70, 260, '#FFFFFF', {eyes: 'happy'})}
    <circle cx="300" cy="420" r="12" fill="#E9B18A"/>
    <g class="wipe"><rect x="360" y="380" width="120" height="74" rx="26" fill="#FFD27A" stroke="#F0B54A" stroke-width="5"/>
      <circle cx="390" cy="404" r="7" fill="#F0B54A"/><circle cx="430" cy="426" r="6" fill="#F0B54A"/><circle cx="455" cy="400" r="5" fill="#F0B54A"/>
      <circle class="bub" cx="350" cy="372" r="12" fill="#fff" stroke="#9ED8F0" stroke-width="4"/></g>
  </svg>`;
}

// Bakul + barang mandi. times: [tuala, lampin, baju, sabun] (saat global, untuk animasi jatuh)
function basket(times) {
  const item = (t, inner) => `<g class="dropIn" style="animation-delay:${t}s">${inner}</g>`;
  return `<svg viewBox="0 0 600 600" class="baby" style="overflow:visible">
    ${item(times[0], `<rect x="90" y="250" width="190" height="120" rx="24" fill="#FFB3C6"/><path d="M90 290 H280 M90 330 H280" stroke="#fff" stroke-width="10" opacity=".7"/>`)}
    ${item(times[1], `<path d="M300 260 H470 Q470 330 420 360 H350 Q300 330 300 260Z" fill="#fff" stroke="#E8D7F0" stroke-width="6"/><rect x="300" y="256" width="170" height="26" rx="10" fill="#C9B6F2"/>`)}
    ${item(times[2], `<path d="M150 190 L200 160 H260 L310 190 L290 230 L270 220 V300 H190 V220 L170 230Z" fill="#9ED8F0" transform="translate(30 0)"/>`)}
    ${item(times[3], `<rect x="430" y="170" width="80" height="130" rx="26" fill="#FFD27A"/><rect x="450" y="140" width="40" height="36" rx="8" fill="#F0A021"/><text x="470" y="250" font-size="40" text-anchor="middle">🫧</text>`)}
    <path d="M60 330 H540 L500 560 H100Z" fill="#E9C38F"/>
    <path d="M80 390 H520 M90 450 H510 M100 510 H500" stroke="#D4A86E" stroke-width="10"/>
    <rect x="40" y="310" width="520" height="44" rx="22" fill="#D9B07A"/>
  </svg>`;
}

// Baby berbalut tuala bertopi
function towelBaby() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <circle cx="300" cy="250" r="150" fill="#FFB3C6"/>
    <circle cx="190" cy="120" r="40" fill="#FFB3C6"/><circle cx="410" cy="120" r="40" fill="#FFB3C6"/>
    <circle cx="190" cy="120" r="20" fill="#FF8FAB"/><circle cx="410" cy="120" r="20" fill="#FF8FAB"/>
    <path d="M140 330 Q140 560 300 560 Q460 560 460 330Z" fill="#FFB3C6"/>
    <path d="M160 380 Q300 470 440 380" fill="none" stroke="#FF8FAB" stroke-width="12" stroke-linecap="round"/>
    <path d="M300 420 V550" stroke="#FF8FAB" stroke-width="10" stroke-linecap="round"/>
    ${miniHead(300, 280, 100, {eyes: 'happy'})}
    <path d="M190 210 Q300 130 410 210" fill="none" stroke="#FF8FAB" stroke-width="12" stroke-linecap="round"/>
  </svg>`;
}

// Cotton bud dipangkah
function noCottonBud() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <g transform="rotate(-35 300 300)"><rect x="120" y="288" width="360" height="24" rx="12" fill="#fff" stroke="#E0E0E0" stroke-width="4"/>
      <ellipse cx="110" cy="300" rx="50" ry="34" fill="#fff" stroke="#E6E6E6" stroke-width="5"/>
      <ellipse cx="490" cy="300" rx="50" ry="34" fill="#fff" stroke="#E6E6E6" stroke-width="5"/></g>
    <circle cx="300" cy="300" r="230" fill="none" stroke="#F0605D" stroke-width="36"/>
    <path d="M138 138 L462 462" stroke="#F0605D" stroke-width="36" stroke-linecap="round"/>
  </svg>`;
}
