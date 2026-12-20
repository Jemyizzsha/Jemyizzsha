// Ilustrasi tumbuh gigi (video 19). Tiada transform atribut SVG.
// tooth({face}) : gigi comel, viewBox 0 0 200 220. face: 'happy' | 'sad'
// teether({col}) : gelang gigit bentuk cincin dengan pemegang, viewBox 0 0 260 260, dengan kepingan salji kecil (sejuk)
// toothbrush({paste}) : berus gigi baby, viewBox 0 0 360 120; paste=true lukis ubat gigi sebesar butir beras
function tooth(o = {}) {
  const ink = '#3B2A35';
  const mouth = o.face === 'sad'
    ? `<path d="M80 146 Q100 132 120 146" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`
    : `<path d="M78 136 Q100 160 122 136" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  return `<svg class="baby" viewBox="0 0 200 220">
    <path d="M40 40 Q40 10 75 14 Q100 20 125 14 Q160 10 160 40 Q164 90 150 130 Q142 168 140 200 Q138 214 126 210 Q116 206 112 170 Q108 150 100 150 Q92 150 88 170 Q84 206 74 210 Q62 214 60 200 Q58 168 50 130 Q36 90 40 40Z"
      fill="#fff" stroke="#D9C8EA" stroke-width="7" stroke-linejoin="round"/>
    <path d="M62 44 Q66 30 82 30" fill="none" stroke="#EDE4F6" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="76" cy="106" rx="9" ry="12" fill="${ink}"/><ellipse cx="124" cy="106" rx="9" ry="12" fill="${ink}"/>
    <ellipse cx="62" cy="128" rx="13" ry="8" fill="#FF9DB0" opacity=".6"/><ellipse cx="138" cy="128" rx="13" ry="8" fill="#FF9DB0" opacity=".6"/>
    ${mouth}
  </svg>`;
}

function teether(o = {}) {
  const col = o.col || '#9FE0C4', dark = o.dark || '#3FB58A';
  return `<svg class="baby" viewBox="0 0 260 260">
    <circle cx="130" cy="140" r="90" fill="none" stroke="${col}" stroke-width="44"/>
    <circle cx="130" cy="140" r="90" fill="none" stroke="${dark}" stroke-width="5" stroke-dasharray="10 16" stroke-linecap="round"/>
    <rect x="104" y="18" width="52" height="40" rx="18" fill="#FFD27A" stroke="#E0A100" stroke-width="5"/>
    <g fill="none" stroke="#7CC4F5" stroke-width="7" stroke-linecap="round">
      <path d="M216 44 L216 86 M198 54 L234 76 M198 76 L234 54"/>
      <path d="M40 200 L40 232 M26 208 L54 224 M26 224 L54 208"/>
    </g>
  </svg>`;
}

function toothbrush(o = {}) {
  return `<svg class="baby" viewBox="0 0 360 120">
    <rect x="10" y="62" width="230" height="34" rx="17" fill="#8FD3F4" stroke="#4FA9DB" stroke-width="5"/>
    <rect x="230" y="56" width="110" height="34" rx="12" fill="#fff" stroke="#4FA9DB" stroke-width="5"/>
    <g stroke="#C9E6F7" stroke-width="10" stroke-linecap="round">
      <path d="M248 54 L248 30 M266 54 L266 26 M284 54 L284 26 M302 54 L302 26 M320 54 L320 30"/>
    </g>
    ${o.paste ? `<ellipse class="squeeze" cx="284" cy="20" rx="12" ry="9" fill="#fff" stroke="#E2728F" stroke-width="5"/>` : ''}
  </svg>`;
}
