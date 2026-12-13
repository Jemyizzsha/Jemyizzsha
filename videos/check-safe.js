// Semak semua elemen yang kelihatan berada dalam zon selamat TikTok.
//   node check-safe.js <folder-video> [langkah-saat=0.25]
// Elemen dalam .bg (hiasan latar) dan .deco tidak disemak. Terkeluar sekejap (< 0.6s, contoh masa animasi masuk) diabaikan.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SAFE = { x1: 64, y1: 170, x2: 940, y2: 1440 };

(async () => {
  const [dir, stepArg] = process.argv.slice(2);
  const html = path.resolve(dir, 'index.html');
  const duration = parseFloat((fs.readFileSync(html, 'utf8').match(/DURATION:\s*([\d.]+)/) || [])[1] || '30');
  const step = parseFloat(stepArg || '0.25');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + html);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const bad = new Map(), runs = [];
  for (let t = 0; t <= duration; t += step) {
    const hits = await page.evaluate(({ ms, S }) => {
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = ms; });
      const vis = el => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return o; };
      const out = [];
      const els = document.querySelectorAll('#stage .brand img, .scene .content *');
      for (const el of els) {
        if (el.closest('.bg, .deco')) continue;
        const leaf = el.matches('img, svg, .card, .chip, .badge, .badge2, .cta') || [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        if (!leaf || el.closest('svg') !== null && el.tagName !== 'svg') continue;
        if (vis(el) < 0.6) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const o = { l: S.x1 - r.left, t: S.y1 - r.top, r: r.right - S.x2, b: r.bottom - S.y2 };
        const worst = Math.max(o.l, o.t, o.r, o.b);
        if (worst > 1) {
          const sc = el.closest('.scene');
          out.push({ key: (sc ? sc.className.split(' ')[1] + ' ' : '') + (el.className.baseVal ?? el.className) + ' «' + (el.textContent || el.getAttribute('src') || '').trim().slice(0, 30) + '»', px: Math.round(worst), side: Object.entries(o).sort((a, b) => b[1] - a[1])[0][0] });
        }
      }
      return out;
    }, { ms: t * 1000, S: SAFE });
    for (const h of hits) {
      // simpan larian berterusan sahaja; larian pendek (animasi masuk/keluar) diabaikan kemudian
      const p = bad.get(h.key);
      if (!p || t - p.last > step * 1.5) {
        if (p && p.best) runs.push(p.best);
        bad.set(h.key, { ...h, from: t, last: t });
      } else { p.last = t; if (h.px > p.px) { p.px = h.px; p.side = h.side; } }
      const q = bad.get(h.key);
      if (q.last - q.from + step >= 0.6) q.best = { ...q, to: q.last };
    }
  }
  await browser.close();
  for (const v of bad.values()) if (v.best) runs.push(v.best);
  const sideName = { l: 'kiri', t: 'atas', r: 'kanan', b: 'bawah' };
  if (!runs.length) { console.log(`OK: semua elemen dalam zon selamat (${SAFE.x1}–${SAFE.x2} × ${SAFE.y1}–${SAFE.y2}), disemak setiap ${step}s.`); return; }
  for (const v of runs.sort((a, b) => a.from - b.from)) console.log(`${v.from.toFixed(2)}–${v.to.toFixed(2)}s  ${v.key}  terkeluar ${v.px}px ke ${sideName[v.side]}`);
  process.exitCode = 1;
})();
