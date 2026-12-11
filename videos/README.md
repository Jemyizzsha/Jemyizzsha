# 🎬 Video Animasi — info sicomel

Video tips penjagaan baby dalam bentuk animasi, format **menegak 1080×1920 (9:16)**, sesuai untuk Reels, TikTok dan YouTube Shorts.

## Video yang dah siap

| # | Tajuk | Tempoh | Fail |
|---|-------|--------|------|
| 01 | Baby lapar ke? 3 peringkat tanda lapar | 32 saat | `output/01-tanda-baby-lapar.mp4` |

## Cara ia dibina

Setiap video ialah satu halaman HTML yang dianimasikan (watak bayi SVG + teks), kemudian dirakam frame demi frame jadi MP4.

```
videos/
├── assets/
│   ├── common.css      ← gaya, warna & animasi yang dikongsi semua video
│   ├── baby.js         ← watak bayi "Comel" (mata, mulut, air mata, botol, dll.)
│   └── fonts/          ← Fredoka & Nunito (lesen OFL, bebas digunakan)
├── 01-tanda-baby-lapar/
│   ├── index.html      ← skrip & susunan babak video
│   └── music.wav       ← muzik latar (dijana, bebas hak cipta)
├── make-music.py       ← jana muzik kotak-muzik lembut
├── render.js           ← tukar HTML → MP4
└── output/             ← video siap
```

### Render semula / buat video baharu

```bash
cd videos
python3 make-music.py 32.5 01-tanda-baby-lapar/music.wav     # muzik (ikut tempoh video)
node render.js 01-tanda-baby-lapar --still 5,15,25            # semak cepat beberapa frame (PNG)
node render.js 01-tanda-baby-lapar 01-tanda-baby-lapar/music.wav   # render penuh → output/
```

Untuk video baharu: salin folder `01-tanda-baby-lapar`, tukar teks & masa (`animation-delay`), dan kemas kini baris `<!-- DURATION: ... -->`.

Ekspresi bayi yang tersedia (dalam `data-baby`):
- `eyes`: `open`, `closed` (tidur), `happy`, `cry`
- `mouth`: `smile`, `o`, `wavy`, `cry`
- `brows`: `worried` · `tears`: `true` · `hand`: `true` (tangan ke mulut) · `bottle`: `true`
- `blush`: `red` · `suit`: warna baju · `headAnim`: `tilt`, `turn` · `bodyAnim`: `wiggle`, `shake`

## 💡 Idea siri video seterusnya

1. **Tidur selamat baby** — tidur terlentang, tilam sendiri yang rata, tiada bantal/selimut tebal/patung dalam katil.
2. **Cara sendawakan baby** — 3 posisi: di bahu, duduk atas riba, meniarap atas riba.
3. **Mandikan baby newborn** — uji suhu air dengan siku, sediakan semua barang dulu, jangan tinggal baby seorang diri walau sekejap.
4. **Jaga tali pusat** — pastikan kering & bersih, lipat lampin di bawah pusat, tanda jangkitan yang perlu jumpa doktor.
5. **Berapa lampin sehari?** — petunjuk baby cukup susu melalui lampin basah.
6. **Demam pada baby** — bila perlu terus jumpa doktor (terutamanya baby bawah 3 bulan).
7. **Tummy time** — kenapa penting & cara mula sikit-sikit.
8. **Baby menangis: senarai semak** — lapar, lampin, panas/sejuk, penat, nak didukung.
9. **Peringkat perkembangan 0–12 bulan** — senyum, meniarap, duduk, merangkak.
10. **Mula MPASI / makanan pejal** — tanda baby dah sedia (sekitar 6 bulan).
11. **Beg hospital bersalin** — checklist untuk ibu & baby.
12. **Jadual imunisasi** — ingatkan ibu bapa semak buku rekod kesihatan anak.

> Nota: kandungan kesihatan sebaiknya disemak oleh doktor / jururawat / kaunselor laktasi sebelum dimuat naik, dan kekalkan penafian "Info umum sahaja" di hujung video.
