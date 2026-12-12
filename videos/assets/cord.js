// Ilustrasi penjagaan tali pusat. Perlukan people.js (miniHead, hand, SKIN, SKIN_D, PSKIN...).
// babyCord({fold, air, wipeAt, dryAt, pullAt: masa dalam saat; red: true})
function babyCord(o = {}) {
  let s = `<svg viewBox="0 0 600 600" class="baby" style="overflow:visible">
    <circle cx="150" cy="300" r="34" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="5"/>
    <circle cx="450" cy="300" r="34" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="5"/>
    <circle cx="225" cy="572" r="36" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="5"/>
    <circle cx="375" cy="572" r="36" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="5"/>
    <rect x="170" y="200" width="260" height="290" rx="120" fill="${SKIN}"/>
    ${o.red ? `<circle class="redPulse" cx="300" cy="352" r="62" fill="#FF6B6B" opacity=".55"/>` : ''}
    <path d="M300 352 q-10 -26 8 -40 q20 -12 26 8" fill="none" stroke="#C49A6C" stroke-width="18" stroke-linecap="round"/>
    <rect x="318" y="300" width="56" height="22" rx="8" fill="#7B6CF0" transform="rotate(-20 346 311)"/>
    <circle cx="300" cy="352" r="9" fill="#E9B18A"/>
    <path d="M160 410 H440 V520 Q440 560 400 560 H200 Q160 560 160 520Z" fill="#fff" stroke="#E8D7F0" stroke-width="6"/>
    <circle cx="200" cy="436" r="10" fill="#C9B6F2"/><circle cx="400" cy="436" r="10" fill="#C9B6F2"/>`;
  if (o.fold != null) s += `<g class="foldDown" style="animation-delay:${o.fold}s"><path d="M160 330 H440 V412 H160Z" fill="#F7F2FB" stroke="#E8D7F0" stroke-width="6"/>
      <path d="M160 344 H440" stroke="#C9B6F2" stroke-width="10"/></g>`;
  s += miniHead(300, 130, 96, {eyes: 'happy'});
  if (o.air) s += `<g class="breeze" style="animation-delay:${o.air}s">${[0, 1, 2].map(i =>
      `<path d="M${20 + i * 10} ${300 + i * 40} q40 -20 80 0 t80 0" fill="none" stroke="#7CC4F5" stroke-width="8" stroke-linecap="round" opacity=".8"/>`).join('')}</g>`;
  if (o.wipeAt != null) s += `<g class="itemIn" style="animation-delay:${o.wipeAt}s"><g class="wipe2">
      <rect x="340" y="350" width="130" height="80" rx="26" fill="#BFE6FA" stroke="#7CC4F5" stroke-width="5"/>
      <circle cx="372" cy="372" r="6" fill="#7CC4F5"/><circle cx="420" cy="396" r="6" fill="#7CC4F5"/>
      <circle class="bub" cx="360" cy="340" r="12" fill="#fff" stroke="#9ED8F0" stroke-width="4"/></g></g>`;
  if (o.dryAt != null) s += `<g class="itemIn" style="animation-delay:${o.dryAt}s"><g class="wipe2">
      <rect x="330" y="340" width="150" height="96" rx="20" fill="#FFB3C6"/>
      <path d="M330 372 H480 M330 404 H480" stroke="#fff" stroke-width="8" opacity=".7"/></g></g>`;
  if (o.pullAt != null) s += `<g class="itemIn" style="animation-delay:${o.pullAt}s"><g class="tug">
      <path d="M600 220 Q500 250 430 300" fill="none" stroke="${SHIRT}" stroke-width="56" stroke-linecap="round"/>
      <ellipse cx="400" cy="314" rx="52" ry="40" fill="${PSKIN}" stroke="#E2AE89" stroke-width="5"/>
      <ellipse cx="352" cy="300" rx="30" ry="14" fill="${PSKIN}" stroke="#E2AE89" stroke-width="5"/>
      <ellipse cx="354" cy="330" rx="28" ry="13" fill="${PSKIN}" stroke="#E2AE89" stroke-width="5"/></g>
      <circle cx="510" cy="96" r="62" fill="#fff" stroke="#F0605D" stroke-width="9"/>
      <path d="M482 68 L538 124 M538 68 L482 124" stroke="#F0605D" stroke-width="13" stroke-linecap="round"/></g>`;
  return s + '</svg>';
}

// Tangan dicuci dengan sabun (tiada atribut transform: .baby guna transform-box:fill-box)
function handWash() {
  const palm = (x, dir) => `<path d="M${x - 35} 440 L${x - 38} 300 Q${x - 38} 226 ${x} 224 Q${x + 38} 226 ${x + 38} 300 L${x + 35} 440Z" fill="${PSKIN}" stroke="#E2AE89" stroke-width="5"/>
    <path d="M${x - 36 * dir} 350 Q${x - 80 * dir} 318 ${x - 72 * dir} 282 Q${x - 62 * dir} 260 ${x - 38 * dir} 296" fill="${PSKIN}" stroke="#E2AE89" stroke-width="5"/>`;
  return `<svg viewBox="0 0 600 600" class="baby">
    <circle cx="300" cy="330" r="220" fill="#E3F4FF"/>
    <rect x="230" y="30" width="190" height="44" rx="22" fill="#B9C6D3"/>
    <rect x="232" y="52" width="48" height="66" rx="16" fill="#9AABBB"/>
    <rect x="244" y="118" width="24" height="110" rx="12" fill="#9ED8F0" opacity=".8"/>
    <rect x="215" y="440" width="80" height="170" fill="${SHIRT}"/><rect x="305" y="440" width="80" height="170" fill="${SHIRT_D}"/>
    <rect x="210" y="430" width="90" height="26" rx="12" fill="#fff"/><rect x="300" y="430" width="90" height="26" rx="12" fill="#fff"/>
    <g class="rubL">${palm(262, 1)}</g>
    <g class="rubR">${palm(338, -1)}</g>
    ${[[200, 250, 30, 0], [400, 230, 24, .6], [420, 330, 26, 1.1], [180, 350, 20, 1.6], [300, 200, 16, .3], [350, 180, 14, 1.3], [240, 400, 18, .9]]
      .map(([x, y, r, d]) => `<circle class="bub" style="animation-delay:${-d}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9ED8F0" stroke-width="5"/>`).join('')}
  </svg>`;
}
