// Watak bayi "Comel" dalam SVG, dengan pelbagai ekspresi.
// baby({eyes, mouth, brows, blush, tears, hand, suit, headAnim, bodyAnim, bottle, skin, skinD})
//   eyes:  'open' | 'closed' | 'happy' | 'cry'
//   mouth: 'smile' | 'o' | 'cry' | 'wavy'
//   brows: 'none' | 'worried'
function baby(o = {}) {
  const c = Object.assign({ eyes: 'open', mouth: 'smile', brows: 'none', blush: 'normal', tears: false,
    hand: false, suit: '#9ED8F0', headAnim: '', bodyAnim: '', bottle: false }, o);
  const skin = c.skin || '#FFDCC0', skinD = c.skinD || '#F4C29E', ink = '#3B2A35';

  const eyes = {
    open: [-50, 50].map(x => `<g class="eye"><ellipse cx="${x}" cy="-4" rx="15" ry="19" fill="${ink}"/>
      <circle cx="${x + 5}" cy="-11" r="5.5" fill="#fff"/></g>`).join(''),
    closed: [-50, 50].map(x => `<path d="M${x - 19} -2 Q${x} 12 ${x + 19} -2" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`).join(''),
    happy: [-50, 50].map(x => `<path d="M${x - 19} 4 Q${x} -16 ${x + 19} 4" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`).join(''),
    cry: `<path d="M-70 -16 L-34 -2 L-70 10" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M70 -16 L34 -2 L70 10" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`
  }[c.eyes];

  const brows = c.brows === 'worried'
    ? `<path d="M-72 -40 L-32 -54" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
       <path d="M72 -40 L32 -54" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>` : '';

  const mouth = {
    smile: `<path d="M-26 52 Q0 80 26 52" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`,
    o: `<ellipse class="mouthO" cx="0" cy="64" rx="15" ry="18" fill="#C9566B"/>`,
    wavy: `<path d="M-24 66 Q-12 56 0 66 Q12 76 24 66" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`,
    cry: `<g class="cryMouth"><path d="M-46 48 Q0 30 46 48 Q42 116 0 116 Q-42 116 -46 48Z" fill="#B8475E"/>
          <ellipse cx="0" cy="98" rx="22" ry="11" fill="#F08A9A"/></g>`
  }[c.mouth];

  const blushCol = c.blush === 'red' ? '#FF6B6B' : '#FF9DB0';
  const blush = [-82, 82].map(x => `<ellipse class="${c.blush === 'red' ? 'redPulse' : ''}" cx="${x}" cy="36" rx="25" ry="15" fill="${blushCol}" opacity=".55"/>`).join('');

  const tears = c.tears ? [-58, 58].map((x, i) => `<path class="tear ${i ? 't2' : ''}" d="M${x} 6 q-13 22 0 30 q13 -8 0 -30z" fill="#7CC4F5"/>`).join('') : '';

  const bottle = c.bottle ? `<g transform="translate(118 120) rotate(-30)">
      <rect x="-26" y="-50" width="52" height="96" rx="18" fill="#fff" stroke="#E8C6D3" stroke-width="5"/>
      <rect x="-26" y="-6" width="52" height="52" rx="14" fill="#FFF3D6"/>
      <rect x="-30" y="-62" width="60" height="18" rx="8" fill="#FF9AB3"/>
      <path d="M-12 -62 Q0 -92 12 -62Z" fill="#FFD27A"/></g>` : '';

  return `<svg class="baby" viewBox="-220 -200 440 440" xmlns="http://www.w3.org/2000/svg">
    <g class="${c.bodyAnim}">
      <path d="M-160 250 Q-160 118 0 118 Q160 118 160 250Z" fill="${c.suit}"/>
      <path d="M-46 122 Q0 160 46 122" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
      <g class="head ${c.headAnim}">
        <circle cx="-130" cy="10" r="30" fill="${skinD}"/><circle cx="130" cy="10" r="30" fill="${skinD}"/>
        <circle cx="0" cy="0" r="136" fill="${skin}"/>
        <path d="M-14 -132 C -6 -178, 46 -172, 34 -140 C 26 -120, 2 -128, 10 -146" fill="none" stroke="#7A4E3A" stroke-width="10" stroke-linecap="round"/>
        ${blush}${eyes}${brows}${mouth}${tears}
      </g>
      <circle cx="-112" cy="178" r="32" fill="${skin}" stroke="${skinD}" stroke-width="5"/>
      <circle class="${c.hand ? 'handUp' : ''}" cx="112" cy="178" r="32" fill="${skin}" stroke="${skinD}" stroke-width="5"/>
      ${bottle}
    </g>
  </svg>`;
}

// Hiasan latar (bulatan & bintang terapung) — kedudukan tetap supaya setiap render sama.
function decorate(bgEl, color) {
  const spots = [[60, 420, 90], [900, 330, 60], [960, 900, 110], [40, 1150, 70], [880, 1500, 80], [120, 1700, 120], [600, 1820, 70], [480, 210, 40]];
  bgEl.insertAdjacentHTML('beforeend', spots.map(([x, y, r], i) =>
    `<div class="floaty" style="position:absolute;left:${x}px;top:${y}px;width:${r}px;height:${r}px;border-radius:50%;
      background:${color};opacity:.35;animation-delay:${-i * 0.9}s;animation-duration:${5 + (i % 3)}s"></div>`).join('') +
    [[200, 600], [820, 1180], [300, 1560], [760, 700]].map(([x, y], i) =>
      `<div class="floaty" style="position:absolute;left:${x}px;top:${y}px;font-size:44px;color:#fff;opacity:.9;animation-delay:${-i * 1.3}s">✦</div>`).join(''));
}
