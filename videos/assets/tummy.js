// Ilustrasi tummy time. Perlukan people.js (miniHead, SKIN, SKIN_D, INK).
// proneBaby({liftAt: saat, sleepy: true, toy: true}) : baby meniarap atas tikar, pandangan sisi, kepala terangkat
function proneBaby(o = {}) {
  return `<svg viewBox="0 130 600 400" class="baby">
    <rect x="30" y="430" width="540" height="70" rx="35" fill="#FFD27A"/>
    <path d="M90 430 V500 M170 430 V500 M250 430 V500 M330 430 V500 M410 430 V500 M490 430 V500" stroke="#FFC04D" stroke-width="16"/>
    <rect x="450" y="380" width="110" height="52" rx="26" fill="#7FC3E6"/>
    <ellipse cx="552" cy="406" rx="26" ry="24" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="4"/>
    <rect x="240" y="330" width="250" height="104" rx="52" fill="#9ED8F0"/>
    <rect x="404" y="324" width="96" height="108" rx="44" fill="#fff" stroke="#D9C8EA" stroke-width="5"/>
    <rect x="150" y="390" width="150" height="44" rx="22" fill="#7FC3E6"/>
    <ellipse cx="160" cy="414" rx="30" ry="22" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="4"/>
    <g class="${o.liftAt != null ? 'liftHead' : ''}" style="animation-delay:${o.liftAt ?? 0}s">${miniHead(220, 280, 86, {eyes: o.sleepy ? 'closed' : 'open', mouth: o.sleepy ? 'smile' : 'o'})}</g>
    ${o.toy ? `<g class="bob"><circle cx="70" cy="380" r="42" fill="#7FD1AE"/><path d="M34 360 Q70 380 106 360 M34 400 Q70 380 106 400" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="70" cy="380" r="42" fill="none" stroke="#4FB58A" stroke-width="5"/></g>` : ''}
  </svg>`;
}

// Jam ringkas dengan jarum berputar
function clockIcon() {
  return `<svg viewBox="0 0 200 200" class="baby">
    <circle cx="100" cy="100" r="86" fill="#fff" stroke="#7B6CF0" stroke-width="12"/>
    ${[0, 90, 180, 270].map(a => { const r = a * Math.PI / 180; return `<circle cx="${100 + 64 * Math.sin(r)}" cy="${100 - 64 * Math.cos(r)}" r="7" fill="#C9B6F2"/>`; }).join('')}
    <g class="spin"><path d="M100 100 V40" stroke="#4A3B52" stroke-width="10" stroke-linecap="round"/></g>
    <path d="M100 100 H136" stroke="#E2728F" stroke-width="10" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="10" fill="#4A3B52"/>
  </svg>`;
}
