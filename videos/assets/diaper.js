// Ikon lampin (SVG). diaper({wet: true, poop: '#warna', heavy: true})
function diaper(o = {}) {
  return `<svg viewBox="0 0 160 130" class="baby">
    <path d="M10 18 H150 V58 Q150 122 80 122 Q10 122 10 58Z" fill="#fff" stroke="#D9C8EA" stroke-width="6"/>
    <path d="M10 18 H150 V38 H10Z" fill="#F1E8FA"/>
    <rect x="0" y="14" width="30" height="30" rx="10" fill="#C9B6F2"/><rect x="130" y="14" width="30" height="30" rx="10" fill="#C9B6F2"/>
    ${o.wet ? `<path d="M80 56 C80 56 60 80 60 92 a20 20 0 0 0 40 0 C100 80 80 56 80 56Z" fill="#7CC4F5" stroke="#4FA9DB" stroke-width="4"/>
      <circle cx="73" cy="90" r="5" fill="#fff" opacity=".8"/>` : ''}
    ${o.poop ? `<ellipse cx="80" cy="88" rx="34" ry="18" fill="${o.poop}" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
      <circle cx="68" cy="84" r="4" fill="rgba(255,255,255,.45)"/><circle cx="90" cy="92" r="3" fill="rgba(255,255,255,.45)"/>` : ''}
    ${o.heavy ? `<path d="M30 112 q50 26 100 0" fill="none" stroke="#4FA9DB" stroke-width="6" stroke-linecap="round" opacity=".6"/>` : ''}
  </svg>`;
}

// Tiub krim pelindung (video 18). creamTube({col}) : viewBox 0 0 360 200, dengan picitan krim di hujung.
function creamTube(o = {}) {
  const col = o.col || '#8FD3F4', dark = o.dark || '#4FA9DB';
  return `<svg viewBox="0 0 360 200" class="baby">
    <ellipse cx="180" cy="186" rx="150" ry="10" fill="rgba(74,59,82,.12)"/>
    <path d="M20 50 L230 70 L230 140 L20 160 Z" fill="${col}" stroke="${dark}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="10" y="44" width="22" height="122" rx="6" fill="${dark}"/>
    <rect x="70" y="86" width="110" height="38" rx="19" fill="#fff" opacity=".9"/>
    <text x="125" y="114" font-family="Fredoka" font-weight="700" font-size="26" fill="${dark}" text-anchor="middle">KRIM</text>
    <rect x="230" y="84" width="34" height="42" rx="8" fill="#fff" stroke="${dark}" stroke-width="6"/>
    <path class="squeeze" d="M264 96 Q300 84 316 104 Q330 124 304 128 Q284 132 270 118 Z" fill="#fff" stroke="#E6DCE6" stroke-width="5"/>
  </svg>`;
}
