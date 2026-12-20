// Ilustrasi potong kuku baby (video 20). Tiada transform atribut SVG.
// babyHand({curve}) : tangan baby dengan 4 jari + ibu jari, viewBox 0 0 300 300.
//   curve=true lukis garis putus-putus mengikut lengkung kuku jari tengah.
// clipper() : pemotong kuku baby, viewBox 0 0 260 120
// nailFile() : kikir kuku lembut, viewBox 0 0 260 80
function babyHand(o = {}) {
  const skin = '#FFDCC0', skinD = '#E9B894';
  const fingers = [[78, 70], [122, 48], [166, 52], [208, 76]].map(([x, y]) =>
    `<rect x="${x - 20}" y="${y}" width="40" height="130" rx="20" fill="${skin}" stroke="${skinD}" stroke-width="5"/>
     <path d="M${x - 12} ${y + 22} Q${x} ${y + 4} ${x + 12} ${y + 22} L${x + 12} ${y + 30} Q${x} ${y + 22} ${x - 12} ${y + 30}Z" fill="#FFF1F4" stroke="#F2B8C6" stroke-width="3"/>`).join('');
  const curve = o.curve ? `<path d="M110 66 Q122 46 134 66" fill="none" stroke="#E2728F" stroke-width="5" stroke-dasharray="6 6" stroke-linecap="round"/>` : '';
  return `<svg class="baby" viewBox="0 0 300 300">
    ${fingers}
    <rect x="50" y="150" width="190" height="130" rx="64" fill="${skin}" stroke="${skinD}" stroke-width="5"/>
    <rect x="230" y="160" width="40" height="96" rx="20" fill="${skin}" stroke="${skinD}" stroke-width="5"/>
    <rect x="56" y="140" width="176" height="40" rx="18" fill="${skin}"/>
    ${curve}
  </svg>`;
}

function clipper() {
  return `<svg class="baby" viewBox="0 0 260 120">
    <path d="M20 60 L200 40 Q236 38 236 60 Q236 82 200 80 Z" fill="#C9E6F7" stroke="#4FA9DB" stroke-width="6" stroke-linejoin="round"/>
    <path d="M30 70 L200 70" stroke="#4FA9DB" stroke-width="4"/>
    <path d="M60 52 Q120 10 190 22" fill="none" stroke="#F7A8BE" stroke-width="18" stroke-linecap="round"/>
    <circle cx="200" cy="60" r="8" fill="#fff" stroke="#4FA9DB" stroke-width="4"/>
  </svg>`;
}

function nailFile() {
  return `<svg class="baby" viewBox="0 0 260 80">
    <rect x="10" y="20" width="240" height="40" rx="20" fill="#FFD27A" stroke="#E0A100" stroke-width="5"/>
    <g fill="#E0A100" opacity=".45">${Array.from({length: 18}, (_, i) => `<circle cx="${34 + i * 11}" cy="${32 + (i % 3) * 8}" r="2.6"/>`).join('')}</g>
  </svg>`;
}
