// Ilustrasi tanda bersalin (video 16). Tiada transform atribut SVG.
// waveChart({kind, col, delay}) : graf gelombang kontraksi.
//   kind 'false' = tak teratur (tinggi & jarak rawak), 'true' = makin kerap & makin kuat.
//   Garis dilukis (kelas .draw, pathLength 1) bermula pada `delay` saat (global).
// countDiagram({col, d1, d2, d3}) : dua kontraksi, label "Mula" & "Mula seterusnya", dan
//   kurungan jarak di antaranya. d1/d2/d3 = masa muncul (saat global) bagi setiap bahagian.
function waveChart(o = {}) {
  const col = o.col || '#F2A93B', delay = o.delay || 0, base = 190;
  const humps = o.kind === 'true'
    ? [[20, 100, 45], [205, 100, 75], [365, 100, 105], [500, 100, 135], [615, 100, 165]]
    : [[30, 80, 70], [190, 60, 35], [290, 110, 95], [520, 70, 50], [650, 90, 75]];
  let d = `M0 ${base}`;
  for (const [x, w, h] of humps) d += ` L${x} ${base} Q${x + w / 2} ${base - 2 * h} ${x + w} ${base}`;
  d += ` L800 ${base}`;
  return `<svg class="baby" viewBox="0 0 800 210">
    <line x1="0" y1="${base}" x2="800" y2="${base}" stroke="#E6DCE6" stroke-width="6" stroke-linecap="round"/>
    <path class="draw" pathLength="1" d="${d}" fill="none" stroke="${col}" stroke-width="10"
      stroke-linecap="round" stroke-linejoin="round" style="animation-delay:${delay}s"/>
  </svg>`;
}

function countDiagram(o = {}) {
  const col = o.col || '#8C6CD6', base = 190;
  const hump = (x) => `<path d="M${x - 20} ${base} L${x} ${base} Q${x + 80} ${base - 230} ${x + 160} ${base} L${x + 180} ${base}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  const flag = (x, txt) => `<line x1="${x}" y1="${base + 6}" x2="${x}" y2="${base + 50}" stroke="#4A3B52" stroke-width="6" stroke-linecap="round"/>
      <text x="${x}" y="${base + 96}" font-family="Fredoka" font-weight="700" font-size="40" fill="#4A3B52" text-anchor="middle">${txt}</text>`;
  return `<svg class="baby" viewBox="0 0 800 390">
    <line x1="10" y1="${base}" x2="790" y2="${base}" stroke="#E6DCE6" stroke-width="6" stroke-linecap="round"/>
    <g class="pop" style="animation-delay:${o.d1 || 0}s">${hump(90)}${flag(90, 'Mula')}</g>
    <g class="pop" style="animation-delay:${o.d2 || 0}s">${hump(530)}${flag(530, 'Mula seterusnya')}</g>
    <g class="up" style="animation-delay:${o.d3 || 0}s">
      <path d="M90 340 L530 340 M90 322 L90 358 M530 322 L530 358" stroke="#E2728F" stroke-width="8" stroke-linecap="round"/>
      <rect x="200" y="314" width="220" height="56" rx="28" fill="#E2728F"/>
      <text x="310" y="354" font-family="Fredoka" font-weight="700" font-size="36" fill="#fff" text-anchor="middle">⏱️ jarak</text>
    </g>
  </svg>`;
}
