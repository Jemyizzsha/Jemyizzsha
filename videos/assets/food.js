// Ilustrasi makanan pejal: mangkuk bubur + sudu. Tiada transform atribut SVG (guna CSS sahaja).
function bowl({food = '#F6B26B', steam = true, bowlCol = '#8FD3F4'} = {}) {
  const st = steam ? `
    <path class="steam" d="M110 70 q-14 -18 0 -34 q14 -16 0 -32" fill="none" stroke="#C9B8D6" stroke-width="7" stroke-linecap="round"/>
    <path class="steam s2" d="M150 66 q-14 -18 0 -34 q14 -16 0 -32" fill="none" stroke="#C9B8D6" stroke-width="7" stroke-linecap="round"/>
    <path class="steam s3" d="M190 70 q-14 -18 0 -34 q14 -16 0 -32" fill="none" stroke="#C9B8D6" stroke-width="7" stroke-linecap="round"/>` : '';
  return `<svg class="baby" viewBox="0 0 300 230">
    ${st}
    <ellipse cx="150" cy="212" rx="70" ry="12" fill="rgba(74,59,82,.15)"/>
    <path d="M18 108 Q26 206 150 210 Q274 206 282 108 Z" fill="${bowlCol}" stroke="#4A3B52" stroke-width="6" stroke-linejoin="round"/>
    <path d="M60 150 Q150 172 240 150" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <circle cx="95" cy="178" r="7" fill="#fff" opacity=".7"/><circle cx="150" cy="186" r="7" fill="#fff" opacity=".7"/><circle cx="205" cy="178" r="7" fill="#fff" opacity=".7"/>
    <ellipse cx="150" cy="108" rx="134" ry="30" fill="#fff" stroke="#4A3B52" stroke-width="6"/>
    <ellipse cx="150" cy="110" rx="114" ry="21" fill="${food}"/>
    <ellipse cx="118" cy="104" rx="26" ry="7" fill="#fff" opacity=".45"/>
    <ellipse cx="186" cy="114" rx="12" ry="5" fill="#fff" opacity=".35"/>
  </svg>`;
}
function spoon({food = '#F6B26B'} = {}) {
  return `<svg class="baby" viewBox="0 0 270 100">
    <rect x="82" y="40" width="178" height="20" rx="10" fill="#EEF2F6" stroke="#4A3B52" stroke-width="5"/>
    <ellipse cx="50" cy="50" rx="44" ry="32" fill="#EEF2F6" stroke="#4A3B52" stroke-width="5"/>
    <ellipse cx="48" cy="45" rx="31" ry="18" fill="${food}"/>
    <ellipse cx="40" cy="40" rx="10" ry="5" fill="#fff" opacity=".5"/>
  </svg>`;
}
