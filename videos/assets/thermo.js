// Ilustrasi termometer. Tiada atribut transform (kelas .baby guna transform-box:fill-box).
// thermometer({riseAt: saat, to: suhu sasaran}) : termometer tegak, merkuri naik
function thermometer(o = {}) {
  const y = t => 440 - (t - 35) * 60;            // 35°C -> y440, 41°C -> y80
  const to = o.to ?? 38.6;
  const ticks = [36, 37, 38, 39, 40].map(t => `<path d="M196 ${y(t)} H222" stroke="#B9A9C6" stroke-width="5" stroke-linecap="round"/>
      <text x="232" y="${y(t) + 13}" font-family="Fredoka" font-weight="700" font-size="38" fill="${t === 38 ? '#E04848' : '#9A8AA6'}">${t}°</text>`).join('');
  return `<svg viewBox="0 0 320 600" class="baby">
    <rect x="110" y="40" width="80" height="460" rx="40" fill="#fff" stroke="#D9C8EA" stroke-width="8"/>
    <circle cx="150" cy="520" r="62" fill="#fff" stroke="#D9C8EA" stroke-width="8"/>
    <circle cx="150" cy="520" r="46" fill="#F0605D"/>
    <g class="rise" style="animation-delay:${o.riseAt ?? 0}s"><rect x="132" y="${y(to)}" width="36" height="${520 - y(to)}" rx="18" fill="#F0605D"/></g>
    ${ticks}
    <path d="M60 ${y(38)} H110" stroke="#E04848" stroke-width="6" stroke-dasharray="10 8"/>
    <rect x="138" y="60" width="12" height="380" rx="6" fill="#fff" opacity=".55"/>
  </svg>`;
}

// Termometer digital mendatar dengan skrin
function digitalThermo(o = {}) {
  return `<svg viewBox="0 0 600 220" class="baby">
    <rect x="30" y="60" width="440" height="110" rx="55" fill="#7CC4F5"/>
    <rect x="30" y="60" width="440" height="40" rx="20" fill="#fff" opacity=".25"/>
    <path d="M470 92 H560 Q580 115 560 138 H470Z" fill="#C9D3DD"/>
    <rect x="90" y="80" width="250" height="70" rx="16" fill="#EAF7EE" stroke="#4FA9DB" stroke-width="5"/>
    <text x="215" y="132" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#2E2A3B">${o.text || '38.2°C'}</text>
    <circle cx="395" cy="115" r="18" fill="#fff" opacity=".8"/>
  </svg>`;
}
