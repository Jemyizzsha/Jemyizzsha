// Ilustrasi beg hospital bersalin. Perlukan people.js (miniHead). Tiada transform atribut SVG.
// hospitalBag({col, dark, label}) : beg duffel dengan pemegang & tag
function hospitalBag(o = {}) {
  const col = o.col || '#F7A8BE', dark = o.dark || '#E2728F', label = o.label || '';
  return `<svg class="baby" viewBox="0 0 400 320">
    <path d="M130 120 Q130 40 200 40 Q270 40 270 120" fill="none" stroke="${dark}" stroke-width="18" stroke-linecap="round"/>
    <ellipse cx="200" cy="300" rx="150" ry="14" fill="rgba(74,59,82,.12)"/>
    <rect x="40" y="110" width="320" height="185" rx="70" fill="${col}" stroke="${dark}" stroke-width="7"/>
    <path d="M70 140 Q200 122 330 140" fill="none" stroke="${dark}" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/>
    <rect x="300" y="126" width="22" height="34" rx="8" fill="#FFD27A" stroke="${dark}" stroke-width="4"/>
    <rect x="58" y="190" width="40" height="70" rx="16" fill="${dark}" opacity=".35"/>
    <rect x="302" y="190" width="40" height="70" rx="16" fill="${dark}" opacity=".35"/>
    <rect x="135" y="185" width="130" height="80" rx="24" fill="#fff" stroke="${dark}" stroke-width="5"/>
    <text x="200" y="240" font-family="Fredoka" font-weight="700" font-size="40" fill="${dark}" text-anchor="middle">${label}</text>
  </svg>`;
}
// Kerusi kereta baby (menghadap belakang, pandangan sisi) dengan baby
function carSeat() {
  return `<svg class="baby" viewBox="0 0 440 380">
    <rect x="20" y="330" width="400" height="26" rx="13" fill="#C9D3E6"/>
    <path d="M60 300 Q50 120 170 90" fill="none" stroke="#4A6FD6" stroke-width="22" stroke-linecap="round"/>
    <path d="M60 140 Q220 20 380 150" fill="none" stroke="#8C99B8" stroke-width="18" stroke-linecap="round"/>
    <path d="M70 180 Q80 330 220 330 Q370 330 390 200 Z" fill="#5AA9E6" stroke="#3A78B8" stroke-width="7" stroke-linejoin="round"/>
    <path d="M110 200 Q120 300 220 302 Q330 300 350 210" fill="#BFE0F7"/>
    ${miniHead(160, 214, 48, {eyes: 'closed'})}
    <path d="M196 250 Q260 236 330 230 L338 286 Q260 300 196 286 Z" fill="#FFC9D9"/>
    <path d="M206 244 L232 300 M262 236 L262 298" stroke="#4A3B52" stroke-width="7" stroke-linecap="round"/>
    <circle cx="248" cy="270" r="12" fill="#F2B33D" stroke="#4A3B52" stroke-width="4"/>
  </svg>`;
}
