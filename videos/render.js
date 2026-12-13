// Render satu video HTML kepada MP4 (1080x1920, 30fps), frame demi frame.
//   node render.js <folder-video> [audio.wav]          -> output/<nama>.mp4
//   node render.js <folder-video> --still 5,12.5,30    -> output/<nama>-5s.png ... (semak cepat)
//   node render.js <folder-video> --still 5 --safe     -> sama, dengan lapisan UI TikTok (zon selamat)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  const [dir, ...rest] = process.argv.slice(2);
  if (!dir) { console.error('Guna: node render.js <folder-video> [audio.wav | --still t1,t2]'); process.exit(1); }
  const html = path.resolve(dir, 'index.html');
  const name = path.basename(path.resolve(dir));
  const outDir = path.resolve(__dirname, 'output');
  fs.mkdirSync(outDir, { recursive: true });
  const duration = parseFloat((fs.readFileSync(html, 'utf8').match(/DURATION:\s*([\d.]+)/) || [])[1] || '30');
  const fps = 30, W = 1080, H = 1920;

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + html);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => i.onload = i.onerror = r))));
  await page.waitForTimeout(400);
  const seek = ms => page.evaluate(ms => document.getAnimations().forEach(a => { a.pause(); a.currentTime = ms; }), ms);

  if (rest[0] === '--still') {
    if (rest.includes('--safe')) await page.evaluate(() => {
      // Lapisan kasar UI TikTok: merah = kawasan yang mungkin ditutup
      const d = document.createElement('div');
      d.innerHTML = `<div style="position:absolute;z-index:999;left:0;top:0;width:1080px;height:170px;background:rgba(255,0,0,.28)"></div>
        <div style="position:absolute;z-index:999;left:940px;top:170px;width:140px;height:1270px;background:rgba(255,0,0,.28)"></div>
        <div style="position:absolute;z-index:999;left:0;top:1440px;width:1080px;height:480px;background:rgba(255,0,0,.28)"></div>
        <div style="position:absolute;z-index:999;left:0;top:170px;width:64px;height:1270px;background:rgba(255,0,0,.15)"></div>
        <div style="position:absolute;z-index:1000;left:64px;top:170px;width:876px;height:1270px;outline:4px dashed #00a000"></div>
        <div style="position:absolute;z-index:1000;left:330px;top:90px;font:700 40px sans-serif;color:#fff">Following | For You</div>
        ${[760, 900, 1040, 1180, 1320].map(y => `<div style="position:absolute;z-index:1000;left:968px;top:${y}px;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.85)"></div>`).join('')}
        <div style="position:absolute;z-index:1000;left:40px;top:1560px;font:700 40px sans-serif;color:#fff">@infosicomel<br><span style="font-weight:400">Caption video di sini… #infosicomel</span><br>♫ muzik asal</div>`;
      document.body.appendChild(d);
    });
    for (const t of rest[1].split(',').map(Number)) {
      await seek(t * 1000);
      const f = path.join(outDir, `${name}-${t}s${rest.includes('--safe') ? '-safe' : ''}.png`);
      await page.screenshot({ path: f });
      console.log(f);
    }
    await browser.close();
    return;
  }

  const audio = rest[0];
  const out = path.join(outDir, `${name}.mp4`);
  const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
  if (audio) args.push('-i', audio);
  args.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(fps));
  if (audio) args.push('-c:a', 'aac', '-b:a', '160k', '-shortest');
  args.push('-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });

  const n = Math.round(duration * fps);
  for (let i = 0; i < n; i++) {
    await seek(i * 1000 / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('Siap:', out);
})();
