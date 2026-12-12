// Ilustrasi mak/ayah + baby (gaya sama dengan baby.js). Semua fungsi pulangkan rentetan SVG.
const SKIN = '#FFDCC0', SKIN_D = '#F4C29E', PSKIN = '#F2C4A2', HAIR = '#5B3A2E', INK = '#3B2A35';
const SHIRT = '#F7A8BE', SHIRT_D = '#EE93AC', JEANS = '#8FA4E0';

// Kepala bayi kecil (pandangan depan)
function miniHead(cx, cy, r, o = {}) {
  const eyes = o.eyes || 'happy', mouth = o.mouth || 'smile', sw = r * .07;
  const eye = x => eyes === 'happy'
    ? `<path d="M${x - .14 * r} ${cy + .02 * r} Q${x} ${cy - .14 * r} ${x + .14 * r} ${cy + .02 * r}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`
    : eyes === 'closed'
      ? `<path d="M${x - .14 * r} ${cy - .02 * r} Q${x} ${cy + .1 * r} ${x + .14 * r} ${cy - .02 * r}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`
      : `<ellipse class="eye" cx="${x}" cy="${cy}" rx="${.1 * r}" ry="${.13 * r}" fill="${INK}"/>`;
  const m = mouth === 'o'
    ? `<ellipse class="mouthO" cx="${cx}" cy="${cy + .45 * r}" rx="${.11 * r}" ry="${.13 * r}" fill="#C9566B"/>`
    : `<path d="M${cx - .19 * r} ${cy + .38 * r} Q${cx} ${cy + .58 * r} ${cx + .19 * r} ${cy + .38 * r}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  return `<g>
    <circle cx="${cx - .95 * r}" cy="${cy + .07 * r}" r="${.22 * r}" fill="${SKIN_D}"/><circle cx="${cx + .95 * r}" cy="${cy + .07 * r}" r="${.22 * r}" fill="${SKIN_D}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${SKIN}"/>
    <path d="M${cx - .1 * r} ${cy - .97 * r} C${cx - .04 * r} ${cy - 1.3 * r} ${cx + .34 * r} ${cy - 1.26 * r} ${cx + .25 * r} ${cy - 1.03 * r}" fill="none" stroke="#7A4E3A" stroke-width="${r * .08}" stroke-linecap="round"/>
    <ellipse cx="${cx - .6 * r}" cy="${cy + .27 * r}" rx="${.18 * r}" ry="${.11 * r}" fill="#FF9DB0" opacity=".6"/>
    <ellipse cx="${cx + .6 * r}" cy="${cy + .27 * r}" rx="${.18 * r}" ry="${.11 * r}" fill="#FF9DB0" opacity=".6"/>
    ${eye(cx - .37 * r)}${eye(cx + .37 * r)}${m}</g>`;
}

// Kepala mak (rambut bersanggul). facing: 'front' | 'right' (3/4 ke kanan, pandang ke bawah)
function parentHead(cx, cy, r, facing = 'front') {
  const dx = facing === 'right' ? .22 * r : 0, sw = r * .065;
  const bun = facing === 'right' ? [cx - .78 * r, cy - .55 * r] : [cx + .5 * r, cy - .9 * r];
  const eye = x => `<path d="M${x - .12 * r} ${cy + .14 * r} Q${x} ${cy + .24 * r} ${x + .12 * r} ${cy + .14 * r}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  return `<g>
    <circle cx="${bun[0]}" cy="${bun[1]}" r="${.36 * r}" fill="${HAIR}"/>
    <circle cx="${cx}" cy="${cy - .06 * r}" r="${1.03 * r}" fill="${HAIR}"/>
    <ellipse cx="${cx + dx * .5}" cy="${cy + .1 * r}" rx="${.9 * r}" ry="${.88 * r}" fill="${PSKIN}"/>
    <path d="M${cx - .9 * r + dx} ${cy - .1 * r} Q${cx + dx} ${cy - .75 * r} ${cx + .9 * r + dx * .3} ${cy - .2 * r} Q${cx + .3 * r + dx} ${cy - .55 * r} ${cx - .9 * r + dx} ${cy - .1 * r}Z" fill="${HAIR}"/>
    ${eye(cx - .32 * r + dx)}${eye(cx + .32 * r + dx)}
    <ellipse cx="${cx - .55 * r + dx}" cy="${cy + .42 * r}" rx="${.15 * r}" ry="${.09 * r}" fill="#F59AA8" opacity=".55"/>
    <ellipse cx="${cx + .55 * r + dx}" cy="${cy + .42 * r}" rx="${.15 * r}" ry="${.09 * r}" fill="#F59AA8" opacity=".55"/>
    <path d="M${cx - .14 * r + dx} ${cy + .5 * r} Q${cx + dx} ${cy + .62 * r} ${cx + .14 * r + dx} ${cy + .5 * r}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
}

