// Ilustrasi hidung tersumbat (video 21). Tiada transform atribut SVG.
// salineBottle() : botol titis saline, viewBox 0 0 200 300, dengan titisan (.drip) beranimasi
// aspirator()    : penyedut hidung baby (bentuk mentol), viewBox 0 0 300 200
// humidifier()   : pelembap udara wap sejuk, viewBox 0 0 260 320, dengan wap (.mist) beranimasi
function salineBottle() {
  return `<svg class="baby" viewBox="0 0 200 300">
    <path d="M86 20 L114 20 L120 70 L80 70 Z" fill="#fff" stroke="#4FA9DB" stroke-width="6" stroke-linejoin="round"/>
    <rect x="66" y="66" width="68" height="34" rx="10" fill="#8FD3F4" stroke="#4FA9DB" stroke-width="6"/>
    <rect x="40" y="96" width="120" height="180" rx="34" fill="#E4F4FD" stroke="#4FA9DB" stroke-width="6"/>
    <rect x="58" y="150" width="84" height="64" rx="16" fill="#fff"/>
    <text x="100" y="192" font-family="Fredoka" font-weight="700" font-size="26" fill="#4FA9DB" text-anchor="middle">NaCl</text>
    <path class="drip" d="M100 0 q-10 14 0 20 q10 -6 0 -20z" fill="#7CC4F5"/>
  </svg>`;
}

function aspirator() {
  return `<svg class="baby" viewBox="0 0 300 200">
    <ellipse cx="110" cy="100" rx="96" ry="74" fill="#C9B8FF" stroke="#8C6CD6" stroke-width="6"/>
    <ellipse cx="84" cy="74" rx="26" ry="14" fill="#fff" opacity=".5"/>
    <path d="M196 84 L270 92 Q284 100 270 108 L196 116 Z" fill="#E9E1FF" stroke="#8C6CD6" stroke-width="6" stroke-linejoin="round"/>
  </svg>`;
}

function humidifier() {
  return `<svg class="baby" viewBox="0 0 260 320">
    <g class="mist" fill="none" stroke="#A8D8F5" stroke-width="10" stroke-linecap="round">
      <path d="M110 80 Q96 56 112 36 Q128 16 114 -6"/>
      <path d="M150 80 Q164 56 148 36 Q132 16 146 -6"/>
    </g>
    <rect x="110" y="78" width="40" height="22" rx="8" fill="#fff" stroke="#4FA9DB" stroke-width="5"/>
    <path d="M50 120 Q50 96 80 96 L180 96 Q210 96 210 120 L222 280 Q222 300 200 300 L60 300 Q38 300 38 280 Z" fill="#fff" stroke="#4FA9DB" stroke-width="6"/>
    <path d="M44 200 L216 200 L222 280 Q222 300 200 300 L60 300 Q38 300 38 280 Z" fill="#BDE3F8"/>
    <circle cx="130" cy="250" r="16" fill="#fff" stroke="#4FA9DB" stroke-width="5"/>
  </svg>`;
}
