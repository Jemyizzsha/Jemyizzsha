// Ilustrasi pujuk baby. Perlukan people.js (miniHead, SKIN, SKIN_D, INK). Tiada transform atribut SVG.
// swaddledBaby({eyes, mouth, wrap}) : baby berbedung, pinggul longgar (bahagian bawah kembang)
function swaddledBaby(o = {}) {
  const wrap = o.wrap || '#FFC9D9', fold = o.fold || '#F29BB5';
  return `<svg class="baby" viewBox="0 0 400 540">
    <path d="M112 236 Q88 360 76 482 Q200 532 324 482 Q312 360 288 236 Q200 206 112 236Z" fill="${wrap}" stroke="${fold}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M112 236 Q210 262 306 372" fill="none" stroke="${fold}" stroke-width="7" stroke-linecap="round"/>
    <path d="M288 236 Q214 300 96 346" fill="none" stroke="${fold}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="160" cy="420" r="9" fill="#fff" opacity=".8"/><circle cx="240" cy="440" r="9" fill="#fff" opacity=".8"/>
    <circle cx="200" cy="390" r="7" fill="#fff" opacity=".8"/><circle cx="130" cy="470" r="7" fill="#fff" opacity=".8"/><circle cx="276" cy="410" r="7" fill="#fff" opacity=".8"/>
    <path d="M120 232 Q200 300 280 232" fill="${wrap}" stroke="${fold}" stroke-width="6"/>
    ${miniHead(200, 140, 96, {eyes: o.eyes || 'closed', mouth: o.mouth || 'smile'})}
  </svg>`;
}
// Puting tiruan
function pacifier() {
  return `<svg class="baby" viewBox="0 0 220 220">
    <ellipse cx="110" cy="70" rx="30" ry="40" fill="#FFE7A8" stroke="#E8C77A" stroke-width="5"/>
    <circle cx="110" cy="168" r="34" fill="none" stroke="#7CC4F5" stroke-width="14"/>
    <ellipse cx="110" cy="118" rx="92" ry="44" fill="#FF9AB3" stroke="#E2728F" stroke-width="6"/>
    <circle cx="60" cy="118" r="9" fill="#fff"/><circle cx="160" cy="118" r="9" fill="#fff"/>
    <ellipse cx="110" cy="118" rx="24" ry="18" fill="#7CC4F5"/>
  </svg>`;
}
// Gelombang bunyi (3 lengkung) — animasi guna kelas .wave w1/w2/w3 dalam CSS halaman
function soundWaves(col = '#8C6CD6') {
  return `<svg class="baby" viewBox="0 0 180 220">
    <path class="wave w1" d="M20 70 Q50 110 20 150" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/>
    <path class="wave w2" d="M65 40 Q115 110 65 180" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/>
    <path class="wave w3" d="M110 10 Q180 110 110 210" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/>
  </svg>`;
}