const hand = (cx, cy, rx = 36, ry = 32) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${PSKIN}" stroke="#E2AE89" stroke-width="4"/>`;
const tapLines = (x, y) => `<g class="tapFx"><path d="M${x} ${y} l-22 -14 M${x + 4} ${y + 22} l-28 0 M${x} ${y + 44} l-22 14" stroke="#E2728F" stroke-width="7" stroke-linecap="round"/></g>`;

// ① Atas bahu (pandangan depan)
function poseShoulder() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <path d="M140 600 L140 400 Q140 268 300 262 Q460 268 460 400 L460 600Z" fill="${SHIRT}"/>
    <rect x="272" y="212" width="56" height="62" rx="22" fill="${PSKIN}"/>
    ${parentHead(318, 146, 84, 'front')}
    <rect x="104" y="258" width="160" height="48" rx="20" fill="#fff" stroke="#F0D5DE" stroke-width="5"/>
    <path d="M118 306 q10 14 20 0 q10 14 20 0 q10 14 20 0 q10 14 20 0 q10 14 20 0 q10 14 20 0 q10 14 20 0" fill="#fff" stroke="#F0D5DE" stroke-width="5"/>
    <rect x="108" y="276" width="142" height="200" rx="64" fill="#9ED8F0"/>
    ${miniHead(176, 214, 62, {eyes: 'happy'})}
    <circle cx="262" cy="290" r="18" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="4"/>
    ${hand(180, 486, 40, 30)}
    <path d="M440 470 Q340 470 214 392" fill="none" stroke="${SHIRT_D}" stroke-width="50" stroke-linecap="round"/>
    <g class="pat">${hand(196, 386)}</g>
    ${tapLines(108, 352)}
  </svg>`;
}

// ② Duduk atas riba (pandangan sisi)
function poseLap() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <rect x="84" y="226" width="170" height="262" rx="80" fill="${SHIRT}"/>
    ${parentHead(176, 150, 72, 'right')}
    <rect x="384" y="470" width="78" height="128" rx="36" fill="${JEANS}"/>
    <rect x="120" y="428" width="342" height="88" rx="44" fill="${JEANS}"/>
    <path d="M226 292 Q350 430 478 330" fill="none" stroke="${SHIRT_D}" stroke-width="42" stroke-linecap="round"/>
    <ellipse cx="436" cy="436" rx="70" ry="28" fill="#FFC75A"/>
    <rect x="296" y="268" width="152" height="182" rx="70" fill="#FFD27A" transform="rotate(8 372 450)"/>
    <circle cx="452" cy="372" r="17" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="4"/>
    ${miniHead(396, 214, 74, {eyes: 'happy', mouth: 'o'})}
    ${hand(474, 316, 24, 30)}
    <path d="M206 268 Q246 330 286 340" fill="none" stroke="${SHIRT}" stroke-width="44" stroke-linecap="round"/>
    <g class="pat">${hand(300, 340)}</g>
    ${tapLines(246, 312)}
    <g class="warnPulse"><circle cx="530" cy="190" r="42" fill="#fff" stroke="#F0605D" stroke-width="6"/><text x="530" y="210" font-size="50" text-anchor="middle">⚠️</text></g>
  </svg>`;
}

// ③ Meniarap atas riba (pandangan sisi)
function poseTummy() {
  return `<svg viewBox="0 0 600 600" class="baby">
    <rect x="84" y="226" width="170" height="262" rx="80" fill="${SHIRT}"/>
    ${parentHead(176, 150, 72, 'right')}
    <rect x="384" y="470" width="78" height="128" rx="36" fill="${JEANS}"/>
    <path d="M226 292 Q360 500 478 430" fill="none" stroke="${SHIRT_D}" stroke-width="42" stroke-linecap="round"/>
    <rect x="120" y="428" width="342" height="88" rx="44" fill="${JEANS}"/>
    <rect x="172" y="396" width="40" height="84" rx="20" fill="#B9A3EC"/>
    <rect x="204" y="400" width="40" height="76" rx="20" fill="#B9A3EC"/>
    <rect x="190" y="368" width="250" height="80" rx="40" fill="#C9B6F2" transform="rotate(-8 315 408)"/>
    <rect x="414" y="410" width="28" height="54" rx="14" fill="#C9B6F2"/>
    <circle cx="428" cy="468" r="15" fill="${SKIN}" stroke="${SKIN_D}" stroke-width="4"/>
    ${miniHead(482, 346, 64, {eyes: 'closed'})}
    ${hand(494, 424, 34, 20)}
    <path d="M206 268 Q258 330 300 340" fill="none" stroke="${SHIRT}" stroke-width="44" stroke-linecap="round"/>
    <g class="pat">${hand(312, 346)}</g>
    ${tapLines(276, 300)}
    <g><path d="M566 300 V220 M546 240 l20 -20 l20 20" fill="none" stroke="#3FB58A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
}
