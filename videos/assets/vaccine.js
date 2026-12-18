// Ilustrasi imunisasi. Tiada transform atribut SVG.
// recordBook({col, dark}) : buku rekod kesihatan anak, muka depan dengan baby & penanda buku
function recordBook(o = {}) {
  const col = o.col || '#F7A8BE', dark = o.dark || '#D9668A';
  return `<svg class="baby" viewBox="0 0 320 400">
    <rect x="236" y="0" width="34" height="90" fill="#FFD27A"/><path d="M236 90 L253 74 L270 90 Z" fill="#FFF8EE"/>
    <rect x="40" y="20" width="250" height="360" rx="26" fill="${dark}"/>
    <rect x="30" y="14" width="250" height="360" rx="26" fill="${col}" stroke="${dark}" stroke-width="6"/>
    <rect x="30" y="14" width="44" height="360" rx="20" fill="${dark}" opacity=".35"/>
    <circle cx="170" cy="150" r="70" fill="#fff"/>
    <circle cx="170" cy="150" r="52" fill="#FFDCC0"/>
    <path d="M162 100 C166 84 190 86 184 102" fill="none" stroke="#7A4E3A" stroke-width="7" stroke-linecap="round"/>
    <path d="M146 146 Q154 138 162 146 M178 146 Q186 138 194 146" fill="none" stroke="#3B2A35" stroke-width="6" stroke-linecap="round"/>
    <path d="M156 168 Q170 182 184 168" fill="none" stroke="#3B2A35" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="140" cy="164" rx="10" ry="6" fill="#FF9DB0" opacity=".7"/><ellipse cx="200" cy="164" rx="10" ry="6" fill="#FF9DB0" opacity=".7"/>
    <rect x="96" y="250" width="148" height="18" rx="9" fill="#fff" opacity=".9"/>
    <rect x="116" y="284" width="108" height="14" rx="7" fill="#fff" opacity=".7"/>
    <rect x="130" y="314" width="80" height="14" rx="7" fill="#fff" opacity=".7"/>
  </svg>`;
}
// Perisai dengan tanda betul (perlindungan)
function shield(col = '#3FB58A') {
  return `<svg class="baby" viewBox="0 0 200 230">
    <path d="M100 10 L180 40 Q182 150 100 220 Q18 150 20 40 Z" fill="${col}" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
    <path d="M62 116 L92 146 L142 86" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}
